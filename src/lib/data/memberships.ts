import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  MembershipCatalogPayload,
  MembershipComparisonRow,
  MembershipFaqItem,
  MembershipPlan,
  MembershipSettings,
} from "@/types/domain";

const DEFAULT_SETTINGS: MembershipSettings = {
  id: "default",
  sectionEyebrow: "Monthly Membership Plans",
  sectionHeading: "Care That Fits Your Family's Needs.",
  sectionSupportingText:
    "Choose the level of support that feels right for your loved ones. Every AGAPI membership brings thoughtful coordination and care closer to home.",
  coordinatorCtaLabel: "Talk to Our Care Coordinator",
  purposeHeading: "Every Visit Has a Purpose.",
  companionshipExplanation:
    "Designed for emotional warmth, dignity, and everyday comfort—covering meaningful conversations, reading, recreational activities, appropriate morning or evening walks, social interaction, and gentle non-clinical daily assistance.",
  nursingExplanation:
    "Delivered by verified nursing professionals within their clinical scope—covering appropriate vital observations, prescribed medication support, eligible nursing procedures with valid medical advice, and post-hospital recovery assistance. Not every procedure is included in every visit, and individuals requiring continuous supervision or complex clinical care may need longer dedicated shift arrangements.",
  ninetyMinFaqQuestion: "Why does AGAPI offer 90-minute nursing visits?",
  ninetyMinFaqAnswer:
    "Some elderly individuals need periodic professional assistance rather than a nurse throughout the day. Scheduled nursing visits allow qualified professionals to focus on identified care needs, perform appropriate tasks within their scope and communicate relevant observations to the family. The right duration and level of support depend on the individual's condition. Those requiring continuous supervision or complex nursing care may need longer arrangements.",
};

const FALLBACK_PLANS: MembershipPlan[] = [
  {
    id: "fallback-companion",
    slug: "companion",
    name: "AGAPI Companion",
    monthlyPricePaise: 499900,
    billingPeriodLabel: "/month",
    description:
      "For families looking for regular companionship and periodic support.",
    badgeLabel: null,
    isPopular: false,
    ctaLabel: "Choose AGAPI Companion",
    companionshipSessionsCount: 4,
    companionshipSessionMinutes: 60,
    nursingVisitsCount: 0,
    nursingVisitMinutes: 90,
    nursingSupportSummary: "On-request nursing available separately",
    extendedShiftSummary: "Not included",
    coordinatorVisitsCount: 1,
    familyUpdatesSummary: "Weekly WhatsApp family check-in",
    priorityBooking: false,
    includedItems: [
      "4 × 1-hour companionship sessions",
      "1 family coordinator home visit",
      "Weekly WhatsApp family check-in",
      "Basic care coordination and booking assistance",
    ],
    isActive: true,
    displayOrder: 1,
  },
  {
    id: "fallback-assisted-care",
    slug: "assisted-care",
    name: "AGAPI Assisted Care",
    monthlyPricePaise: 849900,
    billingPeriodLabel: "/month",
    description:
      "For families who want companionship alongside periodic professional nursing support.",
    badgeLabel: "MOST POPULAR",
    isPopular: true,
    ctaLabel: "Choose Assisted Care",
    companionshipSessionsCount: 6,
    companionshipSessionMinutes: 60,
    nursingVisitsCount: 2,
    nursingVisitMinutes: 90,
    nursingSupportSummary: "2 × 90-minute nursing support visits",
    extendedShiftSummary: "Available on request",
    coordinatorVisitsCount: 1,
    familyUpdatesSummary: "Bi-weekly family progress calls",
    priorityBooking: false,
    includedItems: [
      "6 × 1-hour companionship sessions",
      "2 × 90-minute professional nursing support visits",
      "1 family coordinator home visit",
      "Bi-weekly family progress calls",
      "Care updates and booking assistance",
    ],
    isActive: true,
    displayOrder: 2,
  },
  {
    id: "fallback-complete-care",
    slug: "complete-care",
    name: "AGAPI Complete Care",
    monthlyPricePaise: 1349900,
    billingPeriodLabel: "/month",
    description:
      "For families looking for more comprehensive and consistent support at home.",
    badgeLabel: "COMPREHENSIVE",
    isPopular: false,
    ctaLabel: "Choose Complete Care",
    companionshipSessionsCount: 8,
    companionshipSessionMinutes: 60,
    nursingVisitsCount: 3,
    nursingVisitMinutes: 90,
    nursingSupportSummary: "3 × 90-minute nursing support visits",
    extendedShiftSummary: "1 × 8-hour nursing shift",
    coordinatorVisitsCount: 2,
    familyUpdatesSummary: "Weekly detailed family updates",
    priorityBooking: true,
    includedItems: [
      "8 × 1-hour companionship sessions",
      "3 × 90-minute professional nursing support visits",
      "1 × 8-hour nursing shift",
      "2 family coordinator home visits",
      "Weekly family updates",
      "Priority booking and care coordination",
    ],
    isActive: true,
    displayOrder: 3,
  },
];

