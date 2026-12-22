-- Atualizacao MFA para projeto com gestao-banco.sql ja instalado.
begin;
create or replace function mmx_management.require_admin() returns void
language plpgsql security definer set search_path='' as $$
begin
 if coalesce(auth.jwt()->>'aal','') <> 'aal2' or auth.uid() is null or not exists(select 1 from mmx_management.admins where user_id=auth.uid()) then
  raise exception 'Access denied' using errcode='42501';
 end if;
end;$$;
revoke execute on function mmx_management.require_admin() from public,anon,authenticated;
commit;
