import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AssignmentActions } from "@/components/pro/AssignmentActions";
import { ProShell } from "@/components/pro/ProShell";
import { requireProfessionalSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ProAssignmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireProfessionalSession();
  const pro = session.professionalProfile!;
  const supabase = await createSupabaseServerClient();

  const { data: assignment } = await supabase
    .from("booking_assignments")
    .select(
      `
      id,
      status,
      notes,
      bookings(
        id,
        reference_id,
        preferred_date,
        preferred_time_slot,
        requirements_summary,
        special_instructions,
        status,
        services(name),
        elderly_profiles(full_name, age, gender, phone, mobility_notes, emergency_contact_name, emergency_contact_phone),
        addresses(address_line_1, landmark, city, pin_code)
      )
      `
    )
    .eq("id", id)
    .eq("professional_id", pro.id)
    .maybeSingle();

  if (!assignment) notFound();

  const bk = Array.isArray(assignment.bookings)
    ? assignment.bookings[0]
    : assignment.bookings;
  if (!bk) notFound();

  const [{ data: checkIns }, { data: updates }] = await Promise.all([
    supabase
      .from("check_in_check_out")
      .select("*")
      .eq("assignment_id", assignment.id),
    supabase
      .from("service_updates")
      .select("id, completion_status, observations, created_at")
      .eq("booking_id", bk.id)
      .order("created_at", { ascending: false }),
  ]);

  const srv = bk.services
    ? Array.isArray(bk.services)
      ? bk.services[0]
      : bk.services
    : null;
  const elder = bk.elderly_profiles
    ? Array.isArray(bk.elderly_profiles)
      ? bk.elderly_profiles[0]
      : bk.elderly_profiles
    : null;
  const addr = bk.addresses
    ? Array.isArray(bk.addresses)
      ? bk.addresses[0]
      : bk.addresses
    : null;

  const logRow = checkIns?.[0];

  return (
    <ProShell
      fullName={session.fullName}
      verificationStatus={pro.verification_status}
    >
      <Link
        href="/pro/assignments"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#524b63] hover:text-[#0d0c22]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Assignments</span>
      </Link>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#3a3546] tabular-nums">
                {bk.reference_id}
              </p>
              <CardTitle className="text-3xl mt-1">{srv?.name}</CardTitle>
            </div>
            <Badge variant="sage">{assignment.status}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid grid-cols-1 gap-4 rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#6e6d7a]">Care Recipient</p>
              <p className="font-semibold text-[#0d0c22]">
                {elder?.full_name} ({elder?.age} yrs)
              </p>
              {elder?.phone && (
                <p className="text-xs text-[#524b63] flex items-center gap-1 tabular-nums mt-0.5">
                  <Phone className="h-3 w-3" />
                  <span>{elder.phone}</span>
                </p>
              )}
              <p className="text-xs text-[#524b63] mt-1 tabular-nums">
                Emergency: {elder?.emergency_contact_name} (
                {elder?.emergency_contact_phone})
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Visit Schedule &amp; Location</p>
              <p className="font-medium text-[#0d0c22] tabular-nums">
                {bk.preferred_date} · {bk.preferred_time_slot}
              </p>
              <p className="text-xs text-[#524b63] mt-1">
                {addr?.address_line_1}
                {addr?.landmark ? `, ${addr.landmark}` : ""}, {addr?.city}{" "}
                {addr?.pin_code}
              </p>
            </div>
          </div>

          <div>
            <p className="font-semibold text-[#0d0c22]">Requirements</p>
            <p className="text-[#524b63]">{bk.requirements_summary}</p>
            {bk.special_instructions && (
              <p className="text-xs text-[#6e6d7a] mt-1">
                Special Instructions: {bk.special_instructions}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {pro.verification_status === "approved" && (
        <AssignmentActions
          assignmentId={assignment.id}
          assignmentStatus={assignment.status}
          hasCheckedIn={Boolean(logRow?.checked_in_at)}
          hasCheckedOut={Boolean(logRow?.checked_out_at)}
          authUserId={session.authUserId}
        />
      )}

      {updates && updates.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Submitted Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {updates.map((u) => (
              <div
                key={u.id}
                className="rounded-lg border border-[#e7e7e9] bg-[#faf9fb] p-3 text-sm"
              >
                <div className="flex justify-between text-xs text-[#6e6d7a] mb-1">
                  <Badge variant="success">{u.completion_status}</Badge>
                  <span className="tabular-nums">
                    {new Date(u.created_at).toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </span>
                </div>
                <p className="text-[#0d0c22]">{u.observations}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </ProShell>
  );
}
