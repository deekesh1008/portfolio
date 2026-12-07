import { useState } from 'react';
import { Menu, X, Sun, Moon, Terminal, Linkedin, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';
import ScrollTelemetryBar from './ScrollTelemetryBar';

const NAV_ITEMS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const linkedinHref = getSafeUrl(PROFILE.links.linkedin);

  return (
    <header className="safe-top safe-x sticky top-0 z-40 border-b border-slate-200/85 bg-white/85 backdrop-blur-xl dark:border-slate-800/85 dark:bg-[#050811]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-3 rounded-lg pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/10 font-mono text-base font-bold text-cyan-700 motion-safe:transition group-hover:border-cyan-400 group-hover:bg-cyan-500/20 dark:text-cyan-400">
            <Terminal className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-slate-900 dark:text-white">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-xs text-slate-600 dark:text-slate-300">
              {PROFILE.role}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-base font-medium text-slate-700 motion-safe:transition hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {linkedinHref && (
            <a
              href={linkedinHref}
              {...EXTERNAL_LINK_ATTRS}
              aria-label="Connect on LinkedIn"
              className="relative inline-flex min-h-[44px] items-center gap-1.5 overflow-hidden rounded-lg border border-[#0A66C2]/40 bg-[#0A66C2] px-3.5 py-2 text-sm font-semibold text-white shadow-sm motion-safe:transition hover:bg-[#004182] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-base"
            >
              <span
                aria-hidden="true"
                className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-10 bg-white/20 blur-[2px]"
              />
              <Linkedin className="relative h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="relative hidden sm:inline">LinkedIn</span>
              <ArrowUpRight className="relative h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 motion-safe:transition hover:border-slate-400 hover:bg-slate-100 active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5 text-slate-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 motion-safe:transition hover:bg-slate-100 active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#050811] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-medium text-slate-700 motion-safe:transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
            {linkedinHref && (
              <a
                href={linkedinHref}
                {...EXTERNAL_LINK_ATTRS}
                onClick={() => setMobileOpen(false)}
                className="mt-1.5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0A66C2] px-4 py-2.5 text-base font-semibold text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </nav>
        </div>
      )}

      {/* Scroll-Linked Chapter & Progress Telemetry Bar */}
      <ScrollTelemetryBar />
    </header>
  );
}
