import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { requireAuthenticatedSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuthenticatedSession("/login?next=/dashboard");

  return (
    <DashboardShell fullName={session.fullName}>{children}</DashboardShell>
  );
}
