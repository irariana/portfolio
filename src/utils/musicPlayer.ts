export interface MusicTrack {
  id: string;
  composer: string;
  title: string;
  label: string;
  src: string;
  isPunishment?: boolean;
}

export interface MusicPlayerState {
  currentTrack: MusicTrack;
  isPunishment: boolean;
  isPlaying: boolean;
  isMuted: boolean;
}

type StateListener = (state: MusicPlayerState) => void;

const AUDIO_ASSET = (file: string) =>
  `${import.meta.env.BASE_URL}assets/aistudio/${file}`;

const CALM_TRACKS: readonly MusicTrack[] = [
  {
    id: 'tchaikovsky-waltz',
    composer: 'Tchaïkovski',
    title: 'Valse des Fleurs',
    label: 'Tchaïkovski',
    src: AUDIO_ASSET(
      'Tchaikovsky_-_The_Nutcracker_Suite_-_Act_I__No.8._Waltz_of_the_Flowers_18d43697.mp3'
    ),
  },
  {
    id: 'vivaldi-spring',
    composer: 'Vivaldi',
    title: 'Le Printemps',
    label: 'Vivaldi · Le Printemps',
    src: AUDIO_ASSET('54b8a330-cb20-411c-83c0-9af0ba25e869_36f15dc3.mp3'),
  },
  {
    id: 'mozart-variations',
    composer: 'Mozart',
    title: '12 Variations, K. 265',
    label: 'Mozart',
    src: AUDIO_ASSET(
      '2762_imslp300157-pmlp55775-mozart-2985ebfa-74e7-49e9-b16f-af949fa5905b_5d33bc6e.mp3'
    ),
  },
];

export const PUNISHMENT_TRACK: MusicTrack = {
  id: 'vivaldi-winter',
  composer: 'Vivaldi',
  title: "L'Hiver",
  label: "Vivaldi · L'Hiver",
  src: AUDIO_ASSET('6d2e683e-a4da-4f79-8864-1b32ca1bfb41_09ae6259.mp3'),
  isPunishment: true,
};

const CALM_VOLUME = 0.24;
const PUNISHMENT_VOLUME = 0.34;

