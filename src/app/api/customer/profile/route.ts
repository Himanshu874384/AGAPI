import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { indianPhoneSchema } from "@/lib/validation/schemas";
import { z } from "zod";

const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: indianPhoneSchema,
  cityOfResidence: z.string().trim().max(80).optional(),
});

export async function PATCH(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile details." },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    await Promise.all([
      admin
        .from("users")
        .update({
          full_name: parsed.data.fullName,
          phone: parsed.data.phone,
        })
        .eq("id", user.id),
      admin
        .from("customer_profiles")
        .update({
          city_of_residence: parsed.data.cityOfResidence || null,
        })
        .eq("user_id", user.id),
    ]);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to update profile." }, { status: 400 });
  }
}
