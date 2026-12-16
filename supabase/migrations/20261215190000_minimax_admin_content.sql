-- MiniMax owner editing: who may edit, what they edit, and a history of every save.
--
-- Content lives in one row per area of the site ("settings", "home", "services", "about",
-- "contact"), as JSON whose shape is checked in the app (src/app/lib/content/schema.js).
-- Every text or photo on the site maps to a path inside one of these rows, which is what
-- lets the owner click it on the live site and edit it in place.
--
-- Admin emails are not seeded here (the repository is public). Add them with:
--   insert into public.minimax_admins (email) values ('name@example.com');

-- ── Admins ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.minimax_admins (
  email      text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

alter table public.minimax_admins enable row level security;

-- True when the signed-in user's email is on the admin list.
create or replace function public.minimax_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.minimax_admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Used by the login form before it sends a sign-in email, so links only go to admins.
create or replace function public.minimax_is_admin_email(p_email text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.minimax_admins a where a.email = lower(trim(p_email))
  );
$$;

revoke all on function public.minimax_is_admin() from public;
revoke all on function public.minimax_is_admin_email(text) from public;
grant execute on function public.minimax_is_admin() to anon, authenticated;
grant execute on function public.minimax_is_admin_email(text) to anon, authenticated;

drop policy if exists "Admins can see the admin list" on public.minimax_admins;
create policy "Admins can see the admin list"
  on public.minimax_admins for select
  to authenticated
  using (public.minimax_is_admin());

-- ── Content ─────────────────────────────────────────────────────────────────────────────
create table if not exists public.minimax_content (
  key        text primary key check (key in ('settings', 'home', 'services', 'about', 'contact')),
  data       jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.minimax_content enable row level security;

drop policy if exists "Anyone can read site content" on public.minimax_content;
create policy "Anyone can read site content"
  on public.minimax_content for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can add site content" on public.minimax_content;
create policy "Admins can add site content"
  on public.minimax_content for insert
  to authenticated
  with check (public.minimax_is_admin());

drop policy if exists "Admins can change site content" on public.minimax_content;
create policy "Admins can change site content"
  on public.minimax_content for update
  to authenticated
  using (public.minimax_is_admin())
  with check (public.minimax_is_admin());

-- ── History (every save, for undo and "go back to an earlier version") ──────────────────
create table if not exists public.minimax_content_history (
  id       bigint generated always as identity primary key,
  key      text not null,
  data     jsonb not null,
  saved_at timestamptz not null default now(),
  saved_by uuid references auth.users (id) on delete set null
);

create index if not exists minimax_content_history_key_saved_at
  on public.minimax_content_history (key, saved_at desc);

alter table public.minimax_content_history enable row level security;

drop policy if exists "Admins can read content history" on public.minimax_content_history;
create policy "Admins can read content history"
  on public.minimax_content_history for select
  to authenticated
  using (public.minimax_is_admin());

create or replace function public.minimax_content_stamp()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  insert into public.minimax_content_history (key, data, saved_by)
  values (new.key, new.data, auth.uid());
  return new;
end;
$$;

drop trigger if exists minimax_content_stamp on public.minimax_content;
create trigger minimax_content_stamp
  before insert or update on public.minimax_content
  for each row execute function public.minimax_content_stamp();

-- ── Contact messages: admins can read them and mark them handled ────────────────────────
alter table public.minimax_contact_submissions
  add column if not exists handled_at timestamptz;

drop policy if exists "Admins can read messages" on public.minimax_contact_submissions;
create policy "Admins can read messages"
  on public.minimax_contact_submissions for select
  to authenticated
  using (public.minimax_is_admin());

drop policy if exists "Admins can mark messages handled" on public.minimax_contact_submissions;
create policy "Admins can mark messages handled"
  on public.minimax_contact_submissions for update
  to authenticated
  using (public.minimax_is_admin())
  with check (public.minimax_is_admin());

-- ── Photos ──────────────────────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'minimax-media', 'minimax-media', true, 10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

drop policy if exists "Admins can upload photos" on storage.objects;
create policy "Admins can upload photos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'minimax-media' and public.minimax_is_admin());

drop policy if exists "Admins can replace photos" on storage.objects;
create policy "Admins can replace photos"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'minimax-media' and public.minimax_is_admin())
  with check (bucket_id = 'minimax-media' and public.minimax_is_admin());

drop policy if exists "Admins can delete photos" on storage.objects;
create policy "Admins can delete photos"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'minimax-media' and public.minimax_is_admin());
