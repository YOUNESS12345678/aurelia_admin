-- ============================================================================
-- 0003_seed_demo_data.sql
-- Optional. Populates the dashboard with realistic demo content so it looks
-- complete immediately after setup. Safe to skip for a real clinic --
-- just don't run this file, and add your own services/team from the
-- admin dashboard instead.
-- ============================================================================

insert into public.services (title, slug, description, icon, price_from, is_featured, sort_order)
values
  ('Cosmetic Dentistry', 'cosmetic-dentistry', 'Full smile transformations combining artistry with modern techniques.', 'Sparkles', 1200, true, 1),
  ('Porcelain Veneers', 'porcelain-veneers', 'Ultra-thin, custom-shaded veneers for a naturally flawless smile.', 'Gem', 950, true, 2),
  ('Dental Implants', 'dental-implants', 'Permanent, natural-looking tooth replacement with titanium implants.', 'SmilePlus', 2800, false, 3),
  ('Invisalign', 'invisalign', 'Discreet clear aligners to straighten teeth without metal braces.', 'ScanFace', 3500, true, 4),
  ('Teeth Whitening', 'teeth-whitening', 'Professional in-studio whitening for visibly brighter results in one visit.', 'Sun', 350, false, 5),
  ('General & Preventive Care', 'general-preventive-care', 'Routine exams, cleanings, and preventive care for lifelong oral health.', 'HeartPulse', 150, false, 6)
on conflict (slug) do nothing;

insert into public.team_members (name, role, bio, credentials, sort_order)
values
  ('Dr. Camille Laurent', 'Lead Cosmetic Dentist', 'Over 15 years perfecting smile makeovers using digital smile design.', 'DDS, AACD Fellow', 1),
  ('Dr. Marcus Whitfield', 'Restorative & Implant Specialist', 'Specializes in full-mouth reconstruction and dental implantology.', 'DMD, Board Certified', 2),
  ('Dr. Sofia Bianchi', 'Orthodontic Specialist', 'Focused on Invisalign and clear aligner therapy for all ages.', 'DDS, MS Orthodontics', 3)
on conflict do nothing;

insert into public.appointments (first_name, last_name, email, phone, service, message, status, source)
values
  ('Isabelle', 'Moreau', 'isabelle.moreau@example.com', '+1 (212) 555-0142', 'Porcelain Veneers', 'Interested in a full upper set of veneers before my wedding.', 'pending', 'website'),
  ('James', 'Whitaker', 'james.whitaker@example.com', '+1 (646) 555-0198', 'Dental Implants', 'Lost a molar last year, would like a consultation.', 'confirmed', 'website'),
  ('Aiko', 'Tanaka', 'aiko.tanaka@example.com', '+1 (917) 555-0176', 'Invisalign', null, 'completed', 'website')
on conflict do nothing;

insert into public.messages (name, email, phone, subject, body, is_read)
values
  ('Robert Chen', 'robert.chen@example.com', '+1 (212) 555-0109', 'Insurance question', 'Do you accept Delta Dental PPO plans?', false),
  ('Priya Nair', 'priya.nair@example.com', null, 'Parking', 'Is there parking available near the Fifth Avenue location?', true)
on conflict do nothing;
