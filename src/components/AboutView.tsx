import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FileText, FolderKanban, Mail } from 'lucide-react';
import aboutBackdropUrl from '../assets/images/golden_about_backdrop_1795717409643.jpg';
import type { NavigateFn, ThemeMode } from '../types';
import { soundEngine } from '../utils/sound';
import { StackLogoRow, type StackBadgeItem } from './StackIcons';

interface AboutViewProps {
  theme: ThemeMode;
  onNavigate: NavigateFn;
  onOpenCv: () => void;
  onOpenContact: () => void;
}

const ABOUT_SECTIONS = [
  {
    title: 'Ce que j’aime construire',
    body: 'Ce qui m’anime avant tout, c’est de mettre mes compétences au service de projets concrets qui répondent à un vrai besoin, tout en y glissant ma touche de créativité. Mon profil est d’abord orienté développement et code, mais je prends tout autant de plaisir à mener des analyses de données avec une vraie rigueur scientifique, de l’exploration brute jusqu’à la restitution.',
  },
  {
    title: 'Ma façon de travailler',
    body: 'Je reste curieux face aux nouvelles technologies et j’aime tester de nouvelles approches plutôt que de m’enfermer dans une seule méthode. Les sujets inconnus et les défis techniques ne me font pas reculer : m’adapter vite, comprendre précisément comment les choses fonctionnent et élargir mes compétences font partie de ce que je préfère.',
  },
  {
    title: 'En dehors du code',
    body: 'Quand je ferme l’éditeur, on me retrouve le plus souvent autour du football, de la musique ou des jeux vidéo. Ce sont trois univers qui me passionnent au quotidien, et j’aimerais à terme pouvoir appliquer mes compétences techniques sur des missions liées à l’un de ces domaines.',
  },
];

const STACK_CATEGORIES: {
  title: string;
  items: StackBadgeItem[];
}[] = [
  {
    title: 'Langages de programmation',
    items: [
      { icon: 'python', label: 'Python' },
      { icon: 'r', label: 'R' },
      { icon: 'sql', label: 'SQL' },
      { icon: 'typescript', label: 'TypeScript' },
      { icon: 'htmlcss', label: 'HTML / CSS' },
      { icon: 'dax', label: 'DAX' },
    ],
  },
  {
    title: 'Frameworks & Bibliothèques',
    items: [
      { icon: 'react', label: 'React' },
      { icon: 'nodejs', label: 'Node.js' },
      { icon: 'pandas', label: 'Pandas' },
      { icon: 'pyspark', label: 'PySpark' },
      { icon: 'streamlit', label: 'Streamlit' },
    ],
  },
  {
    title: 'Data, BI & Bases de données',
    items: [
      { icon: 'fabric', label: 'Microsoft Fabric' },
      { icon: 'powerbi', label: 'Power BI' },
      { icon: 'sqlite', label: 'SQLite' },
      { icon: 'dbbrowser', label: 'DB Browser' },
      { icon: 'rmarkdown', label: 'R Markdown' },
    ],
  },
  {
    title: 'Outils & Environnement',
    items: [
      { icon: 'git', label: 'Git' },
      { icon: 'github', label: 'GitHub' },
      { icon: 'aistudio', label: 'Google AI Studio' },
      { icon: 'api', label: 'API REST' },
    ],
  },
];

