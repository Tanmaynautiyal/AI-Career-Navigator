import { Link } from "react-router-dom";
import { CheckCircle2, Circle, TrendingUp } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/config/constants";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { formatPercent } from "@/utils/formatters";

export function ProgressPage() {
  const { analysis, completedSkills, toggleCompletedSkill } = useCareerSession();
  const total = analysis?.learning_path.length ?? 0;
  const doneCount = analysis
    ? analysis.learning_path.filter((s) => completedSkills.includes(s)).length
    : 0;
  const pct = total > 0 ? (doneCount / total) * 100 : 0;

  return (
    <DashboardLayout>
      <PageHeader
        title="Progress Tracker"
        description="Track completion of your prioritized learning milestones."
      />

      {!analysis ? (
        <EmptyState
          icon={TrendingUp}
          title="No active roadmap"
          description="Generate a skill-gap analysis to start tracking your learning progress."
          action={
            <Link
              to={ROUTES.skillGap}
              className="inline-flex items-center rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white dark:bg-midnight-primary"
            >
              Analyze Skill Gap
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          <Card className="space-y-2">
            <div className="flex items-center justify-between text-sm font-medium">
              <span>{analysis.target_role} Roadmap Progress</span>
              <span>{formatPercent(pct)}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-daylight-primary transition-all dark:bg-midnight-primary"
                style={{ width: formatPercent(pct) }}
              />
            </div>
          </Card>

          <Card className="divide-y divide-slate-200 p-0 dark:divide-slate-800">
            {analysis.learning_path.map((skill) => {
              const checked = completedSkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleCompletedSkill(skill)}
                  className="flex w-full items-center gap-3 px-6 py-3.5 text-left text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  {checked ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-400" />
                  )}
                  <span className={checked ? "line-through text-slate-400" : ""}>
                    {skill}
                  </span>
                </button>
              );
            })}
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
