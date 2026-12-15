import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { elderlyProfileSchema } from "@/lib/validation/schemas";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: customer } = await supabase
    .from("customer_profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();
  if (!customer) return NextResponse.json({ elders: [] });

  const { data: elders, error } = await supabase
    .from("elderly_profiles")
    .select("*")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ elders: elders ?? [] });
}

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = elderlyProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid elder profile data." },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    const { data: customer } = await admin
      .from("customer_profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!customer) {
      return NextResponse.json({ error: "Customer profile missing." }, { status: 404 });
    }

    const { data: elder, error } = await admin
      .from("elderly_profiles")
      .insert({
        customer_id: customer.id,
        full_name: parsed.data.fullName,
        age: parsed.data.age,
        gender: parsed.data.gender || null,
        phone: parsed.data.phone || null,
        relationship_to_customer: parsed.data.relationshipToCustomer,
        mobility_notes: parsed.data.mobilityNotes || null,
        care_preferences: parsed.data.carePreferences || null,
        emergency_contact_name: parsed.data.emergencyContactName,
        emergency_contact_phone: parsed.data.emergencyContactPhone,
        emergency_contact_relation: parsed.data.emergencyContactRelation || null,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "Unable to save elderly profile." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, elder }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
