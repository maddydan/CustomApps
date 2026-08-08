begin;

create schema if not exists private;

revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

alter function public.is_business_member(uuid) set schema private;

revoke all on function private.is_business_member(uuid) from public, anon;
grant execute on function private.is_business_member(uuid)
  to authenticated, service_role;

commit;
