begin;

create extension if not exists btree_gist with schema extensions;

create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  timezone text not null default 'America/Mexico_City'
    check (char_length(btrim(timezone)) between 1 and 64),
  currency_code text not null default 'MXN'
    check (currency_code ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.businesses is
  'Service businesses hosted by the platform. The first MVP uses one therapist business.';

create table public.business_members (
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now(),
  primary key (business_id, user_id)
);

comment on table public.business_members is
  'Maps Supabase Auth users to the businesses they may administer.';

create table public.services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  duration_minutes integer not null check (duration_minutes between 5 and 480),
  price_minor integer not null check (price_minor >= 0),
  format text not null default 'online'
    check (format in ('online', 'in_person', 'online_or_in_person')),
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_business_id_id_key unique (business_id, id)
);

comment on column public.services.price_minor is
  'Price in the smallest unit of the business currency, for example centavos.';

create table public.availability_rules (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  day_of_week smallint not null check (day_of_week between 0 and 6),
  start_time time not null,
  end_time time not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint availability_rules_valid_window check (start_time < end_time),
  constraint availability_rules_unique_window
    unique (business_id, day_of_week, start_time, end_time)
);

comment on column public.availability_rules.day_of_week is
  'Day number in PostgreSQL convention: Sunday is 0 and Saturday is 6.';

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  service_id uuid not null,
  patient_name text not null
    check (char_length(btrim(patient_name)) between 1 and 120),
  patient_email text not null
    check (char_length(btrim(patient_email)) between 3 and 320),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  amount_minor integer not null check (amount_minor >= 0),
  currency_code text not null check (currency_code ~ '^[A-Z]{3}$'),
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'confirmed', 'cancelled', 'expired')),
  hold_expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_business_id_fkey
    foreign key (business_id) references public.businesses(id) on delete restrict,
  constraint bookings_business_service_fkey
    foreign key (business_id, service_id)
    references public.services(business_id, id) on delete restrict,
  constraint bookings_valid_window check (starts_at < ends_at),
  constraint bookings_pending_hold_required check (
    status <> 'pending_payment' or hold_expires_at is not null
  ),
  constraint bookings_no_overlapping_appointments
    exclude using gist (
      business_id with =,
      tstzrange(starts_at, ends_at, '[)') with &&
    ) where (status in ('pending_payment', 'confirmed'))
);

comment on table public.bookings is
  'Minimal booking record. Do not add clinical notes or intake content to this table.';
comment on column public.bookings.amount_minor is
  'Snapshot of the service price at booking time in the smallest currency unit.';

create index business_members_user_id_idx
  on public.business_members (user_id, business_id);
create index services_business_active_sort_idx
  on public.services (business_id, active, sort_order);
create index availability_rules_business_day_idx
  on public.availability_rules (business_id, day_of_week)
  where enabled;
create index bookings_business_starts_at_idx
  on public.bookings (business_id, starts_at);
create index bookings_hold_expiry_idx
  on public.bookings (hold_expires_at)
  where status = 'pending_payment';

create function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger businesses_set_updated_at
before update on public.businesses
for each row execute function public.set_updated_at();

create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

create trigger availability_rules_set_updated_at
before update on public.availability_rules
for each row execute function public.set_updated_at();

create trigger bookings_set_updated_at
before update on public.bookings
for each row execute function public.set_updated_at();

create function public.is_business_member(target_business_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.business_members
    where business_id = target_business_id
      and user_id = (select auth.uid())
  );
$$;

revoke all on function public.set_updated_at() from public;
revoke all on function public.is_business_member(uuid) from public;
grant execute on function public.is_business_member(uuid) to authenticated, service_role;

alter table public.businesses enable row level security;
alter table public.business_members enable row level security;
alter table public.services enable row level security;
alter table public.availability_rules enable row level security;
alter table public.bookings enable row level security;

create policy "Public can view businesses"
on public.businesses
for select
to anon, authenticated
using (true);

create policy "Members can update their business"
on public.businesses
for update
to authenticated
using ((select public.is_business_member(id)))
with check ((select public.is_business_member(id)));

create policy "Members can view their memberships"
on public.business_members
for select
to authenticated
using (user_id = (select auth.uid()));

create policy "Public can view active services"
on public.services
for select
to anon, authenticated
using (active);

create policy "Members can manage services"
on public.services
for all
to authenticated
using ((select public.is_business_member(business_id)))
with check ((select public.is_business_member(business_id)));

create policy "Members can manage availability"
on public.availability_rules
for all
to authenticated
using ((select public.is_business_member(business_id)))
with check ((select public.is_business_member(business_id)));

create policy "Members can view bookings"
on public.bookings
for select
to authenticated
using ((select public.is_business_member(business_id)));

create policy "Members can update bookings"
on public.bookings
for update
to authenticated
using ((select public.is_business_member(business_id)))
with check ((select public.is_business_member(business_id)));

revoke all on public.businesses from anon, authenticated;
revoke all on public.business_members from anon, authenticated;
revoke all on public.services from anon, authenticated;
revoke all on public.availability_rules from anon, authenticated;
revoke all on public.bookings from anon, authenticated;

grant select on public.businesses, public.services to anon;
grant select, update on public.businesses to authenticated;
grant select on public.business_members to authenticated;
grant select, insert, update, delete on public.services to authenticated;
grant select, insert, update, delete on public.availability_rules to authenticated;
grant select, update on public.bookings to authenticated;

grant all on public.businesses to service_role;
grant all on public.business_members to service_role;
grant all on public.services to service_role;
grant all on public.availability_rules to service_role;
grant all on public.bookings to service_role;

commit;
