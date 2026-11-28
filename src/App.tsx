import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ContactModal } from './components/ContactModal';
import { CvView } from './components/CvView';
import { FloatingNav } from './components/FloatingNav';
import { PageTransition } from './components/PageTransition';
import { ProjectDetailView } from './components/ProjectDetailView';
import { ProjectsView } from './components/ProjectsView';
import { WorkspaceScene } from './components/WorkspaceScene';
import { getProjectBySlug } from './data/projects';
import type { AppRoute, ThemeMode, TransitionOrigin } from './types';
import { musicPlayer } from './utils/musicPlayer';
import { soundEngine } from './utils/sound';

function parseRouteFromHash(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { view: 'home' };

  const segments = cleaned.split('/').filter(Boolean);
  if (segments[0] === 'projets') {
    if (segments[1]) {
      return { view: 'project-detail', slug: decodeURIComponent(segments[1]) };
    }
    return { view: 'projects' };
  }
  if (segments[0] === 'a-propos') {
    return { view: 'about' };
  }
  if (segments[0] === 'cv') {
    return { view: 'cv' };
  }
  return { view: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'projects':
      return '#/projets';
    case 'project-detail':
      return `#/projets/${encodeURIComponent(route.slug)}`;
    case 'about':
      return '#/a-propos';
    case 'cv':
      return '#/cv';
  }
}

function getTransitionLabel(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return 'Bureau';
    case 'projects':
      return 'Projets';
    case 'project-detail':
      return getProjectBySlug(route.slug)?.title ?? 'Projet';
    case 'about':
      return 'À propos';
    case 'cv':
      return 'CV';
  }
}

function isSameRoute(a: AppRoute, b: AppRoute): boolean {
  if (a.view !== b.view) return false;
  if (a.view === 'project-detail' && b.view === 'project-detail') {
    return a.slug === b.slug;
  }
  return true;
}

