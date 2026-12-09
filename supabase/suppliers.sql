-- Supabase → SQL Editor → New query → paste all → Run   (schema.sql ပြီးမှ run ပါ)
-- Supplier (ရောင်းချသူ) table အသစ် — ရှိပြီးသား table တွေကို မထိဘူး
create table if not exists suppliers (
  id text primary key,
  name text not null,
  phone text not null default '',
  email text not null default '',
  address text not null default '',
  city text not null default '',
  note text not null default ''
);
alter table suppliers enable row level security;
drop policy if exists "mvp anon all" on suppliers;
create policy "mvp anon all" on suppliers for all to anon using (true) with check (true);