import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { pinCodeSchema } from "@/lib/validation/schemas";

const createAreaSchema = z.object({
  city: z.string().trim().min(2).max(60),
  state: z.string().trim().min(2).max(60),
  localityName: z.string().trim().min(2).max(100),
  pinCode: pinCodeSchema,
});

const toggleAreaSchema = z.object({
  areaId: z.string().uuid(),
  isActive: z.boolean(),
});

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = createAreaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid service area." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("service_areas")
    .insert({
      city: parsed.data.city,
      state: parsed.data.state,
      locality_name: parsed.data.localityName,
      pin_code: parsed.data.pinCode,
      is_active: true,
    })
    .select("*")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Area already exists or could not be added." },
      { status: 400 }
    );
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "service_area.created",
    targetTable: "service_areas",
    targetId: data.id,
    metadata: { city: data.city, pin_code: data.pin_code },
  });

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/elder-care/kanpur");
  revalidatePath("/locations");
  revalidatePath("/contact");
  revalidatePath("/book");

  return NextResponse.json({ ok: true, area: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = toggleAreaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  await admin
    .from("service_areas")
    .update({ is_active: parsed.data.isActive })
    .eq("id", parsed.data.areaId);

  await writeAuditLog({
    ctx: guard.ctx,
    action: "service_area.toggled",
    targetTable: "service_areas",
    targetId: parsed.data.areaId,
    metadata: { is_active: parsed.data.isActive },
  });

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/elder-care/kanpur");
  revalidatePath("/locations");
  revalidatePath("/contact");
  revalidatePath("/book");

  return NextResponse.json({ ok: true });
}
