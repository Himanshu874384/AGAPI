import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, ClipboardList } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Booking Confirmation",
  robots: { index: false, follow: false },
};

export default async function BookingConfirmationPage({
  params,
}: {
  params: Promise<{ referenceId: string }>;
}) {
  const { referenceId } = await params;
  const session = await requireAuthenticatedSession(
    `/login?next=/book/confirmation/${referenceId}`
  );
  const supabase = await createSupabaseServerClient();

  const { data: booking } = await supabase
    .from("bookings")
    .select(
      `
      id,
      reference_id,
      preferred_date,
      preferred_time_slot,
      quoted_amount_paise,
      status,
      services(name),
      elderly_profiles(full_name, age),
      addresses(address_line_1, city, pin_code)
      `
    )
    .eq("reference_id", referenceId)
    .maybeSingle();

  if (!booking || !session.customerProfileId) {
    notFound();
  }

  const serviceObj = Array.isArray(booking.services)
    ? booking.services[0]
    : booking.services;
  const elderObj = Array.isArray(booking.elderly_profiles)
    ? booking.elderly_profiles[0]
    : booking.elderly_profiles;
  const addrObj = Array.isArray(booking.addresses)
    ? booking.addresses[0]
    : booking.addresses;

  return (
    <div className="bg-[#F5F1E8] py-14 px-4">
      <div className="mx-auto max-w-2xl">
        <Card className="bg-[#FFFFFF] border-[#DDD7CA]">
          <CardHeader className="text-center items-center space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <Badge variant="success">Booking Request Received</Badge>
            <CardTitle className="text-3xl">
              Reference ID:{" "}
              <span className="tabular-nums">{booking.reference_id}</span>
            </CardTitle>
            <p className="text-sm text-[#565E59] max-w-md">
              Our Kanpur operations team will review your requirements, confirm
              availability, and assign a verified care professional shortly.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6E7671]">Service</span>
                <span className="font-semibold text-[#173D32]">
                  {serviceObj?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E7671]">Elderly Family Member</span>
                <span className="font-medium text-[#173D32]">
                  {elderObj?.full_name} ({elderObj?.age} yrs)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E7671]">Preferred Schedule</span>
                <span className="font-medium text-[#173D32] tabular-nums">
                  {booking.preferred_date} · {booking.preferred_time_slot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E7671]">Kanpur Address</span>
                <span className="font-medium text-[#173D32] text-right">
                  {addrObj?.address_line_1}, {addrObj?.pin_code}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#DDD7CA] pt-3">
                <span className="text-[#6E7671]">Indicative Amount</span>
                <span className="font-bold text-[#173D32] tabular-nums">
                  {formatINR(booking.quoted_amount_paise)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="primary" size="lg" asChild>
                <Link href={`/dashboard/bookings/${booking.id}`}>
                  <ClipboardList className="h-4 w-4" />
                  <span>View Booking in Dashboard</span>
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">
                  <span>Explore Other Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
