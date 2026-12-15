"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";

export function AdminTeamForm({ isSuperAdmin }: { isSuperAdmin: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [adminRole, setAdminRole] = useState("operations_manager");
  const [department, setDepartment] = useState("Kanpur Operations");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  if (!isSuperAdmin) return null;

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setOk(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, adminRole, department }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to add admin.");
        return;
      }
      setOk(`Granted ${adminRole} access to ${email}.`);
      setEmail("");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Grant Admin / Coordinator Role</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAdd} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-[#f9ccdd] bg-[#fdedf3] p-3 text-xs text-[#0d0c22] flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {ok && (
            <div className="rounded-lg border border-[#d8d6d5] bg-[#faf9fb] p-3 text-xs text-[#0d0c22] flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{ok}</span>
            </div>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <FieldLabel htmlFor="adm-email">Registered User Email *</FieldLabel>
              <Input
                id="adm-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="coordinator@agapicare.in"
              />
            </div>
            <div>
              <FieldLabel htmlFor="adm-role">Role</FieldLabel>
              <select
                id="adm-role"
                value={adminRole}
                onChange={(e) => setAdminRole(e.target.value)}
                className="flex h-11 w-full rounded-lg border border-[#e7e7e9] bg-[#FFFFFF] px-3 text-sm text-[#0d0c22]"
              >
                <option value="operations_manager">Operations Manager</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="adm-dept">Department</FieldLabel>
              <Input
                id="adm-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={busy}>
            {busy ? "Saving..." : "Grant Access"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
