import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import { getServiceClient, isSupabaseConfigured } from "@/lib/db";

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real;
  return "unknown";
}

export function hashIp(ip: string): string {
  const pepper = process.env.RATE_LIMIT_PEPPER ?? "lumiere-default-pepper";
  return createHash("sha256").update(`${pepper}:${ip}`).digest("hex");
}

function startOfTodayIso(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export async function getDailyCount(
  table: string,
  ipHash: string,
): Promise<number> {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return 0;
  }
  try {
    const supabase = getServiceClient();
    const { count, error } = await supabase
      .from(table)
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", startOfTodayIso());
    if (error) {
      console.error(`rate limit count failed (${table}):`, error.message);
      return 0;
    }
    return count ?? 0;
  } catch (err) {
    console.error(`rate limit count threw (${table}):`, err);
    return 0;
  }
}

export async function recordAttempt(
  table: string,
  payload: Record<string, unknown>,
): Promise<void> {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return;
  }
  try {
    const supabase = getServiceClient();
    const { error } = await supabase.from(table).insert(payload);
    if (error) {
      console.error(`record attempt failed (${table}):`, error.message);
    }
  } catch (err) {
    console.error(`record attempt threw (${table}):`, err);
  }
}

export function getLimit(envKey: string, fallback: number): number {
  const raw = process.env[envKey];
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}
