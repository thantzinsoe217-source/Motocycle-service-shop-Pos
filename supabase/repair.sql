-- Supabase → SQL Editor → New query → paste all → Run   (schema.sql ပြီးမှ run ပါ)
-- ပြင်ဆင်ရေး (service) ဘောင်ချာ table အသစ် — ရှိပြီးသား table တွေကို မဖျက်ဘူး၊ မပြောင်းဘူး

create table if not exists repairs (
  id text primary key,
  voucher_no text not null,            -- e.g. R-20261202-001
  ts bigint not null,                  -- ဘီလ်ဖွင့်တဲ့အချိန် (ms)
  status text not null default 'open', -- open | done
  voided boolean not null default false,
  total numeric(12,2) not null default 0,
  plate text not null default '',      -- ကားနံပါတ် (ရှာဖို့)
  data jsonb not null default '{}'::jsonb  -- ဖောက်သည်၊ မော်ဒယ်၊ လိုင်းများ၊ အာမခံ၊ ငွေစာရင်း အကုန်
);
create index if not exists repairs_ts_idx on repairs (ts desc);
create index if not exists repairs_plate_idx on repairs (plate);

alter table repairs enable row level security;
drop policy if exists "mvp anon all" on repairs;
create policy "mvp anon all" on repairs for all to anon using (true) with check (true);

-- schema.sql မှာ မပါပေမယ့် App code က သုံးနေတဲ့ column ၂ ခု (ရှိပြီးသားဆိုရင် ဘာမှမဖြစ်ဘူး)
alter table products add column if not exists image_url text not null default '';
alter table sales    add column if not exists refunds jsonb not null default '[]'::jsonb;