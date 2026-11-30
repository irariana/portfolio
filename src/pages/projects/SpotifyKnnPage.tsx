import { ProjectCaseStudyLayout } from '../../components/ProjectCaseStudyLayout';
import { SPOTIFY_KNN_STUDY } from '../../data/caseStudies';
import type { CustomProjectPageProps } from './registry';

export function SpotifyKnnPage({
  project,
  onBack,
  onNavigateProject,
}: CustomProjectPageProps) {
  const study = SPOTIFY_KNN_STUDY;

  return (
    <ProjectCaseStudyLayout
      project={project}
      study={study}
      onBack={onBack}
      onNavigateProject={onNavigateProject}
      methodVisual={() => (
        <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Le principe du KNN dans ce projet
            </h3>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              K-Nearest Neighbors · Similarité cosinus
            </span>
          </div>

          <dl className="mt-3 divide-y divide-[var(--border-soft)]">
            {study.knnSteps.map((step) => (
              <div
                key={step.index}
                className="grid grid-cols-1 gap-1 py-3 first:pt-1 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt className="flex items-baseline gap-2.5 sm:col-span-4">
                  <span className="font-mono-tech text-[11px] tabular-nums text-[var(--accent-blue)]">
                    {step.index}
                  </span>
                  <span className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    {step.label}
                  </span>
                </dt>
                <dd className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
                  {step.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    />
  );
}
