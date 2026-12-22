import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({ onNotify }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard', 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Copy email manually: ${PROFILE.email}`, 'error');
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      onNotify('Message sent! Thank you for reaching out — I will respond shortly.', 'success');
    }, 350);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-900/[0.07] dark:border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs font-medium text-[#a67c00] dark:text-[#d4af37]">
                06. Contact
              </p>
              <h2
                className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f8fafc] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s build something dependable together
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-slate-600 dark:text-[#94a3b8]">
                Open to full-time software engineering roles, freelance full-stack builds,
                and technical SEO consulting across remote and Lahore-based teams.
              </p>

              {/* Direct Copy Email Block */}
              <div className="glass-card mt-8 rounded-xl p-5">
                <div className="text-xs font-medium text-slate-600 dark:text-[#94a3b8]">
                  Direct Email
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate font-mono text-sm text-slate-900 transition-colors hover:text-[#a67c00] dark:text-[#f8fafc] dark:hover:text-[#e7c966]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-900/12 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-900 transition-colors hover:border-[#a67c00]/60 hover:text-[#a67c00] dark:border-white/[0.1] dark:bg-[#0b1120]/80 dark:text-[#f8fafc] dark:hover:border-[#d4af37]/50 dark:hover:text-[#e7c966] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#a67c00] dark:text-[#d4af37]" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Additional contact rows */}
              <div className="mt-6 space-y-3 text-sm text-slate-700 dark:text-[#cbd5e1]">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-[#a67c00] dark:hover:text-[#e7c966]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#a67c00] dark:text-[#d4af37]" />
                  <span className="font-mono text-xs tabular-nums">{PROFILE.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-slate-600 dark:text-[#94a3b8]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#a67c00] dark:text-[#d4af37]" />
                  <span className="text-xs">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-5 border-t border-slate-900/[0.08] dark:border-white/[0.08] pt-6">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-[#94a3b8] dark:hover:text-[#f8fafc]"
              >
                <Mail className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
                Email
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-[#94a3b8] dark:hover:text-[#f8fafc]"
              >
                <Linkedin className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-[#94a3b8] dark:hover:text-[#f8fafc]"
              >
                <Github className="h-4 w-4 text-[#a67c00] dark:text-[#d4af37]" />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card space-y-5 rounded-xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-[#cbd5e1]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className={`mt-2 w-full rounded-md border bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#d4af37]/60 dark:bg-[#0b1120]/80 dark:text-[#f8fafc] dark:placeholder-[#64748b] ${
                      errors.name
                        ? 'border-rose-500/70'
                        : 'border-slate-900/15 focus:border-[#a67c00] dark:border-white/[0.1] dark:focus:border-[#d4af37]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-[#cbd5e1]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className={`mt-2 w-full rounded-md border bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#d4af37]/60 dark:bg-[#0b1120]/80 dark:text-[#f8fafc] dark:placeholder-[#64748b] ${
                      errors.email
                        ? 'border-rose-500/70'
                        : 'border-slate-900/15 focus:border-[#a67c00] dark:border-white/[0.1] dark:focus:border-[#d4af37]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-[#cbd5e1]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  className={`mt-2 w-full resize-y rounded-md border bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#d4af37]/60 dark:bg-[#0b1120]/80 dark:text-[#f8fafc] dark:placeholder-[#64748b] ${
                    errors.message
                      ? 'border-rose-500/70'
                      : 'border-slate-900/15 focus:border-[#a67c00] dark:border-white/[0.1] dark:focus:border-[#d4af37]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500 dark:text-[#64748b]">
                  Typical response within 24 hours.
                </p>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gold-shimmer inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#c4971c] to-[#e7c966] px-6 py-3 text-sm font-semibold text-[#0f172a] transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0f172a]"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
