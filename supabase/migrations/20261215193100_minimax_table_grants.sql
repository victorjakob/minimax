-- This project doesn't grant new tables to the API roles automatically, so row-level
-- security alone isn't enough: the roles also need table privileges.
-- (This also fixes the contact form's database backup, which had no INSERT grant and
-- so never saved a message; email delivery was unaffected.)

grant select on public.minimax_content to anon, authenticated;
grant insert, update on public.minimax_content to authenticated;
grant select on public.minimax_content_history to authenticated;
grant select on public.minimax_admins to authenticated;
grant insert on public.minimax_contact_submissions to anon, authenticated;
grant select, update (handled_at) on public.minimax_contact_submissions to authenticated;
