import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, FileText, Github, Linkedin, X } from 'lucide-react';

interface CvDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const EDUCATION_ITEMS = [
  {
    period: '2025 - En cours',
    title: 'BUT Sciences des Données (2e année)',
    place: 'IUT de Sophia Antipolis',
  },
  {
    period: '2025',
    title: 'Baccalauréat Général',
    place: 'Lycée Français, Tananarive · Spé. Maths & Physique-Chimie',
  },
];

const PATH_ITEMS = [
  {
    period: '2022 - 2024',
    title: 'Bénévolat éducatif',
    place: 'Centre d’éducation local',
    summary: 'Soutien scolaire et activités pédagogiques auprès d’élèves en difficulté.',
  },
  {
    period: '2023',
    title: 'Finaliste · Rallye Mathématiques de Madagascar',
    place: '19e édition',
    summary: 'Finaliste en catégorie C (seconde et première).',
  },
  {
    period: '2022',
    title: 'Stage d’observation',
    place: 'BNI Madagascar, Agence 67ha Nord',
    summary: 'Découverte du fonctionnement d’une agence bancaire.',
  },
];

export function CvDrawer({ open, onClose, onOpenContact }: CvDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleDownloadSummary = () => {
    const content = [
      'IRARIANA RAKOTOVAO · DÉVELOPPEUR DATA',
      '========================================',
      'E-mail : irariana.rakotovao@gmail.com',
      'LinkedIn : https://www.linkedin.com/in/irariana-rakotovao/',
      'GitHub : https://github.com/irariana',
      '',
      'FORMATIONS',
      ...EDUCATION_ITEMS.map(
        (item) => `- ${item.period} | ${item.title} (${item.place})`
      ),
      '',
      'PARCOURS',
      ...PATH_ITEMS.map(
        (item) => `- ${item.period} | ${item.title} (${item.place})\n  ${item.summary}`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Irariana-Rakotovao.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#160F0D]/55"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-md flex-col border-l border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl will-change-transform"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-soft)] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-[var(--accent-coral)]" />
                <h2
                  id="cv-drawer-title"
                  className="font-display text-xl font-semibold tracking-tight"
                >
                  CV &amp; Liens
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le panneau CV"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5 space-y-5">
              <div>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Étudiant en 2e année de BUT Sciences des Données à l’IUT de
                  Sophia Antipolis.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-ink)] bg-[var(--ink-primary)] px-3.5 py-2 text-xs font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Télécharger la synthèse
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenContact();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer whitespace-nowrap"
                  >
                    Me contacter
                  </button>
                </div>
              </div>

              <section aria-labelledby="cv-edu-heading" className="space-y-2.5">
                <h3
                  id="cv-edu-heading"
                  className="font-display text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Formations
                </h3>
                <div className="divide-y divide-[var(--border-soft)] border-t border-b border-[var(--border-soft)]">
                  {EDUCATION_ITEMS.map((item) => (
                    <div key={item.title} className="py-2.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-sm font-medium text-[var(--ink-primary)]">
                          {item.title}
                        </p>
                        <span className="shrink-0 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        {item.place}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="cv-exp-heading" className="space-y-2.5">
                <h3
                  id="cv-exp-heading"
                  className="font-display text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Parcours
                </h3>
                <div className="divide-y divide-[var(--border-soft)] border-t border-b border-[var(--border-soft)]">
                  {PATH_ITEMS.map((item) => (
                    <div key={item.title} className="py-2.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-sm font-medium text-[var(--ink-primary)]">
                          {item.title}
                        </p>
                        <span className="shrink-0 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                        {item.place}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="cv-links-heading" className="space-y-2.5">
                <h3
                  id="cv-links-heading"
                  className="font-display text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Profils &amp; Réseaux
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://github.com/irariana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-soft)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4 text-[var(--accent-blue)]" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/irariana-rakotovao/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-soft)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[var(--accent-teal)]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </section>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
