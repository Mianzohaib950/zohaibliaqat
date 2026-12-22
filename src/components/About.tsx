import { motion } from 'framer-motion';
import { PROFILE, STATS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function About() {
  return (
    <section id="about" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#a67c00] dark:text-[#d4af37]">
              01. About
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Engineering clean, production-ready web systems
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-base leading-[1.75] text-slate-600 dark:text-[#94a3b8]">
              {PROFILE.bio}
            </p>
          </div>
        </motion.div>

        {/* Full-width 4-column Bento Stat Row with spotlight hover */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <SpotlightCard
              key={stat.label}
              delay={index * 0.08}
              tilt
              className="rounded-xl p-6"
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-slate-900 dark:text-[#f8fafc] tabular-nums">
                {stat.value}
              </div>
              <div className="mt-4 border-t border-slate-900/[0.08] dark:border-white/[0.06] pt-3">
                <div className="text-sm font-semibold text-[#a67c00] dark:text-[#e7c966]">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-[#94a3b8]">
                  {stat.detail}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
