import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/utils/cn";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme selector"
      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100/90 p-0.5 dark:border-white/15 dark:bg-slate-900/90"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Light theme"
        aria-pressed={resolvedTheme === "light"}
        title="Light theme"
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200",
          resolvedTheme === "light"
            ? "bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-sm shadow-indigo-500/40"
            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
        )}
      >
        <Sun className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Dark theme"
        aria-pressed={resolvedTheme === "dark"}
        title="Dark theme"
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200",
          resolvedTheme === "dark"
            ? "bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-sm shadow-indigo-500/40"
            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
        )}
      >
        <Moon className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
