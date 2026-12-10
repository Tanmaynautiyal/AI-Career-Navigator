import { useState } from "react";
import { Cpu, Layers, Shield } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

const LAYERS = [
  {
    id: "presentation",
    short: "Presentation",
    plateLabel: "Presentation Layer",
    title: "Visualization & UX Layer",
    badge: "React 18 · Recharts · React Flow · Tailwind CSS",
    description:
      "Responsive Midnight Indigo interface with interactive skill-category charts, readiness gauges, and clickable prerequisite roadmap graphs.",
    icon: Layers,
    yOffset: 0,
    stroke: "#38BDF8",
    fillTop: "#0EA5E9",
  },
  {
    id: "intelligence",
    short: "Intelligence",
    plateLabel: "Intelligence Layer",
    title: "Skill-Graph & AI Layer",
    badge: "NetworkX · PyMuPDF · Gemini + Rule-Based Fallback",
    description:
      "Deterministic skill normalization and topological prerequisite ordering, enriched with schema-validated AI or local rule-based guidance.",
    icon: Cpu,
    yOffset: 62,
    stroke: "#818CF8",
    fillTop: "#6366F1",
  },
  {
    id: "security",
    short: "Security",
    plateLabel: "Security Layer",
    title: "Auth & Persistence Layer",
    badge: "Scrypt · HMAC Tokens · SQLite · PostgreSQL",
    description:
      "Salted scrypt password hashing, sliding-window rate limits, ownership checks on uploaded resumes, and portable SQLAlchemy persistence.",
    icon: Shield,
    yOffset: 124,
    stroke: "#C084FC",
    fillTop: "#8B5CF6",
  },
];

export function ArchitectureStack() {
  const [activeId, setActiveId] = useState<string>("security");
  const activeLayer = LAYERS.find((l) => l.id === activeId) ?? LAYERS[2];
  const ActiveIcon = activeLayer.icon;

  return (
    <section className="mt-24 space-y-10">
      {/* Section Header */}
      <div className="space-y-3 text-center">
        <div className="mx-auto flex max-w-xs items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-indigo-500/50" />
          <span className="rounded-full border border-slate-300/80 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600 dark:border-white/15 dark:text-slate-300">
            Architecture
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-indigo-500/50" />
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          The Foundation of{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
            AI Career Navigator
          </span>
        </h2>
        <p className="mx-auto max-w-xl text-sm text-slate-600 dark:text-slate-400">
          A secure, modular, and scalable architecture for intelligent career analysis and guidance.
        </p>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: 3D Glowing Isometric Stack SVG */}
        <div className="relative flex justify-center lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 h-28 w-72 rounded-full bg-violet-600/30 blur-3xl animate-pulse-glow motion-reduce:animate-none"
          />
          <svg
            viewBox="0 0 460 340"
            className="relative w-full max-w-md drop-shadow-2xl"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="plate-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Concentric floor rings */}
            <ellipse
              cx="230"
              cy="266"
              rx="195"
              ry="48"
              stroke="#8B5CF6"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="5 6"
              className="animate-dash-flow motion-reduce:animate-none"
            />
            <ellipse
              cx="230"
              cy="266"
              rx="162"
              ry="38"
              stroke="#6366F1"
              strokeOpacity="0.5"
              strokeWidth="1"
            />

            {/* Bottom-to-top plates so top layers overlap cleanly */}
            {[...LAYERS].reverse().map((layer) => {
              const active = layer.id === activeId;
              const y = 32 + layer.yOffset;
              const lift = active ? -7 : 0;

              return (
                <g
                  key={layer.id}
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  className="cursor-pointer transition-transform duration-300"
                  style={{ transform: `translateY(${lift}px)` }}
                >
                  {/* Isometric rounded-feel glass plate */}
                  <path
                    d={`M230 ${y} L388 ${y + 52} Q396 ${y + 55} 388 ${y + 58} L230 ${y + 110} L72 ${y + 58} Q64 ${y + 55} 72 ${y + 52} Z`}
                    fill={layer.fillTop}
                    fillOpacity={active ? 0.34 : 0.14}
                    stroke={layer.stroke}
                    strokeOpacity={active ? 0.95 : 0.45}
                    strokeWidth={active ? 2 : 1.2}
                    filter={active ? "url(#plate-glow)" : undefined}
                  />
                  {/* Subtle inner rim */}
                  <path
                    d={`M230 ${y + 10} L364 ${y + 55} L230 ${y + 100} L96 ${y + 55} Z`}
                    fill="#0B1120"
                    fillOpacity={active ? 0.38 : 0.55}
                    stroke={layer.stroke}
                    strokeOpacity={active ? 0.55 : 0.2}
                    strokeWidth="0.9"
                  />
                  <text
                    x="230"
                    y={y + 62}
                    textAnchor="middle"
                    fill={active ? "#FFFFFF" : "#CBD5E1"}
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Outfit, sans-serif"
                  >
                    {layer.plateLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Selector Tabs + Detail Card */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap gap-2.5">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              const active = layer.id === activeId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200",
                    active
                      ? "border-violet-400/80 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-violet-500/30"
                      : "border-slate-300/90 bg-daylight-surface/80 text-slate-600 hover:border-indigo-400 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-300 dark:hover:border-indigo-400/50",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{layer.short}</span>
                </button>
              );
            })}
          </div>

          <Card className="space-y-4 border-indigo-300/70 p-6 dark:border-violet-500/35 dark:bg-gradient-to-br dark:from-[#0F1526]/95 dark:via-[#14162D]/95 dark:to-[#1F163D]/90 dark:shadow-xl dark:shadow-violet-500/10">
            <span className="inline-block font-mono text-[11px] font-medium text-daylight-primary dark:text-indigo-300">
              {activeLayer.badge}
            </span>

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/40 bg-gradient-to-br from-indigo-500/20 to-violet-600/30 text-indigo-500 shadow-inner dark:text-violet-300">
                <ActiveIcon className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {activeLayer.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeLayer.description}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
