import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';
import ProjectShowcaseCard from './ProjectShowcaseCard';

const CATEGORIES = [
  'All Projects',
  'Data Engineering',
  'AI & FastAPI',
  'Analytics & BI',
];

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="overflow-x-clip border-b border-slate-200/80 bg-slate-100/40 py-16 dark:border-slate-800/80 dark:bg-slate-950/40 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                03 / Data & AI Systems
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Production data pipelines, RAG/LLM automation systems, FastAPI backends, and SQL
                analytics dashboards. Open a case study to inspect the architecture and impact.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="project-filter-scroll -mx-4 flex max-w-full snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] shrink-0 snap-start rounded-full px-4 py-2 font-mono text-sm font-semibold motion-safe:transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-md shadow-cyan-950/20 dark:bg-cyan-400 dark:text-slate-950'
                        : 'border border-slate-300 bg-white/90 text-slate-700 hover:border-cyan-500/50 hover:text-cyan-800 dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:text-cyan-300'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-8 grid w-full min-w-0 gap-5 md:grid-cols-2 md:gap-6">
          {filteredProjects.map((project, index) => (
            <RevealOnScroll key={project.id} delayMs={index * 70}>
              <ProjectShowcaseCard
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
