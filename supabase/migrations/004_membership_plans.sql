-- 004_membership_plans.sql
-- Database-backed membership plans, homepage membership copy, comparison matrix,
-- and membership FAQs managed directly through the AGAPI Admin Portal.

-- ============================================================================
-- 1. MEMBERSHIP SETTINGS (Singleton Copy & Purpose Blocks)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.membership_settings (
  id TEXT PRIMARY KEY DEFAULT 'default' CHECK (id = 'default'),
  section_eyebrow TEXT NOT NULL,
  section_heading TEXT NOT NULL,
  section_supporting_text TEXT NOT NULL,
  coordinator_cta_label TEXT NOT NULL DEFAULT 'Talk to Our Care Coordinator',
  purpose_heading TEXT NOT NULL DEFAULT 'Every Visit Has a Purpose.',
  companionship_explanation TEXT NOT NULL,
  nursing_explanation TEXT NOT NULL,
  ninety_min_faq_question TEXT NOT NULL,
  ninety_min_faq_answer TEXT NOT NULL,
  updated_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 2. MEMBERSHIP PLANS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.membership_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  monthly_price_paise INTEGER NOT NULL CHECK (monthly_price_paise >= 0),
  billing_period_label TEXT NOT NULL DEFAULT '/month',
  description TEXT NOT NULL,
  badge_label TEXT,
  is_popular BOOLEAN NOT NULL DEFAULT false,
  cta_label TEXT NOT NULL DEFAULT 'Enquire About Plan',
  companionship_sessions_count INTEGER NOT NULL DEFAULT 0 CHECK (companionship_sessions_count >= 0),
  companionship_session_minutes INTEGER NOT NULL DEFAULT 60 CHECK (companionship_session_minutes >= 0),
  nursing_visits_count INTEGER NOT NULL DEFAULT 0 CHECK (nursing_visits_count >= 0),
  nursing_visit_minutes INTEGER NOT NULL DEFAULT 90 CHECK (nursing_visit_minutes >= 0),
  nursing_support_summary TEXT NOT NULL DEFAULT '',
  extended_shift_summary TEXT NOT NULL DEFAULT '',
  coordinator_visits_count INTEGER NOT NULL DEFAULT 0 CHECK (coordinator_visits_count >= 0),
  family_updates_summary TEXT NOT NULL DEFAULT '',
  priority_booking BOOLEAN NOT NULL DEFAULT false,
  included_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_membership_plans_active_order
  ON public.membership_plans(is_active, display_order);

-- ============================================================================
-- 3. MEMBERSHIP COMPARISON ROWS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.membership_comparison_rows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  row_key TEXT NOT NULL UNIQUE,
  feature_label TEXT NOT NULL,
  plan_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_membership_comparison_active_order
  ON public.membership_comparison_rows(is_active, display_order);

-- ============================================================================
-- 4. ROW-LEVEL SECURITY POLICIES (Public read active; Admin full write)
-- ============================================================================
ALTER TABLE public.membership_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_comparison_rows ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.membership_settings TO anon, authenticated;
GRANT SELECT ON public.membership_plans TO anon, authenticated;
GRANT SELECT ON public.membership_comparison_rows TO anon, authenticated;

DROP POLICY IF EXISTS "Public read membership settings" ON public.membership_settings;
CREATE POLICY "Public read membership settings" ON public.membership_settings
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage membership settings" ON public.membership_settings;
CREATE POLICY "Admin manage membership settings" ON public.membership_settings
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Public read active membership plans" ON public.membership_plans;
CREATE POLICY "Public read active membership plans" ON public.membership_plans
  FOR SELECT USING (is_active = true OR public.is_active_admin());

DROP POLICY IF EXISTS "Admin manage membership plans" ON public.membership_plans;
CREATE POLICY "Admin manage membership plans" ON public.membership_plans
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Public read active membership comparison rows" ON public.membership_comparison_rows;
CREATE POLICY "Public read active membership comparison rows" ON public.membership_comparison_rows
  FOR SELECT USING (is_active = true OR public.is_active_admin());

DROP POLICY IF EXISTS "Admin manage membership comparison rows" ON public.membership_comparison_rows;
CREATE POLICY "Admin manage membership comparison rows" ON public.membership_comparison_rows
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

-- ============================================================================
-- 5. SEED DATA (Idempotent)
-- ============================================================================
INSERT INTO public.membership_settings (
  id,
  section_eyebrow,
  section_heading,
  section_supporting_text,
  coordinator_cta_label,
  purpose_heading,
  companionship_explanation,
  nursing_explanation,
  ninety_min_faq_question,
  ninety_min_faq_answer
) VALUES (
  'default',
  'Monthly Membership Plans',
  'Care That Fits Your Family''s Needs.',
  'Choose the level of support that feels right for your loved ones. Every AGAPI membership brings thoughtful coordination and care closer to home.',
  'Talk to Our Care Coordinator',
  'Every Visit Has a Purpose.',
  'Designed for emotional warmth, dignity, and everyday comfort—covering meaningful conversations, reading, recreational activities, appropriate morning or evening walks, social interaction, and gentle non-clinical daily assistance.',
  'Delivered by verified nursing professionals within their clinical scope—covering appropriate vital observations, prescribed medication support, eligible nursing procedures with valid medical advice, and post-hospital recovery assistance. Not every procedure is included in every visit, and individuals requiring continuous supervision or complex clinical care may need longer dedicated shift arrangements.',
  'Why does AGAPI offer 90-minute nursing visits?',
  'Some elderly individuals need periodic professional assistance rather than a nurse throughout the day. Scheduled nursing visits allow qualified professionals to focus on identified care needs, perform appropriate tasks within their scope and communicate relevant observations to the family. The right duration and level of support depend on the individual''s condition. Those requiring continuous monitoring or complex clinical care may need extended nursing shifts or specialized care plans.'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.membership_plans (
  slug,
  name,
  monthly_price_paise,
  billing_period_label,
  description,
  badge_label,
  is_popular,
  cta_label,
  companionship_sessions_count,
  companionship_session_minutes,
  nursing_visits_count,
  nursing_visit_minutes,
  nursing_support_summary,
  extended_shift_summary,
  coordinator_visits_count,
  family_updates_summary,
  priority_booking,
  included_items,
  is_active,
  display_order
) VALUES
(
  'companion',
  'AGAPI Companion',
  499900,
  '/month',
  'For families looking for regular companionship and periodic support.',
  NULL,
  false,
  'Choose AGAPI Companion',
  4,
  60,
  0,
  90,
  'On-request nursing available separately',
  'Not included',
  1,
  'Weekly WhatsApp family check-in',
  false,
  '["4 × 1-hour companionship sessions", "1 family coordinator home visit", "Weekly WhatsApp family check-in", "Basic care coordination and booking assistance"]'::jsonb,
  true,
  1
),
(
  'assisted-care',
  'AGAPI Assisted Care',
  849900,
  '/month',
  'For families who want companionship alongside periodic professional nursing support.',
  'MOST POPULAR',
  true,
  'Choose Assisted Care',
  6,
  60,
  2,
  90,
  '2 × 90-minute nursing support visits',
  'Available on request',
  1,
  'Bi-weekly family progress calls',
  false,
  '["6 × 1-hour companionship sessions", "2 × 90-minute professional nursing support visits", "1 family coordinator home visit", "Bi-weekly family progress calls", "Care updates and booking assistance"]'::jsonb,
  true,
  2
),
(
  'complete-care',
  'AGAPI Complete Care',
  1349900,
  '/month',
  'For families looking for more comprehensive and consistent support at home.',
  'COMPREHENSIVE',
  false,
  'Choose Complete Care',
  8,
  60,
  3,
  90,
  '3 × 90-minute nursing support visits',
  '1 × 8-hour nursing shift',
  2,
  'Weekly detailed family updates',
  true,
  '["8 × 1-hour companionship sessions", "3 × 90-minute professional nursing support visits", "1 × 8-hour nursing shift", "2 family coordinator home visits", "Weekly family updates", "Priority booking and care coordination"]'::jsonb,
  true,
  3
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.membership_comparison_rows (
  row_key,
  feature_label,
  plan_values,
  is_active,
  display_order
) VALUES
(
  'price',
  'Monthly Price',
  '{"companion": "₹4,999/month", "assisted-care": "₹8,499/month", "complete-care": "₹13,499/month"}'::jsonb,
  true,
  1
),
(
  'companionship_sessions',
  'Companionship sessions',
  '{"companion": "4 × 1-hour sessions", "assisted-care": "6 × 1-hour sessions", "complete-care": "8 × 1-hour sessions"}'::jsonb,
  true,
  2
),
(
  'nursing_visits',
  'Nursing support visits',
  '{"companion": "— (Book separately)", "assisted-care": "2 × 90-minute visits", "complete-care": "3 × 90-minute visits"}'::jsonb,
  true,
  3
),
(
  'extended_shift',
  'Extended nursing shift',
  '{"companion": "—", "assisted-care": "Add-on available", "complete-care": "1 × 8-hour shift"}'::jsonb,
  true,
  4
),
(
  'coordinator_visits',
  'Coordinator visits',
  '{"companion": "1 home visit / month", "assisted-care": "1 home visit / month", "complete-care": "2 home visits / month"}'::jsonb,
  true,
  5
),
(
  'family_updates',
  'Family updates',
  '{"companion": "Weekly WhatsApp check-in", "assisted-care": "Bi-weekly progress calls & updates", "complete-care": "Weekly structured updates"}'::jsonb,
  true,
  6
),
(
  'priority_booking',
  'Priority booking',
  '{"companion": "Standard coordination", "assisted-care": "Assisted scheduling", "complete-care": "Priority booking & coordination"}'::jsonb,
  true,
  7
)
ON CONFLICT (row_key) DO NOTHING;

-- Membership FAQs in site_faqs (if not already present)
INSERT INTO public.site_faqs (category, service_slug, question, answer, is_published, display_order)
SELECT
  'Membership',
  'membership',
  'Why does AGAPI offer 90-minute nursing visits?',
  'Some elderly individuals need periodic professional assistance rather than a nurse throughout the day. Scheduled nursing visits allow qualified professionals to focus on identified care needs, perform appropriate tasks within their scope and communicate relevant observations to the family. The right duration and level of support depend on the individual''s condition.',
  true,
  20
WHERE NOT EXISTS (
  SELECT 1 FROM public.site_faqs WHERE question = 'Why does AGAPI offer 90-minute nursing visits?'
);

INSERT INTO public.site_faqs (category, service_slug, question, answer, is_published, display_order)
SELECT
  'Membership',
  'membership',
  'Can my parents switch or customize an AGAPI membership plan later?',
  'Yes. If your parent''s recovery or companionship routine changes, our care coordinator reviews the new schedule with your family before updating the upcoming monthly cycle. Those needing continuous supervision can add extended nursing shifts.',
  true,
  21
WHERE NOT EXISTS (
  SELECT 1 FROM public.site_faqs WHERE question = 'Can my parents switch or customize an AGAPI membership plan later?'
);

INSERT INTO public.site_faqs (category, service_slug, question, answer, is_published, display_order)
SELECT
  'Membership',
  'membership',
  'Are all medical procedures included in every nursing visit?',
  'No. Nurses perform eligible procedures strictly within their professional nursing scope and against valid medical prescriptions where applicable. AGAPI does not offer virtual or in-person doctor consultations.',
  true,
  22
WHERE NOT EXISTS (
  SELECT 1 FROM public.site_faqs WHERE question = 'Are all medical procedures included in every nursing visit?'
);
