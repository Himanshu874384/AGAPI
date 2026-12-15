import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { supportRequestSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`support:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many support requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }
  try {
    const body = await request.json();
    const parsed = supportRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request fields." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .from("support_requests")
      .insert({
        user_id: user?.id ?? null,
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        request_type: parsed.data.requestType,
        booking_reference: parsed.data.bookingReference || null,
        message: parsed.data.message,
        status: "new",
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Unable to save support request. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: data.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }
}
