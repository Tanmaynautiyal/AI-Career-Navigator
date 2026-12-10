import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Layers,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
  Upload,
  Zap,
} from "lucide-react";

import logoUrl from "@/assets/logo.svg";
import { ArchitectureStack } from "@/components/landing/ArchitectureStack";
import { CareerOrbit } from "@/components/landing/CareerOrbit";
import { EcosystemSplit } from "@/components/landing/EcosystemSplit";
import { FeatureBentoGrid } from "@/components/landing/FeatureBentoGrid";
import { ProgressionDial } from "@/components/landing/ProgressionDial";
import { Card } from "@/components/ui/Card";
import { APP_NAME, ROUTES } from "@/config/constants";
import { useAsync } from "@/hooks/useAsync";
import { PublicLayout } from "@/layouts/PublicLayout";
import { careerService } from "@/services/careerService";

const TECH_STACK = [
  { name: "FastAPI", icon: Zap },
  { name: "React 18", icon: Cpu },
  { name: "TypeScript", icon: Code2 },
  { name: "SQLAlchemy", icon: Database },
  { name: "NetworkX", icon: GitBranch },
  { name: "PyMuPDF", icon: FileText },
  { name: "Recharts", icon: BarChart3 },
  { name: "React Flow", icon: Layers },
  { name: "Google Gemini", icon: Sparkles },
];

export function LandingPage() {
  const { data: health, execute: checkHealth } = useAsync(careerService.getHealth);
  const { data: roles, execute: loadRoles } = useAsync(careerService.listCareerRoles);

  useEffect(() => {
    void checkHealth();
    void loadRoles();
  }, [checkHealth, loadRoles]);

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pt-14">
        {/* Asymmetric Two-Column Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 animate-fade-in-up motion-reduce:animate-none lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-4 py-1.5 text-xs font-semibold text-daylight-primary shadow-sm dark:border-indigo-500/30 dark:bg-indigo-950/70 dark:text-indigo-200">
              <Layers className="h-3.5 w-3.5 text-indigo-400" />
              <span>Analyze · Benchmark · Navigate</span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:leading-[1.08]">
              Navigate Your Next{" "}
              <span className="animate-shimmer-text motion-reduce:animate-none bg-gradient-to-r from-indigo-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                Engineering Role
              </span>{" "}
              With{" "}
              <span className="relative inline-block">
                Clarity
                <svg
                  viewBox="0 0 160 12"
                  className="absolute -bottom-1.5 left-0 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8.5C45 2.5 115 2.5 158 8.5"
                    stroke="#8B5CF6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Upload your resume, benchmark your skills against documented role requirements, and
              follow an interactive, prerequisite roadmap — without fabricated metrics or black-box
              guesswork.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to={ROUTES.upload}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-daylight-primary to-daylight-secondary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35 dark:from-midnight-primary dark:to-midnight-secondary"
              >
                <Upload className="h-4 w-4" />
                <span>Upload Resume</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to={ROUTES.dashboard}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-daylight-surface/90 px-5 py-3 text-sm font-semibold text-daylight-text backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-slate-100 dark:border-white/15 dark:bg-slate-900/75 dark:text-midnight-text dark:hover:border-indigo-500/60 dark:hover:bg-slate-800"
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Open Dashboard</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Deterministic Skill Matching</span>
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
                <span>Privacy-First Consent</span>
              </span>
              {health && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                    <span>API Online</span>
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <CareerOrbit />
          </div>
        </section>

        {/* Powered By Open-Source Engineering Stack Pill Row */}
        <section className="mt-14 space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200/80 dark:bg-white/10" />
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Powered By Open-Source Engineering Stack
            </p>
            <div className="h-px flex-1 bg-slate-200/80 dark:bg-white/10" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {TECH_STACK.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-daylight-surface/80 px-3.5 py-2 text-xs font-medium text-slate-700 backdrop-blur transition-colors hover:border-indigo-400/60 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-indigo-500/40"
              >
                <Icon className="h-3.5 w-3.5 text-indigo-400" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>

        <FeatureBentoGrid />
        <ArchitectureStack />
        <ProgressionDial />
        <EcosystemSplit roleCount={roles?.length ?? 6} />

        {/* Privacy-First Guarantee */}
        <Card className="mt-10 flex flex-col items-start justify-between gap-4 border-indigo-200/80 px-6 py-4 dark:border-white/10 dark:bg-slate-900/75 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold">Privacy-First by Design</h3>
            <span className="hidden h-4 w-px bg-slate-300 dark:bg-white/15 sm:inline-block" aria-hidden="true" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Resume text is treated as untrusted data and only shared with external AI services
              with explicit consent.
            </p>
          </div>
          <Link
            to={ROUTES.settings}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition-colors hover:border-indigo-400 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
          >
            <span>Privacy Settings</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Card>

        {/* Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt={APP_NAME} className="h-6 w-6" />
            <span className="font-display text-sm font-semibold text-daylight-text dark:text-white">
              {APP_NAME}
            </span>
            <span className="hidden h-3.5 w-px bg-slate-300 dark:bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="hidden sm:inline">Explainable Career Intelligence</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-medium">
            <Link to={ROUTES.careers} className="hover:text-daylight-text dark:hover:text-white">
              Career Explorer
            </Link>
            <Link to={ROUTES.dashboard} className="hover:text-daylight-text dark:hover:text-white">
              Dashboard
            </Link>
            <Link to={ROUTES.resources} className="hover:text-daylight-text dark:hover:text-white">
              Resources
            </Link>
            <Link to={ROUTES.help} className="hover:text-daylight-text dark:hover:text-white">
              Help
            </Link>
          </div>
        </footer>
      </div>
    </PublicLayout>
  );
}
