import { AnimatePresence, motion } from 'motion/react';
import type { ThemeMode } from '../types';

interface FlipClockProps {
  now: Date;
  theme: ThemeMode;
  autoTheme: boolean;
  hovered: boolean;
  chimeKey: number;
}

/**
 * Front-elevation retro split-flap desk alarm clock crafted in the exact
 * lineless flat-vector golden-hour aesthetic (zero black outlines; sunlit
 * terracotta, warm ivory bezel, matte espresso faceplate, and live HH | MM
 * animated mechanical flip cards).
 */
export function FlipClock({
  now,
  theme,
  autoTheme,
  hovered,
  chimeKey,
}: FlipClockProps) {
  const isDark = theme === 'dark';

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const isLocalDay = hours >= 7 && hours < 19;

  // Harmonized lineless terracotta / apricot / espresso palette
  const c = isDark
    ? {
        shellHighlight: '#D98E62',
        shellBody: '#A8573B',
        shellShadow: '#6E3624',
        baseFoot: '#482419',
        trimLight: '#DFC7AE',
        trimShade: '#9C7F69',
        faceBg: '#221814',
        faceRecess: '#160F0D',
        cardTop: '#33251F',
        cardBottom: '#281D18',
        hingePin: '#9E826C',
        digit: '#FFF0D6',
        needle: '#E89D54',
        scaleTick: '#C6A98F',
        autoDot: autoTheme ? '#8BA575' : '#E89D54',
        phaseFill: isLocalDay ? '#F3C774' : '#E8B872',
        glassSheen: 'rgba(255, 224, 178, 0.11)',
      }
    : {
        shellHighlight: '#F5BA86',
        shellBody: '#D37A50',
        shellShadow: '#A65635',
        baseFoot: '#6F3B27',
        trimLight: '#FFF3DF',
        trimShade: '#DFC2A0',
        faceBg: '#3E2C24',
        faceRecess: '#2A1D18',
        cardTop: '#513B31',
        cardBottom: '#422F26',
        hingePin: '#D4B799',
        digit: '#FFF6E6',
        needle: '#E57F4C',
        scaleTick: '#DFC7AE',
        autoDot: autoTheme ? '#7B9962' : '#DF7A4B',
        phaseFill: isLocalDay ? '#F4C668' : '#D9A066',
        glassSheen: 'rgba(255, 248, 232, 0.24)',
      };

  return (
    <motion.div
      key={chimeKey}
      initial={chimeKey > 0 ? { y: 0, rotate: 0 } : false}
      animate={
        chimeKey > 0
          ? { y: [0, -4, 0], rotate: [0, -2, 1.8, -0.8, 0] }
          : hovered
            ? { y: -3, scale: 1.03 }
            : { y: 0, scale: 1 }
      }
      transition={{
        duration: chimeKey > 0 ? 0.42 : 0.22,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformOrigin: '50% 92%' }}
      className="relative h-full w-full"
    >
      <svg
        viewBox="0 0 260 126"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="goldenClockShell" x1="15%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor={c.shellHighlight} />
            <stop offset="32%" stopColor={c.shellBody} />
            <stop offset="100%" stopColor={c.shellShadow} />
          </linearGradient>

          <linearGradient id="goldenClockTrim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c.trimLight} />
            <stop offset="65%" stopColor={c.trimLight} />
            <stop offset="100%" stopColor={c.trimShade} />
          </linearGradient>

          <radialGradient id="goldenClockNightGlow" cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#F5B86E" stopOpacity={isDark ? 0.24 : 0} />
            <stop offset="100%" stopColor="#F5B86E" stopOpacity="0" />
          </radialGradient>

          <clipPath id="goldenClockFaceClip">
            <rect x="22" y="25" width="216" height="78" rx="9" />
          </clipPath>
        </defs>

        {/* Subtle recessed pedestal foot sitting flat on the windowsill */}
        <rect x="34" y="110" width="192" height="12" rx="5" fill={c.baseFoot} />

        {/* Molded retro terracotta body (lineless soft geometry) */}
        <path
          d="M16,28 Q16,10 36,10 L224,10 Q244,10 244,28 L248,96 Q248,113 230,113 L30,113 Q12,113 12,96 Z"
          fill="url(#goldenClockShell)"
        />

        {/* Sunlit upper crown plane catching golden window rim light */}
        <path
          d="M36,10 L224,10 Q237,10 241,19 L19,19 Q23,10 36,10 Z"
          fill={c.shellHighlight}
          opacity="0.72"
        />

        {/* Right shaded side facet for subtle warm volume */}
        <path
          d="M234,12 Q243,16 244,28 L248,96 Q248,111 232,113 L218,113 Q232,110 232,96 L232,26 Q232,16 226,11 Z"
          fill={c.shellShadow}
          opacity="0.58"
        />

        {/* Warm ivory front bezel trim */}
        <rect
          x="17"
          y="20"
          width="226"
          height="88"
          rx="12"
          fill="url(#goldenClockTrim)"
        />

        {/* Matte dark espresso recessed dial faceplate */}
        <rect
          x="22"
          y="25"
          width="216"
          height="78"
          rx="9"
          fill={c.faceBg}
        />

        <g clipPath="url(#goldenClockFaceClip)">
          {/* Warm amber internal glow in Amber Night mode */}
          {isDark && (
            <ellipse
              cx="130"
              cy="64"
              rx="104"
              ry="42"
              fill="url(#goldenClockNightGlow)"
            />
          )}

          {/* LEFT WINDOW: Day/Night icon & Auto/Manual sync jewel */}
          <rect x="31" y="34" width="24" height="60" rx="5" fill={c.faceRecess} />
          <g transform="translate(43 51)">
            {isLocalDay ? (
              <circle cx="0" cy="0" r="5" fill={c.phaseFill} />
            ) : (
              <path
                d="M1.5 -5 A5 5 0 1 0 5.4 2.5 A3.9 3.9 0 1 1 1.5 -5 Z"
                fill={c.phaseFill}
              />
            )}
          </g>
          <circle cx="43" cy="77" r="4" fill={c.autoDot} />

          {/* CENTER SPLIT-FLAP HOUSING */}
          <rect x="63" y="31" width="128" height="66" rx="6" fill={c.faceRecess} />

          {/* HOURS TILE (HH) */}
          <g transform="translate(68 35)">
            <rect x="0" y="0" width="56" height="28" rx="3.5" fill={c.cardTop} />
            <rect x="0" y="30" width="56" height="28" rx="3.5" fill={c.cardBottom} />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.g
                key={hh}
                initial={{ opacity: 0.4, scaleY: 0.72 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0, scaleY: 0.72 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '28px 29px' }}
              >
                <text
                  x="28"
                  y="41.5"
                  textAnchor="middle"
                  fill={c.digit}
                  fontSize="35"
                  fontWeight="700"
                  letterSpacing="-1"
                  className="font-mono-tech"
                >
                  {hh}
                </text>
              </motion.g>
            </AnimatePresence>
            <line x1="0" y1="29" x2="56" y2="29" stroke={c.faceRecess} strokeWidth="2" />
            <rect x="0" y="26" width="2.8" height="6" rx="1" fill={c.hingePin} />
            <rect x="53.2" y="26" width="2.8" height="6" rx="1" fill={c.hingePin} />
          </g>

          {/* MINUTES TILE (MM) */}
          <g transform="translate(130 35)">
            <rect x="0" y="0" width="56" height="28" rx="3.5" fill={c.cardTop} />
            <rect x="0" y="30" width="56" height="28" rx="3.5" fill={c.cardBottom} />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.g
                key={mm}
                initial={{ opacity: 0.35, scaleY: 0.62 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0, scaleY: 0.62 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '28px 29px' }}
              >
                <text
                  x="28"
                  y="41.5"
                  textAnchor="middle"
                  fill={c.digit}
                  fontSize="35"
                  fontWeight="700"
                  letterSpacing="-1"
                  className="font-mono-tech"
                >
                  {mm}
                </text>
              </motion.g>
            </AnimatePresence>
            <line x1="0" y1="29" x2="56" y2="29" stroke={c.faceRecess} strokeWidth="2" />
            <rect x="0" y="26" width="2.8" height="6" rx="1" fill={c.hingePin} />
            <rect x="53.2" y="26" width="2.8" height="6" rx="1" fill={c.hingePin} />
          </g>

          {/* RIGHT VERTICAL ALARM WHEEL */}
          <g transform="translate(199 34)">
            <rect x="0" y="0" width="29" height="60" rx="5" fill={c.faceRecess} />
            {[8, 15, 22, 29, 36, 43, 50].map((ty, idx) => (
              <line
                key={ty}
                x1="5"
                y1={ty}
                x2={idx % 2 === 0 ? 13 : 10}
                y2={ty}
                stroke={c.scaleTick}
                strokeWidth={idx % 2 === 0 ? '1.5' : '1'}
                strokeLinecap="round"
              />
            ))}
            <text x="21" y="13" textAnchor="middle" fill={c.scaleTick} fontSize="8" className="font-mono-tech">7</text>
            <text x="21" y="28" textAnchor="middle" fill={c.scaleTick} fontSize="8" className="font-mono-tech">6</text>
            <text x="21" y="43" textAnchor="middle" fill={c.scaleTick} fontSize="8" className="font-mono-tech">5</text>
            <text x="21" y="56" textAnchor="middle" fill={c.scaleTick} fontSize="8" className="font-mono-tech">4</text>
            <rect x="2" y="27.5" width="13" height="3.2" rx="1.5" fill={c.needle} />
          </g>

          {/* Diagonal golden-hour glass sheen matching the monitor's reflection angle */}
          <polygon points="140,22 242,22 184,106 96,106" fill={c.glassSheen} />
        </g>
      </svg>
    </motion.div>
  );
}
