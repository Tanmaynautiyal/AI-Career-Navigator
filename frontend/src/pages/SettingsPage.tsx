import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";

export function SettingsPage() {
  const { aiConsent, setAiConsent, clearSession } = useCareerSession();

  return (
    <DashboardLayout>
      <PageHeader
        title="Settings"
        description="Appearance, privacy consent, and session data controls."
      />

      <div className="max-w-2xl space-y-5">
        <Card className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold">Theme Preference</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Choose Light, Dark, or System default.
            </p>
          </div>
          <ThemeToggle />
        </Card>

        <Card className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold">External AI Guidance Consent</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Allow sending normalized skills to Gemini when configured on the backend.
            </p>
          </div>
          <input
            type="checkbox"
            checked={aiConsent}
            onChange={(e) => setAiConsent(e.target.checked)}
            aria-label="Allow external AI guidance"
            className="h-4 w-4 accent-indigo-600"
          />
        </Card>

        <Card className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold">Clear Session Data</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Remove current parsed resume and analysis results from browser memory.
            </p>
          </div>
          <Button variant="secondary" onClick={clearSession}>
            Clear Session
          </Button>
        </Card>
      </div>
    </DashboardLayout>
  );
}
