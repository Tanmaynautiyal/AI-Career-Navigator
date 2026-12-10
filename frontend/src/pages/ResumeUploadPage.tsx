import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FileCheck2, FileUp, ShieldCheck, Sparkles } from "lucide-react";

import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Spinner } from "@/components/ui/Spinner";
import { MAX_UPLOAD_SIZE_MB, ROUTES, SUPPORTED_RESUME_EXTENSIONS } from "@/config/constants";
import { useAsync } from "@/hooks/useAsync";
import { useCareerSession } from "@/hooks/useCareerSession";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { careerService } from "@/services/careerService";
import { validateResumeFile } from "@/utils/validation";

export function ResumeUploadPage() {
  const navigate = useNavigate();
  const { setResume } = useCareerSession();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const { loading, error, execute } = useAsync(careerService.parseResume);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setValidationError(file ? validateResumeFile(file) : null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = validateResumeFile(selectedFile);
    if (err || !selectedFile) {
      setValidationError(err);
      return;
    }
    const parsed = await execute(selectedFile);
    if (parsed) {
      setResume(parsed);
      navigate(ROUTES.analysis);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Resume Upload"
        description={`Upload a ${SUPPORTED_RESUME_EXTENSIONS.join(", ")} resume (max ${MAX_UPLOAD_SIZE_MB} MB) to extract and normalize technical skills.`}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="border-violet-400/40 lg:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {(validationError || error) && (
              <Alert variant="error">{validationError ?? error}</Alert>
            )}

            <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 px-6 py-12 text-center transition-all hover:border-violet-400 hover:bg-indigo-50/30 dark:border-white/15 dark:bg-[#0B1020]/60 dark:hover:border-violet-400/70 dark:hover:bg-indigo-950/25">
              <svg viewBox="0 0 120 84" className="mb-3 h-20 w-28" fill="none" aria-hidden="true">
                <rect x="34" y="10" width="52" height="62" rx="9" fill="#131936" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.4" />
                <path d="M46 32 H74 M46 42 H70 M46 52 H62" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="84" cy="56" r="14" fill="#6366F1" />
                <path d="M84 62 V50 M79 54 L84 49 L89 54" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <span className="font-display text-base font-semibold">
                {selectedFile ? selectedFile.name : "Select or drop your resume"}
              </span>
              <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Up to {MAX_UPLOAD_SIZE_MB} MB · Signature &amp; content validated
              </span>
              <div className="mt-3 flex gap-2">
                {SUPPORTED_RESUME_EXTENSIONS.map((ext) => (
                  <Badge key={ext} tone="primary">
                    {ext.toUpperCase()}
                  </Badge>
                ))}
              </div>
              <input
                type="file"
                accept={SUPPORTED_RESUME_EXTENSIONS.join(",")}
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            <div className="flex items-center gap-3">
              <Button type="submit" disabled={loading || !selectedFile}>
                {loading ? (
                  <Spinner className="h-4 w-4 text-white" />
                ) : (
                  <FileUp className="h-4 w-4" />
                )}
                <span>{loading ? "Parsing Resume..." : "Parse & Analyze"}</span>
              </Button>
            </div>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-4">
          <Card className="space-y-2.5">
            <div className="flex items-center gap-2 text-indigo-400">
              <FileCheck2 className="h-4 w-4" />
              <h2 className="text-sm font-semibold text-daylight-text dark:text-white">
                Deterministic Parsing
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Skills are extracted and normalized against canonical aliases without inventing
              proficiency levels.
            </p>
          </Card>

          <Card className="space-y-2.5">
            <div className="flex items-center gap-2 text-violet-400">
              <ShieldCheck className="h-4 w-4" />
              <h2 className="text-sm font-semibold text-daylight-text dark:text-white">
                Zero-Trust Validation
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Every file undergoes magic-byte signature verification and control-character
              sanitization before storage.
            </p>
          </Card>

          <Card className="space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-400">
              <Sparkles className="h-4 w-4" />
              <h2 className="text-sm font-semibold text-daylight-text dark:text-white">
                Next: Skill-Gap Engine
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Once parsed, benchmark your detected skills against any engineering role in seconds.
            </p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
