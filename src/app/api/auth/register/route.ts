import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { registerSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`register:${ip}`, 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please try again shortly." },
      { status: 429 }
    );
  }
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details." },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();

    // Check if email already exists in public.users
    const { data: existing } = await admin
      .from("users")
      .select("id")
      .eq("email", parsed.data.email.toLowerCase())
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    const { data: created, error: createError } =
      await admin.auth.admin.createUser({
        email: parsed.data.email.toLowerCase(),
        password: parsed.data.password,
        phone: parsed.data.phone,
        email_confirm: true,
        user_metadata: {
          full_name: parsed.data.fullName,
        },
      });

    if (createError || !created.user) {
      return NextResponse.json(
        { error: createError?.message || "Unable to create account." },
        { status: 400 }
      );
    }

    const userId = created.user.id;

    // Ensure profile fields & consent record are persisted cleanly
    await Promise.all([
      admin
        .from("users")
        .update({
          full_name: parsed.data.fullName,
          phone: parsed.data.phone,
        })
        .eq("id", userId),
      admin
        .from("customer_profiles")
        .update({
          city_of_residence: parsed.data.cityOfResidence || null,
        })
        .eq("user_id", userId),
    ]);

    const reqHeaders = await headers();
    await admin.from("consent_records").insert({
      user_id: userId,
      consent_type: "terms_privacy",
      policy_version: "v1.0",
      accepted: true,
      ip_address: reqHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
      user_agent: reqHeaders.get("user-agent") ?? null,
    });

    return NextResponse.json({ ok: true, userId }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process registration." },
      { status: 500 }
    );
  }
}
