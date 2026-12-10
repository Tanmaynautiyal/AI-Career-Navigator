import { Link } from "react-router-dom";
import { FolderKanban } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/config/constants";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";

export function ProjectsPage() {
  const { analysis } = useCareerSession();

  return (
    <DashboardLayout>
      <PageHeader
        title="Project Recommendations"
        description="Hands-on projects tailored to close your missing skills."
      />

      {!analysis ? (
        <EmptyState
          icon={FolderKanban}
          title="No project recommendations yet"
          description="Complete a skill-gap analysis to receive practical projects matched to your gaps."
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
        <div className="grid gap-5 md:grid-cols-2">
          {analysis.recommended_projects.map((project) => (
            <Card key={project.title} className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold">{project.title}</h2>
                <Badge tone="primary">{project.target_skill}</Badge>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {project.description}
              </p>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
