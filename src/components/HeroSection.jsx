import { useEffect, useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUpRight,
  ArrowDownRight,
  Database,
  Workflow,
  Play,
  Pause,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EXTERNAL_LINK_ATTRS, getSafeUrl } from '../data/links';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function HeroSection() {
  const prefersReduced = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [liveStream, setLiveStream] = useState(() => !prefersReduced);
  const [packetsProcessed, setPacketsProcessed] = useState(212480);
  const [throughput, setThroughput] = useState(1420);

  const linkedinHref = getSafeUrl(PROFILE.links.linkedin);
  const githubHref = getSafeUrl(PROFILE.links.github);
  const mailtoHref = getSafeUrl(PROFILE.mailtoHref);
  const telHref = getSafeUrl(PROFILE.phoneHref);

  const activeStage = PROFILE.pipelineStages[activeStageIndex];

  useEffect(() => {
    if (prefersReduced) {
      setLiveStream(false);
    }
  }, [prefersReduced]);

  // Live Pipeline Pulse Simulation: advances active node & ticks telemetry counters
  useEffect(() => {
    if (!liveStream || prefersReduced) return undefined;

    const intervalId = window.setInterval(() => {
      if (document.hidden) return;
      setActiveStageIndex((prev) => (prev + 1) % PROFILE.pipelineStages.length);
      setPacketsProcessed((prev) => prev + Math.floor(Math.random() * 14 + 6));
      setThroughput(1380 + Math.floor(Math.random() * 140));
    }, 2100);

    return () => window.clearInterval(intervalId);
  }, [liveStream, prefersReduced]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      if (mailtoHref) window.location.href = mailtoHref;
    }
  };

  const handleStageSelect = (idx) => {
    setActiveStageIndex(idx);
    setPacketsProcessed((prev) => prev + 12);
  };

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-slate-200/80 bg-tech-grid dark:border-slate-800/80"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Profile Photo + Headline + Primary LinkedIn CTA */}
          <div className="min-w-0 lg:col-span-7">
            {/* Framed Telemetry Portrait Badge + Name & Role */}
            <div className="flex min-w-0 flex-col items-center gap-5 text-center md:flex-row md:items-center md:text-left">
              <div className="relative shrink-0 p-1">
                {/* Animated Rotating Telemetry Ring */}
                <div
                  aria-hidden="true"
                  className="animate-orbit absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(10,102,194,0.7),rgba(34,211,238,0.85),rgba(52,211,153,0.75),rgba(167,139,250,0.7),rgba(10,102,194,0.7))] opacity-80 blur-[2px]"
                />
                <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-white/80 bg-gradient-to-b from-slate-100 to-slate-200 shadow-xl dark:border-slate-900 sm:h-40 sm:w-40">
                  <img
                    src={PROFILE.photoUrl}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Corner Telemetry Tag */}
                  <span className="absolute bottom-2 left-2 rounded bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 backdrop-blur-sm">
                    SYS // ONLINE
                  </span>
                </div>
              </div>

              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-400 sm:text-base">
                  {PROFILE.role}
                </p>
                <h1 className="mt-1.5 break-words bg-gradient-to-r from-slate-950 via-slate-800 to-cyan-800 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-slate-100 dark:to-cyan-300 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                  {PROFILE.name}
                </h1>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                  <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1 font-mono text-sm text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200">
                    <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800 backdrop-blur-sm dark:text-emerald-300 sm:text-sm">
                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span>{PROFILE.availability}</span>
              </span>
              {PROFILE.openToRoles.map((role) => (
                <span
                  key={role}
                  className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                    role === PROFILE.role
                      ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300'
                      : 'border-slate-300/80 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-6 text-center text-lg font-semibold leading-snug text-slate-800 dark:text-slate-100 md:text-left sm:text-2xl">
              {PROFILE.headline}
            </p>
            <p className="mt-4 break-words text-center text-base leading-relaxed text-slate-700 dark:text-slate-300 md:text-left sm:text-lg">
              {PROFILE.summary}
            </p>

            {/* Primary CTA: LinkedIn #1 with Live Sheen + Secondary Actions */}
            <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 md:justify-start">
              {linkedinHref && (
                <a
                  href={linkedinHref}
                  {...EXTERNAL_LINK_ATTRS}
                  className="group relative inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-sky-400/50 bg-[#0A66C2] px-4 py-3 text-base font-bold text-white shadow-lg shadow-[#0A66C2]/30 motion-safe:transition hover:-translate-y-0.5 hover:bg-[#004182] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:w-auto sm:px-6"
                >
                  <span
                    aria-hidden="true"
                    className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-14 bg-white/25 blur-[3px]"
                  />
                  <Linkedin className="relative h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="relative">Connect on LinkedIn</span>
                  <ArrowUpRight
                    className="relative h-5 w-5 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}

              {githubHref && (
                <a
                  href={githubHref}
                  {...EXTERNAL_LINK_ATTRS}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-base font-semibold text-slate-800 backdrop-blur-sm motion-safe:transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800 sm:w-auto"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-base font-semibold text-slate-800 backdrop-blur-sm motion-safe:transition hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-emerald-400/50 sm:w-auto"
                >
                  <Mail className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Email</span>
                </a>
              )}

              <a
                href="#projects"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-900 px-5 py-3 text-base font-semibold text-white shadow-sm motion-safe:transition hover:-translate-y-0.5 hover:bg-slate-800 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-cyan-400/40 dark:bg-slate-900/90 dark:text-cyan-300 dark:hover:bg-slate-800 sm:w-auto"
              >
                <span>Explore Systems</span>
                <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            {/* Direct Contact Strip */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 border-t border-slate-200/80 pt-5 text-base dark:border-slate-800/80 md:justify-start">
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-800 motion-safe:transition hover:bg-slate-100 hover:text-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-100 dark:hover:bg-slate-900 dark:hover:text-cyan-300 sm:text-base"
                >
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  <span className="break-all text-left">{PROFILE.email}</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 motion-safe:transition hover:border-cyan-500/50 hover:text-cyan-700 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-cyan-300 sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2.5 py-1.5 font-mono text-sm font-medium text-slate-700 motion-safe:transition hover:bg-slate-100 hover:text-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-cyan-400 sm:text-base"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Data Command Telemetry & Interactive Pipeline Simulator */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/80 dark:shadow-cyan-950/20 sm:p-6">
              {/* Telemetry Header + Live Stream Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  <span className="font-mono text-sm font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    Command Telemetry
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLiveStream((prev) => !prev)}
                  disabled={prefersReduced}
                  aria-pressed={liveStream}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold motion-safe:transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    liveStream
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                      : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {liveStream ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Stream: ON</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Stream: OFF</span>
                    </>
                  )}
                </button>
              </div>

              {/* Live Metrics Grid */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/90 bg-slate-50/85 p-4 dark:border-slate-800 dark:bg-slate-950/75">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
                      Validated Records
                    </p>
                    <Zap
                      className={`h-3.5 w-3.5 text-emerald-500 ${
                        liveStream ? 'motion-safe:animate-pulse' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 font-mono text-xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">
                    {packetsProcessed.toLocaleString()}+
                  </p>
                  <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                    ~{throughput} rows/sec stream
                  </p>
                </div>

                {PROFILE.metrics.slice(1).map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/85 p-4 dark:border-slate-800 dark:bg-slate-950/75"
                  >
                    <p className="font-mono text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Pipeline Pulse Simulator */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-sm text-slate-200 dark:border-slate-800">
                <div className="mb-3 flex items-center justify-between gap-2 text-cyan-400">
                  <div className="flex items-center gap-2">
                    <Workflow className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-semibold">pipeline_pulse.py</span>
                  </div>
                  <span className="text-xs text-slate-400">
                    {liveStream ? 'Streaming nodes...' : 'Click any node'}
                  </span>
                </div>

                {/* Animated Packet Flow Track */}
                <div
                  aria-hidden="true"
                  className="relative mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800"
                >
                  {liveStream && (
                    <div className="animate-packet absolute inset-y-0 left-0 w-1/4 rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400" />
                  )}
                </div>

                {/* Stage Nodes */}
                <div
                  role="tablist"
                  aria-label="Data pipeline stages"
                  className="mb-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
                >
                  {PROFILE.pipelineStages.map((stage, idx) => {
                    const isSelected = idx === activeStageIndex;
                    return (
                      <button
                        key={stage.id}
                        role="tab"
                        type="button"
                        aria-selected={isSelected}
                        onClick={() => handleStageSelect(idx)}
                        className={`min-h-[44px] rounded-lg border px-2 py-1.5 text-center text-xs font-semibold motion-safe:transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200 shadow-sm shadow-cyan-500/20'
                            : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <span className="block text-[10px] text-slate-400">NODE_{stage.step}</span>
                        <span>{stage.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div role="tabpanel" className="rounded-lg border border-slate-800/90 bg-slate-900/80 p-3">
                  <p className="text-xs font-semibold text-emerald-300">{activeStage.tools}</p>
                  <p className="mt-1 font-sans text-sm leading-snug text-slate-300">
                    {activeStage.summary}
                  </p>
                  <pre className="mt-2.5 overflow-x-auto border-t border-slate-800 pt-2 text-xs text-cyan-300">
                    <code>{activeStage.snippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
