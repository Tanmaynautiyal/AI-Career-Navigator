import type { InputHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
  rightElement?: ReactNode;
}

export function Input({
  label,
  error,
  icon: Icon,
  rightElement,
  id,
  className,
  ...props
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="flex items-center gap-1.5 text-xs font-medium text-daylight-text dark:text-slate-200"
        >
          {Icon && <Icon className="h-3.5 w-3.5 text-indigo-400" />}
          <span>{label}</span>
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          className={cn(
            "w-full rounded-xl border border-slate-300 bg-daylight-surface px-3.5 py-2.5 text-sm text-daylight-text placeholder:text-slate-400 transition-all focus:border-daylight-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/25 dark:border-white/15 dark:bg-[#0D1326]/90 dark:text-midnight-text dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:ring-violet-500/25",
            Boolean(rightElement) && "pr-10",
            error && "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20",
            className,
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-2.5 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}
