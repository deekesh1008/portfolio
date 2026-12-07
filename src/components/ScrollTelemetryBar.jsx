import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

const CHAPTERS = [
  { id: 'top', code: '01', label: 'SIGNAL & IDENTITY', href: '#top' },
  { id: 'skills', code: '02', label: 'TECHNICAL MATRIX', href: '#skills' },
  { id: 'projects', code: '03', label: 'DATA & AI SYSTEMS', href: '#projects' },
  { id: 'experience', code: '04', label: 'EXPERIENCE & CERTS', href: '#experience' },
  { id: 'contact', code: '05', label: 'CONNECT', href: '#contact' },
];

export default function ScrollTelemetryBar() {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateTelemetry = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      setProgress(ratio);

      // Determine active chapter based on viewport mid-line
      const probeY = scrollTop + window.innerHeight * 0.35;
      const sectionIds = ['top', 'skills', 'projects', 'experience', 'contact'];
      let currentIdx = 0;

      for (let i = 0; i < sectionIds.length; i += 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= probeY) {
          currentIdx = i;
        }
      }
      // Also map credentials section into chapter 04
      const credsEl = document.getElementById('credentials');
      if (credsEl && credsEl.offsetTop <= probeY) {
        const contactEl = document.getElementById('contact');
        if (!contactEl || contactEl.offsetTop > probeY) {
          currentIdx = 3;
        }
      }
      setActiveIndex(currentIdx);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateTelemetry();
        rafId = 0;
      });
    };

    updateTelemetry();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeChapter = CHAPTERS[activeIndex] || CHAPTERS[0];
  const percent = Math.round(progress * 100);

  return (
    <div className="border-t border-slate-200/70 bg-slate-50/90 dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
        {/* Active Chapter Readout */}
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <Activity
            className="h-3.5 w-3.5 shrink-0 text-emerald-600 motion-safe:animate-pulse dark:text-emerald-400"
            aria-hidden="true"
          />
          <span className="truncate font-semibold text-cyan-800 dark:text-cyan-300">
            {activeChapter.code} // {activeChapter.label}
          </span>
        </div>

        {/* Desktop Interactive Chapter Breadcrumbs */}
        <div className="hidden items-center gap-1.5 md:flex" aria-label="Scroll chapters">
          {CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <a
                key={chapter.id}
                href={chapter.href}
                className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium motion-safe:transition ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {chapter.code}
              </a>
            );
          })}
        </div>

        {/* Scroll Percentage */}
        <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
          {String(percent).padStart(3, '0')}%
        </span>
      </div>

      {/* GPU-composited progress bar using scaleX */}
      <div className="h-[2.5px] w-full bg-slate-200/70 dark:bg-slate-800/80">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#0A66C2] via-cyan-400 to-emerald-400 will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}

