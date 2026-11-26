import type { HotspotId } from '../types';

const STORAGE_KEY = 'portfolio-sound-muted';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted: boolean = false;
  private lastHoverAt = 0;

  constructor() {
    try {
      this.muted = localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      this.muted = false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
    if (!next) {
      this.playClick();
    }
  }

  public toggleMuted(): boolean {
    const next = !this.muted;
    this.setMuted(next);
    return next;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private static readonly TONE_GAIN_BOOST = 3.2;
  private static readonly SQUARE_GAIN_BOOST = 2.4;
  private static readonly NOISE_GAIN_BOOST = 4.2;

  private playTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    delaySec = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const boost =
      type === 'square'
        ? SoundEngine.SQUARE_GAIN_BOOST
        : SoundEngine.TONE_GAIN_BOOST;
    const boostedPeak = Math.min(0.28, gainPeak * boost);

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      now + durationSec
    );

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(
      boostedPeak,
      now + Math.min(0.012, durationSec * 0.3)
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  private playFilteredNoise(
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q: number,
    durationSec: number,
    gainPeak: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const boostedPeak = Math.min(0.35, gainPeak * SoundEngine.NOISE_GAIN_BOOST);

    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.setValueAtTime(q, now);
    filter.frequency.setValueAtTime(freqStart, now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(80, freqEnd),
      now + durationSec
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(boostedPeak, now + durationSec * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    source.start(now);
    source.stop(now + durationSec + 0.02);
  }

  public playHover(kind: HotspotId | 'ui' = 'ui'): void {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 55) return;
    this.lastHoverAt = nowMs;

    switch (kind) {
      case 'laptop':
        this.playTone(460, 580, 0.045, 0.022, 'triangle');
        break;
      case 'notepad':
      case 'openbook':
        this.playFilteredNoise('bandpass', 1500, 2300, 1.8, 0.055, 0.028);
        break;
      case 'binders':
        this.playFilteredNoise('bandpass', 580, 860, 2.2, 0.06, 0.03);
        break;
      case 'plant':
        this.playFilteredNoise('highpass', 2400, 3600, 1.1, 0.07, 0.02);
        break;
      case 'window':
        this.playTone(680, 880, 0.085, 0.02, 'sine');
        break;
      case 'mug':
        this.playTone(920, 1080, 0.055, 0.016, 'sine');
        break;
      case 'lamp':
        this.playTone(390, 480, 0.045, 0.02, 'triangle');
        break;
      case 'clock':
        this.playTone(1460, 1180, 0.026, 0.015, 'triangle');
        break;
      case 'ui':
      default:
        this.playTone(540, 620, 0.032, 0.016, 'sine');
        break;
    }
  }

  public playClick(): void {
    this.playTone(440, 260, 0.045, 0.035, 'triangle');
  }

  public playPaperTurn(): void {
    this.playFilteredNoise('bandpass', 950, 2400, 1.5, 0.12, 0.042);
    this.playTone(320, 410, 0.05, 0.014, 'sine', 0.02);
  }

  public playLeafRustle(): void {
    this.playFilteredNoise('highpass', 2200, 4200, 1.0, 0.11, 0.032);
    this.playTone(520, 680, 0.06, 0.015, 'sine', 0.025);
  }

  public playLampSwitch(turningOn: boolean): void {
    if (turningOn) {
      this.playTone(320, 680, 0.032, 0.038, 'square', 0);
      this.playTone(860, 1040, 0.06, 0.022, 'sine', 0.02);
    } else {
      this.playTone(580, 280, 0.035, 0.034, 'square', 0);
    }
  }

  public playMugClink(): void {
    this.playTone(1320, 1280, 0.11, 0.028, 'sine', 0);
    this.playTone(1980, 1920, 0.08, 0.014, 'sine', 0.012);
  }

  public playClockChime(autoEnabled: boolean): void {
    // Crisp escapement tick-tock followed by a warm delicate bell tone
    this.playTone(1580, 1220, 0.028, 0.026, 'triangle', 0);
    this.playTone(1240, 960, 0.028, 0.02, 'triangle', 0.085);
    this.playTone(
      autoEnabled ? 880 : 660,
      autoEnabled ? 872 : 652,
      0.16,
      0.018,
      'sine',
      0.13
    );
  }

  public playThemeToggle(toDark: boolean): void {
    if (toDark) {
      this.playTone(659.25, 620, 0.11, 0.028, 'sine', 0);
      this.playTone(493.88, 466, 0.15, 0.026, 'sine', 0.06);
    } else {
      this.playTone(493.88, 520, 0.1, 0.026, 'sine', 0);
      this.playTone(659.25, 740, 0.15, 0.028, 'sine', 0.06);
    }
  }

  public playTransition(): void {
    this.playFilteredNoise('bandpass', 420, 1600, 1.2, 0.18, 0.032);
    this.playTone(340, 520, 0.14, 0.02, 'sine');
  }
}

export const soundEngine = new SoundEngine();
