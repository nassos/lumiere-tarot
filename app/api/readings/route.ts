import { NextResponse, type NextRequest } from "next/server";
import { ALL_CARDS, type Orientation } from "@/lib/cards";
import { generateShortId } from "@/lib/short-id";
import { getServiceClient, isSupabaseConfigured } from "@/lib/db";
import {
  getClientIp,
  getDailyCount,
  getLimit,
  hashIp,
} from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_QUESTION_LEN = 200;
const MAX_INTERPRETATION_LEN = 6000;
const VALID_ORIENTATIONS = new Set<Orientation>(["upright", "reversed"]);
const VALID_CARD_IDS = new Set(ALL_CARDS.map((c) => c.id));
const READINGS_TABLE = "readings";

type DrawnInput = { cardId: number; orientation: Orientation };

type ParsedBody = {
  question: string;
  spread: "single" | "three";
  drawn: DrawnInput[];
  aiInterpretation: string;
};

function parseBody(raw: unknown): ParsedBody | { error: string } {
  if (!raw || typeof raw !== "object") return { error: "invalid body" };
  const b = raw as Record<string, unknown>;

  const question = typeof b.question === "string" ? b.question.trim() : "";
  if (question.length > MAX_QUESTION_LEN) {
    return { error: `question too long (max ${MAX_QUESTION_LEN} chars)` };
  }

  const spread = b.spread === "three" ? "three" : "single";
  const expected = spread === "three" ? 3 : 1;
  if (!Array.isArray(b.drawn) || b.drawn.length !== expected) {
    return { error: `drawn must be an array of ${expected} card(s)` };
  }

  const drawn: DrawnInput[] = [];
  for (const item of b.drawn) {
    if (!item || typeof item !== "object") {
      return { error: "invalid drawn entry" };
    }
    const r = item as Record<string, unknown>;
    const cardId =
      typeof r.cardId === "number" ? r.cardId : Number(r.cardId);
    if (!Number.isInteger(cardId) || !VALID_CARD_IDS.has(cardId)) {
      return { error: `unknown cardId: ${r.cardId}` };
    }
    const orientation = String(r.orientation) as Orientation;
    if (!VALID_ORIENTATIONS.has(orientation)) {
      return { error: `invalid orientation: ${r.orientation}` };
    }
    drawn.push({ cardId, orientation });
  }

  const aiInterpretation =
    typeof b.aiInterpretation === "string"
      ? b.aiInterpretation.trim()
      : "";
  if (!aiInterpretation) {
    return { error: "aiInterpretation is required" };
  }
  if (aiInterpretation.length > MAX_INTERPRETATION_LEN) {
    return {
      error: `aiInterpretation too long (max ${MAX_INTERPRETATION_LEN} chars)`,
    };
  }

  return { question, spread, drawn, aiInterpretation };
}

export async function POST(req: NextRequest) {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "server is not configured" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const parsed = parseBody(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const ipHash = hashIp(getClientIp(req));
  const limit = getLimit("LUMIERE_READINGS_RATE_LIMIT", 15);
  const used = await getDailyCount(READINGS_TABLE, ipHash);
  if (used >= limit) {
    return NextResponse.json(
      { error: "rate limit exceeded" },
      { status: 429 },
    );
  }

  const userAgent = req.headers.get("user-agent")?.slice(0, 500) ?? null;

  const supabase = getServiceClient();

  // shortId はユニーク制約あり。まれな衝突に備えて 3 回までリトライ
  for (let attempt = 0; attempt < 3; attempt++) {
    const id = generateShortId();
    const { error } = await supabase.from("readings").insert({
      id,
      question: parsed.question,
      spread: parsed.spread,
      drawn: parsed.drawn,
      ai_interpretation: parsed.aiInterpretation,
      ip_hash: ipHash,
      user_agent: userAgent,
    });
    if (!error) {
      return NextResponse.json({ id, url: `/r/${id}` });
    }
    // 23505 = unique_violation
    if ((error as { code?: string }).code !== "23505") {
      console.error("readings insert failed:", error.message);
      return NextResponse.json(
        { error: "failed to save reading" },
        { status: 500 },
      );
    }
  }

  return NextResponse.json(
    { error: "failed to generate unique id" },
    { status: 500 },
  );
}
