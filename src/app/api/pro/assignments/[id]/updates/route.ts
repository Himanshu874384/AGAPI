import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const updateSchema = z.object({
  completionStatus: z.enum(["completed", "partial", "follow_up_needed"]),
  observations: z.string().trim().min(10, "Enter clear visit observations.").max(2000),
  familyActivities: z.array(z.string().trim().max(200)).default([]),
  followUpRecommendations: z.string().trim().max(1000).optional(),
  attachmentPaths: z.array(z.string().max(400)).default([]),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid update payload." },
      { status: 400 }
    );
  }

  for (const p of parsed.data.attachmentPaths) {
    if (!p.startsWith(`${user.id}/`) || p.includes("..")) {
      return NextResponse.json({ error: "Invalid attachment path." }, { status: 403 });
    }
  }

  const admin = createSupabaseAdminClient();
  const { data: pro } = await admin
    .from("care_professionals")
    .select("id, verification_status")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!pro || pro.verification_status !== "approved") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { data: assignment } = await admin
    .from("booking_assignments")
    .select("id, booking_id, bookings!inner(reference_id, customer_profiles!inner(user_id))")
    .eq("id", id)
    .eq("professional_id", pro.id)
    .maybeSingle();

  if (!assignment) {
    return NextResponse.json({ error: "Assignment not found." }, { status: 404 });
  }

  const { data: updateRow, error } = await admin
    .from("service_updates")
    .insert({
      booking_id: assignment.booking_id,
      submitted_by: user.id,
      completion_status: parsed.data.completionStatus,
      observations: parsed.data.observations,
      family_activities: parsed.data.familyActivities,
      follow_up_recommendations: parsed.data.followUpRecommendations || null,
      attachment_paths: parsed.data.attachmentPaths,
      is_visible_to_family: true,
    })
    .select("id")
    .single();

  if (error || !updateRow) {
    return NextResponse.json({ error: "Failed to save family update." }, { status: 500 });
  }

  const bookingObj = Array.isArray(assignment.bookings)
    ? assignment.bookings[0]
    : assignment.bookings;
  const custObj = bookingObj?.customer_profiles
    ? Array.isArray(bookingObj.customer_profiles)
      ? bookingObj.customer_profiles[0]
      : bookingObj.customer_profiles
    : null;

  if (custObj?.user_id) {
    await admin.from("notifications").insert({
      user_id: custObj.user_id,
      channel: "in_app",
      event_type: "family_care_update",
      title: `New Care Update (${bookingObj?.reference_id})`,
      body: parsed.data.observations.slice(0, 160),
      metadata: { booking_id: assignment.booking_id, update_id: updateRow.id },
      delivery_status: "sent",
    });
  }

  return NextResponse.json({ ok: true, id: updateRow.id }, { status: 201 });
}
