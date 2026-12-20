-- FlowForecast schema. Run once in Supabase → SQL Editor (or `supabase db push`).
-- Every table is protected by Row Level Security: users only ever see their own rows.

create extension if not exists pgcrypto;

-- ───────── ff_profiles (one per auth user = the user's workspace) ─────────
create table if not exists public.ff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company text,
  currency text not null default 'USD',
  created_at timestamptz not null default now()
);

-- NOTE: no auth.users trigger on purpose. This project may be shared with other apps;
-- the app upserts its own ff_profiles row on first sign-in instead.

-- ───────── ff_customers ─────────
create table if not exists public.ff_customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  email text,
  payment_terms int not null default 30 check (payment_terms between 0 and 365),
  notes text,
  created_at timestamptz not null default now(),
  unique (user_id, name)
);

-- ───────── ff_invoices ─────────
create table if not exists public.ff_invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  customer_id uuid not null references public.ff_customers(id) on delete cascade,
  number text not null,
  amount numeric(14,2) not null check (amount >= 0),
  balance numeric(14,2) not null check (balance >= 0),
  issue_date date not null default current_date,
  due_date date not null,
  paid_date date,
  status text not null default 'open' check (status in ('open','partial','paid','disputed')),
  promise_date date,
  promise_note text,
  created_at timestamptz not null default now(),
  unique (user_id, number)
);
create index if not exists ff_invoices_user_status on public.ff_invoices (user_id, status);
create index if not exists ff_invoices_customer on public.ff_invoices (customer_id);

-- ───────── ff_payments & applications (cash application) ─────────
create table if not exists public.ff_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  customer_id uuid references public.ff_customers(id) on delete set null,
  payer_name text,
  amount numeric(14,2) not null check (amount > 0),
  received_date date not null default current_date,
  reference text,
  method text not null default 'wire',
  status text not null default 'unapplied' check (status in ('unapplied','partial','applied')),
  remittance_path text,
  created_at timestamptz not null default now()
);
create index if not exists ff_payments_user_status on public.ff_payments (user_id, status);

create table if not exists public.ff_payment_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  payment_id uuid not null references public.ff_payments(id) on delete cascade,
  invoice_id uuid not null references public.ff_invoices(id) on delete cascade,
  amount numeric(14,2) not null check (amount > 0),
  created_at timestamptz not null default now()
);

-- ───────── collections activity ─────────
create table if not exists public.ff_collection_activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  invoice_id uuid references public.ff_invoices(id) on delete cascade,
  customer_id uuid references public.ff_customers(id) on delete cascade,
  kind text not null check (kind in ('email_draft','email_sent','promise','dispute','note')),
  subject text,
  body text,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists ff_activities_invoice on public.ff_collection_activities (invoice_id, created_at desc);

-- ───────── ff_subscriptions (written ONLY by the verified Stripe webhook / service role) ─────────
create table if not exists public.ff_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'inactive',
  stripe_customer_id text,
  stripe_subscription_id text,
  last_session_id text,
  amount_cents int,
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);
create index if not exists ff_subscriptions_customer on public.ff_subscriptions (stripe_customer_id);

-- ───────── usage (AI credits) ─────────
create table if not exists public.ff_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null,
  credits int not null default 1,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists ff_usage_user_month on public.ff_usage_events (user_id, created_at desc);

-- ───────── Row Level Security ─────────
alter table public.ff_profiles enable row level security;
alter table public.ff_customers enable row level security;
alter table public.ff_invoices enable row level security;
alter table public.ff_payments enable row level security;
alter table public.ff_payment_applications enable row level security;
alter table public.ff_collection_activities enable row level security;
alter table public.ff_subscriptions enable row level security;
alter table public.ff_usage_events enable row level security;

drop policy if exists "own profile" on public.ff_profiles;
create policy "own profile" on public.ff_profiles for all using (id = auth.uid()) with check (id = auth.uid());

do $$
declare t text;
begin
  foreach t in array array['ff_customers','ff_invoices','ff_payments','ff_payment_applications','ff_collection_activities']
  loop
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

-- ff_subscriptions: read-only for the owner. No insert/update policy => only the service role can write.
drop policy if exists "read own subscription" on public.ff_subscriptions;
create policy "read own subscription" on public.ff_subscriptions for select using (user_id = auth.uid());

-- usage: owner can read and append (server actions only append after checking limits)
drop policy if exists "read own usage" on public.ff_usage_events;
create policy "read own usage" on public.ff_usage_events for select using (user_id = auth.uid());
drop policy if exists "append own usage" on public.ff_usage_events;
create policy "append own usage" on public.ff_usage_events for insert with check (user_id = auth.uid());

-- ───────── Storage: private bucket for remittance advice uploads ─────────
insert into storage.buckets (id, name, public) values ('ff-remittances', 'ff-remittances', false)
on conflict (id) do nothing;

drop policy if exists "ff-remittances read own" on storage.objects;
create policy "ff-remittances read own" on storage.objects for select
  using (bucket_id = 'ff-remittances' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "ff-remittances write own" on storage.objects;
create policy "ff-remittances write own" on storage.objects for insert
  with check (bucket_id = 'ff-remittances' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "ff-remittances delete own" on storage.objects;
create policy "ff-remittances delete own" on storage.objects for delete
  using (bucket_id = 'ff-remittances' and (storage.foldername(name))[1] = auth.uid()::text);

-- ───────── public lead capture (contact form + newsletter). Insert-only for visitors. ─────────
create table if not exists public.ff_leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact','newsletter')),
  name text,
  email text not null,
  company text,
  message text,
  created_at timestamptz not null default now()
);
alter table public.ff_leads enable row level security;
drop policy if exists "anyone can submit" on public.ff_leads;
create policy "anyone can submit" on public.ff_leads for insert to anon, authenticated
  with check (char_length(email) between 5 and 200 and char_length(coalesce(message,'')) <= 4000);
-- no select policy: ff_leads are readable only with the service role / dashboard.
