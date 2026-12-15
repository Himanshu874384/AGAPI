import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ShieldCheck, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingDetailActions } from "@/components/dashboard/BookingDetailActions";
import { PayBookingButton } from "@/components/payments/PayBookingButton";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CustomerBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  if (!session.customerProfileId) notFound();

  const { data: booking } = await supabase
    .from("bookings")
    .select(
      `
      *,
      services(name, category_type),
      service_pricing(tier_name, duration_minutes),
      elderly_profiles(full_name, age, emergency_contact_name, emergency_contact_phone),
      addresses(label, address_line_1, landmark, city, pin_code)
      `
    )
    .eq("id", id)
    .eq("customer_id", session.customerProfileId)
    .maybeSingle();

  if (!booking) notFound();

  const [{ data: history }, { data: assignments }, { data: checkIns }, { data: updates }, { data: review }] =
    await Promise.all([
      supabase
        .from("booking_status_history")
        .select("id, to_status, note, created_at")
        .eq("booking_id", booking.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("booking_assignments")
        .select(
          "id, status, assigned_at, care_professionals(id, service_category, qualifications, experience_years, users(full_name))"
        )
        .eq("booking_id", booking.id)
        .order("assigned_at", { ascending: false })
        .limit(1),
      supabase
        .from("check_in_check_out")
        .select("*")
        .eq("booking_id", booking.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("service_updates")
        .select("*")
        .eq("booking_id", booking.id)
        .eq("is_visible_to_family", true)
        .order("created_at", { ascending: false }),
      supabase
        .from("reviews")
        .select("id")
        .eq("booking_id", booking.id)
        .maybeSingle(),
    ]);

  const srv = Array.isArray(booking.services) ? booking.services[0] : booking.services;
  const tier = Array.isArray(booking.service_pricing)
    ? booking.service_pricing[0]
    : booking.service_pricing;
  const elder = Array.isArray(booking.elderly_profiles)
    ? booking.elderly_profiles[0]
    : booking.elderly_profiles;
  const addr = Array.isArray(booking.addresses)
    ? booking.addresses[0]
    : booking.addresses;

  const activeAssignment = assignments?.[0];
  const proRaw = activeAssignment?.care_professionals;
  const pro = Array.isArray(proRaw) ? proRaw[0] : proRaw;
  const proUser = pro?.users
    ? Array.isArray(pro.users)
      ? pro.users[0]
      : pro.users
    : null;

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/bookings"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#524b63] hover:text-[#0d0c22]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to My Bookings</span>
      </Link>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#3a3546] tabular-nums">
              {booking.reference_id}
            </p>
            <CardTitle className="text-3xl mt-1">{srv?.name}</CardTitle>
            <p className="text-sm text-[#524b63]">
              {tier?.tier_name} · {booking.preferred_date} ({booking.preferred_time_slot})
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="sage">{booking.status.replace("_", " ")}</Badge>
            <Badge
              variant={booking.payment_status === "paid" ? "success" : "gold"}
            >
              Payment: {booking.payment_status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 gap-4 rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 sm:grid-cols-3 text-sm">
            <div>
              <p className="text-xs text-[#6e6d7a]">Parent / Elder</p>
              <p className="font-semibold text-[#0d0c22]">
                {elder?.full_name} ({elder?.age} yrs)
              </p>
              <p className="text-xs text-[#524b63] tabular-nums">
                Emergency: {elder?.emergency_contact_name} (
                {elder?.emergency_contact_phone})
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Kanpur Address</p>
              <p className="font-medium text-[#0d0c22]">
                {addr?.address_line_1}
              </p>
              <p className="text-xs text-[#524b63] tabular-nums">
                {addr?.city} — {addr?.pin_code}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Indicative Amount</p>
              <p className="text-xl font-bold text-[#0d0c22] tabular-nums">
                {formatINR(booking.quoted_amount_paise)}
              </p>
            </div>
          </div>

          <div className="space-y-1 text-sm">
            <p className="font-semibold text-[#0d0c22]">Requirements</p>
            <p className="text-[#524b63]">{booking.requirements_summary}</p>
            {booking.special_instructions && (
              <p className="text-xs text-[#6e6d7a] pt-1">
                Special Instructions: {booking.special_instructions}
              </p>
            )}
          </div>

          <PayBookingButton
            bookingId={booking.id}
            amountPaise={booking.quoted_amount_paise}
            bookingStatus={booking.status}
            paymentStatus={booking.payment_status}
            customerName={session.fullName}
            customerEmail={session.email}
            customerPhone={session.phone}
          />

          <BookingDetailActions
            bookingId={booking.id}
            status={booking.status}
            hasReview={Boolean(review)}
          />
        </CardContent>
      </Card>

      {/* Assigned Care Professional */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-[#0d0c22]">
            <UserCheck className="h-5 w-5" />
            <CardTitle className="text-2xl">Assigned Care Professional</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {pro ? (
            <div className="rounded-[12px] border border-[#d8d6d5] bg-[#faf9fb]/50 p-4 space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#0d0c22] text-base">
                  {proUser?.full_name || "Assigned Care Professional"}
                </p>
                <Badge variant="success">
                  <ShieldCheck className="h-3 w-3" />
                  <span>Admin Verified</span>
                </Badge>
              </div>
              <p className="text-xs text-[#524b63]">
                {pro.qualifications} · {pro.experience_years} yrs experience
              </p>
            </div>
          ) : (
            <p className="text-sm text-[#6e6d7a]">
              Once our Kanpur operations coordinator confirms your booking and
              assigns an approved care professional, their verified profile will
              appear here.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Family Care Updates & Check-in/Check-out */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            Visit Check-In &amp; Family Care Updates
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {checkIns && checkIns.length > 0 && (
            <div className="space-y-2">
              {checkIns.map((ci) => (
                <div
                  key={ci.id}
                  className="rounded-lg border border-[#e7e7e9] bg-[#faf9fb] p-3 text-xs text-[#524b63] flex flex-wrap items-center gap-4 tabular-nums"
                >
                  <span className="flex items-center gap-1 font-semibold text-[#0d0c22]">
                    <Clock className="h-3.5 w-3.5" />
                    Check-In:{" "}
                    {ci.checked_in_at
                      ? new Date(ci.checked_in_at).toLocaleString("en-IN", {
                          timeZone: "Asia/Kolkata",
                        })
                      : "Pending"}
                  </span>
                  <span>
                    Check-Out:{" "}
                    {ci.checked_out_at
                      ? new Date(ci.checked_out_at).toLocaleString("en-IN", {
                          timeZone: "Asia/Kolkata",
                        })
                      : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}

          {!updates || updates.length === 0 ? (
            <p className="text-sm text-[#6e6d7a]">
              No family care updates posted yet. Updates appear here once a
              visit is completed.
            </p>
          ) : (
            <div className="space-y-3">
              {updates.map((upd) => (
                <div
                  key={upd.id}
                  className="rounded-[12px] border border-[#e7e7e9] bg-[#FFFFFF] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="success">{upd.completion_status}</Badge>
                    <span className="text-xs text-[#6e6d7a] tabular-nums">
                      {new Date(upd.created_at).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-[#0d0c22] leading-relaxed">
                    {upd.observations}
                  </p>
                  {upd.follow_up_recommendations && (
                    <p className="text-xs text-[#524b63] border-t border-[#e7e7e9] pt-2">
                      <strong>Follow-up Note:</strong>{" "}
                      {upd.follow_up_recommendations}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Status Timeline */}
      {history && history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Booking Status Timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs border-b border-[#e7e7e9]/60 pb-2 last:border-0"
              >
                <div>
                  <span className="font-semibold text-[#0d0c22] uppercase">
                    {h.to_status.replace("_", " ")}
                  </span>
                  {h.note && <span className="text-[#524b63]"> — {h.note}</span>}
                </div>
                <span className="text-[#6e6d7a] tabular-nums">
                  {new Date(h.created_at).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  })}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
