import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/Card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  helper?: string;
}

export function StatCard({ label, value, icon: Icon, helper }: StatCardProps) {
  return (
    <Card className="group relative flex items-start justify-between gap-4 overflow-hidden hover:-translate-y-0.5 hover:border-indigo-400/50 dark:hover:border-violet-500/40">
      <div className="relative z-10">
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <p className="mt-2 font-display text-2xl font-bold">{value}</p>
        {helper && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-300/90">{helper}</p>
        )}
      </div>
      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-daylight-primary transition-transform duration-200 group-hover:scale-105 dark:border-violet-400/35 dark:bg-indigo-950/90 dark:text-violet-300">
        <Icon className="h-5 w-5" />
      </div>
    </Card>
  );
}
