import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { addressSchema } from "@/lib/validation/schemas";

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
  if (!customer) return NextResponse.json({ addresses: [] });

  const { data: addresses, error } = await supabase
    .from("addresses")
    .select("*")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ addresses: addresses ?? [] });
}

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = addressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid address details." },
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

    const { data: matchedArea } = await admin
      .from("service_areas")
      .select("id, locality_name, is_active")
      .eq("pin_code", parsed.data.pinCode)
      .eq("is_active", true)
      .limit(1)
      .maybeSingle();

    if (!matchedArea) {
      return NextResponse.json(
        {
          error: `PIN code ${parsed.data.pinCode} is not yet in our active Kanpur launch areas. Contact support to request coverage.`,
        },
        { status: 400 }
      );
    }

    const { data: address, error } = await admin
      .from("addresses")
      .insert({
        customer_id: customer.id,
        service_area_id: matchedArea.id,
        label: parsed.data.label,
        address_line_1: parsed.data.addressLine1,
        address_line_2: parsed.data.addressLine2 || null,
        landmark: parsed.data.landmark || null,
        city: parsed.data.city,
        state: parsed.data.state,
        pin_code: parsed.data.pinCode,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "Unable to save address." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, address }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
