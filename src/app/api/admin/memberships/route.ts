import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/utils";

const settingsSchema = z.object({
  action: z.literal("update_settings"),
  sectionEyebrow: z.string().trim().min(2).max(80),
  sectionHeading: z.string().trim().min(3).max(160),
  sectionSupportingText: z.string().trim().min(10).max(500),
  coordinatorCtaLabel: z.string().trim().min(2).max(80),
  purposeHeading: z.string().trim().min(3).max(160),
  companionshipExplanation: z.string().trim().min(15).max(1200),
  nursingExplanation: z.string().trim().min(15).max(1500),
  ninetyMinFaqQuestion: z.string().trim().min(5).max(300),
  ninetyMinFaqAnswer: z.string().trim().min(15).max(2000),
});

const planSchema = z.object({
  action: z.literal("upsert_plan"),
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  name: z.string().trim().min(2).max(100),
  monthlyPriceInr: z.coerce.number().int().min(0).max(500000),
  billingPeriodLabel: z.string().trim().min(1).max(30).default("/month"),
  description: z.string().trim().min(5).max(400),
  badgeLabel: z.string().trim().max(40).nullable().optional(),
  isPopular: z.boolean(),
  ctaLabel: z.string().trim().min(2).max(60),
  companionshipSessionsCount: z.coerce.number().int().min(0).max(60),
  companionshipSessionMinutes: z.coerce.number().int().min(0).max(480),
  nursingVisitsCount: z.coerce.number().int().min(0).max(60),
  nursingVisitMinutes: z.coerce.number().int().min(0).max(480),
  nursingSupportSummary: z.string().trim().max(200).default(""),
  extendedShiftSummary: z.string().trim().max(200).default(""),
  coordinatorVisitsCount: z.coerce.number().int().min(0).max(30),
  familyUpdatesSummary: z.string().trim().max(200).default(""),
  priorityBooking: z.boolean(),
  includedItems: z.array(z.string().trim().min(1).max(200)).max(20),
  isActive: z.boolean(),
  displayOrder: z.coerce.number().int().min(0).max(999),
});

const comparisonRowSchema = z.object({
  action: z.literal("upsert_comparison_row"),
  id: z.string().uuid().optional(),
  rowKey: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9_]+$/, "Row key must use lowercase letters, numbers, and underscores."),
  featureLabel: z.string().trim().min(2).max(120),
  planValues: z.record(z.string().trim().max(200)),
  isActive: z.boolean(),
  displayOrder: z.coerce.number().int().min(0).max(999),
});

const deleteSchema = z.object({
  target: z.enum(["plan", "comparison_row"]),
  id: z.string().uuid(),
});

