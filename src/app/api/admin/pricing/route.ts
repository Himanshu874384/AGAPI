import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const pricingUpdateSchema = z.object({
  pricingId: z.string().uuid(),
  pricePaise: z.coerce.number().int().min(0),
  isActive: z.boolean(),
});

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = pricingUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid pricing update." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { error } = await admin
    .from("service_pricing")
    .update({
      price_paise: parsed.data.pricePaise,
      is_active: parsed.data.isActive,
    })
    .eq("id", parsed.data.pricingId);

  if (error) {
    return NextResponse.json({ error: "Failed to update pricing." }, { status: 500 });
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "service_pricing.updated",
    targetTable: "service_pricing",
    targetId: parsed.data.pricingId,
    metadata: { price_paise: parsed.data.pricePaise, is_active: parsed.data.isActive },
  });

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/elder-care/kanpur");
  revalidatePath("/book");
  revalidatePath("/admin/services");

  return NextResponse.json({ ok: true });
}
