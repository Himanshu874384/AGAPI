import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(1000).optional(),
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
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Select a rating between 1 and 5." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: customer } = await admin
    .from("customer_profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();
  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { data: booking } = await admin
    .from("bookings")
    .select("id, status")
    .eq("id", id)
    .eq("customer_id", customer.id)
    .maybeSingle();

  if (!booking || booking.status !== "completed") {
    return NextResponse.json(
      { error: "Feedback can be submitted once the visit is marked completed." },
      { status: 400 }
    );
  }

  const { data: assignment } = await admin
    .from("booking_assignments")
    .select("professional_id")
    .eq("booking_id", booking.id)
    .order("assigned_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await admin.from("reviews").insert({
    booking_id: booking.id,
    customer_id: customer.id,
    professional_id: assignment?.professional_id ?? null,
    rating: parsed.data.rating,
    comment: parsed.data.comment || null,
    is_published: false,
  });

  if (error) {
    return NextResponse.json(
      { error: "Feedback has already been submitted for this booking." },
      { status: 409 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