export function AboutView({
  theme,
  onNavigate,
  onOpenCv,
  onOpenContact,
}: AboutViewProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const isDark = theme === 'dark';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x: -nx * 4, y: -ny * 3 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden px-4 py-10 sm:px-8 sm:py-12"
    >
      {/* Top-down sunlit warm wooden desk backdrop matching the home desk */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-desk-tint)]">
        <div
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.015)`,
            transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={aboutBackdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            draggable={false}
            className={`h-full w-full object-cover transition-[filter] duration-500 ${
              isDark
                ? 'brightness-[0.34] contrast-[1.12] saturate-[0.82] sepia-[0.22]'
                : 'brightness-100 contrast-100 saturate-100'
            }`}
          />
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(232, 157, 84, 0.14) 0%, rgba(20, 13, 10, 0.64) 100%)',
            }}
          />
        </div>
      </div>

      {/* Warm Open Hardcover Book Folio resting on the sunlit desk */}
      <motion.section
        aria-labelledby="about-heading"
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 my-4 w-full max-w-[820px]"
      >
        {/* Warm linen ribbon bookmark tabs protruding from the right book edge */}
        <div className="absolute top-16 -right-10 z-0 hidden flex-col gap-2.5 lg:flex">
          <motion.button
            type="button"
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => soundEngine.playHover('binders')}
            onClick={() => {
              soundEngine.playPaperTurn();
              onOpenCv();
            }}
            aria-label="Ouvrir le CV"
            className="flex h-11 w-11 items-center justify-end rounded-r-xl bg-[#C96843] pr-2.5 text-[#FFFBF5] shadow-md cursor-pointer"
            title="CV & Liens"
          >
            <FileText className="h-4 w-4" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => soundEngine.playHover('openbook')}
            onClick={() => {
              soundEngine.playPaperTurn();
              onOpenContact();
            }}
            aria-label="Ouvrir Contact"
            className="flex h-11 w-11 items-center justify-end rounded-r-xl bg-[#DDA148] pr-2.5 text-[#2B211E] shadow-md cursor-pointer"
            title="Contact"
          >
            <Mail className="h-4 w-4" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => soundEngine.playHover('laptop')}
            onClick={(e) =>
              onNavigate(
                { view: 'projects' },
                { x: e.clientX, y: e.clientY }
              )
            }
            aria-label="Aller aux Projets"
            className="flex h-11 w-11 items-center justify-end rounded-r-xl bg-[#614B42] pr-2.5 text-[#FFFBF5] shadow-md cursor-pointer"
            title="Projets"
          >
            <FolderKanban className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Hardcover spine & stacked under-pages echoing the open book on the desk */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 -bottom-3 top-3 rounded-2xl bg-[#9F593D]/85 dark:bg-[#3A2720]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1.5 -bottom-1.5 top-1.5 rounded-2xl bg-[var(--bg-subtle)]"
        />

        {/* Primary warm cream paper book sheet */}
        <div
          className="relative z-10 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-6 py-9 shadow-[0_24px_48px_-16px_var(--shadow-ink-hard)] sm:px-12 sm:py-11"
          style={{
            backgroundImage: isDark
              ? 'repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(232, 185, 138, 0.045) 31px, rgba(232, 185, 138, 0.045) 32px)'
              : 'repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(140, 90, 67, 0.055) 31px, rgba(140, 90, 67, 0.055) 32px)',
          }}
        >
          {/* Subtle terracotta ribbon bookmark tucked at top-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-14 h-9 w-4 rounded-b-sm bg-[#C96843]/85 dark:bg-[#E89D54]/80"
          />

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover('notepad')}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onNavigate(
                  { view: 'home' },
                  {
                    x: e.clientX || rect.left + rect.width / 2,
                    y: e.clientY || rect.top + rect.height / 2,
                  }
                );
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au bureau
            </button>

            <span className="pr-8 font-mono-tech text-xs text-[var(--ink-muted)]">
              Livre · Chapitre 01
            </span>
          </div>

          <header className="mt-6 border-b border-[var(--border-soft)] pb-6">
            <h1
              id="about-heading"
              className="font-display text-3xl font-bold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl"
            >
              À propos
            </h1>
            <p className="mt-2 font-mono-tech text-xs text-[var(--ink-muted)]">
              Irariana Rakotovao · Développement, Data &amp; BI
            </p>
          </header>

          {/* Warm direct greeting + structured editorial sections */}
          <div className="mt-7 space-y-6 text-[15px] leading-[1.74] text-[var(--ink-secondary)] sm:text-base">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="text-[var(--ink-primary)]"
            >
              Bonjour, moi c’est Irariana.
              <br />
              Bienvenue sur mon portfolio, l’espace où je rassemble mes{' '}
              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={(e) => {
                  soundEngine.playClick();
                  onNavigate(
                    { view: 'projects' },
                    { x: e.clientX, y: e.clientY }
                  );
                }}
                className="font-medium text-[var(--accent-coral)] underline decoration-[var(--accent-coral)]/50 underline-offset-4 transition-colors hover:decoration-[var(--accent-coral)] cursor-pointer"
              >
                projets
              </button>{' '}
              et les outils que je développe en code et en data.
            </motion.p>

            {ABOUT_SECTIONS.map((section, i) => (
              <motion.section
                key={section.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: 0.08 + i * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <h2 className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                  {section.title}
                </h2>
                <p className="mt-2">{section.body}</p>
              </motion.section>
            ))}
          </div>

          {/* Categorized tech stack with inline SVG logos */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 border-t border-[var(--border-soft)] pt-7"
          >
            <h2 className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
              Stack technique
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {STACK_CATEGORIES.map((category) => (
                <div key={category.title}>
                  <h3 className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
                    {category.title}
                  </h3>
                  <StackLogoRow
                    items={category.items}
                    ariaLabel={category.title}
                    className="mt-2.5 flex flex-wrap items-center gap-2"
                    itemClassName="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Direct actions */}
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[var(--border-soft)] pt-7">
            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover('ui')}
              onClick={() => {
                soundEngine.playClick();
                onOpenContact();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2 text-sm font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <Mail className="h-4 w-4" />
              Prendre contact
            </button>

            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover('binders')}
              onClick={() => {
                soundEngine.playPaperTurn();
                onOpenCv();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer whitespace-nowrap"
            >
              <FileText className="h-4 w-4 text-[var(--accent-coral)]" />
              Consulter le CV
            </button>

            <button
              type="button"
              onMouseEnter={() => soundEngine.playHover('laptop')}
              onClick={(e) =>
                onNavigate(
                  { view: 'projects' },
                  { x: e.clientX, y: e.clientY }
                )
              }
              className="ml-auto text-sm font-medium text-[var(--accent-blue)] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Voir les projets →
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
