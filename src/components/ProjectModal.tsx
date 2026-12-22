import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          style={{ perspective: 1200 }}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/65 dark:bg-[#020617]/80 backdrop-blur-sm"
          />

          {/* Pure typographic case-study modal with subtle 3D flip-in */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, rotateX: 8, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white dark:border-white/[0.12] dark:bg-[#0f172a] shadow-2xl"
          >
            {/* Accent top gold hairline */}
            <div className="h-[3px] w-full bg-gradient-to-r from-[#a67c00] via-[#d4af37] to-[#e7c966]" />

            {/* Sticky modal top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-900/10 bg-white/95 dark:border-white/[0.08] dark:bg-[#0f172a]/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 font-mono text-xs text-[#a67c00] dark:text-[#e7c966] tabular-nums">
                <span>Project {project.index}</span>
                <span aria-hidden="true" className="text-slate-400 dark:text-white/25">
                  ·
                </span>
                <span className="text-slate-600 dark:text-[#94a3b8]">{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-900/10 bg-slate-100 text-slate-900 transition-colors hover:border-[#a67c00]/60 hover:text-[#a67c00] dark:border-white/[0.08] dark:bg-[#1e293b]/70 dark:text-[#f8fafc] dark:hover:border-[#d4af37]/50 dark:hover:text-[#e7c966] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="overflow-y-auto px-6 py-7 sm:px-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#a67c00] dark:text-[#e7c966]">
                  {project.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-600 dark:text-[#94a3b8]">
                  <span>{project.role}</span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-white/25">
                    /
                  </span>
                  <span className="tabular-nums">{project.timeframe}</span>
                </div>

                {/* Live site buttons */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {project.liveLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-shimmer inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#c4971c] to-[#e7c966] px-4 py-2 text-xs font-semibold text-[#0f172a] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                    >
                      {link.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>

                <p className="mt-6 text-sm leading-[1.75] text-slate-700 dark:text-[#cbd5e1] sm:text-base">
                  {project.summary}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-7 border-t border-slate-900/10 dark:border-white/[0.08] pt-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-[#f8fafc]">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-[#94a3b8]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a67c00] dark:text-[#d4af37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Notes */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-900/10 dark:border-white/[0.08] pt-6 sm:grid-cols-2">
                {project.architectureNotes.map((note) => (
                  <div
                    key={note.label}
                    className="rounded-xl border border-slate-900/10 bg-slate-50 dark:border-white/[0.08] dark:bg-[#1e293b]/55 p-4"
                  >
                    <div className="font-mono text-xs font-medium text-[#a67c00] dark:text-[#e7c966]">
                      {note.label}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-[#cbd5e1]">
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="mt-7 border-t border-slate-900/10 dark:border-white/[0.08] pt-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-[#f8fafc]">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs leading-6 text-slate-700 dark:text-[#cbd5e1]">
                  {project.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center whitespace-nowrap">
                      <span>{tech}</span>
                      {idx < project.stack.length - 1 && (
                        <span aria-hidden="true" className="ml-2 text-slate-300 dark:text-white/25">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Prev/Next navigation */}
            <div className="flex items-center justify-between border-t border-slate-900/10 bg-slate-50 dark:border-white/[0.08] dark:bg-[#0b1120]/80 px-6 py-4">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 transition-colors hover:text-[#a67c00] dark:text-[#cbd5e1] dark:hover:text-[#e7c966] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous Project
              </button>
              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 transition-colors hover:text-[#a67c00] dark:text-[#cbd5e1] dark:hover:text-[#e7c966] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-sm"
              >
                Next Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
