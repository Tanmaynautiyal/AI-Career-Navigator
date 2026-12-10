import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/config/constants";
import { useAsync } from "@/hooks/useAsync";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { careerService } from "@/services/careerService";

export function CareerExplorerPage() {
  const [query, setQuery] = useState("");
  const { data: roles, loading, error, execute } = useAsync(careerService.listCareerRoles);

  useEffect(() => {
    void execute();
  }, [execute]);

  const filtered = useMemo(() => {
    const list = roles ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (role) =>
        role.title.toLowerCase().includes(q) ||
        role.category.toLowerCase().includes(q) ||
        role.required_skills.some((skill) => skill.includes(q)),
    );
  }, [query, roles]);

  return (
    <DashboardLayout>
      <PageHeader
        title="Career Explorer"
        description="Browse documented target roles and their core technical skill requirements."
      />

      <div className="mb-6 max-w-md">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Filter by role, category, or skill..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {error && <Alert variant="error">{error}</Alert>}

      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner />
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((role) => (
            <Card key={role.slug} className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-semibold">{role.title}</h2>
                  <Badge tone="primary">{role.category}</Badge>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{role.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {role.required_skills.map((skill) => (
                    <Badge key={skill} tone="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <Link
                to={`${ROUTES.skillGap}?role=${encodeURIComponent(role.title)}`}
                className="text-xs font-medium text-daylight-primary hover:underline dark:text-midnight-primary"
              >
                Analyze against this role
              </Link>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
