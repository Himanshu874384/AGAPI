-- AGAPI Row-Level Security (RLS) Policies & Role Helpers

-- ============================================================================
-- SECURITY DEFINER HELPERS (Prevent infinite RLS recursion)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users au
    JOIN public.users u ON u.id = au.user_id
    WHERE au.user_id = auth.uid()
      AND au.is_active = true
      AND u.is_active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users au
    WHERE au.user_id = auth.uid()
      AND au.admin_role = 'super_admin'
      AND au.is_active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.current_customer_profile_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.customer_profiles WHERE user_id = auth.uid() LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.current_professional_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.care_professionals WHERE user_id = auth.uid() LIMIT 1;
$$;

-- ============================================================================
-- ENABLE RLS ON ALL 24 TABLES
-- ============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.elderly_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.care_professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professional_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_in_check_out ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_faqs ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PUBLIC READ CATALOG TABLES
-- ============================================================================
DROP POLICY IF EXISTS "Public read active services" ON public.services;
CREATE POLICY "Public read active services" ON public.services
  FOR SELECT USING (is_active = true OR public.is_active_admin());

DROP POLICY IF EXISTS "Admin manage services" ON public.services;
CREATE POLICY "Admin manage services" ON public.services
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Public read active service pricing" ON public.service_pricing;
CREATE POLICY "Public read active service pricing" ON public.service_pricing
  FOR SELECT USING (is_active = true OR public.is_active_admin());

DROP POLICY IF EXISTS "Admin manage service pricing" ON public.service_pricing;
CREATE POLICY "Admin manage service pricing" ON public.service_pricing
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Public read active service areas" ON public.service_areas;
CREATE POLICY "Public read active service areas" ON public.service_areas
  FOR SELECT USING (is_active = true OR public.is_active_admin());

DROP POLICY IF EXISTS "Admin manage service areas" ON public.service_areas;
CREATE POLICY "Admin manage service areas" ON public.service_areas
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Public read published faqs" ON public.site_faqs;
CREATE POLICY "Public read published faqs" ON public.site_faqs
  FOR SELECT USING (is_published = true OR public.is_active_admin());

DROP POLICY IF EXISTS "Admin manage faqs" ON public.site_faqs;
CREATE POLICY "Admin manage faqs" ON public.site_faqs
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

-- ============================================================================
-- USERS & ADMIN USERS
-- ============================================================================
DROP POLICY IF EXISTS "Users read own record" ON public.users;
CREATE POLICY "Users read own record" ON public.users
  FOR SELECT USING (id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Users update own profile fields" ON public.users;
CREATE POLICY "Users update own profile fields" ON public.users
  FOR UPDATE USING (id = auth.uid()) WITH CHECK (id = auth.uid());

DROP POLICY IF EXISTS "Admins manage users" ON public.users;
CREATE POLICY "Admins manage users" ON public.users
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Admins read admin_users" ON public.admin_users;
CREATE POLICY "Admins read admin_users" ON public.admin_users
  FOR SELECT USING (user_id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Super admins manage admin_users" ON public.admin_users;
CREATE POLICY "Super admins manage admin_users" ON public.admin_users
  FOR ALL USING (public.is_super_admin()) WITH CHECK (public.is_super_admin());

-- ============================================================================
-- CUSTOMER PROFILES, ELDERLY PROFILES, ADDRESSES
-- ============================================================================
DROP POLICY IF EXISTS "Customer own profile" ON public.customer_profiles;
CREATE POLICY "Customer own profile" ON public.customer_profiles
  FOR ALL USING (user_id = auth.uid() OR public.is_active_admin())
  WITH CHECK (user_id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Customer manage own elderly profiles" ON public.elderly_profiles;
CREATE POLICY "Customer manage own elderly profiles" ON public.elderly_profiles
  FOR ALL USING (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  )
  WITH CHECK (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Assigned pro read elderly profile" ON public.elderly_profiles;
CREATE POLICY "Assigned pro read elderly profile" ON public.elderly_profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.bookings b
      JOIN public.booking_assignments ba ON ba.booking_id = b.id
      WHERE b.elderly_profile_id = elderly_profiles.id
        AND ba.professional_id = public.current_professional_id()
        AND ba.status IN ('assigned', 'accepted', 'completed')
    )
  );

DROP POLICY IF EXISTS "Customer manage own addresses" ON public.addresses;
CREATE POLICY "Customer manage own addresses" ON public.addresses
  FOR ALL USING (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  )
  WITH CHECK (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Assigned pro read booking address" ON public.addresses;
CREATE POLICY "Assigned pro read booking address" ON public.addresses
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.bookings b
      JOIN public.booking_assignments ba ON ba.booking_id = b.id
      WHERE b.address_id = addresses.id
        AND ba.professional_id = public.current_professional_id()
        AND ba.status IN ('assigned', 'accepted', 'completed')
    )
  );

-- ============================================================================
-- CARE PROFESSIONALS & DOCUMENTS
-- ============================================================================
DROP POLICY IF EXISTS "Pro manage own profile" ON public.care_professionals;
CREATE POLICY "Pro manage own profile" ON public.care_professionals
  FOR SELECT USING (
    user_id = auth.uid()
    OR public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.booking_assignments ba
      JOIN public.bookings b ON b.id = ba.booking_id
      WHERE ba.professional_id = care_professionals.id
        AND b.customer_id = public.current_customer_profile_id()
    )
  );

