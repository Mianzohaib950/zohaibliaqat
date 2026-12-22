import { motion } from 'framer-motion';
import { GraduationCap, Globe } from 'lucide-react';
import { EDUCATION, LANGUAGES } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  return (
    <section
      id="education"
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
            05. Education &amp; Languages
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Academic foundation &amp; communication
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <SpotlightCard delay={0} tilt className="rounded-xl p-7 lg:col-span-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#a67c00] dark:text-[#e7c966]">
                  <GraduationCap className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
                  <span>Degree</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-[#f8fafc]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#94a3b8]">
                  {EDUCATION.institution}
                </p>
              </div>
              <div className="sm:text-right">
                <div className="font-mono text-xs text-slate-700 dark:text-[#cbd5e1] tabular-nums">
                  {EDUCATION.period}
                </div>
                <div className="mt-1 font-mono text-sm font-medium text-[#a67c00] dark:text-[#e7c966] tabular-nums">
                  CGPA: {EDUCATION.cgpa}
                </div>
              </div>
            </div>

            <ul className="mt-6 space-y-2 border-t border-slate-900/[0.08] dark:border-white/[0.06] pt-5 text-sm leading-relaxed text-slate-600 dark:text-[#94a3b8]">
              {EDUCATION.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#a67c00]/80 dark:bg-[#d4af37]/80"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard delay={0.08} tilt className="rounded-xl p-7 lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#a67c00] dark:text-[#e7c966]">
                <Globe className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
                <span>Languages</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-[#f8fafc]">
                Spoken &amp; Written
              </h3>
            </div>

            <div className="mt-6 space-y-4 border-t border-slate-900/[0.08] dark:border-white/[0.06] pt-5">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="flex items-baseline justify-between gap-4">
                  <span className="text-base font-medium text-slate-900 dark:text-[#f8fafc]">
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs text-slate-600 dark:text-[#94a3b8]">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
