import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { CUSTOM_PROJECT_PAGES } from '../pages/projects/registry';
import type { NavigateFn, ThemeMode } from '../types';
import { soundEngine } from '../utils/sound';
import { MonitorShell } from './MonitorShell';

interface ProjectDetailViewProps {
  slug: string;
  theme: ThemeMode;
  onNavigate: NavigateFn;
  onToggleTheme: () => void;
}

export function ProjectDetailView({
  slug,
  theme,
  onNavigate,
  onToggleTheme,
}: ProjectDetailViewProps) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <MonitorShell
        theme={theme}
        breadcrumb="Projets / Introuvable"
        backLabel="Retour aux projets"
        onBack={(origin) => onNavigate({ view: 'projects' }, origin)}
        onToggleTheme={onToggleTheme}
        maxWidthClass="max-w-[1040px]"
      >
        <section className="flex flex-1 flex-col items-start justify-center px-6 py-20 sm:px-10">
          <h1 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
            Projet introuvable
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Cette référence ne correspond à aucun projet enregistré.
          </p>
          <button
            type="button"
            onClick={(e) =>
              onNavigate(
                { view: 'projects' },
                { x: e.clientX, y: e.clientY }
              )
            }
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--border-ink)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux projets
          </button>
        </section>
      </MonitorShell>
    );
  }

  // If a bespoke page component has been registered for this project slug, render it directly inside the shell
  const CustomPage = CUSTOM_PROJECT_PAGES[project.slug];
  if (CustomPage) {
    return (
      <MonitorShell
        theme={theme}
        breadcrumb={`Projets / ${project.title}`}
        backLabel="Retour aux projets"
        onBack={(origin) => onNavigate({ view: 'projects' }, origin)}
        onToggleTheme={onToggleTheme}
        maxWidthClass="max-w-[1080px]"
      >
        <CustomPage
          project={project}
          onBack={() => onNavigate({ view: 'projects' })}
          onNavigateProject={(nextSlug, origin) =>
            onNavigate({ view: 'project-detail', slug: nextSlug }, origin)
          }
        />
      </MonitorShell>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  return (
    <MonitorShell
      theme={theme}
      breadcrumb={`Projets / ${project.title}`}
      backLabel="Retour aux projets"
      onBack={(origin) => onNavigate({ view: 'projects' }, origin)}
      onToggleTheme={onToggleTheme}
      maxWidthClass="max-w-[1040px]"
    >
      <article className="flex flex-1 flex-col px-6 py-8 sm:px-10">
        <header className="border-b border-[var(--border-soft)] pb-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              {project.title}
            </h1>
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)] whitespace-nowrap">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
          </div>
        </header>

        {/* Intentionally clean empty workspace ready for custom per-project content */}
        <main className="flex flex-1 flex-col items-center justify-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-2xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-surface)]/75 px-6 py-10 text-center"
          >
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
              {project.slug}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Page dédiée vierge — prête à recevoir le contenu personnalisé de ce
              projet.
            </p>
          </motion.div>
        </main>

        <footer className="flex items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-6 text-sm">
          <button
            type="button"
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={(e) =>
              onNavigate(
                { view: 'project-detail', slug: prevProject.slug },
                { x: e.clientX, y: e.clientY }
              )
            }
            className="inline-flex items-center gap-2 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{prevProject.title}</span>
          </button>

          <button
            type="button"
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={(e) =>
              onNavigate(
                { view: 'project-detail', slug: nextProject.slug },
                { x: e.clientX, y: e.clientY }
              )
            }
            className="inline-flex items-center gap-2 text-right text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <span className="truncate">{nextProject.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </footer>
      </article>
    </MonitorShell>
  );
}
