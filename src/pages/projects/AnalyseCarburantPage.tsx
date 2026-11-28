import { useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, RefreshCw } from 'lucide-react';
import { ProjectCaseStudyLayout } from '../../components/ProjectCaseStudyLayout';
import { ANALYSE_CARBURANT_STUDY } from '../../data/caseStudies';
import { soundEngine } from '../../utils/sound';
import type { CustomProjectPageProps } from './registry';

export function AnalyseCarburantPage({
  project,
  onBack,
  onNavigateProject,
}: CustomProjectPageProps) {
  const study = ANALYSE_CARBURANT_STUDY;
  const [showEmbed, setShowEmbed] = useState(false);
  const [expandedFrame, setExpandedFrame] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const handleReloadPreview = () => {
    soundEngine.playClick();
    setIframeLoaded(false);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <ProjectCaseStudyLayout
      project={project}
      study={study}
      onBack={onBack}
      onNavigateProject={onNavigateProject}
      linksExtra={
        <div className="overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] px-4 py-3">
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                Aperçu interactif intégré
              </div>
              <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                analysecarburant.streamlit.app
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {showEmbed ? (
                <>
                  <button
                    type="button"
                    onMouseEnter={() => soundEngine.playHover('ui')}
                    onClick={() => {
                      soundEngine.playClick();
                      setExpandedFrame((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
                  >
                    {expandedFrame ? (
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

                  <button
                    type="button"
                    onMouseEnter={() => soundEngine.playHover('ui')}
                    onClick={handleReloadPreview}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Recharger</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onMouseEnter={() => soundEngine.playHover('ui')}
                  onClick={() => {
                    soundEngine.playClick();
                    setIframeLoaded(false);
                    setShowEmbed(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer whitespace-nowrap"
                >
                  Charger l’aperçu ici
                </button>
              )}
            </div>
          </div>

          {showEmbed && (
            <div
              className={`relative w-full bg-[var(--bg-canvas)] transition-[height] duration-300 ${
                expandedFrame ? 'h-[720px]' : 'h-[500px]'
              }`}
            >
              {!iframeLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col justify-between bg-[var(--bg-canvas)] p-6">
                  <div className="space-y-3">
                    <div className="h-5 w-48 animate-pulse rounded-md bg-[var(--bg-subtle)]" />
                    <div className="h-3 w-72 max-w-full animate-pulse rounded-md bg-[var(--bg-subtle)]" />
                  </div>
                  <div className="my-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="animate-pulse rounded-xl bg-[var(--bg-subtle)] sm:col-span-2" />
                    <div className="animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
                    <span>Chargement de l’application Streamlit...</span>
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
                key={iframeKey}
                src={study.embedUrl}
                title="Aperçu interactif de Analyse Carburant"
                loading="lazy"
                onLoad={() => setIframeLoaded(true)}
                className="h-full w-full border-0"
                allow="clipboard-read; clipboard-write"
              />
            </div>
          )}
        </div>
      }
    />
  );
}
