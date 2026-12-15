-- AGAPI Initial Kanpur Seed Data
-- Safe & idempotent (ON CONFLICT DO NOTHING)

INSERT INTO public.service_areas (city, state, locality_name, pin_code, is_active, launch_notes)
VALUES
  ('Kanpur', 'Uttar Pradesh', 'Civil Lines', '208001', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Swaroop Nagar', '208002', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Tilak Nagar & Khalasi Line', '208002', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Kanpur Cantt', '208004', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Shastri Nagar', '208005', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Govind Nagar', '208006', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Lal Bangla & Jajmau', '208007', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Kidwai Nagar', '208011', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Gumti No. 5 & Ashok Nagar', '208012', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Shyam Nagar', '208013', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Kalyanpur', '208017', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Kakadeo & Pandu Nagar', '208025', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Indira Nagar & Ratanpur', '208026', true, 'Initial launch zone'),
  ('Kanpur', 'Uttar Pradesh', 'Barra', '208027', true, 'Initial launch zone')
ON CONFLICT (city, locality_name, pin_code) DO NOTHING;

INSERT INTO public.services (slug, name, category_type, short_description, scope_disclaimer, requires_prescription_optional, is_active, display_order)
VALUES
  (
    'nursing-at-home',
    'Nursing at Home',
    'clinical_nursing',
    'Structured home nursing assistance for post-hospitalization recovery, vital signs monitoring, wound care, and prescribed medication support.',
    'Nursing care depends on clinical assessment, valid prescriptions where applicable, professional scope of practice, and availability. AGAPI does not offer doctor consultations.',
    true,
    true,
    1
  ),
  (
    'physiotherapy-at-home',
    'Physiotherapy at Home',
    'rehabilitation',
    'One-on-one physiotherapy sessions at home focused on joint comfort, balance, post-surgical mobility, and age-appropriate strength exercises.',
    'Physiotherapy outcomes vary based on age, health condition, and consistency. AGAPI does not promise guaranteed recovery outcomes or offer doctor consultations.',
    true,
    true,
    2
  ),
  (
    'pathology-sample-collection',
    'Pathology Sample Collection',
    'diagnostic_logistics',
    'Calm doorstep sample collection coordinated through authorized partner laboratories, with digital report sharing for families.',
    'AGAPI coordinates home collection logistics with authorized partner laboratories and is not itself a diagnostic lab. AGAPI does not offer doctor consultations.',
    true,
    true,
    3
  ),
  (
    'elderly-companionship',
    'Elderly Companionship',
    'non_clinical_companionship',
    'Thoughtful non-clinical companionship—conversation, morning walks, reading, recreational activities, and help with video calls or outings.',
    'Elderly Companionship is strictly a non-clinical service. Companions do not perform nursing tasks, administer medications, or offer medical advice.',
    false,
    true,
    4
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed indicative pricing tiers per service (only if table empty for that service)
INSERT INTO public.service_pricing (service_id, tier_name, duration_minutes, price_paise, is_indicative, is_active)
SELECT s.id, v.tier_name, v.duration_minutes, v.price_paise, true, true
FROM public.services s
JOIN (
  VALUES
    ('nursing-at-home', 'Single Nursing Visit', 60, 70000),
    ('nursing-at-home', 'Day Shift Nursing Support (12 Hours)', 720, 180000),
    ('physiotherapy-at-home', 'Single Home Physiotherapy Session', 60, 80000),
    ('physiotherapy-at-home', '5-Session Mobility Pack', 300, 375000),
    ('pathology-sample-collection', 'Home Collection Coordination Fee', 30, 25000),
    ('elderly-companionship', 'Companion Visit (3 Hours)', 180, 60000),
    ('elderly-companionship', 'Companion Visit (6 Hours)', 360, 110000)
) AS v(slug, tier_name, duration_minutes, price_paise)
  ON s.slug = v.slug
WHERE NOT EXISTS (
  SELECT 1 FROM public.service_pricing sp WHERE sp.service_id = s.id AND sp.tier_name = v.tier_name
);

INSERT INTO public.site_faqs (category, service_slug, question, answer, display_order, is_published)
SELECT v.category, v.service_slug, v.question, v.answer, v.display_order, true
FROM (
  VALUES
    ('General', NULL, 'What services does AGAPI currently offer in Kanpur?', 'AGAPI coordinates four core elder-care services at home in Kanpur: Nursing at Home, Physiotherapy at Home, Pathology Sample Collection (fulfilled through authorized partner laboratories), and Elderly Companionship. AGAPI does not offer virtual or in-person doctor consultations.', 1),
    ('General', NULL, 'Can I book a doctor consultation or telemedicine call through AGAPI?', 'No. AGAPI focuses strictly on home care coordination—nursing assistance, guided physiotherapy, partner lab sample collection, and non-clinical companionship.', 2),
    ('Families Living Away', NULL, 'I live in another city or abroad. Can I book and manage care for my parents in Kanpur?', 'Yes. You can create a family account, add separate profiles and emergency contacts for one or both parents, submit bookings for their Kanpur address, and receive structured check-in/check-out and care updates directly in your dashboard.', 3),
    ('Booking & Pricing', NULL, 'How are bookings confirmed during the Kanpur launch?', 'Once you submit a booking request, our Kanpur operations team reviews the service requirements, PIN code, and care professional availability, then confirms the booking and assigns an approved care professional.', 4),
    ('Care & Trust', NULL, 'How are AGAPI care professionals onboarded?', 'Every applicant submits identity details, educational qualifications, and relevant registrations through our Care Partner portal. No professional is marked verified or assigned to a family until an AGAPI administrator reviews and approves their documents.', 5),
    ('Care & Trust', 'elderly-companionship', 'What is the difference between Elderly Companionship and Nursing at Home?', 'Elderly Companionship is strictly non-clinical—covering conversation, walks, reading, recreational activities, and help with video calls or outings. Nursing at Home covers clinical support such as vital signs monitoring, wound dressing, and prescribed medication administration.', 6)
) AS v(category, service_slug, question, answer, display_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.site_faqs f WHERE f.question = v.question
);
