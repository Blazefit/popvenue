-- ═══════════════════════════════════════════════════════════════
-- PopVenue — Turnover Management Schema
-- ═══════════════════════════════════════════════════════════════

-- Rental Properties
create table if not exists public.rental_properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  address text,
  city text not null default 'Naples',
  state text not null default 'FL',
  zip text not null default '34102',
  neighborhood text,
  beds integer not null default 1,
  baths integer not null default 1,
  nightly_rate integer not null default 0,
  property_type text not null default 'condo' check (property_type in ('condo', 'house', 'villa')),
  pool_type text not null default 'none' check (pool_type in ('none', 'community', 'private')),
  lock_type text not null default 'lockbox' check (lock_type in ('smart_lock', 'lockbox', 'key')),
  hoa_rules text,
  special_notes text,
  ical_url text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Team Members
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  phone text,
  email text,
  role text not null default 'cleaner' check (role in ('cleaner', 'pool_tech', 'handyman', 'inspector')),
  notes text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Turnovers
create table if not exists public.turnovers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  property_id uuid references public.rental_properties(id) on delete cascade not null,
  checkout_date date not null,
  checkin_date date,
  guest_name_out text,
  guest_name_in text,
  status text not null default 'upcoming' check (status in ('upcoming', 'in_progress', 'completed', 'issue')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(property_id, checkout_date)
);

-- Turnover Tasks
create table if not exists public.turnover_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  turnover_id uuid references public.turnovers(id) on delete cascade not null,
  property_id uuid references public.rental_properties(id) on delete cascade not null,
  task_type text not null check (task_type in ('clean', 'inspect', 'pool', 'restock', 'prep')),
  title text not null,
  assigned_to uuid references public.team_members(id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'done', 'skipped', 'issue')),
  sort_order integer not null default 0,
  due_date date,
  due_time time,
  completed_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Checklist Templates
create table if not exists public.checklist_templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  property_id uuid references public.rental_properties(id) on delete set null,
  task_type text not null check (task_type in ('clean', 'inspect', 'pool', 'restock', 'prep')),
  title text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Checklist Template Items
create table if not exists public.checklist_template_items (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public.checklist_templates(id) on delete cascade not null,
  label text not null,
  sort_order integer not null default 0,
  photo_required boolean not null default false
);

-- Task Checklist Items (per-task instance of template items)
create table if not exists public.task_checklist_items (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references public.turnover_tasks(id) on delete cascade not null,
  label text not null,
  sort_order integer not null default 0,
  photo_required boolean not null default false,
  checked boolean not null default false,
  checked_at timestamptz
);

-- Task Photos
create table if not exists public.task_photos (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references public.turnover_tasks(id) on delete cascade not null,
  url text not null,
  caption text,
  uploaded_at timestamptz not null default now(),
  approved boolean not null default false
);

-- ── Indexes ────────────────────────────────────────────────────

create index if not exists idx_rental_properties_user on public.rental_properties(user_id);
create index if not exists idx_team_members_user on public.team_members(user_id);
create index if not exists idx_turnovers_user on public.turnovers(user_id);
create index if not exists idx_turnovers_property on public.turnovers(property_id);
create index if not exists idx_turnovers_checkout on public.turnovers(checkout_date);
create index if not exists idx_turnover_tasks_turnover on public.turnover_tasks(turnover_id);
create index if not exists idx_turnover_tasks_property on public.turnover_tasks(property_id);
create index if not exists idx_turnover_tasks_assigned on public.turnover_tasks(assigned_to);
create index if not exists idx_turnover_tasks_due on public.turnover_tasks(due_date);
create index if not exists idx_checklist_templates_user on public.checklist_templates(user_id);
create index if not exists idx_task_checklist_items_task on public.task_checklist_items(task_id);
create index if not exists idx_task_photos_task on public.task_photos(task_id);

-- ── RLS Policies ───────────────────────────────────────────────

alter table public.rental_properties enable row level security;
alter table public.team_members enable row level security;
alter table public.turnovers enable row level security;
alter table public.turnover_tasks enable row level security;
alter table public.checklist_templates enable row level security;
alter table public.checklist_template_items enable row level security;
alter table public.task_checklist_items enable row level security;
alter table public.task_photos enable row level security;

-- Rental Properties: owner only
create policy "rental_properties_owner" on public.rental_properties
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Team Members: owner only
create policy "team_members_owner" on public.team_members
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Turnovers: owner only
create policy "turnovers_owner" on public.turnovers
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Turnover Tasks: owner only
create policy "turnover_tasks_owner" on public.turnover_tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Checklist Templates: owner only
create policy "checklist_templates_owner" on public.checklist_templates
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Checklist Template Items: through template ownership
create policy "checklist_template_items_owner" on public.checklist_template_items
  for all using (
    exists (select 1 from public.checklist_templates t where t.id = template_id and t.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.checklist_templates t where t.id = template_id and t.user_id = auth.uid())
  );

-- Task Checklist Items: through task ownership
create policy "task_checklist_items_owner" on public.task_checklist_items
  for all using (
    exists (select 1 from public.turnover_tasks t where t.id = task_id and t.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.turnover_tasks t where t.id = task_id and t.user_id = auth.uid())
  );

-- Task Photos: through task ownership
create policy "task_photos_owner" on public.task_photos
  for all using (
    exists (select 1 from public.turnover_tasks t where t.id = task_id and t.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.turnover_tasks t where t.id = task_id and t.user_id = auth.uid())
  );

-- ── Updated_at trigger ─────────────────────────────────────────

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_rental_properties_updated
  before update on public.rental_properties
  for each row execute function public.set_updated_at();

create trigger trg_turnovers_updated
  before update on public.turnovers
  for each row execute function public.set_updated_at();

create trigger trg_turnover_tasks_updated
  before update on public.turnover_tasks
  for each row execute function public.set_updated_at();
