import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

const STRIP_COUNT = 5;

export function IntroFlipCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-flip-curtain"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex overflow-hidden"
          style={{ perspective: 1400 }}
          exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.55 } }}
        >
          {/* 5 vertical drop + 3D flip-flop shutter panels */}
          {Array.from({ length: STRIP_COUNT }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ rotateY: 0, y: 0, opacity: 1 }}
              exit={{
                rotateY: i % 2 === 0 ? 85 : -85,
                y: i % 2 === 0 ? '-100%' : '100%',
                opacity: 0.2,
                transition: {
                  duration: 0.65,
                  delay: i * 0.06,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: i % 2 === 0 ? 'top center' : 'bottom center',
              }}
              className="relative h-full flex-1 border-r border-white/[0.06] bg-slate-900 dark:bg-[#0b1120] last:border-r-0"
            >
              {/* Subtle metallic gold edge accent */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#a67c00] via-[#d4af37] to-[#e7c966] opacity-80" />
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#e7c966] via-[#d4af37] to-[#a67c00] opacity-50" />
            </motion.div>
          ))}

          {/* Center 3D flip-in brand mark that splits away */}
          <motion.div
            initial={{ opacity: 0, rotateX: -75, scale: 0.88 }}
            animate={{
              opacity: 1,
              rotateX: 0,
              scale: 1,
              transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
            }}
            exit={{
              opacity: 0,
              rotateX: 75,
              y: -30,
              scale: 0.94,
              transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span className="text-3xl font-bold tracking-tight text-[#f8fafc] sm:text-5xl">
              {PROFILE.name}
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 h-[2px] w-28 origin-center bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
            />
            <span className="mt-3 font-mono text-xs tracking-[0.2em] text-[#e7c966]">
              Associate Software Engineer
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
