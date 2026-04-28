-- /api/interpret のコスト爆発防止用レート制限テーブル
-- 適用方法は readings と同じ（Supabase ダッシュボード SQL Editor で実行）

create table if not exists public.interpret_attempts (
  id bigserial primary key,
  ip_hash text not null,
  spread text,
  created_at timestamptz not null default now()
);

create index if not exists interpret_attempts_ip_created_idx
  on public.interpret_attempts (ip_hash, created_at desc);

alter table public.interpret_attempts enable row level security;

-- ポリシーは作成しない = anon ロールからは一切アクセスできない（service_role のみ）
