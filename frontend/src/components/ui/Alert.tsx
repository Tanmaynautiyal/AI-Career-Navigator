import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

import { cn } from "@/utils/cn";

type AlertVariant = "info" | "success" | "error";

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const STYLES: Record<AlertVariant, string> = {
  info: "border-indigo-200 bg-indigo-50/70 text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200",
  success:
    "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200",
  error:
    "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200",
};

const ICONS = {
  info: Info,
  success: CheckCircle2,
  error: AlertCircle,
};

export function Alert({ variant = "info", title, children, className }: AlertProps) {
  const Icon = ICONS[variant];
  return (
    <div
      role="alert"
      className={cn("flex gap-3 rounded-lg border p-3.5 text-sm", STYLES[variant], className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="space-y-0.5">
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
