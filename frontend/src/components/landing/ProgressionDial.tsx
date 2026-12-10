import { useState } from "react";
import {
  BarChart3,
  ChevronsRight,
  Layers,
  Share2,
  Target,
  UploadCloud,
} from "lucide-react";

import { cn } from "@/utils/cn";

const MILESTONES = [
  {
    step: "PHASE 01",
    title: "Upload Resume",
    detail: "Parse PDF, DOCX, or TXT with signature checks.",
    icon: UploadCloud,
    nodeX: 90,
    nodeY: 66,
  },
  {
    step: "PHASE 02",
    title: "Normalize Skills",
    detail: "Map aliases cleanly to canonical technical skills.",
    icon: Layers,
    nodeX: 250,
    nodeY: 44,
  },
  {
    step: "PHASE 03",
    title: "Benchmark Role",
    detail: "Compare against documented target role criteria.",
    icon: BarChart3,
    nodeX: 410,
    nodeY: 36,
  },
  {
    step: "PHASE 04",
    title: "Follow Roadmap",
    detail: "Tackle missing skills in prerequisite order.",
    icon: Share2,
    nodeX: 570,
    nodeY: 44,
  },
  {
    step: "PHASE 05",
    title: "Build & Track",
    detail: "Complete practical projects and log progress.",
    icon: Target,
    nodeX: 730,
    nodeY: 66,
  },
];

export function ProgressionDial() {
  const [selected, setSelected] = useState(2);
  const current = MILESTONES[selected];
  const CurrentIcon = current.icon;

  return (
    <section className="mt-24 space-y-8 text-center">
      {/* Section Header */}
      <div className="space-y-3">
        <div className="mx-auto flex max-w-xs items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-indigo-500/50" />
          <span className="rounded-full border border-slate-300/80 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600 dark:border-white/15 dark:text-slate-300">
            Workflow
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-indigo-500/50" />
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Your Career{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
            Progression Path
          </span>
        </h2>
        <p className="mx-auto max-w-xl text-sm text-slate-600 dark:text-slate-400">
          A step-by-step, guided workflow to analyze, benchmark, and grow your career.
        </p>
      </div>

      {/* Curved Dotted Arc with Glowing Milestone Nodes */}
      <div className="mx-auto max-w-5xl">
        <div className="hidden md:block">
          <svg viewBox="0 0 820 82" className="w-full overflow-visible" fill="none" aria-hidden="true">
            <defs>
              <filter id="node-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 30 74 Q 410 10 790 74"
              stroke="#8B5CF6"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              className="animate-dash-flow motion-reduce:animate-none"
            />
            {MILESTONES.map((item, idx) => {
              const active = idx === selected;
              return (
                <g
                  key={item.step}
                  onClick={() => setSelected(idx)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      cx={item.nodeX}
                      cy={item.nodeY}
                      r="12"
                      fill="#8B5CF6"
                      fillOpacity="0.35"
                      className="animate-pulse-glow motion-reduce:animate-none"
                    />
                  )}
                  <circle
                    cx={item.nodeX}
                    cy={item.nodeY}
                    r={active ? 5.5 : 3.5}
                    fill={active ? "#FFFFFF" : "#A78BFA"}
                    filter={active ? "url(#node-glow)" : undefined}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* 5 Phase Cards Row with >> Connectors */}
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
          {MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            const active = idx === selected;
            return (
              <div key={item.step} className="contents">
                <button
                  type="button"
                  onClick={() => setSelected(idx)}
                  onMouseEnter={() => setSelected(idx)}
                  className={cn(
                    "group flex flex-col items-center justify-center gap-2 rounded-2xl border px-4 py-5 text-center transition-all duration-200",
                    active
                      ? "scale-[1.03] border-violet-400/90 bg-gradient-to-b from-indigo-600 to-violet-600 text-white shadow-xl shadow-violet-500/25 ring-1 ring-violet-400/50 dark:from-indigo-600/25 dark:via-violet-600/25 dark:to-slate-900/90"
                      : "border-slate-200/85 bg-daylight-surface/85 text-slate-700 hover:border-indigo-400/60 dark:border-white/10 dark:bg-slate-900/75 dark:text-slate-200",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl transition-colors",
                      active
                        ? "bg-violet-500/30 text-white"
                        : "bg-indigo-50 text-daylight-primary dark:bg-white/5 dark:text-indigo-300",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={cn(
                      "font-mono text-[10px] font-semibold tracking-widest",
                      active ? "text-violet-200" : "text-slate-400",
                    )}
                  >
                    {item.step}
                  </span>
                  <span className="font-display text-sm font-semibold">{item.title}</span>
                </button>

                {idx < MILESTONES.length - 1 && (
                  <ChevronsRight
                    aria-hidden="true"
                    className="mx-auto hidden h-4 w-4 text-indigo-400/70 md:block"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Active Phase Pill */}
        <div className="mx-auto mt-6 inline-flex items-center gap-2.5 rounded-full border border-slate-200/85 bg-daylight-surface/90 px-5 py-2 text-xs text-slate-600 shadow-sm backdrop-blur dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-300">
          <CurrentIcon className="h-3.5 w-3.5 text-violet-400" />
          <span>
            <strong className="font-semibold text-daylight-primary dark:text-violet-300">
              {current.title}:
            </strong>{" "}
            {current.detail}
          </span>
        </div>
      </div>
    </section>
  );
}
