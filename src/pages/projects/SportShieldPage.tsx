import { ProjectCaseStudyLayout } from '../../components/ProjectCaseStudyLayout';
import { SPORTSHIELD_STUDY } from '../../data/caseStudies';
import type { CustomProjectPageProps } from './registry';

export function SportShieldPage({
  project,
  onBack,
  onNavigateProject,
}: CustomProjectPageProps) {
  const study = SPORTSHIELD_STUDY;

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
              Les 5 rôles cloisonnés
            </h3>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              Moindre privilège
            </span>
          </div>

          <dl className="mt-3 divide-y divide-[var(--border-soft)]">
            {study.rolesMatrix.map((role) => (
              <div
                key={role.id}
                className="grid grid-cols-1 gap-1 py-3 first:pt-1 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt className="flex items-baseline gap-2 sm:col-span-4">
                  <span className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    {role.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--accent-blue)]">
                    {role.scope}
                  </span>
                </dt>
                <dd className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
                  {role.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    />
  );
}
