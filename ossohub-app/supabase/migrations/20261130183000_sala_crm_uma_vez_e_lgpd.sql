-- Complemento da migração de segurança, para quem já rodou
-- 20261130120000_seguranca_sala_perfil_storage.sql na versão anterior.
-- Idempotente: pode rodar de novo.

grant update, delete on table public.clinical_room_keys to authenticated;
grant delete on table public.clinical_rooms to authenticated;

drop policy if exists clinical_rooms_delete on public.clinical_rooms;
create policy clinical_rooms_delete
  on public.clinical_rooms
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists clinical_room_keys_update on public.clinical_room_keys;
create policy clinical_room_keys_update
  on public.clinical_room_keys
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists clinical_room_keys_delete on public.clinical_room_keys;
create policy clinical_room_keys_delete
  on public.clinical_room_keys
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.guard_profile_privileges()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    if current_user is distinct from 'service_role' then
      new.verified := false;
      new.total_xp := 0;
      new.current_level := 1;
      begin
        new.app_role := 'member';
      exception when others then
        raise exception 'Não foi possível criar a conta sem o papel padrão (member).';
      end;
    end if;

    if new.crm is not null and btrim(new.crm) <> '' and new.crm !~ '^[0-9]{4,10}(/[A-Za-z]{2})?$' then
      raise exception 'CRM inválido. Use o número, com UF opcional (ex.: 123456/SP).';
    end if;
    return new;
  end if;

  if current_user in ('authenticated', 'anon') then
    if new.verified is distinct from old.verified
       or new.total_xp is distinct from old.total_xp
       or new.current_level is distinct from old.current_level
       or to_jsonb(new)->'app_role' is distinct from to_jsonb(old)->'app_role'
    then
      raise exception 'Não é permitido alterar verificação, XP, nível ou papel da conta';
    end if;

    if new.crm is distinct from old.crm then
      if old.crm is not null and btrim(old.crm) <> '' then
        raise exception 'Não é permitido alterar o CRM depois de definido';
      end if;
      if new.crm is null or btrim(new.crm) = '' or new.crm !~ '^[0-9]{4,10}(/[A-Za-z]{2})?$' then
        raise exception 'CRM inválido. Use o número, com UF opcional (ex.: 123456/SP).';
      end if;
    end if;
  end if;

  return new;
end;
$$;

create table if not exists public.team_invite_attempts (
  id            uuid primary key default gen_random_uuid(),
  preceptor_id  uuid not null,
  created_at    timestamptz not null default now()
);

alter table public.team_invite_attempts enable row level security;
revoke all on table public.team_invite_attempts from public, anon, authenticated;

create index if not exists team_invite_attempts_preceptor_recent_idx
  on public.team_invite_attempts (preceptor_id, created_at desc);

create or replace function public.invite_resident_to_team(p_team_id uuid, p_identifier text)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_resident_id    uuid;
  v_membership_id  uuid;
  v_team_name      text;
  v_preceptor_name text;
  v_recentes       integer;
begin
  if auth.uid() is null then
    raise exception 'Não autenticado';
  end if;

  select count(*) into v_recentes
  from public.team_invite_attempts
  where preceptor_id = auth.uid()
    and created_at > now() - interval '1 hour';
  if v_recentes >= 10 then
    raise exception 'Muitas tentativas de convite. Aguarde um pouco e tente de novo.';
  end if;

  insert into public.team_invite_attempts (preceptor_id) values (auth.uid());

  if p_identifier is null or trim(p_identifier) = '' then
    return null;
  end if;

  if not exists (
    select 1 from public.profiles
    where id = auth.uid() and verified is true
  ) then
    raise exception 'Apenas preceptores com CRM verificado podem convidar';
  end if;

  select name into v_team_name from public.teams where id = p_team_id and preceptor_id = auth.uid();
  if v_team_name is null then
    raise exception 'Equipe não encontrada ou você não é o preceptor responsável';
  end if;

  select p.id into v_resident_id from public.profiles p where p.crm = trim(p_identifier);

  if v_resident_id is null then
    select u.id into v_resident_id from auth.users u where lower(u.email) = lower(trim(p_identifier));
  end if;

  if v_resident_id is null or v_resident_id = auth.uid() then
    return null;
  end if;

  insert into public.team_members (team_id, resident_id, status)
  values (p_team_id, v_resident_id, 'pending')
  on conflict (team_id, resident_id) do update set
    status       = case when public.team_members.status = 'active' then 'active' else 'pending' end,
    invited_at   = case when public.team_members.status = 'active' then public.team_members.invited_at else now() end,
    responded_at = case when public.team_members.status = 'active' then public.team_members.responded_at else null end
  returning id into v_membership_id;

  select full_name into v_preceptor_name from public.profiles where id = auth.uid();

  insert into public.notifications (user_id, type, actor_id, reference_id, message)
  values (
    v_resident_id,
    'team_invite',
    auth.uid(),
    p_team_id,
    coalesce(v_preceptor_name, 'Um preceptor') || ' convidou você para a equipe "' || v_team_name || '" em Desempenho'
  );

  return v_membership_id;
end;
$$;

revoke all on function public.invite_resident_to_team(uuid, text) from public, anon;
grant execute on function public.invite_resident_to_team(uuid, text) to authenticated;
