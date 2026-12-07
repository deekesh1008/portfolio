import {
  Database,
  Terminal,
  Layers,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

const ICON_MAP = {
  Database,
  Terminal,
  Layers,
  Server,
  Sparkles,
  Wrench,
};

const ACCENT_MAP = {
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  indigo: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              02 / Technical Matrix
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Technical Skills & Tooling
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Core capabilities across ETL data engineering, SQL analytics, FastAPI backend
              development, BI visualization, and production RAG/LLM workflows.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Database;
            const badgeStyle = ACCENT_MAP[category.accent] || ACCENT_MAP.cyan;

            return (
              <RevealOnScroll key={category.id} delayMs={index * 60}>
                <div className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-md motion-safe:transition hover:-translate-y-1 hover:border-cyan-500/45 hover:shadow-lg dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-cyan-400/45">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border motion-safe:transition group-hover:scale-105 ${badgeStyle}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={category.title}>
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="max-w-full break-words rounded-lg border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 font-mono text-sm font-medium text-slate-800 motion-safe:transition hover:border-cyan-500/40 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-950/85 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300 md:text-base"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
