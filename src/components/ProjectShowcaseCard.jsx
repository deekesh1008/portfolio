import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
} from 'lucide-react';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';

const VISUAL_STYLES = {
  'multi-source-analytics-dashboard': {
    glow: 'from-cyan-500/25 via-sky-500/10 to-emerald-500/20',
    edge: 'border-cyan-500/30 dark:border-cyan-400/25 hover:border-cyan-500/60 dark:hover:border-cyan-400/60',
    node: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-100',
    line: 'text-cyan-300',
    dot: 'bg-cyan-300',
  },
  'aivoa-vendor-complaint-system': {
    glow: 'from-violet-500/25 via-fuchsia-500/10 to-sky-500/20',
    edge: 'border-violet-500/30 dark:border-violet-400/25 hover:border-violet-500/60 dark:hover:border-violet-400/60',
    node: 'border-violet-400/40 bg-violet-400/10 text-violet-100',
    line: 'text-violet-300',
    dot: 'bg-violet-300',
  },
  'multi-source-ai-chat-assistant': {
    glow: 'from-indigo-500/25 via-cyan-500/10 to-blue-500/20',
    edge: 'border-indigo-500/30 dark:border-indigo-400/25 hover:border-indigo-500/60 dark:hover:border-indigo-400/60',
    node: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-100',
    line: 'text-indigo-300',
    dot: 'bg-indigo-300',
  },
  'super-mart-sales-analytics': {
    glow: 'from-amber-500/25 via-orange-500/10 to-emerald-500/20',
    edge: 'border-amber-500/30 dark:border-amber-400/25 hover:border-amber-500/60 dark:hover:border-amber-400/60',
    node: 'border-amber-400/40 bg-amber-400/10 text-amber-100',
    line: 'text-amber-300',
    dot: 'bg-amber-300',
  },
};

export default function ProjectShowcaseCard({ project, onSelect }) {
  const githubHref = getSafeUrl(project.links?.github);
  const liveHref = getSafeUrl(project.links?.live);
  const visual = VISUAL_STYLES[project.id] || VISUAL_STYLES['multi-source-analytics-dashboard'];

  return (
    <article data-cursor-interactive className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-white/90 shadow-md shadow-slate-900/5 backdrop-blur-md motion-safe:transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900/80 dark:hover:shadow-cyan-950/30 ${visual.edge}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${visual.glow}`}
      />

      <div className={`relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-br ${visual.glow} px-4 pb-4 pt-5 sm:px-5`}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-slate-950/80" />
        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide text-white sm:text-xs">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${visual.dot}`} />
            <span className="break-words">{project.showcaseStatus}</span>
          </span>
          <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
            System flow
          </span>
        </div>

        <div className="relative mt-5 grid grid-cols-4 gap-1.5 sm:gap-2" aria-label="Four-stage project pipeline">
          {project.pipelinePreview.map((step, index) => (
            <div key={step} className="relative min-w-0">
              <div className={`flex min-h-[45px] items-center justify-center rounded-lg border px-1 py-1.5 text-center font-mono text-[9px] font-semibold leading-tight ${visual.node} sm:min-h-[50px] sm:px-1.5 sm:text-[11px]`}>
                <span className="break-words">{step}</span>
              </div>
              {index < project.pipelinePreview.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className={`absolute -right-2.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 ${visual.line}`}
                />
              )}
            </div>
          ))}
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 8"
          preserveAspectRatio="none"
          className="relative mt-2 h-2 w-full opacity-60"
        >
          <path d="M2 4H98" fill="none" stroke="currentColor" strokeDasharray="1 2" className={visual.line} />
          <circle cx="2" cy="4" r="1.5" fill="currentColor" className={visual.line} />
          <circle cx="98" cy="4" r="1.5" fill="currentColor" className={visual.line} />
        </svg>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="break-words">{project.category}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {project.period}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 motion-safe:transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300 sm:text-2xl">
          <button
            type="button"
            onClick={onSelect}
            className="min-h-[44px] max-w-full break-words text-left focus:outline-none focus-visible:underline"
          >
            {project.title}
          </button>
        </h3>

        <div className="mt-2 flex flex-wrap gap-2" aria-label="Project impact metrics">
          {project.metricPills.map((metric) => (
            <span
              key={metric}
              className="max-w-full break-words rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold leading-snug text-emerald-800 dark:text-emerald-300 sm:text-sm"
            >
              {metric}
            </span>
          ))}
        </div>

        <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {project.shortSummary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="max-w-full break-words rounded-md border border-slate-200/90 bg-slate-50/90 px-2 py-1 font-mono text-[11px] font-medium leading-snug text-slate-800 dark:border-slate-800 dark:bg-slate-950/85 dark:text-slate-200 sm:text-xs"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
          <button
            type="button"
            onClick={onSelect}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-base font-semibold text-cyan-800 motion-safe:transition hover:bg-cyan-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-cyan-300"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            <span>View Architecture & Impact</span>
          </button>

          {(githubHref || liveHref) && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {githubHref && (
                <a
                  href={githubHref}
                  {...EXTERNAL_LINK_ATTRS}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-semibold text-slate-800 motion-safe:transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {liveHref && (
                <a
                  href={liveHref}
                  {...EXTERNAL_LINK_ATTRS}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-base font-semibold text-white motion-safe:transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
