-- ============================================================
-- PAINTERSMAX — SITE FEEDBACK MIGRATION
-- Agent Flow LLC — global "leave feedback" mechanism, distinct
-- from /contact (business inquiries). Writes go through
-- app/api/feedback/route.ts using the service role key, same
-- pattern as the visitors table — no public insert policy.
-- ============================================================

create table site_feedback (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  customer_id uuid references customers(id),
  page_url text,
  message text not null,
  email text,
  status text default 'new' check (status in ('new','reviewed','resolved')),
  created_at timestamptz default now()
);

alter table site_feedback enable row level security;

create policy "client_scoped_site_feedback" on site_feedback
  for all using (client_id = auth_client_id());

-- app_metadata.is_admin is service-role-only — not settable from any app
-- UI or client-side call, so this policy can't be self-granted. Set
-- manually via the Supabase dashboard/admin API once /admin exists.
create policy "platform_admin_read_feedback" on site_feedback
  for select using ((auth.jwt() -> 'app_metadata' ->> 'is_admin')::boolean = true);

-- Deliberately NO anonymous/public insert policy — writes go through the
-- server-side route (app/api/feedback/route.ts) using the service role
-- key, same pattern as the visitors table. Do not add a public insert
-- policy as a shortcut.