DROP POLICY IF EXISTS "Pro insert own application" ON public.care_professionals;
CREATE POLICY "Pro insert own application" ON public.care_professionals
  FOR INSERT WITH CHECK (user_id = auth.uid() AND verification_status = 'pending_review');

DROP POLICY IF EXISTS "Pro update own limited profile" ON public.care_professionals;
CREATE POLICY "Pro update own limited profile" ON public.care_professionals
  FOR UPDATE USING (user_id = auth.uid() OR public.is_active_admin())
  WITH CHECK (user_id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Pro own documents" ON public.professional_documents;
CREATE POLICY "Pro own documents" ON public.professional_documents
  FOR ALL USING (
    professional_id = public.current_professional_id()
    OR public.is_active_admin()
  )
  WITH CHECK (
    professional_id = public.current_professional_id()
    OR public.is_active_admin()
  );

-- ============================================================================
-- BOOKINGS, ASSIGNMENTS, HISTORY, CHECK-IN/OUT, FAMILY UPDATES
-- ============================================================================
DROP POLICY IF EXISTS "Customer own bookings" ON public.bookings;
CREATE POLICY "Customer own bookings" ON public.bookings
  FOR ALL USING (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  )
  WITH CHECK (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Assigned pro read bookings" ON public.bookings;
CREATE POLICY "Assigned pro read bookings" ON public.bookings
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.booking_assignments ba
      WHERE ba.booking_id = bookings.id
        AND ba.professional_id = public.current_professional_id()
        AND ba.status IN ('assigned', 'accepted', 'completed')
    )
  );

DROP POLICY IF EXISTS "Assignments visibility" ON public.booking_assignments;
CREATE POLICY "Assignments visibility" ON public.booking_assignments
  FOR SELECT USING (
    professional_id = public.current_professional_id()
    OR public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = booking_assignments.booking_id
        AND b.customer_id = public.current_customer_profile_id()
    )
  );

DROP POLICY IF EXISTS "Admin manage assignments" ON public.booking_assignments;
CREATE POLICY "Admin manage assignments" ON public.booking_assignments
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Pro update own assignment response" ON public.booking_assignments;
CREATE POLICY "Pro update own assignment response" ON public.booking_assignments
  FOR UPDATE USING (professional_id = public.current_professional_id())
  WITH CHECK (professional_id = public.current_professional_id());

DROP POLICY IF EXISTS "Status history visibility" ON public.booking_status_history;
CREATE POLICY "Status history visibility" ON public.booking_status_history
  FOR SELECT USING (
    public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = booking_status_history.booking_id
        AND b.customer_id = public.current_customer_profile_id()
    )
  );

DROP POLICY IF EXISTS "Status history insert" ON public.booking_status_history;
CREATE POLICY "Status history insert" ON public.booking_status_history
  FOR INSERT WITH CHECK (
    public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = booking_status_history.booking_id
        AND b.customer_id = public.current_customer_profile_id()
    )
  );

