import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-900/[0.08] bg-slate-100/70 dark:border-white/[0.08] dark:bg-[#0b1120]/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-xs text-slate-600 dark:text-[#94a3b8]">
          &copy; {currentYear} Designed &amp; Developed by{' '}
          <span className="font-medium text-slate-900 dark:text-[#f8fafc]">
            {PROFILE.name}
          </span>
          .
        </p>

        <div className="flex items-center gap-5 text-slate-600 dark:text-[#94a3b8]">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Zohaib Liaqat"
            className="transition-colors hover:text-[#a67c00] dark:hover:text-[#e7c966]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="transition-colors hover:text-[#a67c00] dark:hover:text-[#e7c966]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="transition-colors hover:text-[#a67c00] dark:hover:text-[#e7c966]"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
