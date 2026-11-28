import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, FileText, Github, Linkedin, X } from 'lucide-react';

interface CvDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const EXPERIENCE_ITEMS = [
  {
    period: '2024 — Présent',
    role: 'Développeur Full-Stack & Analyste',
    context: 'Applications métier, modèles de données et tableaux de bord opérationnels.',
  },
  {
    period: '2022 — 2024',
    role: 'Analyste Logiciel & Données',
    context: 'Structuration de pipelines SQL/Python, automatisation et restitution décisionnelle.',
  },
  {
    period: '2020 — 2022',
    role: 'Développeur Web Junior',
    context: 'Interfaces TypeScript / React, intégration d’API et qualité logicielle.',
  },
];

export function CvDrawer({ open, onClose, onOpenContact }: CvDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadSummary = () => {
    const content = [
      'CV — DÉVELOPPEUR · ANALYSTE',
      '========================================',
      '',
      'PROFIL',
      'Conception d’applications web fiables et analyse de données structurées,',
      'avec un accent particulier sur la clarté des interfaces et la rigueur métier.',
      '',
      'EXPÉRIENCES (MODÈLE À PERSONNALISER)',
      ...EXPERIENCE_ITEMS.map(
        (item) => `- ${item.period} | ${item.role}\n  ${item.context}`
      ),
      '',
      'COMPÉTENCES PRINCIPALES',
      '- Développement : TypeScript, React, Node.js, HTML/CSS, API REST',
      '- Analyse & Données : SQL, Python, modélisation, visualisation, audit',
      '- Méthodes : Git, tests automatisés, documentation technique',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Developpeur-Analyste.txt';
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
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#160F0D]/55 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-soft)] px-6 py-5">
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

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              <div>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Synthèse du parcours et accès directs aux profils techniques.
                  Ce dossier est structuré pour être remplacé facilement par votre
                  document PDF définitif.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-ink)] bg-[var(--ink-primary)] px-4 py-2 text-sm font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    Télécharger la synthèse
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenContact();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer whitespace-nowrap"
                  >
                    Me contacter
                  </button>
                </div>
              </div>

              <section aria-labelledby="cv-exp-heading" className="space-y-4">
                <h3
                  id="cv-exp-heading"
                  className="font-display text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Parcours récent
                </h3>
                <div className="divide-y divide-[var(--border-soft)] border-t border-b border-[var(--border-soft)]">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <div key={item.period} className="py-4">
                      <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                        {item.period}
                      </p>
                      <p className="mt-1 font-medium text-[var(--ink-primary)]">
                        {item.role}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.context}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="cv-links-heading" className="space-y-3">
                <h3
                  id="cv-links-heading"
                  className="font-display text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Profils &amp; Réseaux
                </h3>
                <div className="flex flex-col gap-2">
                  <a
                    href="https://github.com/irariana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-soft)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[var(--accent-blue)]" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/irariana-rakotovao/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-soft)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[var(--accent-teal)]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
