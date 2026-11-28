import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, ZoomIn } from 'lucide-react';
import { ProjectCaseStudyLayout } from '../../components/ProjectCaseStudyLayout';
import { METEO_STREAMING_STUDY } from '../../data/caseStudies';
import { soundEngine } from '../../utils/sound';
import type { CustomProjectPageProps } from './registry';

export function MeteoStreamingPage({
  project,
  onBack,
  onNavigateProject,
}: CustomProjectPageProps) {
  const study = METEO_STREAMING_STUDY;
  const [activeChartId, setActiveChartId] = useState<string>(
    study.charts[0].id
  );

  const activeChart =
    study.charts.find((c) => c.id === activeChartId) ?? study.charts[0];

  return (
    <ProjectCaseStudyLayout
      project={project}
      study={study}
      onBack={onBack}
      onNavigateProject={onNavigateProject}
      methodVisual={(openLightbox) => (
        <div className="overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] px-4 py-3">
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                Graphiques extraits du rapport R
              </h3>
              <p className="text-xs text-[var(--ink-muted)]">
                Cliquez sur une figure pour l’ouvrir en haute définition.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Choisir un graphique R"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-1"
            >
              {study.charts.map((chart) => {
                const active = chart.id === activeChart.id;
                return (
                  <button
                    key={chart.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onMouseEnter={() => soundEngine.playHover('ui')}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveChartId(chart.id);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {chart.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={() => {
              soundEngine.playClick();
              openLightbox({
                src: activeChart.src,
                alt: activeChart.alt,
                caption: activeChart.caption,
                bg: 'white',
              });
            }}
            aria-label={`Agrandir le graphique ${activeChart.tabLabel}`}
            className="group relative block w-full bg-white p-4 sm:p-5 cursor-zoom-in"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeChart.id}
                src={activeChart.src}
                alt={activeChart.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-h-[380px] w-full object-contain"
              />
            </AnimatePresence>
            <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[11px] font-medium text-white opacity-85 transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-3 w-3" />
              HD
            </span>
          </button>

          <div className="flex flex-col gap-2 border-t border-[var(--border-soft)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {activeChart.caption}
            </p>
            <a
              href={study.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playHover('ui')}
              onClick={() => soundEngine.playClick()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Voir dans le rapport
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    />
  );
}