function revalidateMembershipRoutes() {
  revalidatePath("/");
  revalidatePath("/membership");
  revalidatePath("/admin/membership");
  revalidatePath("/faq");
}

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const admin = createSupabaseAdminClient();

  if (body?.action === "update_settings") {
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid membership settings." },
        { status: 400 }
      );
    }

    const { error } = await admin.from("membership_settings").upsert(
      {
        id: "default",
        section_eyebrow: parsed.data.sectionEyebrow,
        section_heading: parsed.data.sectionHeading,
        section_supporting_text: parsed.data.sectionSupportingText,
        coordinator_cta_label: parsed.data.coordinatorCtaLabel,
        purpose_heading: parsed.data.purposeHeading,
        companionship_explanation: parsed.data.companionshipExplanation,
        nursing_explanation: parsed.data.nursingExplanation,
        ninety_min_faq_question: parsed.data.ninetyMinFaqQuestion,
        ninety_min_faq_answer: parsed.data.ninetyMinFaqAnswer,
        updated_by: guard.ctx.adminId,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );

    if (error) {
      return NextResponse.json(
        { error: "Unable to save membership settings." },
        { status: 500 }
      );
    }

    await writeAuditLog({
      ctx: guard.ctx,
      action: "membership_settings.updated",
      targetTable: "membership_settings",
      targetId: "default",
    });

    revalidateMembershipRoutes();
    return NextResponse.json({ ok: true });
  }

  if (body?.action === "upsert_plan") {
    const parsed = planSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid membership plan fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const pricePaise = d.monthlyPriceInr * 100;

    // If marking this plan as popular, optionally clear other plans or leave explicit badge control
    if (d.isPopular) {
      await admin
        .from("membership_plans")
        .update({ is_popular: false })
        .neq("slug", d.slug);
    }

    const payload = {
      slug: d.slug,
      name: d.name,
      monthly_price_paise: pricePaise,
      billing_period_label: d.billingPeriodLabel,
      description: d.description,
      badge_label: d.badgeLabel?.trim() || (d.isPopular ? "MOST POPULAR" : null),
      is_popular: d.isPopular,
      cta_label: d.ctaLabel,
      companionship_sessions_count: d.companionshipSessionsCount,
      companionship_session_minutes: d.companionshipSessionMinutes,
      nursing_visits_count: d.nursingVisitsCount,
      nursing_visit_minutes: d.nursingVisitMinutes,
      nursing_support_summary: d.nursingSupportSummary,
      extended_shift_summary: d.extendedShiftSummary,
      coordinator_visits_count: d.coordinatorVisitsCount,
      family_updates_summary: d.familyUpdatesSummary,
      priority_booking: d.priorityBooking,
      included_items: d.includedItems,
      is_active: d.isActive,
      display_order: d.displayOrder,
      updated_by: guard.ctx.adminId,
      updated_at: new Date().toISOString(),
    };

    const { data: savedPlan, error } = d.id
      ? await admin
          .from("membership_plans")
          .update(payload)
          .eq("id", d.id)
          .select("*")
          .single()
      : await admin
          .from("membership_plans")
          .upsert(payload, { onConflict: "slug" })
          .select("*")
          .single();

    if (error || !savedPlan) {
      return NextResponse.json(
        { error: "Unable to save membership plan." },
        { status: 500 }
      );
    }

    // Keep the comparison table `price` row synchronized automatically with plan price
    const { data: priceCompRow } = await admin
      .from("membership_comparison_rows")
      .select("id, plan_values")
      .eq("row_key", "price")
      .maybeSingle();

    if (priceCompRow) {
      const nextMap = {
        ...(typeof priceCompRow.plan_values === "object" &&
        priceCompRow.plan_values !== null
          ? (priceCompRow.plan_values as Record<string, string>)
          : {}),
        [savedPlan.slug]: `${formatINR(pricePaise)}${d.billingPeriodLabel}`,
      };
      await admin
        .from("membership_comparison_rows")
        .update({
          plan_values: nextMap,
          updated_by: guard.ctx.adminId,
          updated_at: new Date().toISOString(),
        })
        .eq("id", priceCompRow.id);
    }

    await writeAuditLog({
      ctx: guard.ctx,
      action: d.id ? "membership_plan.updated" : "membership_plan.created",
      targetTable: "membership_plans",
      targetId: savedPlan.id,
      metadata: { slug: savedPlan.slug, price_paise: pricePaise, is_active: d.isActive },
    });

    revalidateMembershipRoutes();
    return NextResponse.json({ ok: true, plan: savedPlan });
  }

  if (body?.action === "upsert_comparison_row") {
    const parsed = comparisonRowSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid comparison row." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const payload = {
      row_key: d.rowKey,
      feature_label: d.featureLabel,
      plan_values: d.planValues,
      is_active: d.isActive,
      display_order: d.displayOrder,
      updated_by: guard.ctx.adminId,
      updated_at: new Date().toISOString(),
    };

    const { data: savedRow, error } = d.id
      ? await admin
          .from("membership_comparison_rows")
          .update(payload)
          .eq("id", d.id)
          .select("*")
          .single()
      : await admin
          .from("membership_comparison_rows")
          .upsert(payload, { onConflict: "row_key" })
          .select("*")
          .single();

    if (error || !savedRow) {
      return NextResponse.json(
        { error: "Unable to save comparison row." },
        { status: 500 }
      );
    }

    await writeAuditLog({
      ctx: guard.ctx,
      action: "membership_comparison_row.upserted",
      targetTable: "membership_comparison_rows",
      targetId: savedRow.id,
      metadata: { row_key: savedRow.row_key },
    });

    revalidateMembershipRoutes();
    return NextResponse.json({ ok: true, row: savedRow });
  }

  return NextResponse.json({ error: "Unsupported membership action." }, { status: 400 });
}

export async function DELETE(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid delete payload." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const table =
    parsed.data.target === "plan"
      ? "membership_plans"
      : "membership_comparison_rows";

  const { error } = await admin.from(table).delete().eq("id", parsed.data.id);
  if (error) {
    return NextResponse.json(
      { error: "Failed to delete item." },
      { status: 500 }
    );
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: `${table}.deleted`,
    targetTable: table,
    targetId: parsed.data.id,
  });

  revalidateMembershipRoutes();
  return NextResponse.json({ ok: true });
}
