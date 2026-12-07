import { useEffect } from 'react';
import {
  X,
  Github,
  ExternalLink,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const githubHref = getSafeUrl(project.links?.github);
  const liveHref = getSafeUrl(project.links?.live);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="safe-top safe-bottom safe-x fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="relative z-10 my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:max-h-[90dvh] sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-sm font-semibold text-cyan-800 dark:text-cyan-300">
                <Layers className="h-4 w-4" aria-hidden="true" />
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-sm text-slate-600 dark:text-slate-300">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {project.period}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {project.impactMetric}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-700 motion-safe:transition hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Architecture Flow */}
        <div className="mt-6">
          <h4 className="font-mono text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Data & System Flow
          </h4>
          <div className="mt-3 flex min-w-0 flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5 sm:p-4">
            {project.architectureFlow.map((step, index) => (
              <div key={step} className="flex min-w-0 items-center gap-2.5">
                <span data-cursor-interactive className="min-w-0 max-w-full break-words rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  {step}
                </span>
                {index < project.architectureFlow.length - 1 && (
                  <ArrowRight
                    className="h-4 w-4 shrink-0 rotate-90 text-cyan-600 dark:text-cyan-400 sm:rotate-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-6">
          <h4 className="font-mono text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Engineering Implementation
          </h4>
          <ul className="mt-3 space-y-3.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 break-words text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg"
              >
                <CheckCircle2
                  className="mt-1.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Data Quality & Engineering Trade-offs
          </h4>
          <ul className="mt-3 space-y-3.5">
            {project.engineeringNotes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3 break-words text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg"
              >
                <CheckCircle2
                  className="mt-1.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <h4 className="font-mono text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Tech Stack
          </h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 md:text-base"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Modal Footer Links */}
        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          {githubHref && (
            <a
              href={githubHref}
              {...EXTERNAL_LINK_ATTRS}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-semibold text-slate-800 motion-safe:transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Source on GitHub</span>
            </a>
          )}
          {liveHref && (
            <a
              href={liveHref}
              {...EXTERNAL_LINK_ATTRS}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-base font-semibold text-white motion-safe:transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
            >
              <span>Open Live Deployment</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl px-4 py-2.5 text-base font-medium text-slate-700 motion-safe:transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
