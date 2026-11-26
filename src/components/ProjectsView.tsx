import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type {
  NavigateFn,
  ProjectCategory,
  ProjectItem,
  ThemeMode,
} from '../types';
import { soundEngine } from '../utils/sound';
import { MonitorShell } from './MonitorShell';
import { ProjectPreview } from './ProjectPreview';

interface ProjectsViewProps {
  theme: ThemeMode;
  onNavigate: NavigateFn;
  onToggleTheme: () => void;
}

const CATEGORIES: Array<'Tous' | ProjectCategory> = [
  'Tous',
  'Développement',
  'Analyse',
  'Prototype',
];

function getBentoClasses(item: ProjectItem, isFiltered: boolean): string {
  if (isFiltered) {
    return 'md:col-span-1 min-h-[275px]';
  }
  switch (item.bentoSize) {
    case 'wide':
      return 'md:col-span-2 min-h-[285px]';
    case 'tall':
      return 'md:col-span-1 md:row-span-2 min-h-[325px]';
    case 'standard':
    default:
      return 'md:col-span-1 min-h-[270px]';
  }
}

export function ProjectsView({
  theme,
  onNavigate,
  onToggleTheme,
}: ProjectsViewProps) {
  const [activeCategory, setActiveCategory] = useState<'Tous' | ProjectCategory>(
    'Tous'
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const isFiltered = activeCategory !== 'Tous';

  return (
    <MonitorShell
      theme={theme}
      breadcrumb="Bureau / Projets"
      backLabel="Retour au bureau"
      onBack={(origin) => onNavigate({ view: 'home' }, origin)}
      onToggleTheme={onToggleTheme}
    >
      <section
        aria-labelledby="projects-heading"
        className="flex-1 px-5 py-7 sm:px-8 sm:py-9"
      >
        {/* Screen header + functional category filter tabs */}
        <div className="flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              Projets
            </h1>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              Sélection de projets de test illustrant le format de présentation.
              Chaque carte ouvre sa propre page dédiée, prête à être personnalisée.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer par discipline"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onMouseEnter={() => soundEngine.playHover('ui')}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveCategory(category);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Bento Grid inside the PC Screen */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[minmax(270px,auto)]">
          {visibleProjects.map((project, index) => {
            const isHovered = hoveredSlug === project.slug;

            return (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                transition={{
                  duration: 0.24,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`ink-card group relative flex flex-col overflow-hidden rounded-2xl ${getBentoClasses(
                  project,
                  isFiltered
                )}`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    onNavigate(
                      { view: 'project-detail', slug: project.slug },
                      {
                        x: e.clientX || rect.left + rect.width / 2,
                        y: e.clientY || rect.top + rect.height / 2,
                      }
                    );
                  }}
                  onMouseEnter={() => {
                    setHoveredSlug(project.slug);
                    soundEngine.playHover('laptop');
                  }}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onFocus={() => setHoveredSlug(project.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-none"
                >
                  <div className="relative flex-1 overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-canvas)]/75">
                    <ProjectPreview
                      variant={project.previewVariant}
                      hovered={isHovered}
                    />

                    <span
                      aria-hidden="true"
                      className={`absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-all duration-150 ${
                        isHovered
                          ? 'border-[var(--border-ink)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] translate-x-0.5 -translate-y-0.5 scale-105'
                          : ''
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4 px-5 py-4">
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                        {project.title}
                      </h2>
                      <p className="mt-1 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)] whitespace-nowrap">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>
    </MonitorShell>
  );
}
