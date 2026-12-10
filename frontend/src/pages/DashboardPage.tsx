import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  ExternalLink,
  FileText,
  FileUp,
  FolderKanban,
  History,
  Target,
  TrendingUp,
} from "lucide-react";

import { SkillCategoryChart } from "@/components/charts/SkillCategoryChart";
import { SkillMatchGaugeChart } from "@/components/charts/SkillMatchGaugeChart";
import { InteractiveRoadmap } from "@/components/roadmap/InteractiveRoadmap";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { ROUTES } from "@/config/constants";
import { LEARNING_RESOURCES } from "@/config/resources";
import { useAsync } from "@/hooks/useAsync";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { careerService } from "@/services/careerService";
import { formatPercent, formatShortDate } from "@/utils/formatters";

export function DashboardPage() {
  const { resume, analysis, completedSkills, setResume, toggleCompletedSkill } = useCareerSession();
  const {
    data: resumeHistory,
    loading: loadingResumes,
    execute: loadResumes,
  } = useAsync(careerService.listResumes);
  const {
    data: careerHistory,
    loading: loadingHistory,
    execute: loadHistory,
  } = useAsync(careerService.listCareerHistory);

  const handleSelectResume = async (id: number) => {
    const loaded = await careerService.getResume(id);
    setResume(loaded);
  };

  useEffect(() => {
    void loadResumes();
    void loadHistory();
  }, [loadHistory, loadResumes]);

  const totalSteps = analysis?.learning_path.length ?? 0;
  const doneSteps = analysis
    ? analysis.learning_path.filter((s) => completedSkills.includes(s)).length
    : 0;
  const progressPct = totalSteps > 0 ? (doneSteps / totalSteps) * 100 : 0;

  const relevantResources = useMemo(() => {
    const focus = new Set(analysis?.missing_skills ?? resume?.extracted_skills ?? []);
    if (focus.size === 0) return [];
    return LEARNING_RESOURCES.filter((r) => focus.has(r.skill)).slice(0, 4);
  }, [analysis, resume]);

  return (
    <DashboardLayout>
      <PageHeader
        title="Student Dashboard"
        description="Real-time analytics from your parsed resume, skill-gap analysis, and learning progress."
        actions={
          <Link
            to={ROUTES.upload}
            className="inline-flex items-center gap-2 rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-midnight-primary"
          >
            <FileUp className="h-4 w-4" />
            <span>Upload Resume</span>
          </Link>
        }
      />

      {/* Top KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Extracted Skills"
          value={resume ? resume.extracted_skills.length : 0}
          icon={FileText}
          helper={resume ? resume.filename : "No resume parsed yet"}
        />
        <StatCard
          label="Skill Match"
          value={analysis ? formatPercent(analysis.readiness_score) : "—"}
          icon={Target}
          helper={analysis ? analysis.target_role : "Run skill-gap analysis"}
        />
        <StatCard
          label="Missing Skills"
          value={analysis ? analysis.missing_skills.length : "—"}
          icon={Compass}
          helper={analysis ? "Prioritized in roadmap" : "Pending analysis"}
        />
        <StatCard
          label="Learning Progress"
          value={totalSteps > 0 ? formatPercent(progressPct) : "—"}
          icon={TrendingUp}
          helper={`${doneSteps} of ${totalSteps} milestones`}
        />
      </div>

      {/* Analytics Charts Row */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <h2 className="mb-2 text-base font-semibold">Career Skill-Match Score</h2>
          {analysis ? (
            <SkillMatchGaugeChart
              score={analysis.readiness_score}
              targetRole={analysis.target_role}
            />
          ) : (
            <EmptyState
              embedded
              illustration="gauge"
              icon={Target}
              title="No skill-gap analysis yet"
              description="Analyze your skills against a target role to see your match score."
              action={
                <Link
                  to={ROUTES.skillGap}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition-opacity hover:opacity-95"
                >
                  Run Skill Gap Analysis
                </Link>
              }
            />
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="mb-2 text-base font-semibold">Skill-Category Distribution</h2>
          {resume ? (
            <SkillCategoryChart categorizedSkills={resume.categorized_skills} />
          ) : (
            <EmptyState
              embedded
              illustration="resume"
              icon={FileUp}
              title="No resume parsed yet"
              description="Upload a PDF, DOCX, or TXT resume to visualize your skill categories."
              action={
                <Link
                  to={ROUTES.upload}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition-colors hover:border-indigo-400 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  Upload Resume
                </Link>
              }
            />
          )}
        </Card>
      </div>

      {/* Extracted, Matched & Missing Skills */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-base font-semibold">Extracted Technical Skills</h2>
          {resume && resume.extracted_skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {resume.extracted_skills.map((skill) => (
                <Badge key={skill} tone="primary">
                  {skill}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Upload a resume to inspect extracted technical skills.
            </p>
          )}
        </Card>

        <Card className="space-y-3">
          <h2 className="text-base font-semibold">Matched & Missing Skills</h2>
          {analysis ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-xs font-medium text-slate-500">Matched</p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.matched_skills.map((s) => (
                    <Badge key={s} tone="success">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-slate-500">Missing</p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missing_skills.map((s) => (
                    <Badge key={s} tone="warning">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Run a skill-gap analysis to compare matched and missing skills.
            </p>
          )}
        </Card>
      </div>

      {/* Interactive Career Roadmap */}
      <Card className="mt-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Interactive Career Roadmap</h2>
          <Link
            to={ROUTES.roadmap}
            className="text-xs font-medium text-daylight-primary hover:underline dark:text-midnight-primary"
          >
            Full roadmap view
          </Link>
        </div>
        {analysis ? (
          <InteractiveRoadmap
            targetRole={analysis.target_role}
            learningPath={analysis.learning_path}
            completedSkills={completedSkills}
            onToggleSkill={toggleCompletedSkill}
          />
        ) : (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Generate a skill-gap analysis to unlock your interactive roadmap.
          </p>
        )}
      </Card>

      {/* Projects & Learning Resources */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Personalized Project Recommendations</h2>
            <Link
              to={ROUTES.projects}
              className="text-xs font-medium text-daylight-primary hover:underline dark:text-midnight-primary"
            >
              View all
            </Link>
          </div>
          {analysis && analysis.recommended_projects.length > 0 ? (
            <div className="space-y-3">
              {analysis.recommended_projects.slice(0, 3).map((proj) => (
                <div
                  key={proj.title}
                  className="rounded-lg border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{proj.title}</span>
                    <Badge tone="primary">{proj.target_skill}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <FolderKanban className="h-4 w-4" />
              <span>Run an analysis to receive tailored project ideas.</span>
            </div>
          )}
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Recommended Learning Resources</h2>
            <Link
              to={ROUTES.resources}
              className="text-xs font-medium text-daylight-primary hover:underline dark:text-midnight-primary"
            >
              Browse all
            </Link>
          </div>
          {relevantResources.length > 0 ? (
            <div className="space-y-2.5">
              {relevantResources.map((res) => (
                <a
                  key={res.title}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  <div>
                    <p className="font-medium">{res.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {res.skill} · {res.type}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Resources tailored to your skill gaps will appear here after analysis.
            </p>
          )}
        </Card>
      </div>

      {/* Previous Resume & Analysis History */}
      <Card className="mt-6 space-y-4">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-daylight-primary dark:text-midnight-primary" />
          <h2 className="text-base font-semibold">Previous Resume & Analysis History</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Parsed Resumes
            </h3>
            {loadingResumes ? (
              <p className="text-xs text-slate-500">Loading resume history...</p>
            ) : resumeHistory && resumeHistory.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {resumeHistory.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => void handleSelectResume(item.id)}
                      className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                    >
                      <span className="truncate font-medium">{item.filename}</span>
                      <span className="text-xs text-slate-500">
                        {item.extracted_skills.length} skills · {formatShortDate(item.created_at)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No previous resume uploads recorded.
              </p>
            )}
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Career Analyses
            </h3>
            {loadingHistory ? (
              <p className="text-xs text-slate-500">Loading career history...</p>
            ) : careerHistory && careerHistory.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {careerHistory.slice(0, 5).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-800"
                  >
                    <span className="font-medium">{item.target_role}</span>
                    <Badge tone="primary">{formatPercent(item.readiness_score)}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No previous career analyses recorded.
              </p>
            )}
          </div>
        </div>
      </Card>
    </DashboardLayout>
  );
}
