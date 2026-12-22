import { useState, useRef, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';

const FILTERS: ProjectCategory[] = ['All', 'Full-Stack', 'SaaS', 'Web & SEO'];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    node.style.setProperty('--spot-x', `${x}px`);
    node.style.setProperty('--spot-y', `${y}px`);
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    node.style.transform = `perspective(1000px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(
      px * 3.5
    ).toFixed(2)}deg) translateY(-5px)`;
  };

  const handleMouseLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.transform = '';
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 26, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.52, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformStyle: 'preserve-3d' }}
      className="glass-card glass-card-hover spotlight-surface group flex flex-col justify-between rounded-2xl p-7 sm:p-8"
    >
      {/* Top Row: Index / Category / Timeframe + Quick Open Arrow */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-2.5 font-mono text-xs tabular-nums">
          <span className="font-semibold text-[#a67c00] dark:text-[#e7c966]">
            {project.index}
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
            ·
          </span>
          <span className="text-slate-600 dark:text-[#cbd5e1]">{project.category}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
            /
          </span>
          <span className="text-slate-500 dark:text-[#94a3b8]">{project.timeframe}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open details for ${project.title}`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-white/70 text-slate-700 transition-all duration-200 group-hover:rotate-12 group-hover:border-[#a67c00]/60 group-hover:text-[#a67c00] dark:border-white/[0.1] dark:bg-[#0b1120]/70 dark:text-[#cbd5e1] dark:group-hover:border-[#d4af37]/60 dark:group-hover:text-[#e7c966] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Center: Name, Subtitle, Description (no images) */}
      <div className="relative z-10 mt-6 flex-1">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-sm"
        >
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#a67c00] dark:text-[#f8fafc] dark:group-hover:text-[#e7c966]">
            {project.title}
          </h3>
        </button>
        <p className="mt-1.5 text-sm font-medium text-[#a67c00] dark:text-[#e7c966]">
          {project.subtitle}
        </p>
        <p className="mt-4 text-sm leading-[1.75] text-slate-600 dark:text-[#94a3b8]">
          {project.shortDescription}
        </p>

        {/* Key highlight preview line */}
        <ul className="mt-5 space-y-2 border-t border-slate-900/[0.08] pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/[0.06] dark:text-[#cbd5e1]/90">
          {project.highlights.slice(0, 2).map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#a67c00] dark:bg-[#d4af37]"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom: Stack metadata + Live Links & View Details */}
      <div className="relative z-10 mt-7 space-y-4 border-t border-slate-900/[0.08] pt-5 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs leading-6 text-slate-600 dark:text-[#94a3b8]">
          {project.stack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center whitespace-nowrap">
              <span>{tech}</span>
              {idx < project.stack.length - 1 && (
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

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {project.liveLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#c4971c] to-[#e7c966] px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                {link.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 transition-colors hover:text-[#a67c00] dark:text-[#cbd5e1] dark:hover:text-[#e7c966] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-sm"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="border-t border-slate-900/[0.07] dark:border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium text-[#a67c00] dark:text-[#d4af37]">
              04. Featured Work
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Selected builds &amp; live client platforms
            </h2>
          </motion.div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-900/10 bg-slate-200/70 dark:border-white/[0.08] dark:bg-[#0b1120]/80 p-1"
          >
            {FILTERS.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(cat)}
                  className={`relative whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
                    isActive
                      ? 'text-[#0f172a]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#94a3b8] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-md bg-gradient-to-r from-[#c4971c] to-[#e7c966]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure typographic 2-column project grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
