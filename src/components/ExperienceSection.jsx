import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              04 / Industry Experience
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Work Experience
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Hands-on engineering experience designing ETL workflows, cleaning multi-source
              datasets, and maintaining data quality in MySQL.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 space-y-6">
          {EXPERIENCE.map((item) => (
            <RevealOnScroll key={`${item.company}-${item.period}`}>
              <article className="relative rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-md motion-safe:transition hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-cyan-400/40 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                      <Briefcase className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-base font-semibold text-cyan-700 dark:text-cyan-400">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 font-mono text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                      <Calendar className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 break-words text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg"
                    >
                      <CheckCircle2
                        className="mt-1.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Technologies used">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-lg border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 font-mono text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950/85 dark:text-slate-200 md:text-base"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
