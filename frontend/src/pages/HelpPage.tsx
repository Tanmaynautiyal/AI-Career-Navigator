import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardLayout } from "@/layouts/DashboardLayout";

const FAQS = [
  {
    question: "Which resume formats are supported?",
    answer: "You can upload PDF, DOCX, and plain-text (.txt) resumes up to 10 MB.",
  },
  {
    question: "How is my skill-match percentage calculated?",
    answer:
      "It is computed deterministically by comparing your normalized skills against the documented skill list for your selected target role.",
  },
  {
    question: "Is my resume sent to external AI services automatically?",
    answer:
      "No. Document parsing and skill matching run locally in Python. External AI enrichment is optional and only used when configured and consented.",
  },
];

export function HelpPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Help & Support"
        description="Answers to common questions about resume parsing, privacy, and scoring."
      />

      <div className="max-w-3xl space-y-4">
        {FAQS.map((item) => (
          <Card key={item.question} className="space-y-1.5">
            <h2 className="text-sm font-semibold">{item.question}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{item.answer}</p>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
