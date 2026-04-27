/* eslint-disable no-console */
import Anthropic from "@anthropic-ai/sdk";
import { buildAnthropicRequest, PROMPT_VERSION, type DrawnCardInput } from "@/lib/prompt";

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

const MODELS: { id: "claude-haiku-4-5" | "claude-sonnet-4-6"; label: string }[] = [
  { id: "claude-haiku-4-5", label: "Haiku 4.5" },
  { id: "claude-sonnet-4-6", label: "Sonnet 4.6" },
];

async function runOne(
  client: Anthropic,
  model: (typeof MODELS)[number],
  sample: Sample,
  iteration: number,
) {
  const { system, messages } = buildAnthropicRequest({
    question: sample.question,
    drawn: sample.drawn,
    spread: sample.spread,
  });

  const start = Date.now();
  const response = await client.messages.create({
    model: model.id,
    max_tokens: 800,
    system,
    messages,
  });
  const elapsed = Date.now() - start;

  const text = response.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");

  const usage = response.usage;
  return { text, usage, elapsed, iteration };
}

function fmtUsage(usage: Anthropic.Usage, elapsed: number): string {
  const total =
    usage.input_tokens +
    (usage.cache_read_input_tokens ?? 0) +
    (usage.cache_creation_input_tokens ?? 0);
  return `[in:${usage.input_tokens} +cache_write:${usage.cache_creation_input_tokens ?? 0} +cache_read:${usage.cache_read_input_tokens ?? 0} =total_in:${total} | out:${usage.output_tokens} | ${elapsed}ms]`;
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is not set. Aborting.");
    process.exit(1);
  }

  const client = new Anthropic();
  console.log(`prompt version: ${PROMPT_VERSION}\n`);

  for (const sample of SAMPLES) {
    console.log("=".repeat(78));
    console.log(`SAMPLE: ${sample.label}`);
    console.log(`question: ${sample.question}`);
    console.log("=".repeat(78));

    for (const model of MODELS) {
      for (let i = 1; i <= 2; i += 1) {
        const r = await runOne(client, model, sample, i);
        console.log(
          `\n--- ${model.label} (run ${i}) ${fmtUsage(r.usage, r.elapsed)} ---`,
        );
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
