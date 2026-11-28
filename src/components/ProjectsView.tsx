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
  'Analyse',
  'Data & BI',
  'Développement',
  'Prototype',
];

function getBentoClasses(item: ProjectItem, isFiltered: boolean): string {
  if (isFiltered) {
    return 'md:col-span-1 md:h-[310px]';
  }
  switch (item.bentoSize) {
    case 'full':
      return 'md:col-span-3 md:h-full';
    case 'wide':
      return 'md:col-span-2 md:h-full';
    case 'tall':
      return 'md:col-span-1 md:row-span-2 md:h-full';
    case 'standard':
    default:
      return 'md:col-span-1 md:h-full';
  }
}

function ProjectCardVisual({
  project,
  hovered,
}: {
  project: ProjectItem;
  hovered: boolean;
}) {
  const [imageError, setImageError] = useState(false);

  if (project.coverImage && !imageError) {
    const isContain = project.coverFit === 'contain';
    return (
      <div
        style={{ backgroundColor: project.coverBg ?? '#FFFFFF' }}
        className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
          isContain ? 'p-3 sm:p-4' : ''
        }`}
      >
        <img
          src={project.coverImage}
          alt={project.coverAlt ?? project.title}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setImageError(true)}
          className={`h-full w-full transition-transform duration-300 ease-out ${
            isContain ? 'object-contain' : 'object-cover object-top'
          } ${hovered ? 'scale-[1.03]' : 'scale-100'}`}
        />
      </div>
    );
  }

  return <ProjectPreview variant={project.previewVariant} hovered={hovered} />;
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

  const availableCategories = useMemo(() => {
    const present = new Set(PROJECTS.map((p) => p.category));
    return CATEGORIES.filter((cat) => cat === 'Tous' || present.has(cat));
  }, []);

  const showFilters = availableCategories.length > 2;

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const isFiltered = activeCategory !== 'Tous';
  const isSingleFeatured = visibleProjects.length === 1 && !isFiltered;
  const isTwoColumnGrid = visibleProjects.length === 2 && !isFiltered;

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
        className="flex flex-1 flex-col px-5 py-7 sm:px-8 sm:py-9"
      >
        {/* Screen header + dynamic category filter tabs (shown once multiple disciplines exist) */}
        <div className="flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              Projets
            </h1>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {PROJECTS.length === 1
                ? 'Réalisations ajoutées progressivement. Ouvrez la fiche ci-dessous pour consulter l’étude de cas et tester l’application.'
                : 'Réalisations en analyse de données et développement. Chaque carte ouvre son étude de cas dédiée.'}
            </p>
          </div>

          {showFilters && (
            <div
              role="tablist"
              aria-label="Filtrer par discipline"
              className="inline-flex w-fit items-center gap-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-1"
            >
              {availableCategories.map((category) => {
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
          )}
        </div>

        {/* Featured Editorial Showcase for 1 project, or 3-Column Bento Grid for 2+ projects */}
        {isSingleFeatured ? (
          (() => {
            const project = visibleProjects[0];
            const isHovered = hoveredSlug === project.slug;
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.995 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="ink-card group relative overflow-hidden rounded-2xl"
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
                  className="grid w-full grid-cols-1 text-left cursor-pointer focus-visible:outline-none lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-canvas)]/80 lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0">
                    <ProjectCardVisual project={project} hovered={isHovered} />
                  </div>

                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-all duration-150 ${
                            isHovered
                              ? 'border-[var(--border-ink)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] translate-x-0.5 -translate-y-0.5 scale-105'
                              : ''
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)] sm:text-3xl">
                        {project.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-4">
                      <span className="font-mono-tech truncate text-xs text-[var(--ink-muted)]">
                        {project.liveUrl
                          ? project.liveUrl.replace(/^https?:\/\//, '')
                          : project.slug}
                      </span>
                      <span className="text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0">
                        Ouvrir l’étude de cas
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })()
        ) : (
          <div
            className={
              isTwoColumnGrid
                ? 'grid grid-cols-1 gap-5 md:grid-cols-2'
                : 'grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[320px]'
            }
          >
            {visibleProjects.map((project, index) => {
              const isHovered = hoveredSlug === project.slug;
              const isFullHorizontal =
                !isTwoColumnGrid && !isFiltered && project.bentoSize === 'full';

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
                  className={`ink-card group relative flex flex-col overflow-hidden rounded-2xl ${
                    isTwoColumnGrid
                      ? 'min-h-[340px]'
                      : getBentoClasses(project, isFiltered)
                  }`}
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
                    className={`flex h-full w-full text-left cursor-pointer focus-visible:outline-none ${
                      isFullHorizontal ? 'flex-col md:flex-row' : 'flex-col'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[var(--bg-canvas)]/75 ${
                        isFullHorizontal
                          ? 'aspect-[16/10] w-full border-b border-[var(--border-soft)] md:aspect-auto md:h-full md:w-[58%] md:shrink-0 md:border-r md:border-b-0'
                          : isTwoColumnGrid
                            ? 'aspect-[16/10] w-full border-b border-[var(--border-soft)]'
                            : 'aspect-[16/10] w-full border-b border-[var(--border-soft)] md:aspect-auto md:min-h-0 md:flex-1'
                      }`}
                    >
                      <ProjectCardVisual project={project} hovered={isHovered} />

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

                    <div
                      className={`flex flex-col justify-between gap-2 px-5 py-4 ${
                        isFullHorizontal
                          ? 'flex-1 p-5 sm:p-7'
                          : 'shrink-0'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-3">
                          <h2
                            className={`font-display font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)] ${
                              isFullHorizontal ? 'text-xl sm:text-2xl' : 'text-lg'
                            }`}
                          >
                            {project.title}
                          </h2>
                          <div className="flex shrink-0 items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)] whitespace-nowrap">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                          </div>
                        </div>
                        <p
                          className={`mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] ${
                            isFullHorizontal ? 'line-clamp-4 sm:text-sm' : 'line-clamp-2'
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>

                      {isFullHorizontal && (
                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-3.5">
                          <span className="font-mono-tech truncate text-xs text-[var(--ink-muted)]">
                            Microsoft Fabric · PySpark · Power BI
                          </span>
                          <span className="text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0">
                            Ouvrir l’étude de cas
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>
    </MonitorShell>
  );
}
