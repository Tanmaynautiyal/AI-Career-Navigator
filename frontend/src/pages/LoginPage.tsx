import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";

import logoUrl from "@/assets/logo.svg";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Spinner } from "@/components/ui/Spinner";
import { APP_NAME, ROUTES } from "@/config/constants";
import { useAuth } from "@/hooks/useAuth";
import { PublicLayout } from "@/layouts/PublicLayout";
import { validateEmail, validatePassword } from "@/utils/validation";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    if (emailErr || passwordErr) {
      setError(emailErr ?? passwordErr);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate(ROUTES.dashboard);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center justify-center px-4 py-4">
        <div className="relative w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-indigo-600/25 via-violet-500/25 to-purple-500/20 blur-xl"
          />

          <Card className="relative space-y-4 border-violet-400/50 p-5 shadow-2xl shadow-violet-500/15 dark:border-violet-400/45 dark:bg-gradient-to-br dark:from-[#0E1224]/95 dark:via-[#11152D]/95 dark:to-[#1C143A]/95 sm:p-6">
            <div className="flex items-center justify-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/25 to-violet-600/35 p-1 ring-1 ring-violet-400/40">
                <img src={logoUrl} alt={APP_NAME} className="h-full w-full" />
              </div>
              <span className="font-display text-sm font-semibold">{APP_NAME}</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Welcome{" "}
                  <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
                    Back
                  </span>
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Sign in to access your saved analyses and roadmaps.
                </p>
              </div>

              <div className="hidden shrink-0 sm:block">
                <svg viewBox="0 0 88 70" className="h-16 w-20 drop-shadow-lg" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="login-screen" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#312E81" />
                      <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                  </defs>
                  <rect x="14" y="14" width="54" height="36" rx="5" fill="url(#login-screen)" stroke="#A78BFA" strokeWidth="1.2" />
                  <circle cx="28" cy="30" r="5.5" fill="#6366F1" fillOpacity="0.45" stroke="#E0E7FF" strokeWidth="1" />
                  <path d="M38 26 H58 M38 32 H54 M23 40 H58" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M12 50 H70 L78 59 H4 Z" fill="#1E293B" stroke="#8B5CF6" strokeOpacity="0.6" />
                </svg>
              </div>
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <Input
                label="Email"
                icon={Mail}
                type="email"
                placeholder="student@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="py-2"
                required
              />
              <Input
                label="Password"
                icon={Lock}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="py-2"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-slate-400 transition-colors hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
                required
              />
              <Button type="submit" className="mt-1 w-full py-2.5" disabled={loading}>
                {loading && <Spinner className="h-4 w-4 text-white" />}
                <span>{loading ? "Signing In..." : "Sign In"}</span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>

            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              New here?{" "}
              <Link
                to={ROUTES.register}
                className="font-semibold text-daylight-primary hover:underline dark:text-violet-400"
              >
                Create an account
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}