function shuffleTracks(tracks: readonly MusicTrack[]): MusicTrack[] {
  const copy = [...tracks];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

class ClassicalMusicPlayer {
  private calmQueue: MusicTrack[] = shuffleTracks(CALM_TRACKS);
  private calmIndex = 0;
  private isPunishment = false;
  private isPlaying = false;
  private isMuted = false;
  private initialized = false;
  private activeAudio: HTMLAudioElement | null = null;
  private fadeRafMap = new WeakMap<HTMLAudioElement, number>();
  private listeners = new Set<StateListener>();
  private unlockArmed = false;
  private boundUnlockHandler: (() => void) | null = null;

  public getCurrentTrack(): MusicTrack {
    return this.isPunishment
      ? PUNISHMENT_TRACK
      : this.calmQueue[this.calmIndex % this.calmQueue.length];
  }

  public getState(): MusicPlayerState {
    return {
      currentTrack: this.getCurrentTrack(),
      isPunishment: this.isPunishment,
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
    };
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snapshot = this.getState();
    this.listeners.forEach((listener) => listener(snapshot));
  }

  public init(initialMuted: boolean): void {
    if (typeof window === 'undefined') return;
    this.isMuted = initialMuted;

    if (this.initialized) {
      this.emit();
      return;
    }
    this.initialized = true;
    this.emit();

    if (!this.isMuted) {
      this.playTrack(this.getCurrentTrack(), {
        targetVolume: CALM_VOLUME,
        fadeInMs: 700,
        armUnlockOnBlock: true,
      });
    }
  }

  public setMuted(nextMuted: boolean): void {
    this.isMuted = nextMuted;

    if (nextMuted) {
      this.disarmUnlock();
      const current = this.activeAudio;
      this.isPlaying = false;
      this.emit();
      if (current) {
        this.fadeVolume(current, current.volume, 0, 220, () => {
          current.pause();
        });
      }
      return;
    }

    this.disarmUnlock();
    const targetVolume = this.isPunishment ? PUNISHMENT_VOLUME : CALM_VOLUME;

    if (this.activeAudio) {
      const audio = this.activeAudio;
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise
          .then(() => {
            if (this.isMuted || this.activeAudio !== audio) {
              audio.pause();
              return;
            }
            this.isPlaying = true;
            this.emit();
            this.fadeVolume(audio, 0, targetVolume, 450);
          })
          .catch(() => {
            this.armUnlock();
          });
      }
    } else {
      this.playTrack(this.getCurrentTrack(), {
        targetVolume,
        fadeInMs: 450,
        armUnlockOnBlock: true,
      });
    }
  }

  public triggerPunishment(): void {
    this.isPunishment = true;
    this.disarmUnlock();

    if (this.isMuted) {
      this.stopAndReleaseActive(120);
      this.isPlaying = false;
      this.emit();
      return;
    }

    this.playTrack(PUNISHMENT_TRACK, {
      targetVolume: PUNISHMENT_VOLUME,
      fadeOutPrevMs: 140,
      fadeInMs: 220,
      initialVolume: 0.06,
      armUnlockOnBlock: true,
    });
  }

  public resumeCalm(advance = true): void {
    const previousTrackId = this.getCurrentTrack().id;
    this.isPunishment = false;

    if (advance) {
      this.calmIndex += 1;
      if (this.calmIndex >= this.calmQueue.length) {
        let reshuffled = shuffleTracks(CALM_TRACKS);
        if (reshuffled.length > 1 && reshuffled[0].id === previousTrackId) {
          const first = reshuffled[0];
          reshuffled[0] = reshuffled[1];
          reshuffled[1] = first;
        }
        this.calmQueue = reshuffled;
        this.calmIndex = 0;
      }
    }

    if (this.isMuted) {
      this.stopAndReleaseActive(200);
      this.isPlaying = false;
      this.emit();
      return;
    }

    this.playTrack(this.getCurrentTrack(), {
      targetVolume: CALM_VOLUME,
      fadeOutPrevMs: 420,
      fadeInMs: 700,
      armUnlockOnBlock: true,
    });
  }

  private createAudioElement(track: MusicTrack): HTMLAudioElement {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = track.src;
    audio.volume = 0;
    audio.addEventListener('ended', () => {
      if (this.activeAudio !== audio) return;
      this.resumeCalm(true);
    });
    return audio;
  }

  private playTrack(
    track: MusicTrack,
    options: {
      targetVolume: number;
      fadeOutPrevMs?: number;
      fadeInMs: number;
      initialVolume?: number;
      armUnlockOnBlock: boolean;
    }
  ): void {
    if (typeof window === 'undefined') return;

    this.stopAndReleaseActive(options.fadeOutPrevMs ?? 350);

    const nextAudio = this.createAudioElement(track);
    this.activeAudio = nextAudio;
    const startVol = options.initialVolume ?? 0;
    nextAudio.volume = startVol;
    this.emit();

    const playPromise = nextAudio.play();
    if (playPromise) {
      playPromise
        .then(() => {
          if (this.isMuted || this.activeAudio !== nextAudio) {
            nextAudio.pause();
            return;
          }
          this.disarmUnlock();
          this.isPlaying = true;
          this.emit();
          this.fadeVolume(nextAudio, startVol, options.targetVolume, options.fadeInMs);
        })
        .catch(() => {
          if (this.activeAudio !== nextAudio) return;
          this.isPlaying = false;
          this.emit();
          if (options.armUnlockOnBlock && !this.isMuted) {
            this.armUnlock();
          }
        });
    }
  }

  private stopAndReleaseActive(fadeOutMs: number): void {
    const outgoing = this.activeAudio;
    this.activeAudio = null;
    if (!outgoing) return;

    this.cancelFade(outgoing);
    if (outgoing.paused || fadeOutMs <= 0) {
      outgoing.pause();
      outgoing.currentTime = 0;
      return;
    }

    this.fadeVolume(outgoing, outgoing.volume, 0, fadeOutMs, () => {
      outgoing.pause();
      outgoing.currentTime = 0;
    });
  }

  private cancelFade(audio: HTMLAudioElement): void {
    const rafId = this.fadeRafMap.get(audio);
    if (rafId !== undefined) {
      window.cancelAnimationFrame(rafId);
      this.fadeRafMap.delete(audio);
    }
  }

  private fadeVolume(
    audio: HTMLAudioElement,
    from: number,
    to: number,
    durationMs: number,
    onDone?: () => void
  ): void {
    this.cancelFade(audio);

    if (durationMs <= 0) {
      audio.volume = Math.max(0, Math.min(1, to));
      onDone?.();
      return;
    }

    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2);
      const nextVol = from + (to - from) * eased;
      audio.volume = Math.max(0, Math.min(1, nextVol));

      if (progress < 1) {
        const id = window.requestAnimationFrame(step);
        this.fadeRafMap.set(audio, id);
      } else {
        this.fadeRafMap.delete(audio);
        onDone?.();
      }
    };

    const id = window.requestAnimationFrame(step);
    this.fadeRafMap.set(audio, id);
  }

  private armUnlock(): void {
    if (this.unlockArmed || typeof window === 'undefined') return;
    this.unlockArmed = true;

    const handleGesture = () => {
      this.disarmUnlock();
      if (this.isMuted) return;

      const targetVolume = this.isPunishment ? PUNISHMENT_VOLUME : CALM_VOLUME;
      if (this.activeAudio) {
        const audio = this.activeAudio;
        audio.volume = 0;
        const p = audio.play();
        if (p) {
          p.then(() => {
            if (this.isMuted || this.activeAudio !== audio) {
              audio.pause();
              return;
            }
            this.isPlaying = true;
            this.emit();
            this.fadeVolume(audio, 0, targetVolume, 600);
          }).catch(() => {
            this.armUnlock();
          });
        }
      } else {
        this.playTrack(this.getCurrentTrack(), {
          targetVolume,
          fadeInMs: 600,
          armUnlockOnBlock: true,
        });
      }
    };

    this.boundUnlockHandler = handleGesture;
    window.addEventListener('pointerdown', handleGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', handleGesture, { capture: true });
  }

  private disarmUnlock(): void {
    if (!this.unlockArmed || !this.boundUnlockHandler) return;
    window.removeEventListener('pointerdown', this.boundUnlockHandler, {
      capture: true,
    });
    window.removeEventListener('keydown', this.boundUnlockHandler, {
      capture: true,
    });
    this.boundUnlockHandler = null;
    this.unlockArmed = false;
  }
}

export const musicPlayer = new ClassicalMusicPlayer();
