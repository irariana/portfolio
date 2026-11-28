import { ProjectCaseStudyLayout } from '../../components/ProjectCaseStudyLayout';
import { ANALYSE_CRYPTO_STUDY } from '../../data/caseStudies';
import type { CustomProjectPageProps } from './registry';

export function AnalyseCryptoPage({
  project,
  onBack,
  onNavigateProject,
}: CustomProjectPageProps) {
  const study = ANALYSE_CRYPTO_STUDY;

  return (
    <ProjectCaseStudyLayout
      project={project}
      study={study}
      onBack={onBack}
      onNavigateProject={onNavigateProject}
      methodVisual={() => (
        <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Les 3 couches du pipeline
            </h3>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              Architecture Médaillon
            </span>
          </div>

          <dl className="mt-3 divide-y divide-[var(--border-soft)]">
            {study.medallionStages.map((stage) => (
              <div
                key={stage.id}
                className="grid grid-cols-1 gap-1 py-3 first:pt-1 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:col-span-4">
                  <span className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    {stage.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--accent-blue)]">
                    {stage.tools}
                  </span>
                </dt>
                <dd className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
                  {stage.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    />
  );
}
