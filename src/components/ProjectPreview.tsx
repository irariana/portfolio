import { motion } from 'motion/react';
import type { PreviewVariant } from '../types';

interface ProjectPreviewProps {
  variant: PreviewVariant;
  hovered: boolean;
}

export function ProjectPreview({ variant, hovered }: ProjectPreviewProps) {
  switch (variant) {
    case 'fuel-analytics': {
      const stations = [
        { name: 'Station Nord', fuel: 'Gazole', price: '1,66 €/L', delta: '-0,06' },
        { name: 'Relais Centre', fuel: 'SP95-E10', price: '1,73 €/L', delta: '-0,03' },
        { name: 'Aire Sud', fuel: 'SP98', price: '1,84 €/L', delta: '+0,04' },
      ];

      return (
        <div className="relative flex h-full w-full flex-col justify-between gap-4 p-5 sm:p-6">
          {/* Header figures */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono-tech text-[11px] tabular-nums text-[var(--ink-muted)]">
            <span>Prix carburants · Courbes & stations</span>
            <span className="text-[var(--accent-coral)]">Gazole 1,66 €/L</span>
          </div>

          {/* Comparative fuel price curves + interactive station pins */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-12 items-center">
            <div className="sm:col-span-7 flex h-full min-h-[140px] flex-col justify-between">
              <svg
                viewBox="0 0 320 132"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Horizontal reference rules */}
                <line x1="8" y1="24" x2="312" y2="24" stroke="var(--border-soft)" strokeWidth="1" />
                <line x1="8" y1="60" x2="312" y2="60" stroke="var(--border-soft)" strokeWidth="1" />
                <line x1="8" y1="96" x2="312" y2="96" stroke="var(--border-soft)" strokeWidth="1" />
                <line
                  x1="8"
                  y1="120"
                  x2="312"
                  y2="120"
                  stroke="var(--border-ink)"
                  strokeWidth="1.2"
                  strokeOpacity="0.35"
                />

                {/* SP98 upper curve */}
                <motion.path
                  animate={{
                    d: hovered
                      ? 'M12 48 C64 42, 118 32, 172 38 C224 44, 268 26, 308 22'
                      : 'M12 46 C64 44, 118 38, 172 42 C224 46, 268 34, 308 30',
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  fill="none"
                  stroke="var(--accent-coral)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* SP95-E10 middle curve */}
                <motion.path
                  animate={{
                    d: hovered
                      ? 'M12 72 C64 68, 120 58, 174 62 C226 66, 268 50, 308 46'
                      : 'M12 72 C64 70, 120 64, 174 66 C226 70, 268 58, 308 54',
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  fill="none"
                  stroke="var(--accent-blue)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Gazole lower curve */}
                <motion.path
                  animate={{
                    d: hovered
                      ? 'M12 96 C66 94, 122 86, 176 90 C228 94, 270 76, 308 72'
                      : 'M12 96 C66 94, 122 90, 176 92 C228 94, 270 84, 308 82',
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  fill="none"
                  stroke="var(--accent-teal)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Highlight terminal points */}
                <motion.circle
                  cx="308"
                  animate={{ cy: hovered ? 22 : 30 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  r="4"
                  fill="var(--accent-coral)"
                />
                <motion.circle
                  cx="308"
                  animate={{ cy: hovered ? 46 : 54 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  r="4"
                  fill="var(--accent-blue)"
                />
                <motion.circle
                  cx="308"
                  animate={{ cy: hovered ? 72 : 82 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  r="4.5"
                  fill="var(--accent-teal)"
                />
              </svg>

              <div className="mt-1 flex items-center gap-4 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-3 rounded-xs bg-[var(--accent-coral)]" />
                  SP98
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-3 rounded-xs bg-[var(--accent-blue)]" />
                  E10
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-3 rounded-xs bg-[var(--accent-teal)]" />
                  Gazole
                </span>
              </div>
            </div>

            {/* Station comparison list */}
            <div className="sm:col-span-5 flex flex-col justify-center divide-y divide-[var(--border-soft)] border-t border-[var(--border-soft)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              {stations.map((station, idx) => (
                <motion.div
                  key={station.name}
                  animate={{ x: hovered ? (idx === 0 ? 4 : 1) : 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className="flex items-baseline justify-between gap-2 py-2 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[var(--ink-primary)]">
                      {station.name}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      {station.fuel}
                    </p>
                  </div>
                  <div className="shrink-0 text-right font-mono-tech tabular-nums">
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {station.price}
                    </p>
                    <p
                      className={`text-[10px] ${
                        station.delta.startsWith('-')
                          ? 'text-[var(--accent-teal)]'
                          : 'text-[var(--accent-coral)]'
                      }`}
                    >
                      {station.delta} €
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'analytics-flow': {
      const bars = [
        { h: 38, hoverH: 62, color: 'var(--accent-blue)' },
        { h: 52, hoverH: 48, color: 'var(--accent-blue)' },
        { h: 44, hoverH: 76, color: 'var(--accent-teal)' },
        { h: 68, hoverH: 88, color: 'var(--accent-blue)' },
        { h: 56, hoverH: 70, color: 'var(--accent-coral)' },
        { h: 78, hoverH: 94, color: 'var(--accent-blue)' },
        { h: 62, hoverH: 82, color: 'var(--accent-teal)' },
        { h: 86, hoverH: 98, color: 'var(--accent-blue)' },
      ];

      return (
        <div className="relative flex h-full w-full flex-col justify-between p-5">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
            <span>Série horaire · Flux agrégés</span>
            <span>Δ +14,2 %</span>
          </div>

          <div className="relative mt-4 flex flex-1 items-end gap-2.5 pt-4">
            {/* Subtle horizontal paper grid lines */}
            <div className="pointer-events-none absolute inset-x-0 top-4 bottom-0 flex flex-col justify-between">
              <div className="h-px w-full bg-[var(--border-soft)]/70" />
              <div className="h-px w-full bg-[var(--border-soft)]/70" />
              <div className="h-px w-full bg-[var(--border-soft)]/70" />
              <div className="h-px w-full bg-[var(--border-ink)]/35" />
            </div>

            {bars.map((bar, idx) => (
              <div
                key={idx}
                className="relative z-10 flex h-full flex-1 items-end"
              >
                <motion.div
                  animate={{
                    height: `${hovered ? bar.hoverH : bar.h}%`,
                  }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.025,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ backgroundColor: bar.color }}
                  className="w-full rounded-t-md opacity-90"
                />
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'sql-studio': {
      const tables = [
        {
          name: 'sessions_flux',
          fields: ['id_session · PK', 'horodatage', 'duree_ms'],
          x: 0,
          y: 0,
          tint: 'var(--accent-teal)',
        },
        {
          name: 'evenements',
          fields: ['id_evt · PK', 'id_session · FK', 'categorie'],
          x: 24,
          y: 12,
          tint: 'var(--accent-blue)',
        },
        {
          name: 'indicateurs',
          fields: ['code_kpi · PK', 'valeur_num', 'periode'],
          x: 8,
          y: 22,
          tint: 'var(--accent-coral)',
        },
      ];

      return (
        <div className="relative flex h-full w-full flex-col justify-center gap-3 p-5">
          {tables.map((tbl, idx) => (
            <motion.div
              key={tbl.name}
              animate={{
                x: hovered ? (idx === 1 ? 10 : idx === 2 ? -4 : 4) : 0,
              }}
              transition={{
                duration: 0.24,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-soft)] pb-1.5">
                <span className="font-mono-tech text-[11px] font-medium text-[var(--ink-primary)]">
                  {tbl.name}
                </span>
                <span
                  style={{ backgroundColor: tbl.tint }}
                  className="h-2 w-5 rounded-sm"
                />
              </div>
              <div className="mt-1.5 space-y-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {tbl.fields.map((f) => (
                  <p key={f}>{f}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      );
    }

    case 'geo-api': {
      return (
        <div className="relative flex h-full w-full items-center justify-center p-5">
          <svg
            viewBox="0 0 280 180"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Soft contour lines */}
            <path
              d="M20 135 Q85 110 135 128 T260 95"
              fill="none"
              stroke="var(--border-soft)"
              strokeWidth="1.5"
            />
            <path
              d="M16 82 Q92 48 158 72 T266 44"
              fill="none"
              stroke="var(--border-soft)"
              strokeWidth="1.5"
            />
            {/* Connection mesh */}
            <motion.path
              d="M62 118 L128 66 L204 88 L168 136 Z"
              fill="var(--accent-coral)"
              animate={{ fillOpacity: hovered ? 0.24 : 0.12 }}
              transition={{ duration: 0.2 }}
              stroke="var(--border-ink)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <line
              x1="128"
              y1="66"
              x2="168"
              y2="136"
              stroke="var(--border-ink)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            {[
              { cx: 62, cy: 118, fill: 'var(--accent-blue)' },
              { cx: 128, cy: 66, fill: 'var(--accent-coral)' },
              { cx: 204, cy: 88, fill: 'var(--accent-teal)' },
              { cx: 168, cy: 136, fill: 'var(--accent-blue)' },
            ].map((node, i) => (
              <motion.circle
                key={i}
                cx={node.cx}
                cy={node.cy}
                r={hovered ? 7 : 5.5}
                fill={node.fill}
                stroke="var(--border-ink)"
                strokeWidth="1.75"
                animate={{ scale: hovered ? 1.12 : 1 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
              />
            ))}
          </svg>
        </div>
      );
    }

    case 'budget-sim': {
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-5">
          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>Projection 12 mois</span>
            <span>Base / Haut</span>
          </div>
          <svg
            viewBox="0 0 280 130"
            className="mt-2 h-full w-full"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="112"
              x2="268"
              y2="112"
              stroke="var(--border-ink)"
              strokeWidth="1.5"
              strokeOpacity="0.4"
            />
            {/* Baseline curve */}
            <path
              d="M16 96 C74 88, 134 74, 264 56"
              fill="none"
              stroke="var(--border-ink)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeOpacity="0.55"
            />
            {/* Reactive upper curve */}
            <motion.path
              animate={{
                d: hovered
                  ? 'M16 96 C78 72, 146 42, 264 20'
                  : 'M16 96 C78 82, 146 62, 264 38',
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              fill="none"
              stroke="var(--accent-blue)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.circle
              cx="264"
              animate={{ cy: hovered ? 20 : 38 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              r="5"
              fill="var(--accent-coral)"
              stroke="var(--border-ink)"
              strokeWidth="1.75"
            />
          </svg>
        </div>
      );
    }

    case 'doc-index': {
      const rows = [
        { code: 'DOC-014', title: 'Spécification flux API', score: '0,98' },
        { code: 'DOC-039', title: 'Rapport qualité trimestre', score: '0,94' },
        { code: 'DOC-102', title: 'Dictionnaire de données', score: '0,91' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2.5 p-5">
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3.5 py-2">
            <span className="font-mono-tech text-xs text-[var(--ink-primary)]">
              req: &quot;normalisation schéma&quot;
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--accent-coral)]">
              12 ms
            </span>
          </div>

          <div className="space-y-1.5">
            {rows.map((row, idx) => (
              <motion.div
                key={row.code}
                animate={{
                  x: hovered ? (idx === 0 ? 6 : 3) : 0,
                  borderColor:
                    hovered && idx === 0
                      ? 'var(--border-ink)'
                      : 'var(--border-soft)',
                }}
                transition={{ duration: 0.2, delay: idx * 0.03 }}
                className="flex items-center justify-between rounded-lg border bg-[var(--bg-surface)]/90 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono-tech text-[10px] text-[var(--ink-muted)] shrink-0">
                    {row.code}
                  </span>
                  <span className="truncate font-medium text-[var(--ink-primary)]">
                    {row.title}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--accent-teal)] shrink-0 ml-2">
                  {row.score}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    case 'design-system': {
      return (
        <div className="grid h-full w-full grid-cols-2 gap-3 p-5">
          <motion.div
            animate={{ y: hovered ? -3 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3 shadow-xs"
          >
            <span className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Aa
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              Grille 8 px
            </span>
          </motion.div>

          <motion.div
            animate={{ y: hovered ? 3 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3 shadow-xs"
          >
            <div className="flex gap-1.5">
              <span className="h-4 w-4 rounded-sm bg-[var(--accent-blue)]" />
              <span className="h-4 w-4 rounded-sm bg-[var(--accent-coral)]" />
              <span className="h-4 w-4 rounded-sm bg-[var(--accent-teal)]" />
            </div>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              Palette AA
            </span>
          </motion.div>
        </div>
      );
    }
  }
}
