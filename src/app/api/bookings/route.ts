import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { dispatchNotification } from "@/lib/notifications/dispatch";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { bookingCreateSchema } from "@/lib/validation/schemas";

function generateReferenceId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AGP-KNP-${y}${m}${d}-${rand}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`bookings:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many booking requests. Please wait a moment." },
      { status: 429 }
    );
  }
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required to submit a booking." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = bookingCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid booking details." },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();

    // 1. Resolve customer profile for authenticated user
    const { data: customer } = await admin
      .from("customer_profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!customer) {
      return NextResponse.json(
        { error: "Customer profile not found." },
        { status: 404 }
      );
    }

    // 2. Verify ownership of elderly_profile & address, plus active Kanpur service area
    const [{ data: elder }, { data: address }, { data: service }, { data: pricing }] =
      await Promise.all([
        admin
          .from("elderly_profiles")
          .select("id, full_name")
          .eq("id", parsed.data.elderlyProfileId)
          .eq("customer_id", customer.id)
          .maybeSingle(),
        admin
          .from("addresses")
          .select("id, pin_code, city")
          .eq("id", parsed.data.addressId)
          .eq("customer_id", customer.id)
          .maybeSingle(),
        admin
          .from("services")
          .select("id, name, slug, is_active")
          .eq("id", parsed.data.serviceId)
          .eq("is_active", true)
          .maybeSingle(),
        admin
          .from("service_pricing")
          .select("id, service_id, price_paise, tier_name, is_active")
          .eq("id", parsed.data.pricingId)
          .eq("service_id", parsed.data.serviceId)
          .eq("is_active", true)
          .maybeSingle(),
      ]);

    if (!elder) {
      return NextResponse.json(
        { error: "Selected elderly profile does not belong to your account." },
        { status: 403 }
      );
    }
    if (!address) {
      return NextResponse.json(
        { error: "Selected service address does not belong to your account." },
        { status: 403 }
      );
    }
    if (!service || !pricing) {
      return NextResponse.json(
        { error: "Selected service or pricing tier is unavailable." },
        { status: 400 }
      );
    }

    // Check Kanpur PIN code serviceability
    const { data: activeArea } = await admin
      .from("service_areas")
      .select("id, locality_name")
      .eq("pin_code", address.pin_code)
      .eq("is_active", true)
      .limit(1)
      .maybeSingle();

    if (!activeArea) {
      return NextResponse.json(
        {
          error: `PIN code ${address.pin_code} is not currently in our active Kanpur service zones. Please contact support for custom coordination.`,
        },
        { status: 400 }
      );
    }

    // Validate preferredDate is not in the past (IST date check)
    const todayStr = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });
    if (parsed.data.preferredDate < todayStr) {
      return NextResponse.json(
        { error: "Preferred service date cannot be in the past." },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId();

    const { data: booking, error: insertError } = await admin
      .from("bookings")
      .insert({
        reference_id: referenceId,
        customer_id: customer.id,
        elderly_profile_id: elder.id,
        address_id: address.id,
        service_id: service.id,
        pricing_id: pricing.id,
        preferred_date: parsed.data.preferredDate,
        preferred_time_slot: parsed.data.preferredTimeSlot,
        requirements_summary: parsed.data.requirementsSummary,
        special_instructions: parsed.data.specialInstructions || null,
        prescription_storage_path: parsed.data.prescriptionStoragePath || null,
        quoted_amount_paise: pricing.price_paise,
        status: "requested",
        payment_status: "unpaid",
      })
      .select("id, reference_id")
      .single();

    if (insertError || !booking) {
      return NextResponse.json(
        { error: "Failed to create booking request. Please try again." },
        { status: 500 }
      );
    }

    const reqHeaders = await headers();
    const userAgent = reqHeaders.get("user-agent") ?? null;
    const forwardedFor = reqHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;

    await Promise.all([
      admin.from("booking_status_history").insert({
        booking_id: booking.id,
        from_status: null,
        to_status: "requested",
        changed_by: user.id,
        note: "Booking request submitted by family member for Kanpur operations review.",
      }),
      admin.from("consent_records").insert({
        user_id: user.id,
        elderly_profile_id: elder.id,
        consent_type: "elder_care_authorization",
        policy_version: "v1.0",
        accepted: true,
        ip_address: forwardedFor,
        user_agent: userAgent,
      }),
      dispatchNotification({
        userId: user.id,
        email: user.email,
        eventType: "booking_requested",
        title: `Booking Request Received (${booking.reference_id})`,
        body: `Your ${service.name} request for ${elder.full_name} on ${parsed.data.preferredDate} is under review by our Kanpur coordination team.`,
        metadata: { booking_id: booking.id, reference_id: booking.reference_id },
      }),
    ]);

    return NextResponse.json(
      { ok: true, id: booking.id, referenceId: booking.reference_id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unexpected error processing booking." },
      { status: 500 }
    );
  }
}
