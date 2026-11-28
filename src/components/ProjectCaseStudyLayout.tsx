import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  ZoomIn,
} from 'lucide-react';
import type { ProjectItem } from '../types';
import { getNextProject, getPreviousProject } from '../data/projects';
import { soundEngine } from '../utils/sound';
import {
  ImageLightbox,
  RichTechText,
  type LightboxImage,
} from './CaseStudyParts';
import { StackLogoRow, type StackBadgeItem } from './StackIcons';

export type CaseStudyTabId = 'overview' | 'method' | 'takeaway' | 'links';

export interface CaseStudyTextSection {
  title: string;
  body: string;
}

export interface CaseStudyKeyPoint {
  kind: 'acquis' | 'limite';
  label: string;
  text: string;
}

export interface CaseStudyLinkItem {
  label: string;
  href: string;
  description: string;
  primary?: boolean;
  icon?: 'external' | 'pdf' | 'github' | 'download';
  downloadAs?: string;
}

export interface StructuredCaseStudy {
  metaTag: string;
  year: string;
  hook: string;
  stack: StackBadgeItem[];
  visual: {
    src: string;
    alt: string;
    caption: string;
    fit: 'cover' | 'contain';
    bgColor: string;
    lightboxBg: 'white' | 'dark';
  };
  overview: {
    sections: [CaseStudyTextSection, CaseStudyTextSection];
  };
  method: {
    sections: CaseStudyTextSection[];
  };
  takeaway: {
    summary: string;
    points: [CaseStudyKeyPoint, CaseStudyKeyPoint, CaseStudyKeyPoint];
  };
  links: CaseStudyLinkItem[];
}

const TABS: { id: CaseStudyTabId; label: string }[] = [
  { id: 'overview', label: "Vue d'ensemble" },
  { id: 'method', label: 'Méthode' },
  { id: 'takeaway', label: 'Apport' },
  { id: 'links', label: 'Liens' },
];

function LinkIcon({ icon }: { icon?: CaseStudyLinkItem['icon'] }) {
  switch (icon) {
    case 'pdf':
      return <FileText className="h-4 w-4 shrink-0" />;
    case 'github':
      return <Github className="h-4 w-4 shrink-0" />;
    case 'download':
      return <Download className="h-4 w-4 shrink-0" />;
    default:
      return <ExternalLink className="h-4 w-4 shrink-0" />;
  }
}

interface ProjectCaseStudyLayoutProps {
  project: ProjectItem;
  study: StructuredCaseStudy;
  onBack: () => void;
  onNavigateProject?: (slug: string, origin?: { x: number; y: number }) => void;
  methodVisual?: (openLightbox: (img: LightboxImage) => void) => ReactNode;
  linksExtra?: ReactNode;
}

