import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, FileText, Layers, Share2 } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/config/constants";
import { useCareerSession } from "@/hooks/useCareerSession";

export function FeatureBentoGrid() {
  const { analysis } = useCareerSession();
  const matchScore = analysis ? Math.round(analysis.readiness_score) : 84;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - matchScore / 100);

  return (
    <section className="mt-24 space-y-8">
      <div className="space-y-2 text-center">
        <span className="inline-block rounded-full border border-slate-300/80 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-slate-600 dark:border-white/15 dark:text-slate-300">
          Features
        </span>
        <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          Key Components of AI Career Navigator
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Card 1: Resume Parsing & Skill Normalization */}
        <Link to={ROUTES.upload} className="group block">
          <Card className="relative h-full overflow-hidden border-slate-200/85 p-6 hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-indigo-500/15 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0E1322]/95 dark:via-[#11172A]/95 dark:to-[#181636]/90 dark:hover:border-indigo-500/50">
            <div className="grid h-full items-center gap-4 sm:grid-cols-12">
              <div className="flex h-full flex-col justify-between space-y-4 sm:col-span-7">
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                    <FileText className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    Resume Parsing &amp; Skill Normalization
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Signature-validated PDF, DOCX, and TXT extraction with deterministic alias
                    normalization.
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 text-slate-600 transition-all duration-200 group-hover:border-indigo-400 group-hover:bg-indigo-600 group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Right: Isometric Glass Resume + Floating Format Badges */}
              <div className="relative flex items-center justify-center sm:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-32 w-32 rounded-full bg-violet-600/25 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
                />
                <svg
                  viewBox="0 0 210 175"
                  className="relative h-40 w-full max-w-[205px] drop-shadow-2xl"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="resume-glass" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#818CF8" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#312E81" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>

                  {/* Floor glow */}
                  <ellipse cx="92" cy="154" rx="54" ry="8" fill="#6366F1" fillOpacity="0.28" />

                  {/* Tilted Isometric Resume Card */}
                  <g className="transition-transform duration-500 group-hover:-translate-y-1">
                    <path
                      d="M36 32 L126 16 C132 15 136 19 136 25 L136 132 C136 138 132 143 126 144 L36 158 C30 159 26 155 26 149 L26 42 C26 36 30 33 36 32 Z"
                      fill="url(#resume-glass)"
                      stroke="#A78BFA"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                    />
                    {/* Avatar + Lines */}
                    <circle cx="52" cy="58" r="11" fill="#C4B5FD" fillOpacity="0.3" stroke="#E0E7FF" strokeWidth="1.2" />
                    <circle cx="52" cy="55" r="4" fill="#EEF2FF" />
                    <path d="M46 65 C48 61 56 61 58 65" stroke="#EEF2FF" strokeWidth="1.4" strokeLinecap="round" />

                    <path d="M72 52 L114 45 M72 62 L106 56" stroke="#C4B5FD" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M42 86 L118 74 M42 98 L112 87 M42 110 L96 101 M42 122 L84 115" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
                    <rect x="98" y="114" width="24" height="14" rx="4" transform="skewY(-9)" fill="#6366F1" fillOpacity="0.45" stroke="#A78BFA" strokeWidth="0.9" />
                  </g>

                  {/* Floating PDF / DOCX / TXT Pills */}
                  <g className="animate-float-slow motion-reduce:animate-none">
                    <rect x="132" y="34" width="54" height="24" rx="8" transform="rotate(-7 132 34)" fill="#1E1B4B" fillOpacity="0.9" stroke="#8B5CF6" strokeOpacity="0.7" />
                    <text x="159" y="48" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600" transform="rotate(-7 159 48)">PDF</text>

                    <rect x="138" y="72" width="56" height="24" rx="8" transform="rotate(-7 138 72)" fill="#1E1B4B" fillOpacity="0.9" stroke="#8B5CF6" strokeOpacity="0.7" />
                    <text x="166" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="600" transform="rotate(-7 166 86)">DOCX</text>

                    <rect x="134" y="110" width="52" height="24" rx="8" transform="rotate(-7 134 110)" fill="#1E1B4B" fillOpacity="0.9" stroke="#8B5CF6" strokeOpacity="0.7" />
                    <text x="160" y="124" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600" transform="rotate(-7 160 124)">TXT</text>
                  </g>
                </svg>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 2: Deterministic Skill-Gap Engine */}
        <Link to={ROUTES.skillGap} className="group block">
          <Card className="relative h-full overflow-hidden border-slate-200/85 p-6 hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-indigo-500/15 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0E1322]/95 dark:via-[#11172A]/95 dark:to-[#181636]/90 dark:hover:border-indigo-500/50">
            <div className="grid h-full items-center gap-4 sm:grid-cols-12">
              <div className="flex h-full flex-col justify-between space-y-4 sm:col-span-7">
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    Deterministic Skill-Gap Engine
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Benchmark your skills against documented career role requirements with
                    explainable readiness scoring.
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 text-slate-600 transition-all duration-200 group-hover:border-indigo-400 group-hover:bg-indigo-600 group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Right: Glowing Circular Skill Match Gauge */}
              <div className="relative flex items-center justify-center sm:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-32 w-32 rounded-full bg-indigo-500/25 blur-2xl animate-pulse-glow motion-reduce:animate-none"
                />
                <svg
                  viewBox="0 0 160 155"
                  className="relative h-40 w-40 drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="gauge-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#C4B5FD" />
                      <stop offset="50%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#4F46E5" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="80" cy="136" rx="44" ry="7" fill="#6366F1" fillOpacity="0.25" />
                  <circle
                    cx="80"
                    cy="72"
                    r={radius}
                    stroke="#1E293B"
                    strokeWidth="11"
                  />
                  <circle
                    cx="80"
                    cy="72"
                    r={radius}
                    stroke="url(#gauge-ring)"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    transform="rotate(-90 80 72)"
                    className="transition-all duration-700 ease-out"
                  />
                  <text
                    x="80"
                    y="70"
                    textAnchor="middle"
                    className="fill-slate-900 dark:fill-white"
                    fontSize="21"
                    fontWeight="700"
                    fontFamily="Outfit, sans-serif"
                  >
                    {matchScore}%
                  </text>
                  <text
                    x="80"
                    y="87"
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400"
                    fontSize="9.5"
                    fontWeight="500"
                  >
                    Skill Match
                  </text>
                </svg>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 3: Interactive React Flow Roadmaps */}
        <Link to={ROUTES.roadmap} className="group block">
          <Card className="relative h-full overflow-hidden border-slate-200/85 p-6 hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-indigo-500/15 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0E1322]/95 dark:via-[#11172A]/95 dark:to-[#181636]/90 dark:hover:border-indigo-500/50">
            <div className="grid h-full items-center gap-4 sm:grid-cols-12">
              <div className="flex h-full flex-col justify-between space-y-4 sm:col-span-7">
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                    <Share2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    Interactive React Flow Roadmaps
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Visual prerequisite graphs where you can click any skill milestone to track your
                    learning progress.
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 text-slate-600 transition-all duration-200 group-hover:border-indigo-400 group-hover:bg-indigo-600 group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Right: Animated Node-Graph Flow */}
              <div className="relative flex items-center justify-center sm:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-32 w-32 rounded-full bg-violet-500/20 blur-2xl"
                />
                <svg
                  viewBox="0 0 210 155"
                  className="relative h-36 w-full max-w-[205px]"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Connecting Bezier Flows */}
                  <path
                    d="M62 46 C96 46 96 76 132 76"
                    stroke="#6366F1"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <path
                    d="M62 46 C96 46 96 76 132 76"
                    stroke="#C4B5FD"
                    strokeWidth="2"
                    className="animate-dash-flow motion-reduce:animate-none"
                  />
                  <path
                    d="M84 114 C112 114 108 76 132 76"
                    stroke="#6366F1"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <path
                    d="M84 114 C112 114 108 76 132 76"
                    stroke="#A78BFA"
                    strokeWidth="2"
                    className="animate-dash-flow motion-reduce:animate-none"
                  />

                  {/* Top-left Check Node */}
                  <rect x="26" y="28" width="36" height="36" rx="10" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.5" />
                  <path d="M37 46 L42 51 L51 41" stroke="#E0E7FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Bottom-left Check Node */}
                  <rect x="48" y="96" width="36" height="36" rx="10" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.5" />
                  <path d="M59 114 L64 119 L73 109" stroke="#E0E7FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Right Flag Milestone Node */}
                  <g className="transition-transform duration-300 group-hover:scale-105" style={{ transformOrigin: "155px 76px" }}>
                    <rect x="132" y="54" width="46" height="44" rx="12" fill="#4F46E5" fillOpacity="0.45" stroke="#C4B5FD" strokeWidth="1.8" />
                    <path d="M149 86 V66 M149 67 H162 L159 72 L162 77 H149" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 4: Structured AI & Project Recommendations */}
        <Link to={ROUTES.projects} className="group block">
          <Card className="relative h-full overflow-hidden border-slate-200/85 p-6 hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-indigo-500/15 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0E1322]/95 dark:via-[#11172A]/95 dark:to-[#181636]/90 dark:hover:border-indigo-500/50">
            <div className="grid h-full items-center gap-4 sm:grid-cols-12">
              <div className="flex h-full flex-col justify-between space-y-4 sm:col-span-7">
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    Structured AI &amp; Project Recommendations
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Consent-gated Gemini guidance with schema validation and a zero-downtime
                    rule-based fallback.
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 text-slate-600 transition-all duration-200 group-hover:border-indigo-400 group-hover:bg-indigo-600 group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Right: Isometric Code Window + Checklist */}
              <div className="relative flex items-center justify-center sm:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-32 w-32 rounded-full bg-indigo-600/25 blur-2xl"
                />
                <svg
                  viewBox="0 0 215 165"
                  className="relative h-40 w-full max-w-[205px] drop-shadow-2xl"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Back Code Window */}
                  <g className="transition-transform duration-500 group-hover:-translate-y-1">
                    <rect x="28" y="22" width="132" height="92" rx="12" transform="skewY(-5)" fill="#17192E" stroke="#6366F1" strokeOpacity="0.65" strokeWidth="1.4" />
                    <circle cx="44" cy="34" r="2.5" fill="#94A3B8" />
                    <circle cx="53" cy="33" r="2.5" fill="#94A3B8" />
                    <circle cx="62" cy="32" r="2.5" fill="#94A3B8" />
                    <text
                      x="94"
                      y="76"
                      textAnchor="middle"
                      fill="#C4B5FD"
                      fontSize="24"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                      transform="skewY(-5)"
                    >
                      &lt;/&gt;
                    </text>
                  </g>

                  {/* Overlapping Floating Checklist Card */}
                  <g className="animate-float-slow motion-reduce:animate-none">
                    <rect x="92" y="92" width="96" height="52" rx="10" transform="skewY(-5)" fill="#1E1B4B" stroke="#A78BFA" strokeOpacity="0.8" strokeWidth="1.4" />
                    <rect x="104" y="103" width="13" height="13" rx="3.5" transform="skewY(-5)" fill="#6366F1" />
                    <path d="M107 109 L110 112 L115 106" transform="skewY(-5)" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M124 109 L172 105" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />

                    <rect x="104" y="122" width="13" height="13" rx="3.5" transform="skewY(-5)" stroke="#818CF8" strokeWidth="1.3" />
                    <path d="M124 128 L160 125" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
                  </g>
                </svg>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </section>
  );
}
