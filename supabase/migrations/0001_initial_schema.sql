-- ============================================================
-- PAINTERSMAX — SUPABASE SCHEMA (v3 — LIVE, matches production)
-- Agent Flow LLC — this is the exact schema running against
-- hxvupbhhatyuqfnmwben.supabase.co as of this migration.
-- ============================================================

-- ------------------------------------------------------------
-- 1. CLIENTS  (the paying business account — generic, cross-vertical)
-- ------------------------------------------------------------
create table clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  vertical text not null default 'paintersmax',
  business_name text not null,
  email text,
  phone text,
  address text,
  logo_url text,
  subscription_tier text not null default 'starter',
  stripe_customer_id text,
  template_version text default 'v6',
  theme_pack_id text default 'foundation',
  animation_preset text default 'standard',
  homepage_sections jsonb default '[]'::jsonb,
  enabled_services jsonb default '[]'::jsonb,
  service_areas jsonb default '[]'::jsonb,
  receptionist jsonb default jsonb_build_object(
    'enabled', false,
    'phone_mode', 'forwarding',
    'twilio_number', null,
    'forward_to', null,
    'persona', null
  ),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

comment on table clients is 'Generic cross-vertical business/tenant account. "painter" for this vertical.';

-- ------------------------------------------------------------
-- 2. CREW
-- ------------------------------------------------------------
create table crew (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  user_id uuid references auth.users(id),
  name text not null,
  phone text,
  email text,
  role text default 'painter',
  active_job_id uuid,
  status text default 'available'
    check (status in ('on-job', 'available', 'off-today')),
  active boolean default true,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 3. VISITORS
-- ------------------------------------------------------------
create table visitors (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  pages_viewed jsonb default '[]'::jsonb,
  time_on_site_seconds int default 0,
  service_interest text,
  previewed_palettes jsonb default '[]'::jsonb,
  touchpoint_answers jsonb default '{}'::jsonb,
  claimed_by_customer_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

comment on table visitors is 'Anonymous pre-signup funnel data. Written server-side only. Linked forward to customers.id once the visitor becomes a member.';

-- ------------------------------------------------------------
-- 4. CUSTOMERS
-- ------------------------------------------------------------
create table customers (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  user_id uuid references auth.users(id),
  visitor_id uuid references visitors(id),
  name text,
  email text,
  phone text,
  address text,
  type text default 'residential',
  stage text default 'prospect'
    check (stage in ('prospect', 'lead', 'active', 'completed', 'inactive')),
  project_data jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

comment on table customers is 'Full lifecycle: prospect (signed up, no ask yet) -> lead (requested bid/appointment) -> active -> completed. user_id is null until they become a member.';

-- ------------------------------------------------------------
-- 5. LEADS
-- ------------------------------------------------------------
create table leads (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  customer_id uuid references customers(id),
  name text,
  email text,
  phone text,
  address text,
  job_type text,
  message text,
  status text default 'new'
    check (status in ('new', 'contacted', 'converted', 'lost')),
  source text,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 6. JOBS
-- ------------------------------------------------------------
create table jobs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  customer_id uuid references customers(id),
  title text,
  service_type text
    check (service_type in (
      'interior-painting','exterior-painting','pressure-washing',
      'deck-fence-staining','epoxy-concrete-staining','drywall-repair',
      'custom-texture','cabinet-painting','custom-specialty-painting'
    )),
  description text,
  status text default 'pending'
    check (status in ('pending','active','completed','cancelled')),
  scheduled_date date,
  completed_date date,
  total_amount numeric,
  created_at timestamptz default now()
);

alter table crew add constraint crew_active_job_fk
  foreign key (active_job_id) references jobs(id) on delete set null;

create table job_crew (
  job_id uuid references jobs(id) on delete cascade,
  crew_id uuid references crew(id) on delete cascade,
  primary key (job_id, crew_id)
);

-- ------------------------------------------------------------
-- 7. CALENDAR_EVENTS
-- ------------------------------------------------------------
create table calendar_events (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  job_id uuid references jobs(id),
  date date not null,
  title text,
  type text
    check (type in ('crew','materials','walkthrough','blocked','quote-visit')),
  time_range text,
  crew_names text,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 8. QUOTES
-- ------------------------------------------------------------
create table quotes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  customer_id uuid references customers(id),
  job_id uuid references jobs(id),
  line_items jsonb default '[]'::jsonb,
  subtotal numeric,
  tax numeric,
  total numeric,
  status text default 'draft'
    check (status in ('draft','sent','accepted','rejected')),
  pdf_url text,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 9. INVOICES
-- ------------------------------------------------------------
create table invoices (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  customer_id uuid references customers(id),
  job_id uuid references jobs(id),
  quote_id uuid references quotes(id),
  amount_due numeric,
  amount_paid numeric default 0,
  status text default 'unpaid'
    check (status in ('unpaid','partial','paid','overdue')),
  due_date date,
  pdf_url text,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 10. RECEPTIONIST_LOGS
-- ------------------------------------------------------------
create table receptionist_logs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  channel text
    check (channel in ('call','chat','sms')),
  caller_name text,
  caller_phone text,
  duration_seconds int,
  summary text,
  outcome text
    check (outcome in ('booked','info-only','needs-follow-up','spam')),
  linked_lead_id uuid references leads(id),
  twilio_call_sid text,
  from_number text,
  to_number text,
  direction text,
  transcript text,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 11. MARKETING_CAMPAIGNS
-- ------------------------------------------------------------
create table marketing_campaigns (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  name text,
  platform text
    check (platform in ('google-ads','facebook-ads','nextdoor','organic','referral')),
  status text default 'active'
    check (status in ('active','paused')),
  monthly_budget numeric,
  spend_mtd numeric default 0,
  leads_generated int default 0,
  cost_per_lead numeric,
  metrics jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 12. EMAIL_TEMPLATES
-- ------------------------------------------------------------
create table email_templates (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  name text not null,
  subject text not null,
  body text not null,
  trigger_stage text default 'manual',
  is_active boolean default true,
  is_default boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 13. AUTOMATION_RULES
-- ------------------------------------------------------------
create table automation_rules (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  name text not null,
  trigger_type text
    check (trigger_type in ('stage_change','scheduled','manual','days_after_stage')),
  trigger_stage text,
  delay_hours int default 0,
  template_id uuid references email_templates(id),
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 14. COMMUNICATION_LOG
-- ------------------------------------------------------------
create table communication_log (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  lead_id uuid references leads(id),
  type text
    check (type in ('email','call','note','sms','system')),
  direction text
    check (direction in ('inbound','outbound','internal')),
  subject text,
  content text not null,
  template_id uuid references email_templates(id),
  automation_rule_id uuid references automation_rules(id),
  sent_by uuid references auth.users(id),
  sent_at timestamptz default now(),
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 15. CONVERSATIONS
-- ------------------------------------------------------------
create table conversations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  lead_id uuid references leads(id),
  customer_id uuid references customers(id),
  direction text
    check (direction in ('inbound','outbound')),
  body text not null,
  from_number text,
  to_number text,
  twilio_sid text,
  status text default 'queued',
  read boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

create or replace function auth_client_id()
returns uuid
language sql
security definer
stable
as $$
  select id from clients where user_id = auth.uid()
  union
  select client_id from crew where user_id = auth.uid()
  limit 1;
$$;

alter table clients enable row level security;
create policy "owner_own_client" on clients
  for all using (user_id = auth.uid());

alter table crew enable row level security;
create policy "client_scoped_crew" on crew
  for all using (client_id = auth_client_id());

alter table visitors enable row level security;
create policy "client_scoped_visitors_read" on visitors
  for select using (client_id = auth_client_id());

alter table customers enable row level security;
create policy "client_scoped_customers" on customers
  for all using (client_id = auth_client_id());
create policy "customer_own_row" on customers
  for all using (user_id = auth.uid());

alter table leads enable row level security;
create policy "client_scoped_leads" on leads
  for all using (client_id = auth_client_id());
create policy "customer_own_leads" on leads
  for select using (customer_id in (select id from customers where user_id = auth.uid()));

alter table jobs enable row level security;
create policy "client_scoped_jobs" on jobs
  for all using (client_id = auth_client_id());
create policy "customer_own_jobs" on jobs
  for select using (customer_id in (select id from customers where user_id = auth.uid()));

alter table job_crew enable row level security;
create policy "client_scoped_job_crew" on job_crew
  for all using (job_id in (select id from jobs where client_id = auth_client_id()));

alter table calendar_events enable row level security;
create policy "client_scoped_calendar_events" on calendar_events
  for all using (client_id = auth_client_id());

alter table quotes enable row level security;
create policy "client_scoped_quotes" on quotes
  for all using (client_id = auth_client_id());
create policy "customer_own_quotes" on quotes
  for select using (customer_id in (select id from customers where user_id = auth.uid()));

alter table invoices enable row level security;
create policy "client_scoped_invoices" on invoices
  for all using (client_id = auth_client_id());
create policy "customer_own_invoices" on invoices
  for select using (customer_id in (select id from customers where user_id = auth.uid()));

alter table receptionist_logs enable row level security;
create policy "client_scoped_receptionist_logs" on receptionist_logs
  for all using (client_id = auth_client_id());

alter table marketing_campaigns enable row level security;
create policy "client_scoped_marketing_campaigns" on marketing_campaigns
  for all using (client_id = auth_client_id());

alter table email_templates enable row level security;
create policy "client_scoped_email_templates" on email_templates
  for all using (client_id = auth_client_id());

alter table automation_rules enable row level security;
create policy "client_scoped_automation_rules" on automation_rules
  for all using (client_id = auth_client_id());

alter table communication_log enable row level security;
create policy "client_scoped_communication_log" on communication_log
  for all using (client_id = auth_client_id());

alter table conversations enable row level security;
create policy "client_scoped_conversations" on conversations
  for all using (client_id = auth_client_id());
create policy "customer_own_conversations" on conversations
  for select using (customer_id in (select id from customers where user_id = auth.uid()));
