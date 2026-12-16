-- Keep internal helpers out of the public API (Supabase security advisor 0028/0029):
-- the admin check and the history trigger move to a schema PostgREST doesn't expose.
-- public.minimax_is_admin_email stays callable on purpose: the login form uses it so
-- sign-in emails only go to admins.

create schema if not exists minimax_private;
revoke all on schema minimax_private from public;
grant usage on schema minimax_private to anon, authenticated;

create or replace function minimax_private.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.minimax_admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function minimax_private.is_admin() from public;
grant execute on function minimax_private.is_admin() to anon, authenticated;

alter policy "Admins can see the admin list" on public.minimax_admins using (minimax_private.is_admin());
alter policy "Admins can add site content" on public.minimax_content with check (minimax_private.is_admin());
alter policy "Admins can change site content" on public.minimax_content using (minimax_private.is_admin()) with check (minimax_private.is_admin());
alter policy "Admins can read content history" on public.minimax_content_history using (minimax_private.is_admin());
alter policy "Admins can read messages" on public.minimax_contact_submissions using (minimax_private.is_admin());
alter policy "Admins can mark messages handled" on public.minimax_contact_submissions using (minimax_private.is_admin()) with check (minimax_private.is_admin());
alter policy "Admins can upload photos" on storage.objects with check (bucket_id = 'minimax-media' and minimax_private.is_admin());
alter policy "Admins can replace photos" on storage.objects using (bucket_id = 'minimax-media' and minimax_private.is_admin()) with check (bucket_id = 'minimax-media' and minimax_private.is_admin());
alter policy "Admins can delete photos" on storage.objects using (bucket_id = 'minimax-media' and minimax_private.is_admin());

drop function public.minimax_is_admin();

alter function public.minimax_content_stamp() set schema minimax_private;
revoke all on function minimax_private.minimax_content_stamp() from public, anon, authenticated;