DROP POLICY IF EXISTS "Check in out visibility" ON public.check_in_check_out;
CREATE POLICY "Check in out visibility" ON public.check_in_check_out
  FOR ALL USING (
    professional_id = public.current_professional_id()
    OR public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = check_in_check_out.booking_id
        AND b.customer_id = public.current_customer_profile_id()
    )
  )
  WITH CHECK (
    professional_id = public.current_professional_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Service updates read" ON public.service_updates;
CREATE POLICY "Service updates read" ON public.service_updates
  FOR SELECT USING (
    public.is_active_admin()
    OR submitted_by = auth.uid()
    OR (
      is_visible_to_family = true
      AND EXISTS (
        SELECT 1 FROM public.bookings b
        WHERE b.id = service_updates.booking_id
          AND b.customer_id = public.current_customer_profile_id()
      )
    )
  );

DROP POLICY IF EXISTS "Service updates write" ON public.service_updates;
CREATE POLICY "Service updates write" ON public.service_updates
  FOR INSERT WITH CHECK (
    public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.booking_assignments ba
      WHERE ba.booking_id = service_updates.booking_id
        AND ba.professional_id = public.current_professional_id()
        AND ba.status IN ('assigned', 'accepted', 'completed')
    )
  );

-- ============================================================================
-- PAYMENTS, REFUNDS, REVIEWS, COMPLAINTS, SUPPORT, NOTIFICATIONS, CONSENT, AUDIT
-- ============================================================================
DROP POLICY IF EXISTS "Payments read" ON public.payments;
CREATE POLICY "Payments read" ON public.payments
  FOR SELECT USING (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Payments admin write" ON public.payments;
CREATE POLICY "Payments admin write" ON public.payments
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Refunds read" ON public.refunds;
CREATE POLICY "Refunds read" ON public.refunds
  FOR SELECT USING (
    public.is_active_admin()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = refunds.booking_id
        AND b.customer_id = public.current_customer_profile_id()
    )
  );

DROP POLICY IF EXISTS "Refunds admin write" ON public.refunds;
CREATE POLICY "Refunds admin write" ON public.refunds
  FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Reviews public or owner" ON public.reviews;
CREATE POLICY "Reviews public or owner" ON public.reviews
  FOR SELECT USING (
    is_published = true
    OR customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Customer create own review" ON public.reviews;
CREATE POLICY "Customer create own review" ON public.reviews
  FOR INSERT WITH CHECK (customer_id = public.current_customer_profile_id());

DROP POLICY IF EXISTS "Admin moderate reviews" ON public.reviews;
CREATE POLICY "Admin moderate reviews" ON public.reviews
  FOR UPDATE USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Complaints own or admin" ON public.complaints;
CREATE POLICY "Complaints own or admin" ON public.complaints
  FOR ALL USING (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  )
  WITH CHECK (
    customer_id = public.current_customer_profile_id()
    OR public.is_active_admin()
  );

DROP POLICY IF EXISTS "Support requests own or admin" ON public.support_requests;
CREATE POLICY "Support requests own or admin" ON public.support_requests
  FOR SELECT USING (user_id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Support requests insert" ON public.support_requests;
CREATE POLICY "Support requests insert" ON public.support_requests
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Support requests admin update" ON public.support_requests;
CREATE POLICY "Support requests admin update" ON public.support_requests
  FOR UPDATE USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());

DROP POLICY IF EXISTS "Notifications own or admin" ON public.notifications;
CREATE POLICY "Notifications own or admin" ON public.notifications
  FOR ALL USING (user_id = auth.uid() OR public.is_active_admin())
  WITH CHECK (user_id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Consent own or admin" ON public.consent_records;
CREATE POLICY "Consent own or admin" ON public.consent_records
  FOR ALL USING (user_id = auth.uid() OR public.is_active_admin())
  WITH CHECK (user_id = auth.uid() OR public.is_active_admin());

DROP POLICY IF EXISTS "Audit logs admin read" ON public.audit_logs;
CREATE POLICY "Audit logs admin read" ON public.audit_logs
  FOR SELECT USING (public.is_active_admin());
