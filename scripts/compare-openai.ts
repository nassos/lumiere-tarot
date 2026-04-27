/* eslint-disable no-console */
import OpenAI from "openai";
import { buildOpenAIRequest, PROMPT_VERSION, type DrawnCardInput } from "@/lib/prompt";

type Sample = {
  label: string;
  spread: "single" | "three";
  question: string;
  drawn: DrawnCardInput[];
};

const SAMPLES: Sample[] = [
  {
    label: "1枚引き / 恋愛",
    spread: "single",
    question: "最近気になっているあの人との距離感、どう向き合えばいい？",
    drawn: [{ cardId: 2, orientation: "reversed" }],
  },
  {
    label: "3枚スプレッド / 仕事",
    spread: "three",
    question: "半年後、今の仕事のキャリアはどう変わっていく？",
    drawn: [
      { cardId: 4, orientation: "upright" },
      { cardId: 16, orientation: "reversed" },
      { cardId: 21, orientation: "upright" },
    ],
  },
];

const MODELS: { id: string; label: string }[] = [
  { id: "gpt-5.4-mini", label: "gpt-5.4-mini" },
  { id: "gpt-5.4", label: "gpt-5.4" },
];

async function runOne(client: OpenAI, modelId: string, sample: Sample) {
  const { messages } = buildOpenAIRequest({
    question: sample.question,
    drawn: sample.drawn,
    spread: sample.spread,
  });

  const start = Date.now();
  const response = await client.chat.completions.create({
    model: modelId,
    max_completion_tokens: 800,
    messages,
  });
  const elapsed = Date.now() - start;

  const text = response.choices[0]?.message?.content ?? "";
  const usage = response.usage;
  return { text, usage, elapsed };
}

function fmtUsage(
  usage: OpenAI.Completions.CompletionUsage | undefined,
  elapsed: number,
): string {
  if (!usage) return `[no usage | ${elapsed}ms]`;
  const cached = usage.prompt_tokens_details?.cached_tokens ?? 0;
  const fresh = (usage.prompt_tokens ?? 0) - cached;
  return `[in_fresh:${fresh} +cached:${cached} =total_in:${usage.prompt_tokens} | out:${usage.completion_tokens ?? 0} | ${elapsed}ms]`;
}

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error("OPENAI_API_KEY is not set. Aborting.");
    process.exit(1);
  }

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    ...(process.env.OPENAI_BASE_URL ? { baseURL: process.env.OPENAI_BASE_URL } : {}),
  });
  console.log(`prompt version: ${PROMPT_VERSION}\n`);

  for (const sample of SAMPLES) {
    console.log("=".repeat(78));
    console.log(`SAMPLE: ${sample.label}`);
    console.log(`question: ${sample.question}`);
    console.log("=".repeat(78));

    for (const model of MODELS) {
      for (let i = 1; i <= 2; i += 1) {
        const r = await runOne(client, model.id, sample);
        console.log(`\n--- ${model.label} (run ${i}) ${fmtUsage(r.usage, r.elapsed)} ---`);
        console.log(r.text.trim());
      }
    }
    console.log("");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
