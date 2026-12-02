-- Segurança: sala clínica fora do Firestore, colunas privilegiadas do perfil,
-- convite de equipe sem enumeração, e uploads de imagem mais restritos.
-- Rodar no SQL Editor do Supabase (o arquivo no repositório não altera produção sozinho).
-- Tabelas novas em public precisam de GRANT explícito (Data API, out/2026).

-- ============================================================
-- Sala clínica: ciphertext e chave só do dono da conta
-- ============================================================

create table if not exists public.clinical_room_keys (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  key_b64    text not null check (length(key_b64) between 40 and 80),
  created_at timestamptz not null default now()
);

create table if not exists public.clinical_rooms (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  ciphertext  text not null check (octet_length(ciphertext) <= 1500000),
  updated_at  timestamptz not null default now()
);

comment on table public.clinical_rooms is
  'Anamnese, receituário e notas cifrados com AES-GCM. A chave não é derivada do user id.';
comment on table public.clinical_room_keys is
  'Chave aleatória de 32 bytes (base64) da sala clínica. Legível só pelo dono, via RLS.';

alter table public.clinical_room_keys enable row level security;
alter table public.clinical_rooms enable row level security;
alter table public.clinical_room_keys force row level security;
alter table public.clinical_rooms force row level security;

drop policy if exists clinical_room_keys_select on public.clinical_room_keys;
drop policy if exists clinical_room_keys_insert on public.clinical_room_keys;
drop policy if exists clinical_rooms_select on public.clinical_rooms;
drop policy if exists clinical_rooms_insert on public.clinical_rooms;
drop policy if exists clinical_rooms_update on public.clinical_rooms;

create policy clinical_room_keys_select
  on public.clinical_room_keys
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy clinical_room_keys_insert
  on public.clinical_room_keys
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy clinical_rooms_select
  on public.clinical_rooms
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy clinical_rooms_insert
  on public.clinical_rooms
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy clinical_rooms_update
  on public.clinical_rooms
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

revoke all on table public.clinical_room_keys from public, anon;
revoke all on table public.clinical_rooms from public, anon;
grant select, insert on table public.clinical_room_keys to authenticated;
grant select, insert, update on table public.clinical_rooms to authenticated;
grant select, insert, update, delete on table public.clinical_room_keys to service_role;
grant select, insert, update, delete on table public.clinical_rooms to service_role;
grant update, delete on table public.clinical_room_keys to authenticated;
grant delete on table public.clinical_rooms to authenticated;

-- O dono pode apagar a própria sala (LGPD) e trocar a chave (rotação).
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

-- ============================================================
-- Perfil: verified nasce falso; CRM/XP/papel não se alteram pelo cliente
-- ============================================================

alter table public.profiles alter column verified set default false;

alter table public.profiles
  add column if not exists app_role text not null default 'member';

create or replace function public.guard_profile_privileges()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    -- postgres (trigger de cadastro) também passa aqui. service_role pode
    -- criar uma conta já verificada. Qualquer outro papel nasce membro,
    -- sem XP e sem o selo de CRM verificado.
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

  -- Funções security definer (award_self_xp etc.) rodam como o dono da
  -- função, não como authenticated, e continuam podendo ajustar XP.
  if current_user in ('authenticated', 'anon') then
    if new.verified is distinct from old.verified
       or new.total_xp is distinct from old.total_xp
       or new.current_level is distinct from old.current_level
       or to_jsonb(new)->'app_role' is distinct from to_jsonb(old)->'app_role'
    then
      raise exception 'Não é permitido alterar verificação, XP, nível ou papel da conta';
    end if;

    -- O CRM pode ser definido uma única vez, quando ainda está vazio
    -- (cadastro e primeiro acesso com Google). Depois disso, não muda.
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

drop trigger if exists profiles_guard_privileged_columns on public.profiles;
create trigger profiles_guard_privileged_columns
  before insert or update on public.profiles
  for each row execute function public.guard_profile_privileges();

-- ============================================================
-- Convite: mensagem genérica e preceptor verificado
-- ============================================================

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

  -- A mesma frase para CRM/e-mail inexistente. Não confirma se a conta existe.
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

-- ============================================================
-- Storage: pasta do autor, tipo e tamanho. Leitura pública permanece
-- porque os posts e as questões já guardam a URL pública.
-- ============================================================

do $$
declare
  r record;
begin
  for r in
    select pol.polname as polname
    from pg_policy pol
    join pg_class cls on cls.oid = pol.polrelid
    join pg_namespace nsp on nsp.oid = cls.relnamespace
    where nsp.nspname = 'storage'
      and cls.relname = 'objects'
      and (
        coalesce(pg_get_expr(pol.polqual, pol.polrelid), '') ilike '%question-images%'
        or coalesce(pg_get_expr(pol.polwithcheck, pol.polrelid), '') ilike '%question-images%'
        or coalesce(pg_get_expr(pol.polqual, pol.polrelid), '') ilike '%post-images%'
        or coalesce(pg_get_expr(pol.polwithcheck, pol.polrelid), '') ilike '%post-images%'
      )
  loop
    execute format('drop policy if exists %I on storage.objects', r.polname);
  end loop;
end $$;

update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id = 'question-images';

update storage.buckets
set file_size_limit = 8388608,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id = 'post-images';

drop policy if exists question_images_select on storage.objects;
drop policy if exists question_images_insert_own on storage.objects;
drop policy if exists question_images_update_own on storage.objects;
drop policy if exists question_images_delete_own on storage.objects;
drop policy if exists post_images_select on storage.objects;
drop policy if exists post_images_insert_own on storage.objects;
drop policy if exists post_images_update_own on storage.objects;
drop policy if exists post_images_delete_own on storage.objects;

create policy question_images_select
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'question-images');

create policy question_images_insert_own
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'question-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
  );

create policy question_images_update_own
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'question-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'question-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
  );

create policy question_images_delete_own
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'question-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy post_images_select
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'post-images');

create policy post_images_insert_own
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
  );

create policy post_images_update_own
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
  );

create policy post_images_delete_own
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
