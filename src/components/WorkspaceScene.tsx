import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import goldenDeskBaseUrl from '../assets/images/golden_desk_base_1795717398398.jpg';
import type {
  HotspotId,
  NavigateFn,
  SceneHotspotMeta,
  ThemeMode,
  TransitionOrigin,
} from '../types';
import { PROJECTS } from '../data/projects';
import type { MusicTrack } from '../utils/musicPlayer';
import { soundEngine } from '../utils/sound';
import { FlipClock } from './FlipClock';

interface WorkspaceSceneProps {
  theme: ThemeMode;
  autoTheme: boolean;
  currentTrack: MusicTrack;
  isPunishmentMusic: boolean;
  onNavigate: NavigateFn;
  onOpenCv: () => void;
  onOpenContact: () => void;
  onToggleTheme: () => void;
  onToggleAutoTheme: () => void;
  onTriggerPunishment: () => void;
  onResumeCalmMusic: () => void;
}

interface ScreenOverride {
  id: string;
  label: string;
  screenHeading: string;
  screenMessage: string;
  screenActionHint: string;
}

const ROOM_NATURAL = { w: 1376, h: 768 };
const ROOM_RATIO = ROOM_NATURAL.w / ROOM_NATURAL.h;
const GOLDEN_ASSET = (file: string) =>
  `${import.meta.env.BASE_URL}assets/golden/${file}`;

const PLANT_NOTES = [
  "Partir d'en bas, finir en haut, peut-être sous les néons",
  "À qui tu donnes de l'épaule pour t'en sortir ?",
  "Est-c'qu'un jour j'pourrais compter parmi les grands de ce monde ?",
];

const MUG_NOTES = [
  'Une gorgée et on reprend le clavier.',
];

const MUG_CALM_WARNINGS: readonly [
  { label: string; heading: string; message: string; hint: string },
  { label: string; heading: string; message: string; hint: string },
] = [
  {
    label: 'Tasse de café · 1/3',
    heading: 'Doucement avec la tasse',
    message: 'Tu vas renverser du café sur le clavier.',
    hint: 'Avertissement 1/3',
  },
  {
    label: 'Dernier avertissement · 2/3',
    heading: 'Ne touche plus à cette tasse',
    message: "Je t'aurai prévenu.",
    hint: 'Avertissement 2/3',
  },
];

const MUG_PUNISHMENT_WARNINGS: readonly [
  { label: string; heading: string; message: string; hint: string },
  { label: string; heading: string; message: string; hint: string },
] = [
  {
    label: 'Tasse de café · 1/3',
    heading: 'Tu insistes encore ?',
    message: 'Le café est déjà partout sur le bureau.',
    hint: 'Avertissement 1/3',
  },
  {
    label: 'Tasse de café · 2/3',
    heading: 'Bon, tu regrettes ?',
    message: 'On va voir si tu es sage.',
    hint: 'Avertissement 2/3',
  },
];

// Twinkling warm stars clipped cleanly inside the double panoramic window
const NIGHT_STARS = [
  { cx: 235, cy: 52, r: 2.0, delay: '0s', duration: '3.4s' },
  { cx: 312, cy: 88, r: 1.5, delay: '0.7s', duration: '4.1s' },
  { cx: 394, cy: 42, r: 2.3, delay: '1.3s', duration: '3.7s' },
  { cx: 472, cy: 108, r: 1.8, delay: '0.4s', duration: '4.6s' },
  { cx: 528, cy: 58, r: 2.1, delay: '1.9s', duration: '3.5s' },
  { cx: 696, cy: 62, r: 2.2, delay: '0.9s', duration: '4.2s' },
  { cx: 778, cy: 36, r: 1.8, delay: '1.6s', duration: '3.9s' },
  { cx: 866, cy: 96, r: 2.4, delay: '0.3s', duration: '4.4s' },
  { cx: 954, cy: 50, r: 1.9, delay: '2.1s', duration: '3.6s' },
  { cx: 1020, cy: 122, r: 1.7, delay: '1.1s', duration: '4.8s' },
  { cx: 734, cy: 148, r: 1.5, delay: '2.4s', duration: '4.0s' },
  { cx: 912, cy: 162, r: 1.8, delay: '0.5s', duration: '3.8s' },
];

// Warm glowing amber apartment lights across the twilight skyline
const CITY_LIGHTS = [
  { x: 204, y: 214, w: 6, h: 12, delay: '0s' },
  { x: 215, y: 214, w: 6, h: 12, delay: '1.2s' },
  { x: 204, y: 238, w: 6, h: 10, delay: '2.1s' },
  { x: 274, y: 294, w: 5, h: 9, delay: '0.6s' },
  { x: 286, y: 312, w: 5, h: 9, delay: '1.8s' },
  { x: 332, y: 268, w: 6, h: 11, delay: '0.9s' },
  { x: 344, y: 286, w: 5, h: 10, delay: '2.6s' },
  { x: 422, y: 316, w: 5, h: 9, delay: '1.4s' },
  { x: 496, y: 342, w: 6, h: 10, delay: '0.3s' },
  { x: 706, y: 378, w: 5, h: 9, delay: '1.1s' },
  { x: 834, y: 356, w: 6, h: 12, delay: '0.5s' },
  { x: 846, y: 374, w: 5, h: 10, delay: '2.0s' },
  { x: 954, y: 344, w: 6, h: 11, delay: '0.8s' },
  { x: 968, y: 364, w: 6, h: 10, delay: '1.7s' },
  { x: 980, y: 344, w: 5, h: 10, delay: '2.8s' },
];

const DUST_MOTES = [
  { x: 290, y: 195, r: 2.5, delay: '0s', duration: '7.4s' },
  { x: 430, y: 268, r: 2.1, delay: '1.3s', duration: '8.5s' },
  { x: 560, y: 330, r: 2.4, delay: '2.4s', duration: '9.1s' },
  { x: 720, y: 215, r: 2.0, delay: '0.8s', duration: '7.9s' },
  { x: 865, y: 285, r: 2.5, delay: '3.0s', duration: '8.2s' },
  { x: 640, y: 410, r: 1.9, delay: '1.7s', duration: '9.4s' },
];

const LEAF_PARTICLES = [
  { id: 1, startX: 44, startY: 28, dx: -36, dy: -44, rot: -48, color: '#B39469' },
  { id: 2, startX: 58, startY: 24, dx: 40, dy: -48, rot: 56, color: '#D9A773' },
  { id: 3, startX: 38, startY: 42, dx: -48, dy: -16, rot: -32, color: '#9D835C' },
  { id: 4, startX: 64, startY: 36, dx: 50, dy: -20, rot: 42, color: '#E8B882' },
  { id: 5, startX: 52, startY: 18, dx: 12, dy: -56, rot: 22, color: '#C98A5B' },
];

