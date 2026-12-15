import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminBookingActions } from "@/components/admin/AdminBookingActions";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const [{ data: booking }, { data: pros }, { data: updates }, { data: checkIns }] =
    await Promise.all([
      admin
        .from("bookings")
        .select(
          `
          *,
          services(name),
          service_pricing(tier_name),
          customer_profiles(users(full_name, email, phone)),
          elderly_profiles(full_name, age, phone, emergency_contact_name, emergency_contact_phone),
          addresses(address_line_1, landmark, city, pin_code)
          `
        )
        .eq("id", id)
        .maybeSingle(),
      admin
        .from("care_professionals")
        .select("id, service_category, qualifications, users(full_name)")
        .eq("verification_status", "approved")
        .order("created_at", { ascending: false }),
      admin
        .from("service_updates")
        .select("*")
        .eq("booking_id", id)
        .order("created_at", { ascending: false }),
      admin
        .from("check_in_check_out")
        .select("*")
        .eq("booking_id", id)
        .order("created_at", { ascending: false }),
    ]);

  if (!booking) notFound();

  const srv = Array.isArray(booking.services) ? booking.services[0] : booking.services;
  const cust = Array.isArray(booking.customer_profiles)
    ? booking.customer_profiles[0]
    : booking.customer_profiles;
  const custUser = cust?.users
    ? Array.isArray(cust.users)
      ? cust.users[0]
      : cust.users
    : null;
  const elder = Array.isArray(booking.elderly_profiles)
    ? booking.elderly_profiles[0]
    : booking.elderly_profiles;
  const addr = Array.isArray(booking.addresses)
    ? booking.addresses[0]
    : booking.addresses;

  const approvedPros = (pros ?? []).map((p) => {
    const u = Array.isArray(p.users) ? p.users[0] : p.users;
    return {
      id: p.id,
      full_name: u?.full_name || "Care Partner",
      service_category: p.service_category,
      qualifications: p.qualifications,
    };
  });

  return (
    <div className="space-y-6">
      <Link
        href="/admin/bookings"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#524b63] hover:text-[#0d0c22]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Bookings</span>
      </Link>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#3a3546] tabular-nums">
              {booking.reference_id}
            </p>
            <CardTitle className="text-3xl">{srv?.name}</CardTitle>
            <p className="text-sm text-[#524b63] tabular-nums">
              {booking.preferred_date} · {booking.preferred_time_slot}
            </p>
          </div>
          <div className="flex gap-2">
            <Badge variant="sage">{booking.status}</Badge>
            <Badge variant="gold">{booking.payment_status}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid grid-cols-1 gap-4 rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#6e6d7a]">Family Customer</p>
              <p className="font-semibold text-[#0d0c22]">
                {custUser?.full_name}
              </p>
              <p className="text-xs text-[#524b63] tabular-nums">
                {custUser?.phone} · {custUser?.email}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Elderly Recipient</p>
              <p className="font-semibold text-[#0d0c22]">
                {elder?.full_name} ({elder?.age} yrs)
              </p>
              <p className="text-xs text-[#524b63] tabular-nums">
                Emergency: {elder?.emergency_contact_name} (
                {elder?.emergency_contact_phone})
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Address &amp; Quote</p>
              <p className="text-xs text-[#0d0c22]">
                {addr?.address_line_1}, {addr?.pin_code}
              </p>
              <p className="font-bold text-[#0d0c22] tabular-nums mt-1">
                {formatINR(booking.quoted_amount_paise)}
              </p>
            </div>
          </div>

          <div>
            <p className="font-semibold text-[#0d0c22]">Requirements</p>
            <p className="text-[#524b63]">{booking.requirements_summary}</p>
            {booking.special_instructions && (
              <p className="text-xs text-[#6e6d7a] mt-1">
                Special Instructions: {booking.special_instructions}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <AdminBookingActions
        bookingId={booking.id}
        currentStatus={booking.status}
        approvedPros={approvedPros}
      />

      {checkIns && checkIns.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Check-In / Check-Out Logs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs tabular-nums">
            {checkIns.map((c) => (
              <div key={c.id} className="rounded-lg bg-[#faf9fb] p-3 border border-[#e7e7e9]">
                In: {c.checked_in_at || "—"} | Out: {c.checked_out_at || "—"} | Duration:{" "}
                {c.duration_minutes_actual ?? "—"} mins
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {updates && updates.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Care Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {updates.map((u) => (
              <div key={u.id} className="rounded-lg bg-[#faf9fb] p-3 border border-[#e7e7e9]">
                <Badge variant="success">{u.completion_status}</Badge>
                <p className="mt-1.5 text-[#0d0c22]">{u.observations}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
