import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let anonClient: SupabaseClient | null = null;
let serviceClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getAnonClient(): SupabaseClient {
  if (anonClient) return anonClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Supabase anon credentials are not configured");
  }
  anonClient = createClient(url, key, {
    auth: { persistSession: false },
  });
  return anonClient;
}

export function getServiceClient(): SupabaseClient {
  if (serviceClient) return serviceClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase service credentials are not configured");
  }
  serviceClient = createClient(url, key, {
    auth: { persistSession: false },
  });
  return serviceClient;
}

export type ReadingRow = {
  id: string;
  question: string;
  spread: "single" | "three";
  drawn: { cardId: number; orientation: "upright" | "reversed" }[];
  ai_interpretation: string;
  created_at: string;
  view_count: number;
};
