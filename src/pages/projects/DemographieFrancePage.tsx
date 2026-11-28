import { useState } from 'react';
import { ExternalLink, Maximize2, Minimize2 } from 'lucide-react';
import { ProjectCaseStudyLayout } from '../../components/ProjectCaseStudyLayout';
import { DEMOGRAPHIE_FRANCE_STUDY } from '../../data/caseStudies';
import { soundEngine } from '../../utils/sound';
import type { CustomProjectPageProps } from './registry';

export function DemographieFrancePage({
  project,
  onBack,
  onNavigateProject,
}: CustomProjectPageProps) {
  const study = DEMOGRAPHIE_FRANCE_STUDY;
  const [showEmbed, setShowEmbed] = useState(false);
  const [expandedEmbed, setExpandedEmbed] = useState(false);
  const [embedLoaded, setEmbedLoaded] = useState(false);

  return (
    <ProjectCaseStudyLayout
      project={project}
      study={study}
      onBack={onBack}
      onNavigateProject={onNavigateProject}
      methodVisual={() => (
        <div className="grid grid-cols-1 gap-5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 md:grid-cols-12 md:gap-8">
          {/* Left: 5 concise cleaning fixes */}
          <div className="md:col-span-6">
            <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-soft)] pb-2.5">
              <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                5 anomalies nettoyées
              </h3>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                PySpark
              </span>
            </div>

            <ul className="mt-3 space-y-2 text-xs leading-relaxed">
              {study.anomalies.map((item) => (
                <li key={item.index} className="flex items-baseline gap-2.5">
                  <span className="font-mono-tech text-[11px] tabular-nums text-[var(--accent-coral)] shrink-0">
                    {item.index}
                  </span>
                  <span className="text-[var(--ink-secondary)]">
                    <strong className="font-medium text-[var(--ink-primary)]">
                      {item.label} :
                    </strong>{' '}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Compact Star Schema overview */}
          <div className="flex flex-col justify-between border-t border-[var(--border-soft)] pt-4 md:col-span-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-soft)] pb-2.5">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  Modèle en étoile
                </h3>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  WH_Population
                </span>
              </div>

              <div className="mt-3 rounded-lg border border-[var(--border-ink)]/60 bg-[var(--bg-canvas)] px-3.5 py-2.5">
                <div className="font-mono-tech text-xs font-semibold text-[var(--accent-blue)]">
                  {study.starTables.fact.name}
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {study.starTables.fact.role}
                </p>
              </div>

              <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {study.starTables.dimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3 py-2"
                  >
                    <dt className="font-mono-tech text-[11px] font-semibold text-[var(--ink-primary)]">
                      {dim.name}
                    </dt>
                    <dd className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                      {dim.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      )}
      linksExtra={
        <div className="overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] px-4 py-3">
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                Rapport Power BI interactif intégré
              </div>
              <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                WH_Population · 4 pages (1975-2023)
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {showEmbed ? (
                <button
                  type="button"
                  onMouseEnter={() => soundEngine.playHover('ui')}
                  onClick={() => {
                    soundEngine.playClick();
                    setExpandedEmbed((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
                >
                  {expandedEmbed ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Standard</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Grand format</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onMouseEnter={() => soundEngine.playHover('ui')}
                  onClick={() => {
                    soundEngine.playClick();
                    setEmbedLoaded(false);
                    setShowEmbed(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer whitespace-nowrap"
                >
                  Charger le rapport ici
                </button>
              )}
            </div>
          </div>

          {showEmbed && (
            <div
              className={`relative w-full bg-[var(--bg-canvas)] transition-[height] duration-300 ${
                expandedEmbed ? 'h-[700px]' : 'h-[500px]'
              }`}
            >
              {!embedLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col justify-between bg-[var(--bg-canvas)] p-6">
                  <div className="space-y-3">
                    <div className="h-5 w-52 animate-pulse rounded-md bg-[var(--bg-subtle)]" />
                    <div className="h-3 w-72 max-w-full animate-pulse rounded-md bg-[var(--bg-subtle)]" />
                  </div>
                  <div className="my-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="animate-pulse rounded-xl bg-[var(--bg-subtle)] sm:col-span-2" />
                    <div className="animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
                    <span>Chargement du rapport Power BI...</span>
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-blue)] hover:underline underline-offset-4"
                    >
                      Ouvrir dans un nouvel onglet
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}

              <iframe
                src={study.embedUrl}
                title="Rapport interactif Power BI Démographie & Population en France"
                loading="lazy"
                onLoad={() => setEmbedLoaded(true)}
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>
      }
    />
  );
}
