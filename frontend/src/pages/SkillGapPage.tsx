import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";

import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";
import { Select } from "@/components/ui/Select";
import { Spinner } from "@/components/ui/Spinner";
import { useAsync } from "@/hooks/useAsync";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { careerService } from "@/services/careerService";
import { formatPercent } from "@/utils/formatters";

export function SkillGapPage() {
  const [searchParams] = useSearchParams();
  const { resume, analysis, aiConsent, setAnalysis, setAiConsent } = useCareerSession();
  const [targetRole, setTargetRole] = useState(
    searchParams.get("role") ?? "Backend Engineer",
  );
  const [skillsInput, setSkillsInput] = useState(
    resume?.extracted_skills.join(", ") ?? "",
  );
  const [formError, setFormError] = useState<string | null>(null);

  const { data: roles, execute: loadRoles } = useAsync(careerService.listCareerRoles);
  const { loading, error, execute } = useAsync(careerService.analyzeCareerPath);

  useEffect(() => {
    void loadRoles();
  }, [loadRoles]);

  const roleOptions =
    roles && roles.length > 0
      ? roles.map((r) => ({ value: r.title, label: r.title }))
      : [{ value: targetRole, label: targetRole }];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const skills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (skills.length === 0) {
      setFormError("Enter at least one skill (or upload a resume first).");
      return;
    }
    setFormError(null);
    const result = await execute({
      current_skills: skills,
      target_role: targetRole,
      ai_consent: aiConsent,
    });
    if (result) {
      setAnalysis(result);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Skill Gap Analysis"
        description="Compare your current skills against documented target role requirements."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="space-y-4">
            {(formError || error) && (
              <Alert variant="error">{formError ?? error}</Alert>
            )}
            <Select
              label="Target Role"
              options={roleOptions}
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            />
            <Input
              label="Your Skills (comma-separated)"
              placeholder="python, sql, git"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
            />
            <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
              <input
                type="checkbox"
                checked={aiConsent}
                onChange={(e) => setAiConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-indigo-600"
              />
              <span>
                Allow optional Gemini AI enrichment (falls back to local rule-based guidance if unavailable).
              </span>
            </label>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Spinner className="h-4 w-4 text-white" />}
              <span>{loading ? "Analyzing..." : "Analyze Skill Gap"}</span>
            </Button>
          </form>
        </Card>

        <Card className="space-y-5 lg:col-span-2">
          {!analysis ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Submit your skills and target role to view matched skills, gaps, and readiness score.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">{analysis.target_role}</h2>
                <div className="flex items-center gap-2">
                  <Badge tone="neutral">
                    Source: {analysis.advisory_source === "gemini" ? "Gemini AI" : "Rule-Based"}
                  </Badge>
                  <Badge tone="primary">
                    Readiness: {formatPercent(analysis.readiness_score)}
                  </Badge>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Matched Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.matched_skills.map((s) => (
                      <Badge key={s} tone="success">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Missing Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.missing_skills.map((s) => (
                      <Badge key={s} tone="warning">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              {analysis.ai_guidance && (
                <div className="rounded-lg border border-slate-200 p-3.5 text-sm dark:border-slate-800">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Advisory Summary
                  </p>
                  <p className="whitespace-pre-wrap text-slate-700 dark:text-slate-300">
                    {analysis.ai_guidance}
                  </p>
                </div>
              )}
            </>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
