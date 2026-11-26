import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import projectsBackdropUrl from '../assets/images/golden_projects_backdrop_1795717409091.jpg';
import type { ThemeMode, TransitionOrigin } from '../types';
import { soundEngine } from '../utils/sound';

const PLANT_SPRITE = `${import.meta.env.BASE_URL}assets/golden/plant.png`;

interface MonitorShellProps {
  theme: ThemeMode;
  breadcrumb: string;
  backLabel: string;
  onBack: (origin?: TransitionOrigin) => void;
  onToggleTheme: () => void;
  maxWidthClass?: string;
  children: ReactNode;
}

export function MonitorShell({
  theme,
  breadcrumb,
  backLabel,
  onBack,
  onToggleTheme,
  maxWidthClass = 'max-w-[1180px]',
  children,
}: MonitorShellProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [plantHover, setPlantHover] = useState(false);
  const [plantPulse, setPlantPulse] = useState(0);
  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const isDark = theme === 'dark';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x: -nx * 4, y: -ny * 3 });
  };

  const handleBackClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBack({
      x: e.clientX || rect.left + rect.width / 2,
      y: e.clientY || rect.top + rect.height / 2,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-screen w-full overflow-x-hidden"
    >
      {/* Sunlit golden-hour studio window backdrop matching the home desk */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-desk-tint)]">
        <div
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.015)`,
            transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={projectsBackdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            draggable={false}
            className={`h-full w-full object-cover transition-[filter] duration-500 ${
              isDark
                ? 'brightness-[0.36] contrast-[1.12] saturate-[0.82] sepia-[0.22]'
                : 'brightness-100 contrast-100 saturate-100'
            }`}
          />
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(ellipse 65% 58% at 50% 45%, rgba(232, 157, 84, 0.14) 0%, rgba(20, 13, 10, 0.64) 100%)',
            }}
          />
        </div>
      </div>

      {/* Interactive peripheral decor: terracotta plant peeking from bottom-left */}
      <motion.button
        key={plantPulse}
        type="button"
        aria-label="Feuillage du bureau"
        onMouseEnter={() => {
          setPlantHover(true);
          soundEngine.playHover('plant');
        }}
        onMouseLeave={() => setPlantHover(false)}
        onClick={() => {
          setPlantPulse((n) => n + 1);
          soundEngine.playLeafRustle();
        }}
        animate={
          plantPulse > 0 && plantHover
            ? { rotate: [0, -5, 3.8, -2, 0], scale: 1.04 }
            : {
                rotate: plantHover ? -3.5 : 0,
                scale: plantHover ? 1.03 : 1,
                x: parallax.x * 1.4,
                y: parallax.y * 1.4,
              }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        style={{ transformOrigin: '30% 90%' }}
        className="fixed -bottom-12 -left-10 z-20 hidden h-52 w-40 cursor-pointer lg:block focus-visible:outline-none"
      >
        <img
          src={PLANT_SPRITE}
          alt=""
          referrerPolicy="no-referrer"
          draggable={false}
          className={`h-full w-full object-contain transition-[filter] duration-500 ${
            isDark
              ? 'brightness-[0.52] contrast-[1.08] saturate-[0.85] sepia-[0.12]'
              : 'brightness-100'
          }`}
        />
      </motion.button>

      {/* Matte taupe/espresso desktop monitor bezel matching the desk monitor */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full flex-col justify-center px-3 py-6 sm:px-6 sm:py-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`mx-auto w-full ${maxWidthClass} rounded-[24px] p-2.5 pb-4 sm:p-3 sm:pb-5 transition-colors duration-300 ${
            isDark
              ? 'bg-[#2C211C] shadow-[0_24px_56px_rgba(8,4,3,0.68)] ring-1 ring-[#4E3B31]'
              : 'bg-[#5E473B] shadow-[0_24px_54px_-14px_rgba(62,38,24,0.38)] ring-1 ring-[#8C6D5B]/50'
          }`}
        >
          {/* Inner Monitor Screen Display */}
          <div className="flex min-h-[calc(100vh-92px)] flex-col overflow-hidden rounded-[15px] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300">
            {/* Screen Top Bar matching the home diegetic monitor */}
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4744A]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DDA148]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7A9462]" />
                </div>

                <button
                  type="button"
                  onClick={handleBackClick}
                  onMouseEnter={() => soundEngine.playHover('ui')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-all duration-150 hover:border-[var(--border-soft)] hover:bg-[var(--bg-canvas)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {backLabel}
                </button>

                <span
                  aria-hidden="true"
                  className="hidden h-3.5 w-px bg-[var(--border-soft)] sm:inline-block"
                />

                <span className="hidden truncate font-mono-tech text-xs text-[var(--ink-muted)] sm:inline">
                  {breadcrumb}
                </span>
              </div>

              <div className="flex items-center gap-3 pr-12 sm:pr-14">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  onMouseEnter={() => soundEngine.playHover('window')}
                  aria-label={
                    isDark ? 'Passer en Heure Dorée' : 'Passer en Nuit Ambrée'
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
                >
                  {isDark ? (
                    <Sun className="h-3.5 w-3.5 text-[var(--accent-sun)]" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                  )}
                  <span className="hidden md:inline">
                    {isDark ? 'Heure dorée' : 'Nuit ambrée'}
                  </span>
                </button>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  {clock || '14:30'}
                </span>
              </div>
            </header>

            {/* Screen Body */}
            <div className="flex flex-1 flex-col">{children}</div>
          </div>

          {/* Subtle taupe aluminum chin accent echoing the desk monitor */}
          <div
            aria-hidden="true"
            className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-[#B59782]/45 dark:bg-[#8C6D5B]/35"
          />
        </motion.div>
      </div>
    </div>
  );
}
