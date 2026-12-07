import { useState } from 'react';
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  Layers,
  Calendar,
  Maximize2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';
import RevealOnScroll from './RevealOnScroll';

const CATEGORIES = ['All', 'Data Engineering', 'AI & FastAPI'];

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-slate-100/40 py-16 dark:border-slate-800/80 dark:bg-slate-950/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                03 / Data & AI Systems
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Production data pipelines, RAG/LLM automation systems, FastAPI backends, and SQL
                analytics dashboards. Click any card to inspect architecture and details.
              </p>
            </div>

            {/* Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] rounded-lg px-4 py-2 font-mono text-sm font-medium motion-safe:transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-base ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm dark:bg-cyan-400 dark:text-slate-950'
                        : 'border border-slate-300 bg-white/90 text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const githubHref = getSafeUrl(project.links?.github);
            const liveHref = getSafeUrl(project.links?.live);

            return (
              <RevealOnScroll key={project.id} delayMs={index * 70}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-md motion-safe:transition hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl dark:border-slate-800/90 dark:bg-slate-900/70 dark:hover:border-cyan-400/50 dark:hover:shadow-cyan-950/30 sm:p-7">
                  {/* Top hairline accent glow on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 motion-safe:transition-opacity group-hover:opacity-100"
                  />

                  <div>
                    {/* Meta header */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300 sm:text-sm">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-sm text-slate-600 dark:text-slate-300">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {project.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-4 text-xl font-bold leading-snug text-slate-900 motion-safe:transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300 md:text-2xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="min-h-[44px] text-left focus:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </button>
                    </h3>

                    {/* Impact Metric */}
                    <p className="mt-2 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {project.impactMetric}
                    </p>

                    {/* Summary */}
                    <p className="mt-3 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.shortSummary}
                    </p>

                    {/* Tech Stack */}
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 font-mono text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950/85 dark:text-slate-200 md:text-base"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2.5 py-1 font-mono text-base font-semibold text-slate-900 motion-safe:transition hover:bg-slate-100 hover:text-cyan-700 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-white dark:hover:bg-slate-800 dark:hover:text-cyan-300"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      <span>Inspect Details</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {githubHref && (
                        <a
                          href={githubHref}
                          {...EXTERNAL_LINK_ATTRS}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-base font-medium text-slate-700 motion-safe:transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {liveHref && (
                        <a
                          href={liveHref}
                          {...EXTERNAL_LINK_ATTRS}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-base font-semibold text-cyan-700 motion-safe:transition hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {!githubHref && !liveHref && (
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-base font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
