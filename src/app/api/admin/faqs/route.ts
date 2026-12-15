import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const faqCreateSchema = z.object({
  category: z.string().trim().min(2).max(60),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10).max(2000),
});

const faqToggleSchema = z.object({
  faqId: z.string().uuid(),
  isPublished: z.boolean(),
});

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = faqCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid FAQ details." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("site_faqs")
    .insert({
      category: parsed.data.category,
      question: parsed.data.question,
      answer: parsed.data.answer,
      is_published: true,
      updated_by: guard.ctx.adminId,
    })
    .select("*")
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Unable to create FAQ." }, { status: 500 });
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "site_faq.created",
    targetTable: "site_faqs",
    targetId: data.id,
  });

  return NextResponse.json({ ok: true, faq: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = faqToggleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid FAQ toggle." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  await admin
    .from("site_faqs")
    .update({ is_published: parsed.data.isPublished, updated_by: guard.ctx.adminId })
    .eq("id", parsed.data.faqId);

  await writeAuditLog({
    ctx: guard.ctx,
    action: "site_faq.toggled",
    targetTable: "site_faqs",
    targetId: parsed.data.faqId,
    metadata: { is_published: parsed.data.isPublished },
  });

  return NextResponse.json({ ok: true });
}
