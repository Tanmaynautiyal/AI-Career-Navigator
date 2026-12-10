import { Link } from "react-router-dom";

import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/config/constants";
import { PublicLayout } from "@/layouts/PublicLayout";

export function NotFoundPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-daylight-primary dark:text-midnight-primary">
            404 Error
          </p>
          <h1 className="text-2xl font-bold">Page not found</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            The page you requested does not exist or was moved.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              to={ROUTES.home}
              className="rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white dark:bg-midnight-primary"
            >
              Go Home
            </Link>
            <Link
              to={ROUTES.dashboard}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium dark:border-slate-700"
            >
              Dashboard
            </Link>
          </div>
        </Card>
      </div>
    </PublicLayout>
  );
}
