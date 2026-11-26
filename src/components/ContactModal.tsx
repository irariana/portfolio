import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = 'contact@portfolio-dev-analyste.fr';

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 200);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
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
            onClick={handleClose}
            className="absolute inset-0 bg-[#160F0D]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="ink-frame relative z-10 w-full max-w-lg rounded-2xl bg-[var(--bg-surface)] p-6 text-[var(--ink-primary)]"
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
                  mission d’analyse.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer la fenêtre de contact"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-soft)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-blue)]" />
                <span className="font-mono-tech truncate text-xs sm:text-sm text-[var(--ink-primary)]">
                  {CONTACT_EMAIL}
                </span>
              </div>
              <button
                type="button"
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

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-5 text-center">
                <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  Message préparé
                </p>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Votre message a bien été enregistré localement. Vous pouvez
                  aussi écrire directement à l’adresse ci-dessus.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center rounded-lg border border-[var(--border-ink)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  Écrire un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Nom
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Camille Laurent"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camille@entreprise.fr"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Parlez-moi de votre besoin ou de votre projet..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-lg border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-ink)] bg-[var(--ink-primary)] px-4 py-2 text-sm font-medium text-[var(--bg-canvas)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Envoyer
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
