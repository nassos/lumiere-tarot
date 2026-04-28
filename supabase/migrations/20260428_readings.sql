-- バイラル装置: 結果保存テーブル
-- 適用方法:
--   1. Supabase ダッシュボードの SQL エディタで本ファイルの内容を貼り付け実行
--   2. 適用後、anon と service_role に必要なポリシーが効いているか「Authentication > Policies」で確認
--   3. .env.local に NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY を設定

create table if not exists public.readings (
  id text primary key,
  question text not null,
  spread text not null check (spread in ('single', 'three')),
  drawn jsonb not null,
  ai_interpretation text not null,
  created_at timestamptz not null default now(),
  view_count integer not null default 0,
  ip_hash text,
  user_agent text
);

create index if not exists readings_created_at_idx
  on public.readings (created_at desc);

create index if not exists readings_ip_hash_created_idx
  on public.readings (ip_hash, created_at desc);

alter table public.readings enable row level security;

-- 公開直後は anonymous insert/select を許可
-- view_count の UPDATE と DELETE は service_role のみ（ポリシー未定義 = anon は不可）
drop policy if exists readings_anon_insert on public.readings;
create policy readings_anon_insert
  on public.readings
  for insert
  to anon
  with check (true);

drop policy if exists readings_anon_select on public.readings;
create policy readings_anon_select
  on public.readings
  for select
  to anon
  using (true);

-- authenticated ユーザーが将来入った場合も anon と同じ権限で動かす
drop policy if exists readings_auth_insert on public.readings;
create policy readings_auth_insert
  on public.readings
  for insert
  to authenticated
  with check (true);

drop policy if exists readings_auth_select on public.readings;
create policy readings_auth_select
  on public.readings
  for select
  to authenticated
  using (true);
