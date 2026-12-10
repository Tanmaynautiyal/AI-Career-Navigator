import { Link } from "react-router-dom";
import { ArrowRight, FileText, FileUp } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/config/constants";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";

export function ResumeAnalysisPage() {
  const { resume } = useCareerSession();

  return (
    <DashboardLayout>
      <PageHeader
        title="Resume Analysis"
        description="Normalized technical skills and extracted document preview."
        actions={
          resume && (
            <Link
              to={ROUTES.skillGap}
              className="inline-flex items-center gap-2 rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white dark:bg-midnight-primary"
            >
              <span>Run Skill Gap Analysis</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )
        }
      />

      {!resume ? (
        <EmptyState
          icon={FileUp}
          title="No parsed resume in session"
          description="Upload a resume first to inspect extracted skills and text."
          action={
            <Link
              to={ROUTES.upload}
              className="inline-flex items-center gap-2 rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white dark:bg-midnight-primary"
            >
              Upload Resume
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-daylight-primary dark:text-midnight-primary" />
              <h2 className="text-base font-semibold">{resume.filename}</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {resume.character_count} characters extracted
            </p>
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Detected Skills ({resume.extracted_skills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {resume.extracted_skills.length > 0 ? (
                  resume.extracted_skills.map((skill) => (
                    <Badge key={skill} tone="primary">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">No known technical skills matched.</p>
                )}
              </div>
            </div>
          </Card>

          <Card className="space-y-3 lg:col-span-2">
            <h2 className="text-base font-semibold">Document Preview</h2>
            <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
              {resume.preview || "No text preview available."}
            </pre>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
