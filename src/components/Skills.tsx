import { motion } from 'framer-motion';
import { MARQUEE_STACK, SKILL_GROUPS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function Skills() {
  const repeated = [...MARQUEE_STACK, ...MARQUEE_STACK];

  return (
    <section
      id="skills"
      className="border-t border-slate-900/[0.07] dark:border-white/[0.06] py-20 lg:py-24"
    >
      {/* Subtle animated stack marquee divider */}
      <div
        aria-hidden="true"
        className="mb-16 overflow-hidden border-y border-slate-900/[0.07] bg-slate-100/80 dark:border-white/[0.06] dark:bg-[#0b1120]/50 py-4"
      >
        <div className="animate-marquee items-center gap-8 pr-8">
          {repeated.map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-xs font-medium tracking-wide text-slate-600 dark:text-[#94a3b8]"
            >
              <span className="transition-colors hover:text-[#a67c00] dark:hover:text-[#e7c966]">
                {tech}
              </span>
              <span className="text-[#a67c00]/60 dark:text-[#d4af37]/50">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-[#a67c00] dark:text-[#d4af37]">
            02. Technical Skills
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Modern full-stack tooling from schema to search indexing
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-slate-600 dark:text-[#94a3b8]">
            Focused on reliable React and Next.js ecosystems, hardened PostgreSQL backends,
            third-party commerce integrations, and measurable technical SEO.
          </p>
        </motion.div>

        {/* Categorized grid with interactive spotlight glow */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <SpotlightCard
              key={group.title}
              delay={index * 0.06}
              liftY={-4}
              className={`rounded-xl p-6 ${
                index === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-[#f8fafc]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs text-[#a67c00] dark:text-[#d4af37] tabular-nums">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94a3b8]">
                  {group.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-900/[0.08] dark:border-white/[0.06] pt-4 font-mono text-xs leading-6 text-slate-700 dark:text-[#cbd5e1]">
                {group.items.map((item, i) => (
                  <span key={item} className="inline-flex items-center whitespace-nowrap">
                    <span className="transition-colors hover:text-[#a67c00] dark:hover:text-[#e7c966]">
                      {item}
                    </span>
                    {i < group.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="ml-2 text-slate-900/20 dark:text-white/20"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
