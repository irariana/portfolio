import { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { TransitionOrigin } from '../types';

interface PageTransitionProps {
  isTransitioning: boolean;
  origin: TransitionOrigin;
  label?: string;
}

export function PageTransition({
  isTransitioning,
  origin,
  label,
}: PageTransitionProps) {
  const maxRadius = useMemo(() => {
    if (typeof window === 'undefined') return 1800;
    const dx = Math.max(origin.x, window.innerWidth - origin.x);
    const dy = Math.max(origin.y, window.innerHeight - origin.y);
    return Math.ceil(Math.hypot(dx, dy) + 48);
  }, [origin.x, origin.y]);

  const clipOrigin = `${Math.round(origin.x)}px ${Math.round(origin.y)}px`;

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="radial-iris"
          initial={{
            clipPath: `circle(0px at ${clipOrigin})`,
            opacity: 0.96,
          }}
          animate={{
            clipPath: `circle(${maxRadius}px at ${clipOrigin})`,
            opacity: 1,
          }}
          exit={{
            opacity: 0,
            transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
          }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-[var(--ink-primary)]"
        >
          {/* Subtle expanding ligne-claire ink ring centered on the click origin */}
          <motion.div
            initial={{ scale: 0.1, opacity: 0.85 }}
            animate={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: origin.x - 90,
              top: origin.y - 90,
              width: 180,
              height: 180,
            }}
            className="absolute rounded-full border-2 border-[var(--accent-coral)]"
          />

          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-xl font-semibold tracking-tight text-[var(--bg-canvas)]"
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