function getHotspotMeta(
  theme: ThemeMode,
  autoTheme: boolean,
  clockFull: string,
  lampOn: boolean,
  plantNoteIndex: number,
  mugNoteIndex: number
): Record<HotspotId, SceneHotspotMeta> {
  return {
    laptop: {
      id: 'laptop',
      label: 'Moniteur',
      screenHeading: 'Projets',
      screenMessage:
        'Explorer mes réalisations, archives et de prototypes.',
      screenActionHint: 'Ouvrir les projets',
      shortcutKey: '1',
    },
    notepad: {
      id: 'notepad',
      label: 'Carnet',
      screenHeading: 'À propos',
      screenMessage:
        'Découvrir mes compétences et mes passions',
      screenActionHint: 'Ouvrir le carnet',
      shortcutKey: '2',
    },
    binders: {
      id: 'binders',
      label: 'Livres',
      screenHeading: 'CV & Liens',
      screenMessage:
        'Consulter mon parcours et accéder à GitHub et LinkedIn.',
      screenActionHint: 'Ouvrir le livre',
      shortcutKey: '3',
    },
    openbook: {
      id: 'openbook',
      label: 'Smartphone',
      screenHeading: 'Contact',
      screenMessage:
        'Copier mon adresse e-mail ou m’envoyer un message directement.',
      screenActionHint: 'Prendre contact',
      shortcutKey: '4',
    },
    window: {
      id: 'window',
      label: 'Fenêtre',
      screenHeading:
        theme === 'light' ? 'Nuit' : 'Jour',
      screenMessage:
        theme === 'light'
          ? 'Basculer le bureau vers un crépuscule et sa ville illuminée.'
          : 'Retrouver la lumière de fin d’après-midi.',
      screenActionHint:
        theme === 'light' ? 'Passer en nuit' : 'Revenir au jour',
      shortcutKey: 'T',
    },
    lamp: {
      id: 'lamp',
      label: lampOn ? 'Lampe allumée' : 'Lampe de bureau',
      screenHeading: lampOn ? 'Éteindre lampe' : 'Allumer lampe',
      screenMessage: lampOn
        ? 'La lampe éclaire le carnet et la tasse. Cliquer pour éteindre.'
        : 'Allumer la lampe pour éclairer le plan de travail.',
      screenActionHint: lampOn ? 'Éteindre la lampe' : 'Allumer la lampe',
      shortcutKey: 'L',
    },
    mug: {
      id: 'mug',
      label: 'Café chaud',
      screenHeading: 'Pause café',
      screenMessage: MUG_NOTES[mugNoteIndex % MUG_NOTES.length],
      screenActionHint: 'Cliquer · Tinter la tasse',
      shortcutKey: 'C',
    },
    plant: {
      id: 'plant',
      label: 'Plante',
      screenHeading: 'Note de bureau',
      screenMessage: PLANT_NOTES[plantNoteIndex % PLANT_NOTES.length],
      screenActionHint: 'Cliquer · Frémir',
      shortcutKey: 'P',
    },
    clock: {
      id: 'clock',
      label: autoTheme ? 'Réveil · Auto' : 'Réveil · Manuel',
      screenHeading: clockFull || 'Heure locale',
      screenMessage: autoTheme
        ? 'Synchronisé à l’heure locale : bascule automatique Jour (7h–19h) et Nuit (19h–7h).'
        : 'Ambiance réglée manuellement. Cliquer pour resynchroniser à l’heure locale.',
      screenActionHint: autoTheme
        ? 'Cliquer · Mode manuel'
        : 'Cliquer · Mode auto',
      shortcutKey: 'H',
    },
  };
}

