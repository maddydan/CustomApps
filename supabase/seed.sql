-- Synthetic local-development data only. This file is not applied by `supabase db push`
-- unless `--include-seed` is explicitly provided.

insert into public.businesses (
  id,
  name,
  slug,
  timezone,
  currency_code
)
values (
  '00000000-0000-4000-8000-000000000001',
  'Demo Therapy Practice',
  'demo-therapy-practice',
  'America/Mexico_City',
  'MXN'
)
on conflict (id) do nothing;

insert into public.services (
  id,
  business_id,
  name,
  description,
  duration_minutes,
  price_minor,
  format,
  sort_order
)
values
  (
    '00000000-0000-4000-8000-000000000101',
    '00000000-0000-4000-8000-000000000001',
    'Individual therapy',
    'Synthetic service used for local development.',
    50,
    150000,
    'online_or_in_person',
    10
  ),
  (
    '00000000-0000-4000-8000-000000000102',
    '00000000-0000-4000-8000-000000000001',
    'First consultation',
    'Synthetic consultation used for local development.',
    20,
    0,
    'online',
    20
  )
on conflict (id) do nothing;

insert into public.availability_rules (
  business_id,
  day_of_week,
  start_time,
  end_time
)
values
  ('00000000-0000-4000-8000-000000000001', 1, '09:00', '17:00'),
  ('00000000-0000-4000-8000-000000000001', 2, '09:00', '17:00'),
  ('00000000-0000-4000-8000-000000000001', 3, '09:00', '17:00'),
  ('00000000-0000-4000-8000-000000000001', 4, '09:00', '17:00')
on conflict (business_id, day_of_week, start_time, end_time) do nothing;
