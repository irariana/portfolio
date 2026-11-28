import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileText,
  FolderKanban,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AppRoute, NavigateFn, ThemeMode } from '../types';
import { soundEngine } from '../utils/sound';

interface FloatingNavProps {
  currentRoute: AppRoute;
  theme: ThemeMode;
  muted: boolean;
  currentTrackLabel?: string;
  musicPlaying?: boolean;
  onNavigate: NavigateFn;
  onOpenContact: () => void;
  onToggleTheme: () => void;
  onToggleMute: () => void;
}

export function FloatingNav({
  currentRoute,
  theme,
  muted,
  currentTrackLabel,
  musicPlaying,
  onNavigate,
  onOpenContact,
  onToggleTheme,
  onToggleMute,
}: FloatingNavProps) {
  const [open, setOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const getClickOrigin = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX || rect.left + rect.width / 2,
      y: e.clientY || rect.top + rect.height / 2,
    };
  };

  const items = [
    {
      id: 'home',
      label: 'Bureau',
      icon: Home,
      active: currentRoute.view === 'home',
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        setOpen(false);
        onNavigate({ view: 'home' }, getClickOrigin(e));
      },
    },
    {
      id: 'projects',
      label: 'Projets',
      icon: FolderKanban,
      active:
        currentRoute.view === 'projects' ||
        currentRoute.view === 'project-detail',
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        setOpen(false);
        onNavigate({ view: 'projects' }, getClickOrigin(e));
      },
    },
    {
      id: 'about',
      label: 'À propos',
      icon: User,
      active: currentRoute.view === 'about',
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        setOpen(false);
        onNavigate({ view: 'about' }, getClickOrigin(e));
      },
    },
    {
      id: 'cv',
      label: 'CV',
      icon: FileText,
      active: currentRoute.view === 'cv',
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        setOpen(false);
        onNavigate({ view: 'cv' }, getClickOrigin(e));
      },
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: Mail,
      active: false,
      onClick: () => {
        soundEngine.playClick();
        setOpen(false);
        onOpenContact();
      },
    },
  ];

  return (
    <div
      ref={navRef}
      className="fixed top-5 right-5 z-50 flex flex-col items-end print:hidden"
    >
      <motion.nav
        aria-label="Navigation principale"
        layout
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="ink-pill flex flex-col items-center rounded-full p-1.5"
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setOpen((prev) => !prev);
          }}
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-primary)] transition-transform duration-150 hover:scale-105 hover:bg-[var(--bg-subtle)] active:scale-95 cursor-pointer"
        >
          <motion.span
            key={open ? 'close' : 'menu'}
            initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.16 }}
            className="flex items-center justify-center"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="pill-items"
              initial={{ opacity: 0, scaleY: 0.88 }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.88 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="mt-1 flex flex-col items-center gap-1 border-t border-[var(--border-soft)] pt-1"
            >
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="relative flex items-center">
                    <AnimatePresence>
                      {hoveredId === item.id && (
                        <motion.span
                          initial={{ opacity: 0, x: 6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 4 }}
                          transition={{ duration: 0.14 }}
                          className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] shadow-md"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={item.onClick}
                      onMouseEnter={() => {
                        setHoveredId(item.id);
                        soundEngine.playHover('ui');
                      }}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(item.id)}
                      onBlur={() => setHoveredId(null)}
                      aria-label={item.label}
                      aria-current={item.active ? 'page' : undefined}
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer ${
                        item.active
                          ? 'bg-[var(--accent-blue)] text-white'
                          : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </button>
                  </div>
                );
              })}

              <div className="my-1 h-px w-6 bg-[var(--border-soft)]" />

              {/* Day / Night toggle */}
              <div className="relative flex items-center">
                <AnimatePresence>
                  {hoveredId === 'theme' && (
                    <motion.span
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 4 }}
                      transition={{ duration: 0.14 }}
                      className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] shadow-md"
                    >
                      {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
                    </motion.span>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  onMouseEnter={() => {
                    setHoveredId('theme');
                    soundEngine.playHover('window');
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId('theme')}
                  onBlur={() => setHoveredId(null)}
                  aria-label={
                    theme === 'light'
                      ? 'Activer le mode sombre'
                      : 'Activer le mode clair'
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)] transition-all duration-150 hover:scale-105 hover:bg-[var(--bg-subtle)] active:scale-95 cursor-pointer"
                >
                  {theme === 'light' ? (
                    <Moon className="h-[18px] w-[18px]" />
                  ) : (
                    <Sun className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>

              {/* Sound mute toggle */}
              <div className="relative flex items-center">
                <AnimatePresence>
                  {hoveredId === 'sound' && (
                    <motion.span
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 4 }}
                      transition={{ duration: 0.14 }}
                      className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] shadow-md"
                    >
                      {muted
                        ? 'Activer le son'
                        : musicPlaying && currentTrackLabel
                          ? `Couper le son · ${currentTrackLabel}`
                          : 'Couper le son'}
                    </motion.span>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={onToggleMute}
                  onMouseEnter={() => setHoveredId('sound')}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId('sound')}
                  onBlur={() => setHoveredId(null)}
                  aria-label={
                    muted
                      ? 'Activer la musique et les effets sonores'
                      : 'Couper la musique et les effets sonores'
                  }
                  aria-pressed={muted}
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer ${
                    muted
                      ? 'text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]'
                      : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {muted ? (
                    <VolumeX className="h-[18px] w-[18px]" />
                  ) : (
                    <Volume2 className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
