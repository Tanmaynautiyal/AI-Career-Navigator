import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookOpen,
  Compass,
  FileUp,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  Map,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Target,
  TrendingUp,
  User,
  X,
} from "lucide-react";

import logoUrl from "@/assets/logo.svg";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { ThemeToggle } from "@/components/ThemeToggle";
import { APP_NAME, ROUTES } from "@/config/constants";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/utils/cn";

const NAV_ITEMS = [
  { to: ROUTES.dashboard, label: "Dashboard", icon: LayoutDashboard },
  { to: ROUTES.upload, label: "Resume Upload", icon: FileUp },
  { to: ROUTES.analysis, label: "Resume Analysis", icon: Compass },
  { to: ROUTES.careers, label: "Career Explorer", icon: Target },
  { to: ROUTES.skillGap, label: "Skill Gap", icon: TrendingUp },
  { to: ROUTES.roadmap, label: "Career Roadmap", icon: Map },
  { to: ROUTES.projects, label: "Projects", icon: FolderKanban },
  { to: ROUTES.resources, label: "Learning Resources", icon: BookOpen },
  { to: ROUTES.progress, label: "Progress Tracker", icon: TrendingUp },
  { to: ROUTES.profile, label: "Profile", icon: User },
  { to: ROUTES.settings, label: "Settings", icon: Settings },
  { to: ROUTES.help, label: "Help & Support", icon: HelpCircle },
];

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="relative flex min-h-screen bg-daylight-bg text-daylight-text dark:bg-midnight-bg dark:text-midnight-text">
      <AnimatedBackdrop />
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200/80 bg-daylight-surface/90 backdrop-blur-xl transition-all duration-200 dark:border-white/10 dark:bg-[#0C1222]/90 lg:static",
          collapsed ? "lg:w-16" : "lg:w-64",
          mobileOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
          <Link to={ROUTES.home} className="flex items-center gap-2.5 overflow-hidden">
            <img src={logoUrl} alt={APP_NAME} className="h-7 w-7 shrink-0" />
            {!collapsed && (
              <span className="truncate font-display text-sm font-bold">
                {APP_NAME}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-2.5" aria-label="Sidebar navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-gradient-to-r from-indigo-600/90 to-violet-600/90 text-white shadow-md shadow-indigo-500/25"
                    : "text-slate-600 hover:bg-slate-100 hover:text-daylight-text dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-slate-200 p-2.5 dark:border-slate-800 lg:block">
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="flex w-full items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-daylight-surface/80 px-4 backdrop-blur-xl dark:border-white/10 dark:bg-midnight-bg/75 sm:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle />
            {user ? (
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Sign out ({user.full_name.split(" ")[0]})
              </button>
            ) : (
              <Link
                to={ROUTES.login}
                className="rounded-lg bg-daylight-primary px-3 py-1.5 text-xs font-medium text-white dark:bg-midnight-primary"
              >
                Sign in
              </Link>
            )}
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
