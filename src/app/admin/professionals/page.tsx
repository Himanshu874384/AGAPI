import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminProfessionalsPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: pros } = await admin
    .from("care_professionals")
    .select("id, service_category, qualifications, experience_years, city, verification_status, created_at, users(full_name, email, phone)")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Care Partner Applications &amp; Verification
        </h1>
        <p className="text-sm text-[#524b63]">
          Verify identity and qualification documents before approving any care
          professional for assignments.
        </p>
      </div>

      {!pros || pros.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6e6d7a]">
            No care partner applications submitted yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {pros.map((p) => {
            const u = Array.isArray(p.users) ? p.users[0] : p.users;
            return (
              <Card key={p.id}>
                <CardContent className="p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tracking-tight text-xl font-semibold text-[#0d0c22]">
                        {u?.full_name}
                      </span>
                      <Badge variant="sage">{p.service_category}</Badge>
                      <Badge
                        variant={
                          p.verification_status === "approved"
                            ? "success"
                            : p.verification_status === "rejected" ||
                                p.verification_status === "suspended"
                              ? "error"
                              : "warning"
                        }
                      >
                        {p.verification_status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#524b63] tabular-nums">
                      {p.qualifications} · {p.experience_years} yrs · {p.city} ·{" "}
                      {u?.phone}
                    </p>
                  </div>

                  <Button variant="primary" size="sm" asChild>
                    <Link href={`/admin/professionals/${p.id}`}>
                      <span>Inspect &amp; Verify</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