export function ProjectCaseStudyLayout({
  project,
  study,
  onBack,
  onNavigateProject,
  methodVisual,
  linksExtra,
}: ProjectCaseStudyLayoutProps) {
  const [activeTab, setActiveTab] = useState<CaseStudyTabId>('overview');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(
    null
  );

  // Reset tab to default ("Vue d'ensemble") whenever switching to another project
  useEffect(() => {
    setActiveTab('overview');
  }, [project.slug]);

  const previousProject = getPreviousProject(project.slug);
  const nextProject = getNextProject(project.slug);

  return (
    <article className="flex flex-1 flex-col px-5 py-7 sm:px-9 sm:py-9">
      {/* 1. Fixed 2-column header (always visible above tabs) */}
      <header className="pb-7">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column: tags, title, inline SVG stack row, concise 2-3 line hook */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{study.metaTag}</span>
              <span aria-hidden="true">·</span>
              <span>{study.year}</span>
            </div>

            <h1 className="mt-2.5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
              {project.title}
            </h1>

            <StackLogoRow items={study.stack} />

            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              <RichTechText text={study.hook} />
            </p>
          </div>

          {/* Right column: existing main visual clickable for HD Lightbox */}
          <figure className="lg:col-span-5">
            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover('ui')}
              onClick={() => {
                soundEngine.playClick();
                setLightboxImage({
                  src: study.visual.src,
                  alt: study.visual.alt,
                  caption: study.visual.caption,
                  bg: study.visual.lightboxBg,
                });
              }}
              aria-label={`Agrandir le visuel de ${project.title} en haute définition`}
              style={{ backgroundColor: study.visual.bgColor }}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-soft)] text-left transition-colors hover:border-[var(--border-ink)] cursor-zoom-in"
            >
              <img
                src={study.visual.src}
                alt={study.visual.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.015] ${
                  study.visual.fit === 'contain'
                    ? 'object-contain p-2.5'
                    : 'object-cover object-top'
                }`}
              />
              <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[11px] font-medium text-white opacity-85 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" />
                HD
              </span>
            </button>
          </figure>
        </div>
      </header>

      {/* 2. Fixed 4-tab navigation bar */}
      <nav aria-label="Sections de la fiche projet" className="border-b border-[var(--border-soft)]">
        <div
          role="tablist"
          aria-label="Onglets du projet"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${project.slug}-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${project.slug}-${tab.id}`}
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab(tab.id);
                }}
                className={`relative -mb-px px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId={`active-tab-line-${project.slug}`}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ink-primary)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* 3. Single active tab panel */}
      <div className="flex-1 py-7 sm:py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.section
              key="overview"
              id={`panel-${project.slug}-overview`}
              role="tabpanel"
              aria-labelledby={`tab-${project.slug}-overview`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-7"
            >
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-10">
                {study.overview.sections.map((section, idx) => (
                  <div
                    key={section.title}
                    className="border-t border-[var(--border-soft)] pt-4"
                  >
                    <span className="font-mono-tech text-[11px] tabular-nums text-[var(--accent-blue)]">
                      0{idx + 1}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                      {section.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <RichTechText text={section.body} />
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activeTab === 'method' && (
            <motion.section
              key="method"
              id={`panel-${project.slug}-method`}
              role="tabpanel"
              aria-labelledby={`tab-${project.slug}-method`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-7"
            >
              <div
                className={`grid grid-cols-1 gap-6 ${
                  study.method.sections.length === 2
                    ? 'md:grid-cols-2 md:gap-10'
                    : 'md:grid-cols-3 md:gap-8'
                }`}
              >
                {study.method.sections.map((section, idx) => (
                  <div
                    key={section.title}
                    className="border-t border-[var(--border-soft)] pt-4"
                  >
                    <span className="font-mono-tech text-[11px] tabular-nums text-[var(--accent-coral)]">
                      0{idx + 1}
                    </span>
                    <h2 className="mt-1 font-display text-base font-bold tracking-tight text-[var(--ink-primary)]">
                      {section.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <RichTechText text={section.body} />
                    </p>
                  </div>
                ))}
              </div>

              {methodVisual && <div>{methodVisual(setLightboxImage)}</div>}
            </motion.section>
          )}

          {activeTab === 'takeaway' && (
            <motion.section
              key="takeaway"
              id={`panel-${project.slug}-takeaway`}
              role="tabpanel"
              aria-labelledby={`tab-${project.slug}-takeaway`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <p className="max-w-[68ch] text-[15px] leading-relaxed text-[var(--ink-primary)]">
                <RichTechText text={study.takeaway.summary} />
              </p>

              <ul className="divide-y divide-[var(--border-soft)] rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-5">
                {study.takeaway.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-5"
                  >
                    <span
                      className={`font-mono-tech text-[11px] font-semibold shrink-0 sm:w-28 ${
                        point.kind === 'limite'
                          ? 'text-[var(--accent-coral)]'
                          : 'text-[var(--accent-teal)]'
                      }`}
                    >
                      {point.label}
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <RichTechText text={point.text} />
                    </p>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {activeTab === 'links' && (
            <motion.section
              key="links"
              id={`panel-${project.slug}-links`}
              role="tabpanel"
              aria-labelledby={`tab-${project.slug}-links`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="divide-y divide-[var(--border-soft)] rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-5">
                {study.links.map((item) => (
                  <div
                    key={item.href}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0">
                      <div className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                        {item.label}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        <RichTechText text={item.description} />
                      </p>
                    </div>

                    <a
                      href={item.href}
                      target={item.downloadAs ? undefined : '_blank'}
                      rel={item.downloadAs ? undefined : 'noopener noreferrer'}
                      download={item.downloadAs}
                      onMouseEnter={() => soundEngine.playHover('ui')}
                      onClick={() => soundEngine.playClick()}
                      className={
                        item.primary
                          ? 'inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0'
                          : 'inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] whitespace-nowrap shrink-0'
                      }
                    >
                      <span>{item.label}</span>
                      <LinkIcon icon={item.icon} />
                    </a>
                  </div>
                ))}
              </div>

              {linksExtra}
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Standard footer */}
      <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-5 text-sm">
        {previousProject && onNavigateProject ? (
          <button
            type="button"
            aria-label={`Projet précédent : ${previousProject.title}`}
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={(e) => {
              soundEngine.playClick();
              onNavigateProject(previousProject.slug, {
                x: e.clientX,
                y: e.clientY,
              });
            }}
            className="inline-flex items-center gap-2 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-blue)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>{previousProject.title}</span>
          </button>
        ) : (
          <button
            type="button"
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-2 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            Projets
          </button>
        )}

        {nextProject && onNavigateProject && (
          <button
            type="button"
            aria-label={`Projet suivant : ${nextProject.title}`}
            onMouseEnter={() => soundEngine.playHover('ui')}
            onClick={(e) => {
              soundEngine.playClick();
              onNavigateProject(nextProject.slug, {
                x: e.clientX,
                y: e.clientY,
              });
            }}
            className="inline-flex items-center gap-2 font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-blue)] cursor-pointer"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        )}
      </footer>

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </article>
  );
}
