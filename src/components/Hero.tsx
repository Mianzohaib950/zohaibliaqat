import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero({ onNotify }: HeroProps) {
  const [portraitError, setPortraitError] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-900/[0.07] dark:border-white/[0.06] bg-architectural-grid"
    >
      {/* Ambient subtle gold & navy depth glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 right-1/4 h-[460px] w-[460px] rounded-full bg-[#d4af37]/[0.1] dark:bg-[#d4af37]/[0.08] blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-sky-400/[0.08] dark:bg-[#38bdf8]/[0.05] blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-24">
        {/* Left Column: Primary Typography & Actions */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center lg:col-span-7"
        >
          {/* Availability indicator + location */}
          <motion.div
            variants={fadeUpItem}
            className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[#8f6a00] dark:text-[#e7c966]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </span>
            <span aria-hidden="true" className="text-slate-900/20 dark:text-white/20">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-[#94a3b8]">
              <MapPin className="h-3.5 w-3.5 text-[#a67c00] dark:text-[#d4af37]" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUpItem}
            className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.06] tracking-tight text-slate-900 dark:text-[#f8fafc]"
            style={{ textWrap: 'balance' }}
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mt-3 text-xl font-medium tracking-tight text-[#a67c00] dark:text-[#e7c966] sm:text-2xl"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.p
            variants={fadeUpItem}
            className="mt-5 max-w-xl text-base leading-[1.7] text-slate-600 dark:text-[#94a3b8]"
          >
            {PROFILE.subheadline}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div variants={fadeUpItem} className="mt-9 flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToProjects}
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#c4971c] to-[#e7c966] px-6 py-3 text-sm font-semibold text-[#0f172a] shadow-[0_12px_32px_-12px_rgba(212,175,55,0.55)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0f172a]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </motion.button>

            <motion.a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFilename}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNotify('Downloading Zohaib Liaqat CV (PDF)...', 'success')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-900/15 bg-white/80 px-6 py-3 text-sm font-medium text-slate-900 backdrop-blur-sm transition-colors duration-150 hover:border-[#a67c00]/60 hover:bg-white dark:border-white/[0.14] dark:bg-[#1e293b]/70 dark:text-[#f8fafc] dark:hover:border-[#d4af37]/50 dark:hover:bg-[#1e293b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
            >
              <Download className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
              Download CV
            </motion.a>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-slate-600 transition-colors hover:text-[#a67c00] dark:text-[#94a3b8] dark:hover:text-[#e7c966]"
            >
              Preview PDF
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Direct Social Links */}
          <motion.div
            variants={fadeUpItem}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-900/[0.08] dark:border-white/[0.08] pt-6 text-sm text-slate-600 dark:text-[#94a3b8]"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to Zohaib Liaqat"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 dark:hover:text-[#f8fafc]"
            >
              <Mail className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
              <span className="font-mono text-xs">Email</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Call Zohaib Liaqat"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 dark:hover:text-[#f8fafc]"
            >
              <Phone className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
              <span className="font-mono text-xs tabular-nums">{PROFILE.phone}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Zohaib Liaqat on LinkedIn"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 dark:hover:text-[#f8fafc]"
            >
              <Linkedin className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
              <span className="font-mono text-xs">LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Zohaib Liaqat on GitHub"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-900 dark:hover:text-[#f8fafc]"
            >
              <Github className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
              <span className="font-mono text-xs">GitHub</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Editorial Studio Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[360px]"
          >
            {/* Offset metallic gold hairline accent frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-[22px] border border-[#d4af37]/30 dark:border-[#d4af37]/25"
            />
            <div className="glass-card relative overflow-hidden rounded-2xl p-2 shadow-[0_28px_64px_-28px_rgba(15,23,42,0.45)] dark:shadow-[0_28px_64px_-28px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0b1120]">
                {!portraitError ? (
                  <img
                    src={PROFILE.portrait}
                    alt="Zohaib Liaqat — Associate Software Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1e293b] to-[#0b1120] p-6 text-center">
                    <User className="h-12 w-12 text-[#d4af37]" />
                    <span className="mt-3 text-base font-semibold text-[#f8fafc]">
                      {PROFILE.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Clean unclipped caption footer beneath portrait */}
              <div className="flex items-center justify-between gap-3 px-2.5 pb-1.5 pt-3">
                <div>
                  <p className="text-sm font-semibold leading-tight text-slate-900 dark:text-[#f8fafc]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#a67c00] dark:text-[#e7c966]">
                    Associate Software Engineer
                  </p>
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-[#94a3b8]">
                  PK
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
