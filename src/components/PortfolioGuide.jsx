import { useEffect, useState } from 'react';
import {
  X,
  Linkedin,
  ExternalLink,
  Layers,
  Mail,
  Sparkles,
  ChevronUp,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EXTERNAL_LINK_ATTRS, LINKS, getSafeUrl } from '../data/links';

const SECTION_TIPS = [
  {
    id: 'top',
    tag: 'Welcome',
    message:
      'Hi! I’m Navi, your data guide. Start with Deekesh’s LinkedIn or toggle Live Stream Mode in Command Telemetry!',
  },
  {
    id: 'skills',
    tag: 'Tech Matrix',
    message:
      'Explore his core stack: Python, SQL window functions, FastAPI, LangChain, FAISS, and Supabase PostgreSQL.',
  },
  {
    id: 'projects',
    tag: 'Projects',
    message:
      'Check out the Live Render Dashboard or tap any project card to inspect the data architecture!',
  },
  {
    id: 'experience',
    tag: 'Experience',
    message:
      'See how he engineered MySQL ETL workflows and data validation pipelines at E-Suvidha Technologies.',
  },
  {
    id: 'credentials',
    tag: 'Credentials',
    message:
      'Verified by Oracle AI Foundations, NPTEL OOP (Elite) certificate PDF, HackerRank SQL, and Code Clash 2nd Place.',
  },
  {
    id: 'contact',
    tag: 'Let’s Connect',
    message:
      'Ready to reach out? Connect on LinkedIn or tap his email to open your mail app directly!',
  },
];

export default function PortfolioGuide() {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 768;
  });
  const [activeTipIndex, setActiveTipIndex] = useState(0);

  const linkedinHref = getSafeUrl(PROFILE.links.linkedin);
  const liveDashboardHref = getSafeUrl(LINKS.projects.multiSourceAnalytics.live);
  const mailtoHref = getSafeUrl(PROFILE.mailtoHref);

  useEffect(() => {
    let rafId = 0;

    const detectSection = () => {
      const probeY = window.scrollY + window.innerHeight * 0.4;
      let idx = 0;
      for (let i = 0; i < SECTION_TIPS.length; i += 1) {
        const el = document.getElementById(SECTION_TIPS[i].id);
        if (el && el.offsetTop <= probeY) {
          idx = i;
        }
      }
      setActiveTipIndex(idx);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        detectSection();
        rafId = 0;
      });
    };

    detectSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeTip = SECTION_TIPS[activeTipIndex] || SECTION_TIPS[0];

  return (
    <aside
      aria-label="Interactive portfolio guide"
      className="guide-safe-pos fixed z-40 flex max-w-[calc(100vw-1rem)] flex-col items-end gap-2.5"
    >
      {/* Expanded Speech & Quick-Jump Panel */}
      {isOpen && (
        <div className="max-h-[calc(100dvh-10rem)] w-[21rem] max-w-[calc(100vw-1rem)] overflow-y-auto rounded-2xl border border-cyan-500/35 bg-white/95 p-4 shadow-2xl shadow-slate-950/20 backdrop-blur-xl dark:border-cyan-400/35 dark:bg-slate-900/95 dark:shadow-cyan-950/40 sm:max-h-[calc(100dvh-5rem)]">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                Navi · {activeTip.tag}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize portfolio guide"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 motion-safe:transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
            {activeTip.message}
          </p>

          {/* Clickable Quick-Jump Chips */}
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            {linkedinHref && (
              <a
                href={linkedinHref}
                {...EXTERNAL_LINK_ATTRS}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0A66C2] px-2.5 py-2 font-mono text-xs font-semibold text-white motion-safe:transition hover:bg-[#004182] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Linkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>See LinkedIn</span>
              </a>
            )}

            {liveDashboardHref && (
              <a
                href={liveDashboardHref}
                {...EXTERNAL_LINK_ATTRS}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-2 font-mono text-xs font-semibold text-cyan-800 motion-safe:transition hover:bg-cyan-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-cyan-300"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Live Dashboard</span>
              </a>
            )}

            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 font-mono text-xs font-semibold text-slate-800 motion-safe:transition hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Projects</span>
            </a>

            {mailtoHref && (
              <a
                href={mailtoHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-2 font-mono text-xs font-semibold text-emerald-800 motion-safe:transition hover:bg-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Email Direct</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Animated SVG Pipeline-Bot Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Collapse portfolio guide' : 'Open portfolio guide'}
        className="group flex h-10 w-10 items-center justify-center rounded-full border border-cyan-500/45 bg-slate-900/95 p-1 text-white shadow-xl shadow-cyan-950/30 backdrop-blur-md motion-safe:transition hover:scale-105 hover:border-cyan-400 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:bg-slate-900 sm:h-auto sm:min-h-[52px] sm:w-auto sm:justify-start sm:gap-2.5 sm:p-1.5 sm:pr-3.5"
      >
        <span className="animate-bot-float flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/25 via-sky-500/20 to-emerald-500/25 ring-1 ring-cyan-400/40 sm:h-11 sm:w-11">
          {/* Custom SVG Pipeline-Bot Mascot */}
          <svg
            viewBox="0 0 48 48"
            className="h-7 w-7 sm:h-9 sm:w-9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Antenna */}
            <line x1="24" y1="7" x2="24" y2="12" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="24" cy="6" r="2.5" fill="#34D399" />

            {/* Waving Left Arm */}
            <path
              d="M11 26C8 23 7 19 9 16"
              stroke="#22D3EE"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-bot-wave"
            />
            {/* Right Arm */}
            <path
              d="M37 26C39 28 39 31 37 33"
              stroke="#22D3EE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Bot Head / Body */}
            <rect
              x="12"
              y="13"
              width="24"
              height="22"
              rx="7"
              fill="#0F172A"
              stroke="#38BDF8"
              strokeWidth="2.2"
            />

            {/* Visor Screen */}
            <rect x="15.5" y="18" width="17" height="9" rx="3.5" fill="#020617" />

            {/* Blinking Eyes */}
            <rect
              x="18.5"
              y="21"
              width="3.2"
              height="3.6"
              rx="1.5"
              fill="#22D3EE"
              className="animate-bot-blink"
            />
            <rect
              x="26.3"
              y="21"
              width="3.2"
              height="3.6"
              rx="1.5"
              fill="#34D399"
              className="animate-bot-blink"
            />

            {/* Friendly Smile / Data Pulse */}
            <path
              d="M20 30.5C21.5 32 26.5 32 28 30.5"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <span className="hidden items-center gap-1.5 font-mono text-xs font-semibold text-cyan-200 sm:flex">
          <span>{isOpen ? 'Hide Guide' : 'Guide'}</span>
          <ChevronUp
            className={`h-3.5 w-3.5 motion-safe:transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </span>
      </button>
    </aside>
  );
}