const FALLBACK_COMPARISON_ROWS: MembershipComparisonRow[] = [
  {
    id: "cmp-price",
    rowKey: "price",
    featureLabel: "Monthly Price",
    planValues: {
      companion: "₹4,999/month",
      "assisted-care": "₹8,499/month",
      "complete-care": "₹13,499/month",
    },
    isActive: true,
    displayOrder: 1,
  },
  {
    id: "cmp-companion",
    rowKey: "companionship_sessions",
    featureLabel: "Companionship sessions",
    planValues: {
      companion: "4 × 1-hour sessions",
      "assisted-care": "6 × 1-hour sessions",
      "complete-care": "8 × 1-hour sessions",
    },
    isActive: true,
    displayOrder: 2,
  },
  {
    id: "cmp-nursing",
    rowKey: "nursing_visits",
    featureLabel: "Nursing support visits",
    planValues: {
      companion: "— (Book separately)",
      "assisted-care": "2 × 90-minute visits",
      "complete-care": "3 × 90-minute visits",
    },
    isActive: true,
    displayOrder: 3,
  },
  {
    id: "cmp-shift",
    rowKey: "extended_shift",
    featureLabel: "Extended nursing shift",
    planValues: {
      companion: "—",
      "assisted-care": "Add-on available",
      "complete-care": "1 × 8-hour shift",
    },
    isActive: true,
    displayOrder: 4,
  },
  {
    id: "cmp-coord",
    rowKey: "coordinator_visits",
    featureLabel: "Coordinator visits",
    planValues: {
      companion: "1 home visit / month",
      "assisted-care": "1 home visit / month",
      "complete-care": "2 home visits / month",
    },
    isActive: true,
    displayOrder: 5,
  },
  {
    id: "cmp-updates",
    rowKey: "family_updates",
    featureLabel: "Family updates",
    planValues: {
      companion: "Weekly WhatsApp check-in",
      "assisted-care": "Bi-weekly progress calls & updates",
      "complete-care": "Weekly structured updates",
    },
    isActive: true,
    displayOrder: 6,
  },
  {
    id: "cmp-priority",
    rowKey: "priority_booking",
    featureLabel: "Priority booking",
    planValues: {
      companion: "Standard coordination",
      "assisted-care": "Assisted scheduling",
      "complete-care": "Priority booking & coordination",
    },
    isActive: true,
    displayOrder: 7,
  },
];

const FALLBACK_FAQS: MembershipFaqItem[] = [
  {
    id: "faq-90min",
    category: "Membership",
    serviceSlug: "membership",
    question: DEFAULT_SETTINGS.ninetyMinFaqQuestion,
    answer: DEFAULT_SETTINGS.ninetyMinFaqAnswer,
    isPublished: true,
    displayOrder: 20,
  },
  {
    id: "faq-switch",
    category: "Membership",
    serviceSlug: "membership",
    question:
      "Can my parents switch or customize an AGAPI membership plan later?",
    answer:
      "Yes. If your parent's recovery or companionship routine changes, our care coordinator reviews the new schedule with your family before updating the upcoming monthly cycle. Those requiring continuous supervision may arrange extended nursing shifts.",
    isPublished: true,
    displayOrder: 21,
  },
  {
    id: "faq-scope",
    category: "Membership",
    serviceSlug: "membership",
    question: "Are all medical procedures included in every nursing visit?",
    answer:
      "No. Nurses perform eligible procedures strictly within their professional nursing scope and against valid medical prescriptions where applicable. AGAPI does not provide virtual or in-person doctor consultations.",
    isPublished: true,
    displayOrder: 22,
  },
];

function normalizeStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.filter((v): v is string => typeof v === "string" && v.trim().length > 0);
  }
  return [];
}

function normalizeStringMap(val: unknown): Record<string, string> {
  if (!val || typeof val !== "object" || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    if (typeof v === "string") out[k] = v;
  }
  return out;
}

/**
 * Loads admin-managed membership plans, copy settings, comparison rows, and membership FAQs
 * directly from PostgreSQL. Falls back cleanly if 004_membership_plans.sql has not been applied yet.
 */
