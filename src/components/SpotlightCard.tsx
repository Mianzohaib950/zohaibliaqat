import { useCallback, useRef, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  liftY?: number;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  delay = 0,
  liftY = -4,
  tilt = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      node.style.setProperty('--spot-x', `${x}px`);
      node.style.setProperty('--spot-y', `${y}px`);

      if (tilt) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        node.style.transform = `perspective(900px) rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(
          px * 4
        ).toFixed(2)}deg) translateY(${liftY}px)`;
      }
    },
    [liftY, tilt],
  );

  const handleMouseLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    if (tilt) {
      node.style.transform = '';
    }
  }, [tilt]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={tilt ? undefined : { y: liftY }}
      className={`glass-card glass-card-hover spotlight-surface ${className}`}
    >
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </motion.div>
  );
}
