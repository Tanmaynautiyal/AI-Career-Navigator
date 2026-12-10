import { Link } from "react-router-dom";
import { CheckCircle2, Circle, Map } from "lucide-react";

import { InteractiveRoadmap } from "@/components/roadmap/InteractiveRoadmap";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/config/constants";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";

export function RoadmapPage() {
  const { analysis, completedSkills, toggleCompletedSkill } = useCareerSession();

  return (
    <DashboardLayout>
      <PageHeader
        title="Personalized Career Roadmap"
        description="Interactive prerequisite graph and milestone checklist. Click any skill node to toggle completion."
      />

      {!analysis ? (
        <EmptyState
          icon={Map}
          title="No roadmap generated yet"
          description="Run a skill-gap analysis first to generate a prerequisite-ordered roadmap."
          action={
            <Link
              to={ROUTES.skillGap}
              className="inline-flex items-center rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white dark:bg-midnight-primary"
            >
              Run Skill Gap Analysis
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          <InteractiveRoadmap
            targetRole={analysis.target_role}
            learningPath={analysis.learning_path}
            completedSkills={completedSkills}
            onToggleSkill={toggleCompletedSkill}
            heightClass="h-96"
          />

          {analysis.learning_path.length === 0 ? (
            <Card>
              <p className="text-sm text-emerald-600 dark:text-emerald-400">
                You already meet all documented core skills for {analysis.target_role}.
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {analysis.learning_path.map((skill, index) => {
                const done = completedSkills.includes(skill);
                return (
                  <Card
                    key={skill}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleCompletedSkill(skill)}
                        aria-label={`Mark ${skill} as ${done ? "incomplete" : "complete"}`}
                        className="text-daylight-primary dark:text-midnight-primary"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-400" />
                        )}
                      </button>
                      <div>
                        <p className="text-sm font-semibold">
                          Step {index + 1}: {skill}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {analysis.roadmap_steps[index] ?? `Target role: ${analysis.target_role}`}
                        </p>
                      </div>
                    </div>
                    <Badge tone={done ? "success" : "neutral"}>
                      {done ? "Completed" : "Pending"}
                    </Badge>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
