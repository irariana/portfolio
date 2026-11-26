import { motion } from 'motion/react';
import type { ThemeMode } from '../types';

interface WallClockProps {
  now: Date;
  theme: ThemeMode;
  autoTheme: boolean;
  hovered: boolean;
  chimeKey: number;
}

/**
 * Ligne-claire analog wall clock styled to match the gouache desk illustration.
 * Rendered with a subtle 3/4 wall-plane perspective tilt and real-time hands.
 */
export function WallClock({
  now,
  theme,
  autoTheme,
  hovered,
  chimeKey,
}: WallClockProps) {
  const isDark = theme === 'dark';

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  const isLocalDay = hours >= 7 && hours < 19;

  // Gouache / ligne-claire palette harmonized with the painted back wall & sunlit desk
  const colors = isDark
    ? {
        ink: '#142038',
        rimSide: '#2C436C',
        rimFront: '#46669B',
        rimHighlight: '#85AFE8',
        face: '#1C2C4A',
        faceShade: '#131F38',
        tickMajor: '#F2EAD9',
        tickMinor: '#84A0CC',
        handHour: '#F5EFE2',
        handMinute: '#DCE7FA',
        handSecond: '#F08A78',
        phaseFill: isLocalDay ? '#F6D88C' : '#F9E8B2',
        wallShadow: 'rgba(5, 10, 22, 0.56)',
        contactShadow: 'rgba(4, 8, 18, 0.72)',
        autoDot: autoTheme ? '#4BC7BF' : '#F08A78',
      }
    : {
        ink: '#243554',
        rimSide: '#649BD6',
        rimFront: '#F8DFAA',
        rimHighlight: '#FFF6DC',
        face: '#FFF9EA',
        faceShade: '#F4E5C6',
        tickMajor: '#243554',
        tickMinor: '#6C80A1',
        handHour: '#243554',
        handMinute: '#34496D',
        handSecond: '#E46B58',
        phaseFill: isLocalDay ? '#F2BE54' : '#5889C4',
        wallShadow: 'rgba(32, 48, 78, 0.24)',
        contactShadow: 'rgba(32, 48, 78, 0.34)',
        autoDot: autoTheme ? '#2B9691' : '#E46B58',
      };

  const ticks = Array.from({ length: 12 }, (_, i) => {
    const angleDeg = i * 30;
    const isMajor = i % 3 === 0;
    return { i, angleDeg, isMajor };
  });

  return (
    <motion.div
      key={chimeKey}
      initial={chimeKey > 0 ? { rotate: 0 } : false}
      animate={
        chimeKey > 0
          ? { rotate: [0, -3.5, 3, -1.6, 0.8, 0] }
          : hovered
            ? { y: -2, scale: 1.03 }
            : { y: 0, scale: 1 }
      }
      transition={{
        duration: chimeKey > 0 ? 0.52 : 0.24,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformOrigin: '50% 10%' }}
      className="relative h-full w-full"
    >
      {/* Wall-plane 3/4 perspective transform matching the receding blue back wall */}
      <svg
        viewBox="0 0 180 184"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
        style={{
          transform: 'perspective(620px) rotateY(-18deg) skewY(11deg)',
          transformOrigin: 'center center',
        }}
      >
        <defs>
          <linearGradient id="clockFaceGrad" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor={colors.face} />
            <stop offset="72%" stopColor={colors.face} />
            <stop offset="100%" stopColor={colors.faceShade} />
          </linearGradient>
          <linearGradient id="clockRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.rimHighlight} />
            <stop offset="52%" stopColor={colors.rimFront} />
            <stop offset="100%" stopColor={colors.rimSide} />
          </linearGradient>
          <filter id="clockWallBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          {/* Subtle inner glass glint */}
          <clipPath id="clockDialClip">
            <circle cx="88" cy="92" r="64" />
          </clipPath>
        </defs>

        {/* Small mounting nail shadow at 12 o'clock */}
        <circle cx="88" cy="14" r="3.2" fill={colors.ink} opacity="0.55" />

        {/* Soft directional cast shadow angled down-left away from upper-right window */}
        <ellipse
          cx="73"
          cy="108"
          rx="74"
          ry="71"
          fill={colors.wallShadow}
          filter="url(#clockWallBlur)"
        />

        {/* Tight contact occlusion behind the clock barrel */}
        <ellipse
          cx="84"
          cy="97"
          rx="72"
          ry="71"
          fill={colors.contactShadow}
        />

        {/* 3D cylindrical wooden/ceramic outer barrel (visible thickness toward right) */}
        <circle
          cx="96"
          cy="94"
          r="74"
          fill={colors.rimSide}
          stroke={colors.ink}
          strokeWidth="3.2"
        />

        {/* Outer front bezel ring */}
        <circle
          cx="88"
          cy="92"
          r="74"
          fill="url(#clockRimGrad)"
          stroke={colors.ink}
          strokeWidth="3.2"
        />

        {/* Inner coral-tinted decorative groove matching the pot & laptop highlights */}
        <circle
          cx="88"
          cy="92"
          r="66.5"
          fill="none"
          stroke={isDark ? '#6D8EC4' : '#E46B58'}
          strokeWidth="1.6"
          opacity={isDark ? 0.45 : 0.55}
        />

        {/* Warm cream / moonlit clock face */}
        <circle
          cx="88"
          cy="92"
          r="64"
          fill="url(#clockFaceGrad)"
          stroke={colors.ink}
          strokeWidth="2.6"
        />

        {/* Subtle sunlit diagonal sheen across the clock glass */}
        <g clipPath="url(#clockDialClip)">
          <polygon
            points="44,18 92,18 52,166 16,166"
            fill="#FFFFFF"
            opacity={isDark ? 0.06 : 0.28}
          />
          <polygon
            points="106,18 124,18 82,166 66,166"
            fill="#FFFFFF"
            opacity={isDark ? 0.04 : 0.16}
          />
        </g>

        {/* 12 crisp hour indices */}
        {ticks.map(({ i, angleDeg, isMajor }) => (
          <g key={i} transform={`rotate(${angleDeg} 88 92)`}>
            {isMajor ? (
              <line
                x1="88"
                y1="35"
                x2="88"
                y2="46"
                stroke={colors.tickMajor}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            ) : (
              <circle
                cx="88"
                cy="39.5"
                r="2.1"
                fill={colors.tickMinor}
              />
            )}
          </g>
        ))}

        {/* Small diegetic Day/Night window aperture at 6 o'clock */}
        <g transform="translate(88 126)">
          <rect
            x="-12"
            y="-8"
            width="24"
            height="16"
            rx="8"
            fill={isDark ? '#111B31' : '#EAF2FC'}
            stroke={colors.ink}
            strokeWidth="1.7"
          />
          {isLocalDay ? (
            <circle cx="0" cy="0" r="4.2" fill={colors.phaseFill} />
          ) : (
            <path
              d="M1.2 -4.2 A4.3 4.3 0 1 0 4.6 2.1 A3.3 3.3 0 1 1 1.2 -4.2 Z"
              fill={colors.phaseFill}
            />
          )}
        </g>

        {/* Tiny auto-sync indicator jewel right beneath 12 o'clock */}
        <circle
          cx="88"
          cy="55"
          r="2.8"
          fill={colors.autoDot}
          stroke={colors.ink}
          strokeWidth="1.1"
        />

        {/* HOUR HAND */}
        <g transform={`rotate(${hourAngle} 88 92)`}>
          <line
            x1="88"
            y1="97"
            x2="88"
            y2="58"
            stroke={colors.handHour}
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        </g>

        {/* MINUTE HAND */}
        <g transform={`rotate(${minuteAngle} 88 92)`}>
          <line
            x1="88"
            y1="100"
            x2="88"
            y2="44"
            stroke={colors.handMinute}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </g>

        {/* SECOND HAND (signature coral ligne-claire accent) */}
        <g transform={`rotate(${secondAngle} 88 92)`}>
          <line
            x1="88"
            y1="106"
            x2="88"
            y2="41"
            stroke={colors.handSecond}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="88" cy="105" r="2.6" fill={colors.handSecond} />
        </g>

        {/* Central brass-coral pin cap */}
        <circle
          cx="88"
          cy="92"
          r="5"
          fill={colors.handSecond}
          stroke={colors.ink}
          strokeWidth="2"
        />
        <circle cx="87.2" cy="91.2" r="1.4" fill="#FFF7E4" />
      </svg>
    </motion.div>
  );
}
