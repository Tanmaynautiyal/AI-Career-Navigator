import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/90 bg-daylight-surface p-6 shadow-sm backdrop-blur-md transition-all duration-200 dark:border-white/10 dark:bg-[#0E1322] ${className}`}
    >
      {children}
    </div>
  );
}
