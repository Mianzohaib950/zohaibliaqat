import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { IntroFlipCurtain } from './components/IntroFlipCurtain';
import { PROJECTS, type ProjectItem } from './data/portfolio';

interface ToastState {
  id: number;
  message: string;
  variant: 'success' | 'error';
}

type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'zohaib-portfolio-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback(
    (message: string, variant: 'success' | 'error' = 'success') => {
      setToast({ id: Date.now(), message, variant });
    },
    [],
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleNavigateProject = useCallback((direction: 'prev' | 'next') => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      if (idx === -1) return current;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx];
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0f172a] dark:text-[#f8fafc] transition-colors duration-300">
        <IntroFlipCurtain />
        <div className="no-print">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <Hero onNotify={showToast} />
            <About />
            <Skills />
            <Experience />
            <Projects onSelectProject={setSelectedProject} />
            <Education />
            <Contact onNotify={showToast} />
          </main>
          <Footer />
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigateProject}
        />

        {/* Accessible Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="no-print fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-slate-900/10 bg-white/95 px-4 py-3 text-sm text-slate-900 shadow-2xl backdrop-blur-md dark:border-white/[0.12] dark:bg-[#1e293b]/95 dark:text-[#f8fafc]"
            >
              {toast.variant === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
              )}
              <span className="text-xs leading-relaxed text-slate-700 dark:text-[#e2e8f0]">
                {toast.message}
              </span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToast(null)}
                className="ml-1 shrink-0 text-slate-400 transition-colors hover:text-slate-900 dark:text-[#94a3b8] dark:hover:text-[#f8fafc] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