export async function getLiveMembershipCatalog(
  includeInactive = false
): Promise<MembershipCatalogPayload> {
  try {
    const supabase = await createSupabaseServerClient();

    const plansQuery = supabase
      .from("membership_plans")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    const comparisonQuery = supabase
      .from("membership_comparison_rows")
      .select("*")
      .order("display_order", { ascending: true });

    const faqsQuery = supabase
      .from("site_faqs")
      .select("id, category, service_slug, question, answer, is_published, display_order")
      .or("category.eq.Membership,service_slug.eq.membership")
      .order("display_order", { ascending: true });

    const [
      { data: settingsRow, error: settingsErr },
      { data: planRows, error: plansErr },
      { data: compRows, error: compErr },
      { data: faqRows },
    ] = await Promise.all([
      supabase
        .from("membership_settings")
        .select("*")
        .eq("id", "default")
        .maybeSingle(),
      includeInactive ? plansQuery : plansQuery.eq("is_active", true),
      includeInactive ? comparisonQuery : comparisonQuery.eq("is_active", true),
      includeInactive ? faqsQuery : faqsQuery.eq("is_published", true),
    ]);

    if (settingsErr || plansErr || compErr) {
      return {
        settings: DEFAULT_SETTINGS,
        plans: FALLBACK_PLANS,
        comparisonRows: FALLBACK_COMPARISON_ROWS,
        faqs: FALLBACK_FAQS,
        migrationPending: true,
      };
    }

    const settings: MembershipSettings = settingsRow
      ? {
          id: settingsRow.id,
          sectionEyebrow: settingsRow.section_eyebrow,
          sectionHeading: settingsRow.section_heading,
          sectionSupportingText: settingsRow.section_supporting_text,
          coordinatorCtaLabel: settingsRow.coordinator_cta_label,
          purposeHeading: settingsRow.purpose_heading,
          companionshipExplanation: settingsRow.companionship_explanation,
          nursingExplanation: settingsRow.nursing_explanation,
          ninetyMinFaqQuestion: settingsRow.ninety_min_faq_question,
          ninetyMinFaqAnswer: settingsRow.ninety_min_faq_answer,
        }
      : DEFAULT_SETTINGS;

    const plans: MembershipPlan[] = (planRows ?? []).map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      monthlyPricePaise: p.monthly_price_paise,
      billingPeriodLabel: p.billing_period_label,
      description: p.description,
      badgeLabel: p.badge_label,
      isPopular: Boolean(p.is_popular),
      ctaLabel: p.cta_label,
      companionshipSessionsCount: p.companionship_sessions_count,
      companionshipSessionMinutes: p.companionship_session_minutes,
      nursingVisitsCount: p.nursing_visits_count,
      nursingVisitMinutes: p.nursing_visit_minutes,
      nursingSupportSummary: p.nursing_support_summary,
      extendedShiftSummary: p.extended_shift_summary,
      coordinatorVisitsCount: p.coordinator_visits_count,
      familyUpdatesSummary: p.family_updates_summary,
      priorityBooking: Boolean(p.priority_booking),
      includedItems: normalizeStringArray(p.included_items),
      isActive: Boolean(p.is_active),
      displayOrder: p.display_order,
    }));

    const comparisonRows: MembershipComparisonRow[] = (compRows ?? []).map(
      (c) => ({
        id: c.id,
        rowKey: c.row_key,
        featureLabel: c.feature_label,
        planValues: normalizeStringMap(c.plan_values),
        isActive: Boolean(c.is_active),
        displayOrder: c.display_order,
      })
    );

    const faqs: MembershipFaqItem[] =
      faqRows && faqRows.length > 0
        ? faqRows.map((f) => ({
            id: f.id,
            category: f.category,
            serviceSlug: f.service_slug,
            question: f.question,
            answer: f.answer,
            isPublished: Boolean(f.is_published),
            displayOrder: f.display_order,
          }))
        : FALLBACK_FAQS;

    return {
      settings,
      plans: plans.length > 0 ? plans : includeInactive ? [] : FALLBACK_PLANS,
      comparisonRows:
        comparisonRows.length > 0
          ? comparisonRows
          : includeInactive
            ? []
            : FALLBACK_COMPARISON_ROWS,
      faqs,
      migrationPending: false,
    };
  } catch {
    return {
      settings: DEFAULT_SETTINGS,
      plans: FALLBACK_PLANS,
      comparisonRows: FALLBACK_COMPARISON_ROWS,
      faqs: FALLBACK_FAQS,
      migrationPending: true,
    };
  }
}
