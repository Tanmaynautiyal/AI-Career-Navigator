import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { LEARNING_RESOURCES } from "@/config/resources";
import { DashboardLayout } from "@/layouts/DashboardLayout";

export function ResourcesPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Learning Resources"
        description="Free, high-signal official documentation and guides."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {LEARNING_RESOURCES.map((item) => (
          <Card key={item.title} className="flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="primary">{item.skill}</Badge>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.type}</span>
              </div>
              <h2 className="text-base font-semibold">{item.title}</h2>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-daylight-primary hover:underline dark:text-midnight-primary"
            >
              <span>Open resource</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
