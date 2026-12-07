import { useState } from 'react';
import {
  Copy,
  Check,
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';
import RevealOnScroll from './RevealOnScroll';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const linkedinHref = getSafeUrl(PROFILE.links.linkedin);
  const githubHref = getSafeUrl(PROFILE.links.github);
  const mailtoHref = getSafeUrl(PROFILE.mailtoHref);
  const telHref = getSafeUrl(PROFILE.phoneHref);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      if (mailtoHref) window.location.href = mailtoHref;
    }
  };

  return (
    <footer
      id="contact"
      className="safe-bottom safe-x bg-white/90 pt-14 backdrop-blur-md dark:bg-[#050811]/90 sm:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Bold LinkedIn Spotlight Card */}
        {linkedinHref && (
          <RevealOnScroll>
            <div className="relative mb-6 overflow-hidden rounded-2xl border border-[#0A66C2]/40 bg-gradient-to-r from-[#0A66C2]/15 via-cyan-500/10 to-emerald-500/10 p-6 shadow-lg shadow-[#0A66C2]/10 dark:border-[#0A66C2]/50 dark:from-[#0A66C2]/25 dark:via-cyan-500/10 dark:to-violet-500/10 sm:p-8">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/35 bg-[#0A66C2]/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A66C2] dark:text-sky-300">
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>06 / Primary Recruiter Channel</span>
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
                    Connect with me on LinkedIn
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
                    Fastest way to review my Data Engineering, Python, FastAPI, and AI systems or
                    message me directly about open opportunities.
                  </p>
                </div>

                <a
                  href={linkedinHref}
                  {...EXTERNAL_LINK_ATTRS}
                  className="group relative inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-sky-400/50 bg-[#0A66C2] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#0A66C2]/30 motion-safe:transition hover:-translate-y-0.5 hover:bg-[#004182] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span
                    aria-hidden="true"
                    className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-14 bg-white/25 blur-[3px]"
                  />
                  <Linkedin className="relative h-5 w-5" aria-hidden="true" />
                  <span className="relative">Connect on LinkedIn</span>
                  <ArrowUpRight
                    className="relative h-5 w-5 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* Direct Contact Card */}
        <RevealOnScroll delayMs={80}>
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/70 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                  Direct Channels
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white md:text-2xl">
                  Let’s build reliable data & AI systems.
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
                  Open to Data Engineer, AI Engineer, Python Developer, and FastAPI Developer
                  roles. Reach out directly via email, phone, or GitHub.
                </p>
              </div>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-base font-semibold text-white motion-safe:transition hover:bg-slate-800 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Deekesh</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 motion-safe:transition hover:bg-slate-100 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <span>Copied: {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-base dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-slate-700 motion-safe:transition hover:text-cyan-700 dark:text-slate-200 dark:hover:text-cyan-400 sm:text-base"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                )}
                {telHref && (
                  <a
                    href={telHref}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-slate-700 motion-safe:transition hover:text-cyan-700 dark:text-slate-200 dark:hover:text-cyan-400 sm:text-base"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                )}
                <span className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                {linkedinHref && (
                  <a
                    href={linkedinHref}
                    {...EXTERNAL_LINK_ATTRS}
                    aria-label="LinkedIn profile"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2.5 py-1.5 font-mono text-base font-semibold text-[#0A66C2] motion-safe:transition hover:bg-[#0A66C2]/10 dark:text-sky-400 dark:hover:bg-sky-400/10"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {githubHref && (
                  <a
                    href={githubHref}
                    {...EXTERNAL_LINK_ATTRS}
                    aria-label="GitHub profile"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2.5 py-1.5 font-mono text-base font-medium text-slate-700 motion-safe:transition hover:bg-slate-200/70 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 pb-20 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:pb-16">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono">Built with React, Vite & Tailwind CSS · Render Static Site</p>
        </div>
      </div>
    </footer>
  );
}
