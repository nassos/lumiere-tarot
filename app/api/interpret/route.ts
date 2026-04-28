import OpenAI from "openai";
import { NextResponse, type NextRequest } from "next/server";
import { buildOpenAIRequest, type DrawnCardInput } from "@/lib/prompt";
import { ALL_CARDS } from "@/lib/cards";
import {
  getClientIp,
  getDailyCount,
  getLimit,
  hashIp,
  recordAttempt,
} from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL_ID = process.env.LUMIERE_INTERPRET_MODEL ?? "gpt-5.4-mini";
const BASE_URL = process.env.OPENAI_BASE_URL;

const MAX_OUTPUT_TOKENS = 800;
const MAX_QUESTION_LEN = 200;
const VALID_ORIENTATIONS = new Set(["upright", "reversed"]);
const ATTEMPTS_TABLE = "interpret_attempts";

type ParsedBody = {
  question: string;
  spread: "single" | "three";
  drawn: DrawnCardInput[];
};

function parseBody(body: unknown): ParsedBody | { error: string } {
  if (!body || typeof body !== "object") return { error: "invalid body" };
  const b = body as Record<string, unknown>;
  const question = typeof b.question === "string" ? b.question : "";
  if (question.length > MAX_QUESTION_LEN) {
    return { error: `question too long (max ${MAX_QUESTION_LEN} chars)` };
  }

  const spread = b.spread === "three" ? "three" : "single";
  const expected = spread === "three" ? 3 : 1;

  if (!Array.isArray(b.drawn) || b.drawn.length !== expected) {
    return { error: `drawn must be an array of ${expected} card(s)` };
  }

  const drawn: DrawnCardInput[] = [];
  for (const raw of b.drawn) {
    if (!raw || typeof raw !== "object") return { error: "invalid drawn entry" };
    const r = raw as Record<string, unknown>;
    const cardId = typeof r.cardId === "number" ? r.cardId : Number(r.cardId);
    if (!Number.isInteger(cardId) || !ALL_CARDS.some((c) => c.id === cardId)) {
      return { error: `unknown cardId: ${r.cardId}` };
    }
    const orientation = String(r.orientation);
    if (!VALID_ORIENTATIONS.has(orientation)) {
      return { error: `invalid orientation: ${r.orientation}` };
    }
    drawn.push({
      cardId,
      orientation: orientation as DrawnCardInput["orientation"],
    });
  }

  return { question, spread, drawn };
}

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "server is not configured" },
      { status: 503 },
    );
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const parsed = parseBody(json);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const ipHash = hashIp(getClientIp(req));
  const limit = getLimit("LUMIERE_INTERPRET_RATE_LIMIT", 15);
  const used = await getDailyCount(ATTEMPTS_TABLE, ipHash);
  if (used >= limit) {
    return NextResponse.json(
      { error: "rate limit exceeded" },
      { status: 429 },
    );
  }

  // 試行を記録（fire-and-forget でもよいが、後続レート制限の正確性のため await）
  await recordAttempt(ATTEMPTS_TABLE, {
    ip_hash: ipHash,
    spread: parsed.spread,
  });

  const { messages } = buildOpenAIRequest(parsed);
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    ...(BASE_URL ? { baseURL: BASE_URL } : {}),
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const stream = await client.chat.completions.create({
          model: MODEL_ID,
          max_completion_tokens: MAX_OUTPUT_TOKENS,
          messages,
          stream: true,
        });

        for await (const chunk of stream) {
          const delta = chunk.choices[0]?.delta?.content;
          if (delta) controller.enqueue(encoder.encode(delta));
        }
        controller.close();
      } catch (err) {
        const message =
          err instanceof OpenAI.APIError
            ? `[error] ${err.status ?? "?"}: ${err.message}`
            : "[error] interpretation failed";
        controller.enqueue(encoder.encode(`\n\n${message}\n`));
        controller.close();
      }
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Lumiere-Model": MODEL_ID,
    },
  });
}
