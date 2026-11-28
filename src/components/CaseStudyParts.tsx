import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const TECH_TOKEN_REGEX = /(`[^`]+`)/g;

/**
 * Renders concise analytical prose while styling backtick-wrapped technical
 * terms (`Python`, `SQLite`, `checkAccess`, `DAX`...) as subtle inline
 * monospace tags aligned with the existing theme.
 */
export function RichTechText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  if (!text.includes('`')) {
    return <span className={className}>{text}</span>;
  }

  const parts = text.split(TECH_TOKEN_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        part.startsWith('`') && part.endsWith('`') && part.length > 2 ? (
          <code
            key={idx}
            className="mx-[1px] inline-block rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)]/75 px-1.5 py-[1px] font-mono-tech text-[0.84em] font-medium leading-snug text-[var(--ink-primary)] align-baseline"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </span>
  );
}

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  bg?: 'white' | 'dark';
}

/**
 * Minimalist fullscreen HD lightbox for inspecting screenshots and R charts.
 */
export function ImageLightbox({
  image,
  onClose,
}: {
  image: LightboxImage | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => {
            soundEngine.playClick();
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] px-4 py-3 sm:px-5">
              <span className="truncate font-mono-tech text-xs text-[var(--ink-secondary)]">
                Vue haute définition
              </span>
              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover('ui')}
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                aria-label="Fermer la vue agrandie"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`flex flex-1 items-center justify-center overflow-auto p-3 sm:p-6 ${
                image.bg === 'white' ? 'bg-white' : 'bg-[#1D163C]'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="border-t border-[var(--border-soft)] px-4 py-3.5 sm:px-5">
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                {image.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
