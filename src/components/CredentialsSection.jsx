import { Award, GraduationCap, ShieldCheck, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS_AND_AWARDS, EDUCATION } from '../data/portfolioData';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';
import RevealOnScroll from './RevealOnScroll';

export default function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-slate-200/80 bg-slate-100/40 py-16 dark:border-slate-800/80 dark:bg-slate-950/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              05 / Credentials & Academic Background
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Awards, Certifications & Education
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Certifications & Awards */}
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                  Certifications & Awards
                </h3>
              </div>
            </RevealOnScroll>

            <div className="mt-5 space-y-4">
              {CERTIFICATIONS_AND_AWARDS.map((item, idx) => {
                const credentialHref = getSafeUrl(item.credentialUrl);

                return (
                  <RevealOnScroll key={item.title} delayMs={idx * 60}>
                    <div className="rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-sm backdrop-blur-md motion-safe:transition hover:-translate-y-0.5 hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-cyan-400/40">
                      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
                        <div>
                          <p className="text-base font-semibold leading-snug text-slate-900 dark:text-white sm:text-lg">
                            {item.title}
                          </p>
                          <p className="mt-1.5 font-mono text-sm text-slate-600 dark:text-slate-300">
                            {item.issuer}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 sm:text-sm">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.badge}
                        </span>
                      </div>

                      {credentialHref && (
                        <div className="mt-3.5 border-t border-slate-200/80 pt-3 dark:border-slate-800/80">
                          <a
                            href={credentialHref}
                            {...EXTERNAL_LINK_ATTRS}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 py-1 font-mono text-base font-semibold text-cyan-700 motion-safe:transition hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300"
                          >
                            <span>View Certificate</span>
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                  Education
                </h3>
              </div>
            </RevealOnScroll>

            <div className="mt-5 space-y-4">
              {EDUCATION.map((edu, idx) => (
                <RevealOnScroll key={edu.degree} delayMs={idx * 70}>
                  <div className="rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-sm backdrop-blur-md motion-safe:transition hover:-translate-y-0.5 hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-cyan-400/40 sm:p-6">
                    <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl">
                          {edu.degree}
                        </h4>
                        <p className="mt-1.5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="shrink-0 self-start rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                        {edu.period}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-sm font-semibold text-cyan-800 dark:text-cyan-300">
                        {edu.score}
                      </span>
                      <span className="font-mono text-sm text-slate-600 dark:text-slate-300">
                        Board / University: {edu.affiliation}
                      </span>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
