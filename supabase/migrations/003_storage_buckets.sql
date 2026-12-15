-- Private Storage Buckets for AGAPI
-- Documents, prescriptions, and care update attachments are NEVER public buckets.
-- Access occurs via authenticated signed URLs or server-side RBAC checks.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'professional-docs',
    'professional-docs',
    false,
    10485760,
    ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'prescriptions',
    'prescriptions',
    false,
    10485760,
    ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'care-updates',
    'care-updates',
    false,
    10485760,
    ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
  )
ON CONFLICT (id) DO NOTHING;

-- Storage RLS Policies (scoped by user_id folder prefix: <user_id>/...)
DROP POLICY IF EXISTS "Users upload own prescriptions" ON storage.objects;
CREATE POLICY "Users upload own prescriptions" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'prescriptions'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Users read own prescriptions or admin" ON storage.objects;
CREATE POLICY "Users read own prescriptions or admin" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'prescriptions'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_active_admin()
    )
  );

DROP POLICY IF EXISTS "Pros upload own docs" ON storage.objects;
CREATE POLICY "Pros upload own docs" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'professional-docs'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Pros read own docs or admin" ON storage.objects;
CREATE POLICY "Pros read own docs or admin" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'professional-docs'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_active_admin()
    )
  );

DROP POLICY IF EXISTS "Care updates authenticated upload" ON storage.objects;
CREATE POLICY "Care updates authenticated upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'care-updates'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Care updates read authenticated" ON storage.objects;
CREATE POLICY "Care updates read authenticated" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'care-updates'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_active_admin()
    )
  );