function useViewportSize() {
  const [vp, setVp] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : ROOM_NATURAL.w,
    h: typeof window !== 'undefined' ? window.innerHeight : ROOM_NATURAL.h,
  }));

  useEffect(() => {
    const update = () => {
      setVp({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return vp;
}

export function WorkspaceScene({
  theme,
  autoTheme,
  currentTrack,
  isPunishmentMusic,
  onNavigate,
  onOpenCv,
  onOpenContact,
  onToggleTheme,
  onToggleAutoTheme,
  onTriggerPunishment,
  onResumeCalmMusic,
}: WorkspaceSceneProps) {
  const isDark = theme === 'dark';

  const [hoveredId, setHoveredId] = useState<HotspotId | null>(null);
  const [pressedId, setPressedId] = useState<HotspotId | null>(null);
  const [lampOn, setLampOn] = useState<boolean>(() => theme === 'dark');
  const [plantPulseKey, setPlantPulseKey] = useState(0);
  const [plantNoteIdx, setPlantNoteIdx] = useState(0);
  const [mugClinkKey, setMugClinkKey] = useState(0);
  const [mugNoteIdx, setMugNoteIdx] = useState(0);
  const [mugTapCount, setMugTapCount] = useState(0);
  const [mugStrongShake, setMugStrongShake] = useState(false);
  const [screenOverride, setScreenOverride] = useState<ScreenOverride | null>(
    null
  );
  const [overrideVersion, setOverrideVersion] = useState(0);
  const [clockChimeKey, setClockChimeKey] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [now, setNow] = useState<Date>(() => new Date());

  const mugResetTimerRef = useRef<number | null>(null);
  const overrideTimerRef = useRef<number | null>(null);

  const viewport = useViewportSize();

  // Full-bleed aspect-locked stage with vertical bottom-safe framing so the entire desk
  // and windowsill props remain fully visible across wide and square-ish screens.
  const stageMetrics = useMemo(() => {
    const bleedX = 18;
    const bleedY = 12;
    const minW = viewport.w + bleedX;
    const minH = viewport.h + bleedY;
    const width = Math.max(minW, minH * ROOM_RATIO);
    const height = width / ROOM_RATIO;

    const overflowX = width - viewport.w;
    const overflowY = height - viewport.h;
    const left = -overflowX / 2;

    // On ultra-wide screens (overflowY > bleedY), favor keeping the desk & props centered
    let topCrop = overflowY / 2;
    if (overflowY > bleedY) {
      const preferredTop = Math.min(overflowY * 0.62, height * 0.08);
      const minTop = bleedY / 2;
      const maxTop = overflowY - bleedY / 2;
      topCrop = Math.max(minTop, Math.min(preferredTop, maxTop));
    }

    return {
      width,
      height,
      left,
      top: -topCrop,
    };
  }, [viewport.w, viewport.h]);

  useEffect(() => {
    setLampOn(theme === 'dark');
  }, [theme]);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const clock = useMemo(
    () =>
      now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    [now]
  );

  const clockFull = useMemo(
    () =>
      now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    [now]
  );

  const hotspots = useMemo(
    () =>
      getHotspotMeta(
        theme,
        autoTheme,
        clockFull,
        lampOn,
        plantNoteIdx,
        mugNoteIdx
      ),
    [theme, autoTheme, clockFull, lampOn, plantNoteIdx, mugNoteIdx]
  );

  const activeMeta = hoveredId ? hotspots[hoveredId] : null;
  const displayedScreen =
    screenOverride && (hoveredId === null || hoveredId === 'mug')
      ? screenOverride
      : activeMeta;
  const noteVersion =
    plantNoteIdx * 10 +
    mugNoteIdx +
    overrideVersion * 10000 +
    (lampOn ? 100 : 0) +
    (autoTheme ? 1000 : 0);

  const clearOverrideTimer = useCallback(() => {
    if (overrideTimerRef.current !== null) {
      window.clearTimeout(overrideTimerRef.current);
      overrideTimerRef.current = null;
    }
  }, []);

  const resetMugStreak = useCallback(() => {
    if (mugResetTimerRef.current !== null) {
      window.clearTimeout(mugResetTimerRef.current);
      mugResetTimerRef.current = null;
    }
    clearOverrideTimer();
    setMugTapCount(0);
    setScreenOverride(null);
  }, [clearOverrideTimer]);

  useEffect(() => {
    return () => {
      if (mugResetTimerRef.current !== null) {
        window.clearTimeout(mugResetTimerRef.current);
      }
      if (overrideTimerRef.current !== null) {
        window.clearTimeout(overrideTimerRef.current);
      }
    };
  }, []);

  const showMonitorOverride = useCallback(
    (override: ScreenOverride, durationMs: number) => {
      clearOverrideTimer();
      setScreenOverride(override);
      setOverrideVersion((v) => v + 1);
      overrideTimerRef.current = window.setTimeout(() => {
        setScreenOverride(null);
        overrideTimerRef.current = null;
      }, durationMs);
    },
    [clearOverrideTimer]
  );

  const handleToggleLamp = useCallback(() => {
    resetMugStreak();
    setLampOn((prev) => {
      const next = !prev;
      soundEngine.playLampSwitch(next);
      return next;
    });
  }, [resetMugStreak]);

  const handleClinkMug = useCallback(() => {
    soundEngine.playMugClink();
    setMugClinkKey((n) => n + 1);
    setMugNoteIdx((idx) => (idx + 1) % MUG_NOTES.length);
    setHoveredId('mug');

    if (mugResetTimerRef.current !== null) {
      window.clearTimeout(mugResetTimerRef.current);
      mugResetTimerRef.current = null;
    }

    const nextCount = mugTapCount + 1;

    if (nextCount < 3) {
      setMugStrongShake(false);
      setMugTapCount(nextCount);
      const bank = isPunishmentMusic
        ? MUG_PUNISHMENT_WARNINGS
        : MUG_CALM_WARNINGS;
      const warning = bank[nextCount - 1];
      showMonitorOverride(
        {
          id: `mug-warn-${nextCount}`,
          label: warning.label,
          screenHeading: warning.heading,
          screenMessage: warning.message,
          screenActionHint: warning.hint,
        },
        6000
      );

      mugResetTimerRef.current = window.setTimeout(() => {
        setMugTapCount(0);
        mugResetTimerRef.current = null;
      }, 6000);
      return;
    }

    // 3rd consecutive click: trigger punishment or return to calm
    setMugTapCount(0);
    setMugStrongShake(true);

    if (!isPunishmentMusic) {
      onTriggerPunishment();
      showMonitorOverride(
        {
          id: 'mug-punishment',
          label: 'Punition musicale',
          screenHeading: "Tu l'auras cherché",
          screenMessage: '...',
          screenActionHint: "Vivaldi · L'Hiver",
        },
        5200
      );
    } else {
      onResumeCalmMusic();
      showMonitorOverride(
        {
          id: 'mug-calm-return',
          label: 'Retour au calme',
          screenHeading: "C'est bon pour cette fois",
          screenMessage: 'Mais ne recommence pas.',
          screenActionHint: 'Ambiance calme rétablie',
        },
        4500
      );
    }
  }, [
    isPunishmentMusic,
    mugTapCount,
    onResumeCalmMusic,
    onTriggerPunishment,
    showMonitorOverride,
  ]);

  const handleShakePlant = useCallback(() => {
    resetMugStreak();
    soundEngine.playLeafRustle();
    setPlantPulseKey((n) => n + 1);
    setPlantNoteIdx((idx) => (idx + 1) % PLANT_NOTES.length);
    setHoveredId('plant');
  }, [resetMugStreak]);

  const handleToggleClockSync = useCallback(() => {
    resetMugStreak();
    setClockChimeKey((n) => n + 1);
    setHoveredId('clock');
    onToggleAutoTheme();
  }, [onToggleAutoTheme, resetMugStreak]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: -nx * 6, y: -ny * 3.5 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setHoveredId(null);
    setPressedId(null);
  };

  const handleHotspotEnter = (id: HotspotId) => {
    setHoveredId(id);
    if (id !== 'mug' && screenOverride) {
      clearOverrideTimer();
      setScreenOverride(null);
    }
    soundEngine.playHover(id);
  };

  const handleHotspotLeave = () => {
    setHoveredId(null);
    setPressedId(null);
  };

  const getLayerMicroClass = (id: HotspotId, keepCrisp = false): string => {
    if (pressedId === id) {
      return 'desk-layer desk-layer--active desk-layer--pressed';
    }
    if (hoveredId === id) {
      return 'desk-layer desk-layer--active';
    }
    if (hoveredId !== null && !keepCrisp) {
      return 'desk-layer desk-layer--dimmed';
    }
    return 'desk-layer';
  };

  const getButtonOrigin = (
    event: React.MouseEvent<HTMLElement>
  ): TransitionOrigin => {
    if (event.clientX || event.clientY) {
      return { x: event.clientX, y: event.clientY };
    }
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  };

  const parallaxStyle = (depth: number) => ({
    transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
    transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
  });

  /**
   * Warm directional mood grading per object:
   * - Heure Dorée: luminous peach-lit surfaces with subtle warm depth shadow.
   * - Nuit Ambrée: objects inside the desk lamp's golden cone glow warmly;
   *   objects outside rest in rich roasted espresso twilight.
   */
  const spriteMoodFilter = (
    inLampZone: 'core' | 'edge' | 'outside',
    isHovered = false
  ) => {
    const hoverDrop = isHovered
      ? isDark
        ? 'drop-shadow(0 8px 14px rgba(10, 5, 3, 0.52))'
        : 'drop-shadow(0 6px 12px rgba(90, 52, 32, 0.18))'
      : isDark
        ? 'drop-shadow(0 3px 6px rgba(10, 5, 3, 0.38))'
        : 'drop-shadow(0 2px 5px rgba(90, 52, 32, 0.1))';

    if (!isDark) {
      return isHovered
        ? `brightness(1.04) saturate(1.05) ${hoverDrop}`
        : `brightness(1.0) saturate(1.02) ${hoverDrop}`;
    }

    if (lampOn && inLampZone === 'core') {
      return isHovered
        ? `brightness(0.96) saturate(1.08) sepia(0.14) ${hoverDrop}`
        : `brightness(0.88) saturate(1.04) sepia(0.12) ${hoverDrop}`;
    }

    if (lampOn && inLampZone === 'edge') {
      return isHovered
        ? `brightness(0.8) saturate(0.96) sepia(0.1) ${hoverDrop}`
        : `brightness(0.68) saturate(0.9) sepia(0.08) ${hoverDrop}`;
    }

    return isHovered
      ? `brightness(0.7) saturate(0.9) sepia(0.1) ${hoverDrop}`
      : `brightness(0.52) saturate(0.84) sepia(0.12) contrast(1.05) ${hoverDrop}`;
  };

  return (
    <section
      aria-label="Bureau interactif"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen w-screen overflow-hidden select-none bg-[#C8885C] dark:bg-[#181210]"
    >
      {/* ====================================================================
          LAYERED 1376×768 GOLDEN-HOUR / AMBER-NIGHT INTERACTIVE STAGE
         ==================================================================== */}
      <div
        className="absolute will-change-transform"
        style={{
          width: `${stageMetrics.width}px`,
          height: `${stageMetrics.height}px`,
          left: `${stageMetrics.left}px`,
          top: `${stageMetrics.top}px`,
          transform: `translate3d(${parallax.x * 0.12}px, ${parallax.y * 0.12}px, 0)`,
          transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* LAYER 1: Clean sunlit studio room, double window, sheer curtain & empty wooden desk */}
        <img
          src={goldenDeskBaseUrl}
          alt=""
          aria-hidden="true"
          draggable={false}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-[filter] duration-500 ease-out"
          style={{
            filter: isDark
              ? 'brightness(0.36) saturate(0.82) sepia(0.22) contrast(1.14)'
              : 'brightness(1.01) saturate(1.02)',
          }}
        />

        {/* LAYER 0B / 4A: Double Window Sky (Amber Night City Skyline + Day Sunbeams) */}
        <svg
          viewBox="0 0 1376 768"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
        >
          <defs>
            {/* Exact clips of both double window glass panes */}
            <clipPath id="goldenWindowPanes">
              <rect x="184" y="0" width="392" height="500" />
              <polygon points="644,0 1056,0 1134,501 644,501" />
            </clipPath>

            {/* Warm Amber Night twilight sky gradient */}
            <linearGradient id="amberNightSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1A110E" />
              <stop offset="48%" stopColor="#352119" />
              <stop offset="82%" stopColor="#633A26" />
              <stop offset="100%" stopColor="#8E5434" />
            </linearGradient>

            {/* Day Mode golden-hour volumetric sunbeams */}
            <linearGradient id="goldenSunbeam" x1="25%" y1="0%" x2="72%" y2="100%">
              <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.46" />
              <stop offset="52%" stopColor="#FCD89B" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FCD89B" stopOpacity="0" />
            </linearGradient>

            {/* Amber Night warm twilight horizon bounce on windowsill */}
            <linearGradient id="amberSillGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E89D54" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#F2B46E" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#E89D54" stopOpacity="0.08" />
            </linearGradient>

            {/* Soft espresso peripheral room depth in Amber Night */}
            <radialGradient id="amberRoomDepth" cx="48%" cy="48%" r="68%">
              <stop offset="0%" stopColor="#140D0B" stopOpacity="0" />
              <stop offset="68%" stopColor="#140D0B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0D0806" stopOpacity="0.54" />
            </radialGradient>

            <filter id="goldenBeamBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>

          {/* Animated exterior inside the two double window panes */}
          <g clipPath="url(#goldenWindowPanes)">
            {isDark ? (
              <g>
                <rect x="170" y="0" width="980" height="510" fill="url(#amberNightSky)" />

                {/* Subtle hover highlight inviting Day toggle */}
                <rect
                  x="170"
                  y="0"
                  width="980"
                  height="510"
                  fill="#F5B971"
                  opacity={hoveredId === 'window' ? 0.14 : 0}
                  className="transition-opacity duration-200"
                />

                {/* Twinkling warm stars */}
                {NIGHT_STARS.map((star, idx) => (
                  <circle
                    key={idx}
                    cx={star.cx}
                    cy={star.cy}
                    r={star.r}
                    fill={idx % 2 === 0 ? '#FFE9BE' : '#FFD49B'}
                    className="animate-star"
                    style={{
                      animationDelay: star.delay,
                      animationDuration: star.duration,
                    }}
                  />
                ))}

                {/* Occasional warm shooting star */}
                <line
                  x1="880"
                  y1="38"
                  x2="942"
                  y2="58"
                  stroke="#FFE8BC"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="animate-shooting-star"
                />

                {/* Warm crescent moon */}
                <motion.g
                  animate={{
                    y: hoveredId === 'window' ? -5 : 0,
                    scale: hoveredId === 'window' ? 1.07 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  style={{ transformOrigin: '830px 104px' }}
                >
                  <circle cx="830" cy="104" r="42" fill="#F5B971" opacity="0.16" />
                  <path
                    d="M824 76 A28 28 0 1 0 858 114 A20 20 0 1 1 824 76 Z"
                    fill="#FFE8BE"
                  />
                </motion.g>

                {/* Far twilight misty city skyline silhouettes */}
                <path
                  d="M180,505 L180,192 L226,192 L240,214 L240,284 L264,284 L264,256 L296,256 L296,296 L318,296 L318,242 L360,242 L360,318 L405,318 L405,296 L448,296 L448,334 L506,334 L506,312 L580,312 L580,505 Z"
                  fill="#2C1B15"
                  opacity="0.88"
                />
                <path
                  d="M640,505 L640,378 L690,378 L690,350 L734,350 L734,394 L790,394 L790,336 L868,336 L868,376 L934,376 L934,322 L1008,322 L1008,368 L1140,368 L1140,505 Z"
                  fill="#2C1B15"
                  opacity="0.88"
                />

                {/* Soft foreground tree canopy silhouettes */}
                <path
                  d="M180,505 Q235,380 315,432 Q378,365 445,428 Q515,375 582,455 L582,505 Z"
                  fill="#211410"
                  opacity="0.92"
                />
                <path
                  d="M640,505 Q700,404 776,445 Q845,392 924,442 Q1010,384 1140,448 L1140,505 Z"
                  fill="#211410"
                  opacity="0.92"
                />

                {/* Warm glowing apartment window lights */}
                {CITY_LIGHTS.map((win, idx) => (
                  <rect
                    key={idx}
                    x={win.x}
                    y={win.y}
                    width={win.w}
                    height={win.h}
                    rx="1.2"
                    fill="#F8C87A"
                    className="animate-city-window"
                    style={{ animationDelay: win.delay }}
                  />
                ))}
              </g>
            ) : (
              <g>
                {/* Hover sunlight brighten */}
                <rect
                  x="170"
                  y="0"
                  width="980"
                  height="510"
                  fill="#FFF8E2"
                  opacity={hoveredId === 'window' ? 0.24 : 0.03}
                  className="transition-opacity duration-200"
                />
                {/* Distant gliding golden-hour birds */}
                <g className="animate-bird-drift" fill="none" stroke="#C69566" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M446,188 Q453,182 460,188 Q467,182 474,188" />
                </g>
                <g
                  className="animate-bird-drift"
                  style={{ animationDelay: '6.5s' }}
                  fill="none"
                  stroke="#CFA072"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M760,118 Q766,113 772,118 Q778,113 784,118" />
                </g>
              </g>
            )}
          </g>

          {/* DAY MODE: Soft golden sunlight shafts + floating dust motes */}
          {!isDark && (
            <g className="animate-sunbeam">
              <polygon
                points="184,0 576,0 780,680 260,680"
                fill="url(#goldenSunbeam)"
                filter="url(#goldenBeamBlur)"
              />
              <polygon
                points="644,0 1050,0 1240,680 760,680"
                fill="url(#goldenSunbeam)"
                opacity="0.72"
                filter="url(#goldenBeamBlur)"
              />
              {DUST_MOTES.map((mote, idx) => (
                <circle
                  key={idx}
                  cx={mote.x}
                  cy={mote.y}
                  r={mote.r}
                  fill="#FFF8E6"
                  className="animate-dust"
                  style={{
                    animationDelay: mote.delay,
                    animationDuration: mote.duration,
                  }}
                />
              ))}
            </g>
          )}

          {/* AMBER NIGHT: Warm room depth vignette & gentle amber horizon sill reflection */}
          {isDark && (
            <g>
              <rect x="0" y="0" width="1376" height="768" fill="url(#amberRoomDepth)" />
              <rect
                x="150"
                y="498"
                width="980"
                height="32"
                fill="url(#amberSillGlow)"
                style={{ mixBlendMode: 'screen' }}
              />
            </g>
          )}

          {/* Interactive window hotspot for manual Day <-> Amber Night toggle */}
          <rect
            x="184"
            y="0"
            width="860"
            height="430"
            fill="transparent"
            role="button"
            tabIndex={0}
            aria-label={
              isDark
                ? 'Fenêtre crépusculaire — Revenir à l’Heure Dorée'
                : 'Fenêtre ensoleillée — Passer en Nuit Ambrée'
            }
            onMouseEnter={() => handleHotspotEnter('window')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('window')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('window')}
            onBlur={() => setHoveredId(null)}
            onClick={() => {
              resetMugStreak();
              onToggleTheme();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                resetMugStreak();
                onToggleTheme();
              }
            }}
            className="pointer-events-auto cursor-pointer outline-none"
          />
        </svg>

        {/* LAYER 2A: DESK-PLANE WARM LAMP POOL & MONITOR AMBER BOUNCE GLOW */}
        <svg
          viewBox="0 0 1376 768"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[10] h-full w-full"
        >
          <defs>
            <radialGradient id="lampDeskPoolNight" cx="46%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#FFE4A4" stopOpacity="0.64" />
              <stop offset="35%" stopColor="#F2A958" stopOpacity="0.34" />
              <stop offset="72%" stopColor="#C96B36" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#C96B36" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="lampDeskPoolDay" cx="46%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#FFF0BC" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#F8C87A" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F8C87A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="monitorDeskSpill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5BC76" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#D68649" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#D68649" stopOpacity="0" />
            </radialGradient>
            <filter id="deskPoolBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>

          {/* Warm desk surface illumination pool cast by the articulated left lamp */}
          <ellipse
            cx="525"
            cy="606"
            rx="310"
            ry="88"
            fill={isDark ? 'url(#lampDeskPoolNight)' : 'url(#lampDeskPoolDay)'}
            filter="url(#deskPoolBlur)"
            style={{
              mixBlendMode: isDark ? 'screen' : 'soft-light',
              opacity: lampOn ? 1 : 0,
              transition: 'opacity 320ms ease-out',
            }}
          />

          {/* Subtle warm amber bounce light cast by the monitor screen onto keyboard & desk */}
          {isDark && (
            <ellipse
              cx="940"
              cy="618"
              rx="195"
              ry="58"
              fill="url(#monitorDeskSpill)"
              filter="url(#deskPoolBlur)"
              style={{ mixBlendMode: 'screen' }}
            />
          )}
        </svg>

        {/* LAYER 2B: GROUND-PLANE AMBIENT OCCLUSION & COHERENT DIRECTIONAL SHADOWS */}
        <svg
          viewBox="0 0 1376 768"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[14] h-full w-full"
          style={{ mixBlendMode: 'multiply' }}
        >
          <defs>
            <filter id="goldenAoBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <filter id="goldenCastBlur" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>

          {/* Coherent directional soft shadows */}
          <g
            filter="url(#goldenCastBlur)"
            fill={isDark ? '#120A07' : '#7D543D'}
            opacity={isDark ? (lampOn ? 0.44 : 0.28) : 0.22}
            className="transition-opacity duration-300"
          >
            {/* Plant pot cast shadow */}
            <ellipse cx="148" cy="634" rx="74" ry="16" />
            {/* Pencil cup cast shadow */}
            <ellipse cx="290" cy="590" rx="44" ry="10" />
            {/* Desk lamp base cast shadow */}
            <ellipse cx="426" cy="596" rx="68" ry="13" />
            {/* Open book cast shadow */}
            <ellipse cx="338" cy="640" rx="112" ry="14" />
            {/* Coffee mug saucer cast shadow */}
            <ellipse cx="536" cy="616" rx="70" ry="13" />
            {/* Flip clock cast shadow on rear-center of wooden desk */}
            <ellipse cx="696" cy="598" rx="82" ry="11" />
            {/* Flat-lying smartphone cast shadow on foreground desk */}
            <ellipse cx="702" cy="634" rx="76" ry="8" />
            {/* Monitor stand + keyboard + mouse cast shadow */}
            <ellipse cx="956" cy="632" rx="176" ry="18" />
            {/* Stacked books far-right cast shadow */}
            <ellipse cx="1232" cy="630" rx="80" ry="14" />
          </g>

          {/* Tight contact occlusion directly under each object's resting base */}
          <g
            filter="url(#goldenAoBlur)"
            fill={isDark ? '#0B0604' : '#4E3122'}
            opacity={isDark ? 0.65 : 0.34}
            className="transition-opacity duration-300"
          >
            <ellipse cx="145" cy="632" rx="54" ry="10" />
            <ellipse cx="286" cy="588" rx="34" ry="7" />
            <ellipse cx="418" cy="593" rx="52" ry="9" />
            <ellipse cx="336" cy="638" rx="98" ry="9" />
            <ellipse cx="532" cy="614" rx="54" ry="8" />
            <ellipse cx="694" cy="596" rx="68" ry="7" />
            <ellipse cx="699" cy="633" rx="66" ry="5" />
            <ellipse cx="942" cy="630" rx="146" ry="10" />
            <ellipse cx="1112" cy="628" rx="32" ry="7" />
            <ellipse cx="1228" cy="628" rx="68" ry="9" />
          </g>
        </svg>

        {/* ====================================================================
            REAR-CENTER DESK PROP: Retro Lineless Split-Flap Alarm Clock
            Resting solidly directly on the sunlit wooden desk surface.
           ==================================================================== */}
        <div
          style={{
            ...parallaxStyle(0.24),
            left: '44.6%',
            top: '67.4%',
            height: '10.2%',
            aspectRatio: '260 / 126',
          }}
          className="pointer-events-none absolute z-[24] will-change-transform"
        >
          <button
            type="button"
            aria-label={`Réveil rétro à volets — ${clock} (${
              autoTheme
                ? 'thème automatique selon l’heure locale'
                : 'thème manuel, cliquer pour resynchroniser'
            })`}
            onMouseEnter={() => handleHotspotEnter('clock')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('clock')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('clock')}
            onBlur={() => setHoveredId(null)}
            onClick={handleToggleClockSync}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'clock'
            )}`}
          >
            <FlipClock
              now={now}
              theme={theme}
              autoTheme={autoTheme}
              hovered={hoveredId === 'clock'}
              chimeKey={clockChimeKey}
            />
          </button>
        </div>

        {/* ====================================================================
            REAR DESK PROPS: Pencil Cup + Articulated Terracotta Desk Lamp (L)
           ==================================================================== */}

        {/* Geometric pencil cup (grounding detail from reference) */}
        <div
          style={{
            ...parallaxStyle(0.16),
            left: '17.6%',
            top: '56.8%',
            height: '19.8%',
            aspectRatio: '174 / 264',
          }}
          className="pointer-events-none absolute z-[19] will-change-transform"
        >
          <img
            src={GOLDEN_ASSET('pencils.png')}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-full w-full object-contain transition-[filter] duration-300"
            style={{ filter: spriteMoodFilter('edge', false) }}
          />
        </div>

        {/* Articulated terracotta desk lamp (L) */}
        <div
          style={{
            ...parallaxStyle(0.22),
            left: '24.4%',
            top: '38.2%',
            height: '39.2%',
            aspectRatio: '313 / 488',
          }}
          className="pointer-events-none absolute z-[21] will-change-transform"
        >
          <button
            type="button"
            aria-label={
              lampOn
                ? 'Lampe de bureau — Éteindre la lumière ambrée'
                : 'Lampe de bureau — Allumer la lumière ambrée'
            }
            onMouseEnter={() => handleHotspotEnter('lamp')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('lamp')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('lamp')}
            onBlur={() => setHoveredId(null)}
            onClick={handleToggleLamp}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'lamp'
            )}`}
          >
            <img
              src={GOLDEN_ASSET('lamp.png')}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none h-full w-full object-contain transition-[filter] duration-300"
              style={{
                filter: spriteMoodFilter(
                  'core',
                  hoveredId === 'lamp' || lampOn
                ),
              }}
            />

            {/* Lit warm tungsten bulb glow right inside the open shade mouth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full transition-opacity duration-300"
              style={{
                left: '68%',
                top: '29%',
                width: '38%',
                height: '22%',
                transform: 'rotate(-36deg)',
                background:
                  'radial-gradient(circle, rgba(255, 244, 206, 0.96) 0%, rgba(248, 190, 102, 0.56) 48%, transparent 78%)',
                opacity: lampOn ? 1 : 0,
                mixBlendMode: 'screen',
              }}
            />
          </button>
        </div>

        {/* ====================================================================
            MAIN FOCAL ANCHOR: Desktop Monitor + Live Diegetic Screen -> Projets
           ==================================================================== */}
        <div
          style={{
            ...parallaxStyle(0.28),
            left: '57.2%',
            top: '41.2%',
            height: '41.2%',
            aspectRatio: '675 / 578',
          }}
          className="pointer-events-none absolute z-[25] will-change-transform"
        >
          <button
            type="button"
            aria-label="Moniteur de bureau — Ouvrir la page Projets"
            onMouseEnter={() => handleHotspotEnter('laptop')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('laptop')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('laptop')}
            onBlur={() => setHoveredId(null)}
            onClick={(e) => {
              resetMugStreak();
              onNavigate({ view: 'projects' }, getButtonOrigin(e));
            }}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'laptop',
              true
            )}`}
          >
            {/* Isolated illustrated monitor + wireless keyboard + mouse */}
            <img
              src={GOLDEN_ASSET('monitor.png')}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none h-full w-full object-contain transition-[filter] duration-300"
              style={{
                filter: spriteMoodFilter('edge', hoveredId === 'laptop'),
              }}
            />

            {/* Pixel-calibrated Live Diegetic Portfolio Screen inside the exact matte bezel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute overflow-hidden rounded-[3px] transition-colors duration-300"
              style={{
                left: '3.11%',
                top: '3.46%',
                width: '79.70%',
                height: '53.98%',
                backgroundColor: isDark ? '#201815' : '#FFFBF3',
                color: isDark ? '#F7EDE2' : '#2B211E',
                boxShadow: isDark
                  ? 'inset 0 0 18px rgba(240, 178, 102, 0.14)'
                  : 'inset 0 0 10px rgba(120, 74, 44, 0.08)',
              }}
            >
              {/* Diegetic Screen Content */}
              <div className="relative z-10 flex h-full w-full flex-col justify-between p-[5.5%] text-left">
                {/* Screen top bar */}
                <div
                  className="flex items-center justify-between border-b pb-[3%]"
                  style={{
                    borderColor: isDark
                      ? 'rgba(232, 157, 84, 0.2)'
                      : 'rgba(140, 90, 67, 0.2)',
                  }}
                >
                  <div className="flex items-center gap-[4px]">
                    <span className="h-[6px] w-[6px] rounded-full bg-[#D4744A]" />
                    <span className="h-[6px] w-[6px] rounded-full bg-[#DDA148]" />
                    <span className="h-[6px] w-[6px] rounded-full bg-[#7A9462]" />
                  </div>
                  <div
                    className="font-mono-tech flex items-center gap-[5px] text-[clamp(8px,0.68vw,11px)] tracking-[0.04em]"
                    style={{ color: isDark ? '#C8B4A0' : '#7B6054' }}
                  >
                    <span>{clock || '14:30'}</span>
                    <span>·</span>
                    <span>{isDark ? 'NUIT' : 'JOUR'}</span>
                  </div>
                </div>

                {/* Live responsive screen body: shows hovered object details or portfolio intro */}
                <div className="flex flex-1 flex-col justify-center overflow-hidden py-[3%]">
                  <AnimatePresence mode="wait">
                    {displayedScreen ? (
                      <motion.div
                        key={`${displayedScreen.id}-${noteVersion}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col"
                      >
                        <span
                          className="font-mono-tech text-[clamp(8px,0.65vw,10.5px)] font-semibold uppercase tracking-[0.12em]"
                          style={{ color: isDark ? '#E89D54' : '#C96843' }}
                        >
                          {displayedScreen.label}
                        </span>
                        <span className="font-display mt-[2%] text-[clamp(13px,1.45vw,23px)] font-bold leading-[1.1] tracking-tight">
                          {displayedScreen.screenHeading}
                        </span>
                        <span
                          className="mt-[2.5%] line-clamp-2 text-[clamp(9px,0.78vw,12.5px)] leading-[1.35]"
                          style={{ color: isDark ? '#C8B4A0' : '#614B42' }}
                        >
                          {displayedScreen.screenMessage}
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col"
                      >
                        <span
                          className="font-mono-tech text-[clamp(8px,0.65vw,10.5px)] font-semibold uppercase tracking-[0.12em]"
                          style={{ color: isDark ? '#E89D54' : '#C96843' }}
                        >
                          Portfolio interactif
                        </span>
                        <span className="font-display mt-[2%] text-[clamp(14px,1.55vw,25px)] font-bold leading-[1.08] tracking-tight">
                          Développeur · Analyste
                        </span>
                        <span
                          className="mt-[2.5%] line-clamp-2 text-[clamp(9px,0.78vw,12.5px)] leading-[1.35]"
                          style={{ color: isDark ? '#C8B4A0' : '#614B42' }}
                        >
                          Cliquez un objet du bureau pour explorer les projets,
                          le parcours ou régler la lumière.
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Screen footer prompt */}
                <div
                  className="flex items-center justify-between border-t pt-[2.5%] font-mono-tech text-[clamp(8px,0.66vw,10.5px)]"
                  style={{
                    borderColor: isDark
                      ? 'rgba(232, 157, 84, 0.18)'
                      : 'rgba(140, 90, 67, 0.18)',
                    color: isDark ? '#A89280' : '#7B6054',
                  }}
                >
                  <span className="truncate">
                    {displayedScreen
                      ? displayedScreen.screenActionHint
                      : `${PROJECTS.length} ${PROJECTS.length > 1 ? 'projets' : 'projet'} · ${currentTrack.label}`}
                  </span>
                  <span
                    className="animate-screen-cursor inline-block h-[9px] w-[5px] shrink-0 rounded-[1px]"
                    style={{ backgroundColor: isDark ? '#E89D54' : '#C96843' }}
                  />
                </div>
              </div>

              {/* Signature diagonal sunlit glass sheen echoing the reference monitor */}
              <div
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background: isDark
                    ? 'linear-gradient(124deg, transparent 54%, rgba(255, 224, 178, 0.05) 54.4%, rgba(255, 224, 178, 0.015) 100%)'
                    : 'linear-gradient(124deg, transparent 52%, rgba(255, 240, 206, 0.24) 52.4%, rgba(255, 240, 206, 0.08) 100%)',
                }}
              />
            </div>
          </button>
        </div>

        {/* ====================================================================
            FOREGROUND DESK PROPS: Plant (P), Open Book (2), Mug (C),
            Smartphone (4), Stacked Notebooks (3)
           ==================================================================== */}

        {/* Potted Terracotta Plant — far left (P) */}
        <div
          style={{
            ...parallaxStyle(0.32),
            left: '3.6%',
            top: '35.8%',
            height: '46.8%',
            aspectRatio: '344 / 523',
          }}
          className="pointer-events-none absolute z-[27] will-change-transform"
        >
          <button
            type="button"
            aria-label="Plante en pot terre cuite — Faire frémir le feuillage"
            onMouseEnter={() => handleHotspotEnter('plant')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('plant')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('plant')}
            onBlur={() => setHoveredId(null)}
            onClick={handleShakePlant}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'plant'
            )}`}
          >
            <motion.div
              key={plantPulseKey}
              initial={plantPulseKey > 0 ? { rotate: 0 } : false}
              animate={
                plantPulseKey > 0
                  ? { rotate: [0, -4.2, 3.6, -2.0, 1.0, 0] }
                  : { rotate: 0 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '50% 82%' }}
              className="h-full w-full"
            >
              <img
                src={GOLDEN_ASSET('plant.png')}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="animate-leaf-painted pointer-events-none h-full w-full object-contain transition-[filter] duration-300"
                style={{
                  transformOrigin: '50% 78%',
                  filter: spriteMoodFilter('outside', hoveredId === 'plant'),
                }}
              />
            </motion.div>

            {/* Warm botanical leaf burst particles on click */}
            {plantPulseKey > 0 && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {LEAF_PARTICLES.map((leaf) => (
                  <motion.span
                    key={`${plantPulseKey}-${leaf.id}`}
                    initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.65, rotate: 0 }}
                    animate={{
                      opacity: [0.95, 0.85, 0],
                      x: leaf.dx,
                      y: leaf.dy,
                      scale: [0.65, 1.05, 0.7],
                      rotate: leaf.rot,
                    }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      left: `${leaf.startX}%`,
                      top: `${leaf.startY}%`,
                      backgroundColor: leaf.color,
                    }}
                    className="absolute h-2.5 w-3.5 rounded-full"
                  />
                ))}
              </div>
            )}
          </button>
        </div>

        {/* Open Book — front-left desk -> À propos (2) */}
        <div
          style={{
            ...parallaxStyle(0.36),
            left: '16.6%',
            top: '66.4%',
            height: '16.8%',
            aspectRatio: '426 / 246',
          }}
          className="pointer-events-none absolute z-[30] will-change-transform"
        >
          <button
            type="button"
            aria-label="Livre ouvert — Ouvrir la page À propos"
            onMouseEnter={() => handleHotspotEnter('notepad')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('notepad')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('notepad')}
            onBlur={() => setHoveredId(null)}
            onClick={(e) => {
              resetMugStreak();
              soundEngine.playPaperTurn();
              onNavigate({ view: 'about' }, getButtonOrigin(e));
            }}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'notepad'
            )}`}
          >
            <img
              src={GOLDEN_ASSET('book.png')}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none h-full w-full object-contain transition-[filter] duration-300"
              style={{
                filter: spriteMoodFilter('core', hoveredId === 'notepad'),
              }}
            />

            {/* Delicate diegetic printed lines on the sunlit spread pages */}
            <svg
              viewBox="0 0 220 126"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              style={{ opacity: isDark ? 0.45 : 0.65 }}
            >
              {/* Left page micro-header & editorial lines */}
              <g fill={isDark ? '#6D4B3A' : '#8C624A'}>
                <rect x="40" y="34" width="38" height="3" rx="1.5" opacity="0.7" />
                <rect x="38" y="45" width="48" height="2" rx="1" opacity="0.42" />
                <rect x="37" y="52" width="44" height="2" rx="1" opacity="0.42" />
                <rect x="36" y="59" width="47" height="2" rx="1" opacity="0.42" />
                <rect x="35" y="66" width="36" height="2" rx="1" opacity="0.38" />
                <rect x="34" y="77" width="46" height="2" rx="1" opacity="0.34" />
                <rect x="33" y="84" width="40" height="2" rx="1" opacity="0.34" />
              </g>
              {/* Right page micro-blocks */}
              <g fill={isDark ? '#6D4B3A' : '#8C624A'}>
                <rect x="128" y="34" width="42" height="3" rx="1.5" fill="#C96843" opacity="0.72" />
                <rect x="128" y="45" width="48" height="2" rx="1" opacity="0.4" />
                <rect x="129" y="52" width="44" height="2" rx="1" opacity="0.4" />
                <rect x="130" y="59" width="39" height="2" rx="1" opacity="0.36" />
                <rect x="131" y="71" width="45" height="2" rx="1" opacity="0.36" />
                <rect x="132" y="78" width="42" height="2" rx="1" opacity="0.34" />
              </g>
            </svg>
          </button>
        </div>

        {/* Ceramic Mug on Saucer — center-left */}
        <div
          style={{
            ...parallaxStyle(0.34),
            left: '33.8%',
            top: '67.4%',
            height: '12.6%',
            aspectRatio: '280 / 184',
          }}
          className="pointer-events-none absolute z-[28] will-change-transform"
        >
          {/* Wispy warm translucent steam rising above the ceramic rim */}
          <svg
            viewBox="0 0 120 90"
            aria-hidden="true"
            className="pointer-events-none absolute -top-[72%] left-[12%] h-[78%] w-[72%] overflow-visible"
          >
            <g
              fill="none"
              stroke={isDark ? '#F8D8AC' : '#FFF7E8'}
              strokeLinecap="round"
              opacity={hoveredId === 'mug' ? 0.85 : 0.6}
            >
              <path
                d="M36 74 C29 56, 44 40, 36 22"
                strokeWidth="2.4"
                className="animate-steam-1"
              />
              <path
                d="M56 76 C63 54, 48 38, 57 16"
                strokeWidth="2.8"
                className="animate-steam-2"
              />
              <path
                d="M74 74 C68 58, 82 42, 74 26"
                strokeWidth="2.1"
                className="animate-steam-3"
              />
            </g>
          </svg>

          <button
            type="button"
            aria-label="Tasse de café chaud — Tinter la tasse"
            onMouseEnter={() => handleHotspotEnter('mug')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('mug')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('mug')}
            onBlur={() => setHoveredId(null)}
            onClick={handleClinkMug}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'mug'
            )}`}
          >
            <motion.div
              key={mugClinkKey}
              initial={mugClinkKey > 0 ? { y: 0, rotate: 0 } : false}
              animate={
                mugClinkKey > 0
                  ? mugStrongShake
                    ? {
                        y: [0, -8, 1, -4, 0],
                        rotate: [0, -7, 6.5, -4.5, 2.5, 0],
                      }
                    : { y: [0, -5, 0], rotate: [0, -3.5, 2.5, 0] }
                  : { y: 0, rotate: 0 }
              }
              transition={{
                duration: mugStrongShake ? 0.52 : 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full"
            >
              <img
                src={GOLDEN_ASSET('mug.png')}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none h-full w-full object-contain transition-[filter] duration-300"
                style={{
                  filter: spriteMoodFilter('core', hoveredId === 'mug'),
                }}
              />
            </motion.div>
          </button>
        </div>

        {/* Flat-Lying Terracotta Smartphone — foreground center directly on wooden desk -> Contact */}
        <div
          style={{
            ...parallaxStyle(0.38),
            left: '45.6%',
            top: '78.4%',
            width: '10.6%',
            height: '5.4%',
          }}
          className="pointer-events-none absolute z-[31] flex items-center justify-center will-change-transform"
        >
          <button
            type="button"
            aria-label="Smartphone — Ouvrir la fenêtre de contact"
            onMouseEnter={() => handleHotspotEnter('openbook')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('openbook')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('openbook')}
            onBlur={() => setHoveredId(null)}
            onClick={() => {
              resetMugStreak();
              soundEngine.playClick();
              onOpenContact();
            }}
            className={`pointer-events-auto relative flex h-full w-full items-center justify-center cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'openbook'
            )}`}
          >
            <motion.div
              animate={
                hoveredId === 'openbook'
                  ? { y: -2, scale: 1.03 }
                  : { y: 0, scale: 1 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full items-center justify-center"
            >
              <img
                src={GOLDEN_ASSET('smartphone-flat.png')}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none h-auto w-full object-contain transition-[filter] duration-300"
                style={{
                  filter: spriteMoodFilter('core', hoveredId === 'openbook'),
                }}
              />
            </motion.div>
          </button>
        </div>

        {/* Stacked Hardcover Notebooks — far right desk -> CV & Liens */}
        <div
          style={{
            ...parallaxStyle(0.34),
            left: '83.8%',
            top: '71.8%',
            height: '10.6%',
            aspectRatio: '355 / 181',
          }}
          className="pointer-events-none absolute z-[29] will-change-transform"
        >
          <button
            type="button"
            aria-label="Pile de carnets — Ouvrir le CV et les liens"
            onMouseEnter={() => handleHotspotEnter('binders')}
            onMouseLeave={handleHotspotLeave}
            onMouseDown={() => setPressedId('binders')}
            onMouseUp={() => setPressedId(null)}
            onFocus={() => setHoveredId('binders')}
            onBlur={() => setHoveredId(null)}
            onClick={() => {
              resetMugStreak();
              soundEngine.playPaperTurn();
              onOpenCv();
            }}
            className={`pointer-events-auto relative h-full w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${getLayerMicroClass(
              'binders'
            )}`}
          >
            <motion.img
              src={GOLDEN_ASSET('books-stack.png')}
              alt=""
              aria-hidden="true"
              draggable={false}
              animate={
                hoveredId === 'binders'
                  ? { y: -4, x: -3 }
                  : { y: 0, x: 0 }
              }
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="pointer-events-none h-full w-full object-contain transition-[filter] duration-300"
              style={{
                filter: spriteMoodFilter('outside', hoveredId === 'binders'),
              }}
            />
          </button>
        </div>

        {/* ====================================================================
            LAYER 4B: ATMOSPHERIC VOLUMETRIC LAMP CONE OVERLAY (z-[36])
            Cast down-right from the articulated lamp over the book, mug & phone
           ==================================================================== */}
        <svg
          viewBox="0 0 1376 768"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[36] h-full w-full transition-opacity duration-300"
          style={{
            opacity: lampOn ? 1 : 0,
            mixBlendMode: isDark ? 'screen' : 'soft-light',
          }}
        >
          <defs>
            <linearGradient id="amberLampCone" x1="25%" y1="0%" x2="65%" y2="100%">
              <stop
                offset="0%"
                stopColor="#FFF0C2"
                stopOpacity={isDark ? 0.54 : 0.28}
              />
              <stop
                offset="42%"
                stopColor="#F5B461"
                stopOpacity={isDark ? 0.26 : 0.12}
              />
              <stop offset="100%" stopColor="#D97A3C" stopOpacity="0" />
            </linearGradient>
            <filter id="lampConeSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          <polygon
            points="468,404 522,368 820,645 256,645"
            fill="url(#amberLampCone)"
            filter="url(#lampConeSoftBlur)"
          />
        </svg>
      </div>
    </section>
  );
}
