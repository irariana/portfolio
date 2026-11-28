import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = 'irariana.rakotovao@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/irariana-rakotovao/';
const GITHUB_URL = 'https://github.com/irariana';

function LinkedInLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#0A66C2" />
      <path
        d="M7.6 10.2v6.6M7.6 7.4v.1M11.1 16.8v-6.6m0 2c.5-1.2 1.5-2 2.8-2 1.8 0 2.9 1.2 2.9 3.3v3.3"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GitHubLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0"
    >
      <path
        d="M12 2.8a9.2 9.2 0 0 0-2.9 17.93c.46.08.63-.2.63-.44v-1.6c-2.56.56-3.1-1.08-3.1-1.08-.42-1.06-1.02-1.35-1.02-1.35-.84-.57.06-.56.06-.56.92.07 1.41.95 1.41.95.82 1.4 2.15 1 2.68.76.08-.6.32-1 .58-1.23-2.05-.23-4.2-1.02-4.2-4.56 0-1.01.36-1.83.95-2.48-.1-.23-.41-1.17.09-2.44 0 0 .78-.25 2.54.95a8.8 8.8 0 0 1 4.62 0c1.76-1.2 2.54-.95 2.54-.95.5 1.27.19 2.21.09 2.44.59.65.95 1.47.95 2.48 0 3.55-2.16 4.33-4.21 4.55.33.29.62.85.62 1.72v2.55c0 .25.17.53.64.44A9.2 9.2 0 0 0 12 2.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#160F0D]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="ink-frame relative z-10 w-full max-w-md rounded-2xl bg-[var(--bg-surface)] p-6 text-[var(--ink-primary)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-display text-2xl font-semibold tracking-tight"
                >
                  Prendre contact
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Disponible pour échanger autour d’un projet technique ou d’une
                  mission.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                aria-label="Fermer la fenêtre de contact"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-soft)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Copyable email address */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-coral)]" />
                <span className="font-mono-tech truncate text-xs sm:text-sm text-[var(--ink-primary)]">
                  {CONTACT_EMAIL}
                </span>
              </div>
              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    Copié
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copier
                  </>
                )}
              </button>
            </div>

            {/* Three direct contact buttons with logos */}
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => soundEngine.playClick()}
                className="group flex items-center justify-between gap-3 rounded-xl bg-[var(--ink-primary)] px-4 py-3 text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail className="h-[18px] w-[18px] shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-tight">
                      Écrire un e-mail
                    </span>
                    <span className="block truncate font-mono-tech text-[11px] opacity-75">
                      {CONTACT_EMAIL}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => soundEngine.playClick()}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-3 text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <LinkedInLogo />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-tight">
                      LinkedIn
                    </span>
                    <span className="block truncate font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      in/irariana-rakotovao
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => soundEngine.playClick()}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-3 text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <GitHubLogo />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-tight">
                      GitHub
                    </span>
                    <span className="block truncate font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      github.com/irariana
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
