import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const toggleSchema = z.object({
  isAvailable: z.boolean(),
});

export async function PATCH(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const parsed = toggleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: pro } = await admin
    .from("care_professionals")
    .select("id, verification_status")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!pro || pro.verification_status !== "approved") {
    return NextResponse.json(
      { error: "Availability can be toggled after admin verification." },
      { status: 403 }
    );
  }

  await admin
    .from("care_professionals")
    .update({ is_available: parsed.data.isAvailable })
    .eq("id", pro.id);

  return NextResponse.json({ ok: true });
}
