import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Layers,
  LayoutGrid,
  Target,
  Upload,
  UploadCloud,
} from "lucide-react";

import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/config/constants";

interface EcosystemSplitProps {
  roleCount: number;
}

export function EcosystemSplit({ roleCount }: EcosystemSplitProps) {
  return (
    <section className="mt-24 space-y-10">
      {/* Transparent Data + 3 Icon-Backed Metric Cards */}
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-daylight-primary dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
            <Layers className="h-3 w-3 text-indigo-400" />
            <span>Transparent Data</span>
          </div>

          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:leading-[1.12]">
            Built on Documented{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-purple-400 bg-clip-text text-transparent">
              Requirements
            </span>
          </h2>

          <p className="border-l-2 border-violet-500 pl-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Every readiness score and learning path is derived deterministically from our curated
            engineering role dataset—zero fabricated metrics.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          <Card className="flex items-center gap-3.5 border-violet-300/60 p-5 hover:-translate-y-0.5 dark:border-violet-500/35 dark:bg-gradient-to-br dark:from-[#0E1322] dark:to-[#1B1438]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-300 bg-violet-50 text-violet-600 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-400">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold">{roleCount}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Documented Career Roles
              </p>
            </div>
          </Card>

          <Card className="flex items-center gap-3.5 border-indigo-300/60 p-5 hover:-translate-y-0.5 dark:border-indigo-500/35 dark:bg-gradient-to-br dark:from-[#0E1322] dark:to-[#131C3A]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-300 bg-indigo-50 text-indigo-600 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-400">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold">25+</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Normalized Technical Skills
              </p>
            </div>
          </Card>

          <Card className="flex items-center gap-3.5 border-emerald-300/60 p-5 hover:-translate-y-0.5 dark:border-emerald-500/35 dark:bg-gradient-to-br dark:from-[#0E1322] dark:to-[#0F2426]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">100%</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Deterministic Skill Matching
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Luminous Dual Horizontal Action Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left: Violet Neon Card — Start With Your Resume */}
        <Card className="group relative overflow-hidden border-violet-400/70 p-7 shadow-lg shadow-violet-500/15 hover:-translate-y-1 hover:border-violet-400 hover:shadow-violet-500/25 dark:border-violet-500/60 dark:bg-gradient-to-br dark:from-[#0B0F1E]/95 dark:via-[#12122B]/95 dark:to-[#241345]/90">
          {/* Ambient Violet Light Wave */}
          <svg
            viewBox="0 0 500 260"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M-20 40 C 120 120, 260 -20, 520 70"
              stroke="#A855F7"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <circle cx="430" cy="42" r="1.5" fill="#E9D5FF" opacity="0.7" />
            <circle cx="452" cy="58" r="1" fill="#C084FC" opacity="0.7" />
            <circle cx="408" cy="30" r="1" fill="#A855F7" opacity="0.6" />
          </svg>

          <div className="relative grid items-center gap-4 sm:grid-cols-12">
            <div className="space-y-4 sm:col-span-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/40">
                <UploadCloud className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  Start With{" "}
                  <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
                    Your Resume
                  </span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                  Upload a PDF, DOCX, or TXT file to extract normalized skills and unlock your
                  interactive analytics dashboard.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  to={ROUTES.upload}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-500/35 transition-all hover:opacity-95"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload Resume</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={ROUTES.dashboard}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-semibold transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Open Dashboard</span>
                </Link>
              </div>
            </div>

            {/* Isometric Laptop + Orbital Light Ring + PDF Badge */}
            <div className="relative flex justify-center sm:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-36 w-36 rounded-full bg-violet-600/35 blur-2xl animate-pulse-glow motion-reduce:animate-none"
              />
              <svg viewBox="0 0 220 175" className="relative h-44 w-full max-w-[215px]" fill="none" aria-hidden="true">
                {/* Orbital Glowing Ring around Laptop */}
                <ellipse
                  cx="110"
                  cy="108"
                  rx="88"
                  ry="24"
                  stroke="#C084FC"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  transform="rotate(-6 110 108)"
                />
                <ellipse
                  cx="110"
                  cy="108"
                  rx="88"
                  ry="24"
                  stroke="#F3E8FF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="46 260"
                  transform="rotate(-6 110 108)"
                  className="animate-dash-flow motion-reduce:animate-none"
                />

                {/* Laptop Screen & Base */}
                <g className="transition-transform duration-500 group-hover:-translate-y-1">
                  <path
                    d="M52 24 L172 12 C177 12 181 16 181 21 L181 106 L52 114 Z"
                    fill="#0F1428"
                    stroke="#A855F7"
                    strokeOpacity="0.85"
                    strokeWidth="1.5"
                  />
                  <circle cx="80" cy="56" r="11" fill="#7C3AED" fillOpacity="0.45" stroke="#DDD6FE" />
                  <path d="M98 48 L148 44 M98 58 L138 55 M70 78 L152 72 M70 88 L132 84" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M52 114 L181 106 L198 126 L36 134 Z" fill="#1E293B" stroke="#8B5CF6" strokeOpacity="0.65" />
                </g>

                {/* Floating Glass PDF Card */}
                <g className="animate-float-slow motion-reduce:animate-none">
                  <rect x="140" y="84" width="44" height="54" rx="8" fill="#5B21B6" fillOpacity="0.85" stroke="#DDD6FE" strokeWidth="1.3" />
                  <path d="M154 96 H170 M154 104 H166" stroke="#E9D5FF" strokeWidth="2" strokeLinecap="round" />
                  <text x="162" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                    PDF
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </Card>

        {/* Right: Cyan-Blue Neon Card — Explore Target Career Roles */}
        <Card className="group relative overflow-hidden border-sky-400/70 p-7 shadow-lg shadow-sky-500/15 hover:-translate-y-1 hover:border-sky-400 hover:shadow-sky-500/25 dark:border-sky-500/60 dark:bg-gradient-to-br dark:from-[#0B0F1E]/95 dark:via-[#0D162E]/95 dark:to-[#0C2645]/90">
          {/* Ambient Cyan Light Wave */}
          <svg
            viewBox="0 0 500 260"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M-20 200 C 180 120, 320 220, 520 35"
              stroke="#38BDF8"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <circle cx="442" cy="40" r="1.5" fill="#BAE6FD" opacity="0.7" />
            <circle cx="464" cy="62" r="1" fill="#38BDF8" opacity="0.7" />
          </svg>

          <div className="relative grid items-center gap-4 sm:grid-cols-12">
            <div className="space-y-4 sm:col-span-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/40">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  Explore Target{" "}
                  <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                    Career Roles
                  </span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                  Inspect required skills across Backend, ML, AI, Data, Full Stack, and
                  Cloud/DevOps tracks.
                </p>
              </div>
              <div className="pt-1">
                <Link
                  to={ROUTES.careers}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 dark:bg-sky-50 dark:text-slate-950"
                >
                  <span>Explore Career Roles</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Layered Cyan Glass Role Cards + Orbital Light Ring */}
            <div className="relative flex justify-center sm:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-36 w-36 rounded-full bg-sky-500/30 blur-2xl animate-pulse-glow motion-reduce:animate-none"
              />
              <svg viewBox="0 0 220 175" className="relative h-44 w-full max-w-[215px]" fill="none" aria-hidden="true">
                {/* Orbital Ring */}
                <ellipse
                  cx="112"
                  cy="112"
                  rx="86"
                  ry="22"
                  stroke="#38BDF8"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  transform="rotate(-5 112 112)"
                />
                <ellipse
                  cx="112"
                  cy="112"
                  rx="86"
                  ry="22"
                  stroke="#E0F2FE"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="44 250"
                  transform="rotate(-5 112 112)"
                  className="animate-dash-flow motion-reduce:animate-none"
                />

                {/* Layered Glass Cards */}
                <rect x="82" y="24" width="104" height="86" rx="12" transform="rotate(6 82 24)" fill="#0C4A6E" fillOpacity="0.35" stroke="#38BDF8" strokeOpacity="0.45" />
                <g className="transition-transform duration-500 group-hover:-translate-y-1">
                  <rect x="44" y="42" width="114" height="90" rx="14" transform="rotate(-6 44 42)" fill="#0F172A" fillOpacity="0.88" stroke="#7DD3FC" strokeWidth="1.6" />
                  <text
                    x="68"
                    y="80"
                    fill="#E0F2FE"
                    fontSize="20"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    transform="rotate(-6 68 80)"
                  >
                    &lt;/&gt;
                  </text>
                  <path d="M58 102 L100 97 M60 112 L90 109" stroke="#7DD3FC" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="112" y="98" width="6" height="16" rx="2" fill="#38BDF8" />
                  <rect x="122" y="90" width="6" height="24" rx="2" fill="#60A5FA" />
                  <rect x="132" y="82" width="6" height="32" rx="2" fill="#BAE6FD" />
                </g>
              </svg>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
