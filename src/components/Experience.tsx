import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="border-t border-slate-900/[0.07] dark:border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-[#a67c00] dark:text-[#d4af37]">
            03. Experience
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Professional journey &amp; engineering roles
          </h2>
        </motion.div>

        {/* Clean vertical timeline with animated scroll-linked progress line */}
        <div ref={timelineRef} className="relative mt-12 space-y-8 pl-7 md:pl-10">
          {/* Base hairline track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-3 w-px bg-slate-900/10 dark:bg-white/[0.1] md:left-[9px]"
          />
          {/* Animated gold scroll progress overlay */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: '50% 0%' }}
            className="absolute bottom-2 left-[7px] top-3 w-px bg-gradient-to-b from-[#a67c00] via-[#d4af37] to-[#e7c966] md:left-[9px]"
          />

          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -2 }}
              className="relative"
            >
              {/* Subtle timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-7 top-7 h-[15px] w-[15px] rounded-full border md:-left-10 md:h-[19px] md:w-[19px] ${
                  index === 0
                    ? 'border-[#a67c00] dark:border-[#d4af37] bg-white dark:bg-[#0f172a] shadow-[0_0_0_4px_rgba(212,175,55,0.16)]'
                    : 'border-slate-400/60 dark:border-white/25 bg-white dark:bg-[#0f172a]'
                }`}
              >
                {index === 0 && (
                  <span className="absolute inset-1 rounded-full bg-[#a67c00] dark:bg-[#d4af37]" />
                )}
              </span>

              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
                }}
                className="glass-card glass-card-hover spotlight-surface rounded-xl p-6 sm:p-7"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-[#f8fafc]">
                      {exp.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#a67c00] dark:text-[#e7c966]">
                      <span className="font-medium">{exp.company}</span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-white/25">
                        ·
                      </span>
                      <span className="text-slate-600 dark:text-[#94a3b8]">{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-x-2 font-mono text-xs text-slate-700 dark:text-[#cbd5e1] tabular-nums sm:text-right">
                    <span>{exp.period}</span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-white/25">
                      /
                    </span>
                    <span className="text-slate-500 dark:text-[#94a3b8]">{exp.type}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-900/[0.08] dark:border-white/[0.06] pt-5 text-sm leading-[1.7] text-slate-600 dark:text-[#94a3b8]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#a67c00]/80 dark:bg-[#d4af37]/80"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
