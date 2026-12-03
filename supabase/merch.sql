-- Tutor Wear orders. Run once in the Supabase SQL editor.
create table if not exists public.merch_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item text not null,
  colour text not null,
  fit text not null,
  size text not null,
  qty int not null default 1 check (qty between 1 and 10),
  total int not null,
  phone text not null,
  address text not null,
  status text not null default 'requested',
  created_at timestamptz not null default now()
);
alter table public.merch_orders enable row level security;
create policy "merch own read" on public.merch_orders for select to authenticated using (user_id = auth.uid() or is_staff());
create policy "merch own insert" on public.merch_orders for insert to authenticated with check (user_id = auth.uid());
create policy "merch staff update" on public.merch_orders for update to authenticated using (is_staff()) with check (is_staff());

-- Owners can see who has paid. Status goes: requested -> paid -> delivered (or cancelled).
-- Merch money is tracked on its own (separate from tutoring payments).
