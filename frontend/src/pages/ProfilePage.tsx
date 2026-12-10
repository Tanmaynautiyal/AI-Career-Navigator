import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/config/constants";
import { useAuth } from "@/hooks/useAuth";
import { DashboardLayout } from "@/layouts/DashboardLayout";

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [fullName, setFullName] = useState(user?.full_name ?? "");
  const [targetRole, setTargetRole] = useState(user?.current_role ?? "");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setFullName(user.full_name);
      setTargetRole(user.current_role ?? "");
    }
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    try {
      await updateProfile(fullName, targetRole);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile.");
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="User Profile"
        description="Manage your account details and preferred target role."
      />

      {!user ? (
        <Card className="max-w-xl space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Sign in to save your profile and restrict resume history to your account.
          </p>
          <Link
            to={ROUTES.login}
            className="inline-flex rounded-lg bg-daylight-primary px-4 py-2 text-sm font-medium text-white dark:bg-midnight-primary"
          >
            Sign in
          </Link>
        </Card>
      ) : (
        <Card className="max-w-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {saved && <Alert variant="success">Profile updated.</Alert>}
            {error && <Alert variant="error">{error}</Alert>}
            <Input label="Email" value={user.email} disabled />
            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Target Role"
              placeholder="e.g. Backend Engineer"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            />
            <Button type="submit">Save Profile</Button>
          </form>
        </Card>
      )}
    </DashboardLayout>
  );
}
