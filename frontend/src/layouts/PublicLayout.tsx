import { useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Bell, ChevronDown, Menu, Search, X } from "lucide-react";

import logoUrl from "@/assets/logo.svg";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { ThemeToggle } from "@/components/ThemeToggle";
import { APP_NAME, ROUTES } from "@/config/constants";
import { useAuth } from "@/hooks/useAuth";
import { useCareerSession } from "@/hooks/useCareerSession";
import { cn } from "@/utils/cn";

const RESOURCE_LINKS = [
  { to: ROUTES.resources, label: "Learning Resources" },
  { to: ROUTES.roadmap, label: "Career Roadmap" },
  { to: ROUTES.projects, label: "Project Ideas" },
  { to: ROUTES.skillGap, label: "Skill Gap Analyzer" },
];

export function PublicLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { resume, analysis } = useCareerSession();

  const navLinkClass = (active: boolean) =>
    cn(
      "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150",
      active
        ? "bg-gradient-to-r from-indigo-600/90 to-violet-600/90 text-white shadow-md shadow-indigo-500/30"
        : "text-slate-600 hover:bg-slate-100/80 hover:text-daylight-text dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
    );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-daylight-bg text-daylight-text dark:bg-midnight-bg dark:text-midnight-text">
      <AnimatedBackdrop />

      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-daylight-surface/75 backdrop-blur-xl dark:border-white/10 dark:bg-midnight-bg/75">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Left: Logo + Divider */}
          <div className="flex items-center gap-4">
            <Link to={ROUTES.home} className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight">
              <img src={logoUrl} alt={APP_NAME} className="h-7 w-7" />
              <span>{APP_NAME}</span>
            </Link>
            <span className="hidden h-5 w-px bg-slate-200 dark:bg-white/10 lg:block" aria-hidden="true" />
          </div>

          {/* Center Nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            <Link to={ROUTES.home} className={navLinkClass(pathname === ROUTES.home)}>
              Home
            </Link>
            <Link to={ROUTES.careers} className={navLinkClass(pathname === ROUTES.careers)}>
              Career Explorer
            </Link>
            <Link to={ROUTES.dashboard} className={navLinkClass(pathname === ROUTES.dashboard)}>
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setResourcesOpen((prev) => !prev)}
                onBlur={() => setTimeout(() => setResourcesOpen(false), 150)}
                aria-expanded={resourcesOpen}
                className={cn(navLinkClass(false), "inline-flex items-center gap-1")}
              >
                <span>Resources</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    resourcesOpen && "rotate-180",
                  )}
                />
              </button>

              {resourcesOpen && (
                <div className="absolute left-0 mt-2 w-48 rounded-xl border border-slate-200 bg-daylight-surface p-1.5 shadow-xl dark:border-white/10 dark:bg-midnight-surface">
                  {RESOURCE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setResourcesOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-daylight-text dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to={ROUTES.help} className={navLinkClass(pathname === ROUTES.help)}>
              Help
            </Link>
          </nav>

          {/* Right Controls: Search, Notifications, Theme Pill, Divider, Auth */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => navigate(ROUTES.careers)}
              aria-label="Search career roles"
              title="Explore career roles"
              className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-daylight-text dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                onBlur={() => setTimeout(() => setNotifOpen(false), 180)}
                aria-label="Session status notifications"
                className="relative rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-daylight-text dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-violet-500" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-daylight-surface p-3 text-xs shadow-xl dark:border-white/10 dark:bg-midnight-surface">
                  <p className="font-semibold">Session Status</p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">
                    {resume
                      ? `Resume loaded: ${resume.filename} (${resume.extracted_skills.length} skills)`
                      : "No resume parsed in current session."}
                  </p>
                  {analysis && (
                    <p className="mt-1 text-indigo-500 dark:text-indigo-300">
                      Target: {analysis.target_role} ({Math.round(analysis.readiness_score)}%)
                    </p>
                  )}
                </div>
              )}
            </div>

            <ThemeToggle />

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-white/10" aria-hidden="true" />

            {user ? (
              <>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  Sign out
                </button>
                <Link
                  to={ROUTES.dashboard}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-daylight-primary to-daylight-secondary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:opacity-95 dark:from-midnight-primary dark:to-midnight-secondary"
                >
                  <span>Dashboard</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.login}
                  className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  Sign in
                </Link>
                <Link
                  to={ROUTES.register}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-daylight-primary to-daylight-secondary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:opacity-95 dark:from-midnight-primary dark:to-midnight-secondary"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-daylight-surface px-4 py-3 dark:border-slate-800 dark:bg-midnight-surface md:hidden">
            <div className="flex flex-col space-y-1.5 text-sm font-medium">
              <Link to={ROUTES.home} onClick={() => setMenuOpen(false)} className="rounded-md px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                Home
              </Link>
              <Link to={ROUTES.careers} onClick={() => setMenuOpen(false)} className="rounded-md px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                Career Explorer
              </Link>
              <Link to={ROUTES.dashboard} onClick={() => setMenuOpen(false)} className="rounded-md px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                Dashboard
              </Link>
              <Link to={ROUTES.resources} onClick={() => setMenuOpen(false)} className="rounded-md px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                Learning Resources
              </Link>
              <Link to={ROUTES.help} onClick={() => setMenuOpen(false)} className="rounded-md px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                Help
              </Link>
              <div className="flex gap-2 pt-2">
                <Link to={ROUTES.login} onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-center dark:border-slate-700">
                  Sign in
                </Link>
                <Link to={ROUTES.register} onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg bg-daylight-primary px-3 py-2 text-center text-white dark:bg-midnight-primary">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
}
