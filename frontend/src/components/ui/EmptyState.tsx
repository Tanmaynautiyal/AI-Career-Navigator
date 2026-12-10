import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

type IllustrationKind = "gauge" | "resume" | "roadmap" | "projects";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  embedded?: boolean;
  illustration?: IllustrationKind;
}

function EmptyIllustration({ kind, Icon }: { kind?: IllustrationKind; Icon: LucideIcon }) {
  if (kind === "gauge") {
    return (
      <svg viewBox="0 0 120 90" className="mb-3 h-20 w-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="48" r="30" stroke="#334155" strokeWidth="6" />
        <circle
          cx="60"
          cy="48"
          r="30"
          stroke="#8B5CF6"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="48 145"
          className="animate-dash-flow motion-reduce:animate-none"
        />
        <circle cx="60" cy="48" r="14" fill="#6366F1" fillOpacity="0.18" />
        <text x="60" y="52" textAnchor="middle" fill="#A78BFA" fontSize="11" fontWeight="700">
          --%
        </text>
      </svg>
    );
  }

  if (kind === "resume") {
    return (
      <svg viewBox="0 0 140 90" className="mb-3 h-20 w-32" fill="none" aria-hidden="true">
        <rect x="42" y="12" width="56" height="66" rx="8" fill="#131936" stroke="#818CF8" strokeOpacity="0.65" strokeWidth="1.3" />
        <circle cx="58" cy="30" r="6" fill="#6366F1" fillOpacity="0.4" stroke="#C4B5FD" />
        <path d="M68 28 H88 M68 34 H84 M52 46 H88 M52 54 H80 M52 62 H72" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M36 42 H104" stroke="#A78BFA" strokeOpacity="0.7" strokeWidth="1.5" className="animate-dash-flow motion-reduce:animate-none" />
      </svg>
    );
  }

  return (
    <div className="mb-4 rounded-2xl border border-indigo-200/80 bg-indigo-50 p-3 text-daylight-primary dark:border-violet-400/30 dark:bg-indigo-950/80 dark:text-violet-300">
      <Icon className="h-6 w-6" />
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  embedded = false,
  illustration,
}: EmptyStateProps) {
  const content = (
    <div className={cn("flex flex-col items-center justify-center text-center", embedded ? "py-6" : "py-10")}>
      <EmptyIllustration kind={illustration} Icon={icon} />
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-300/85">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );

  if (embedded) return content;
  return <Card>{content}</Card>;
}