function getViewportCenter(): TransitionOrigin {
  if (typeof window === 'undefined') return { x: 720, y: 450 };
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function getAutoThemeForDate(date: Date = new Date()): ThemeMode {
  const hour = date.getHours();
  return hour >= 7 && hour < 19 ? 'light' : 'dark';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [autoTheme, setAutoTheme] = useState<boolean>(() => {
    try {
      return localStorage.getItem('portfolio-theme-mode') !== 'manual';
    } catch {
      return true;
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const mode = localStorage.getItem('portfolio-theme-mode');
      const saved = localStorage.getItem('portfolio-theme');
      if (mode === 'manual' && (saved === 'dark' || saved === 'light')) {
        return saved;
      }
      return getAutoThemeForDate();
    } catch {
      return getAutoThemeForDate();
    }
  });
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [musicState, setMusicState] = useState(() => musicPlayer.getState());
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionOrigin, setTransitionOrigin] = useState<TransitionOrigin>(
    () => getViewportCenter()
  );
  const [transitionLabel, setTransitionLabel] = useState<string | undefined>();
  const [contactOpen, setContactOpen] = useState(false);

  const transitionTimerRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);

  // Sync theme class & storage whenever theme or autoTheme changes
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio-theme', theme);
      localStorage.setItem('portfolio-theme-mode', autoTheme ? 'auto' : 'manual');
    } catch {
      // Ignore storage errors
    }
  }, [theme, autoTheme]);

  // Automatically switch between Day (07:00-18:59) and Night (19:00-06:59) from real local time
  useEffect(() => {
    if (!autoTheme) return;

    const syncWithLocalTime = () => {
      const target = getAutoThemeForDate(new Date());
      setTheme((prev) => (prev === target ? prev : target));
    };

    syncWithLocalTime();
    const interval = window.setInterval(syncWithLocalTime, 15000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncWithLocalTime();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [autoTheme]);

  const navigate = useCallback(
    (
      nextRoute: AppRoute,
      origin?: TransitionOrigin,
      skipHashUpdate = false
    ) => {
      if (isSameRoute(route, nextRoute)) return;

      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (finishTimerRef.current) {
        window.clearTimeout(finishTimerRef.current);
      }

      setTransitionOrigin(origin ?? getViewportCenter());
      setTransitionLabel(getTransitionLabel(nextRoute));
      setIsTransitioning(true);
      soundEngine.playTransition();

      transitionTimerRef.current = window.setTimeout(() => {
        setRoute(nextRoute);
        if (!skipHashUpdate) {
          const targetHash = routeToHash(nextRoute);
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

        finishTimerRef.current = window.setTimeout(() => {
          setIsTransitioning(false);
        }, 110);
      }, 270);
    },
    [route]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      navigate(next, getViewportCenter(), true);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [navigate]);

  useEffect(() => {
    const unsubscribe = musicPlayer.subscribe(setMusicState);
    musicPlayer.init(soundEngine.isMuted());
    return unsubscribe;
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (finishTimerRef.current) {
        window.clearTimeout(finishTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setAutoTheme(false);
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      soundEngine.playThemeToggle(next === 'dark');
      return next;
    });
  }, []);

  const toggleAutoTheme = useCallback(() => {
    if (autoTheme) {
      setAutoTheme(false);
      setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
      soundEngine.playClockChime(false);
    } else {
      setAutoTheme(true);
      setTheme(getAutoThemeForDate(new Date()));
      soundEngine.playClockChime(true);
    }
  }, [autoTheme]);

  const toggleMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMuted();
    setMuted(nextMuted);
    musicPlayer.setMuted(nextMuted);
  }, []);

  const handleTriggerPunishment = useCallback(() => {
    musicPlayer.triggerPunishment();
  }, []);

  const handleResumeCalmMusic = useCallback(() => {
    musicPlayer.resumeCalm(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] selection:bg-[var(--accent-blue)]/20">
      <FloatingNav
        currentRoute={route}
        theme={theme}
        muted={muted}
        currentTrackLabel={musicState.currentTrack.label}
        musicPlaying={musicState.isPlaying}
        onNavigate={(next, origin) => navigate(next, origin)}
        onOpenContact={() => setContactOpen(true)}
        onToggleTheme={toggleTheme}
        onToggleMute={toggleMute}
      />

      <PageTransition
        isTransitioning={isTransitioning}
        origin={transitionOrigin}
        label={transitionLabel}
      />

      {route.view === 'home' && (
        <WorkspaceScene
          theme={theme}
          autoTheme={autoTheme}
          currentTrack={musicState.currentTrack}
          isPunishmentMusic={musicState.isPunishment}
          onNavigate={(next, origin) => navigate(next, origin)}
          onOpenCv={() => navigate({ view: 'cv' })}
          onOpenContact={() => setContactOpen(true)}
          onToggleTheme={toggleTheme}
          onToggleAutoTheme={toggleAutoTheme}
          onTriggerPunishment={handleTriggerPunishment}
          onResumeCalmMusic={handleResumeCalmMusic}
        />
      )}

      {route.view === 'projects' && (
        <ProjectsView
          theme={theme}
          onNavigate={(next, origin) => navigate(next, origin)}
          onToggleTheme={toggleTheme}
        />
      )}

      {route.view === 'project-detail' && (
        <ProjectDetailView
          slug={route.slug}
          theme={theme}
          onNavigate={(next, origin) => navigate(next, origin)}
          onToggleTheme={toggleTheme}
        />
      )}

      {route.view === 'about' && (
        <AboutView
          theme={theme}
          onNavigate={(next, origin) => navigate(next, origin)}
          onOpenCv={() => navigate({ view: 'cv' })}
          onOpenContact={() => setContactOpen(true)}
        />
      )}

      {route.view === 'cv' && (
        <CvView onNavigate={(next, origin) => navigate(next, origin)} />
      )}

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
