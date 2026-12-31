import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const faqCreateSchema = z.object({
  category: z.string().trim().min(2).max(60),
  serviceSlug: z.string().trim().max(60).nullable().optional(),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10).max(2000),
  displayOrder: z.coerce.number().int().min(0).max(999).default(10),
});

const faqUpdateSchema = z.object({
  faqId: z.string().uuid(),
  category: z.string().trim().min(2).max(60).optional(),
  serviceSlug: z.string().trim().max(60).nullable().optional(),
  question: z.string().trim().min(5).max(300).optional(),
  answer: z.string().trim().min(10).max(2000).optional(),
  displayOrder: z.coerce.number().int().min(0).max(999).optional(),
  isPublished: z.boolean().optional(),
});

const faqDeleteSchema = z.object({
  faqId: z.string().uuid(),
});

function revalidateFaqConsumers() {
  revalidatePath("/");
  revalidatePath("/faq");
  revalidatePath("/membership");
  revalidatePath("/admin/content");
}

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
      service_slug: parsed.data.serviceSlug || null,
      question: parsed.data.question,
      answer: parsed.data.answer,
      display_order: parsed.data.displayOrder,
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

  revalidateFaqConsumers();
  return NextResponse.json({ ok: true, faq: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = faqUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid FAQ update." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {
    updated_by: guard.ctx.adminId,
  };
  if (parsed.data.category !== undefined) updates.category = parsed.data.category;
  if (parsed.data.serviceSlug !== undefined) updates.service_slug = parsed.data.serviceSlug || null;
  if (parsed.data.question !== undefined) updates.question = parsed.data.question;
  if (parsed.data.answer !== undefined) updates.answer = parsed.data.answer;
  if (parsed.data.displayOrder !== undefined) updates.display_order = parsed.data.displayOrder;
  if (parsed.data.isPublished !== undefined) updates.is_published = parsed.data.isPublished;

  const admin = createSupabaseAdminClient();
  const { error } = await admin
    .from("site_faqs")
    .update(updates)
    .eq("id", parsed.data.faqId);

  if (error) {
    return NextResponse.json({ error: "Unable to update FAQ." }, { status: 500 });
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "site_faq.updated",
    targetTable: "site_faqs",
    targetId: parsed.data.faqId,
    metadata: updates,
  });

  revalidateFaqConsumers();
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = faqDeleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid FAQ id." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { error } = await admin
    .from("site_faqs")
    .delete()
    .eq("id", parsed.data.faqId);

  if (error) {
    return NextResponse.json({ error: "Unable to delete FAQ." }, { status: 500 });
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "site_faq.deleted",
    targetTable: "site_faqs",
    targetId: parsed.data.faqId,
  });

  revalidateFaqConsumers();
  return NextResponse.json({ ok: true });
}
