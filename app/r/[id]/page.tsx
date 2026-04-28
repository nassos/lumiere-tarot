import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_CARDS, type Orientation } from "@/lib/cards";
import { TarotCard } from "@/components/TarotCard";
import { ShareBar } from "@/components/ShareBar";
import {
  getAnonClient,
  getServiceClient,
  isSupabaseConfigured,
  type ReadingRow,
} from "@/lib/db";
import { isValidShortId } from "@/lib/short-id";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type Params = { id: string };

async function getReading(id: string): Promise<ReadingRow | null> {
  if (!isValidShortId(id) || !isSupabaseConfigured()) return null;
  try {
    const { data, error } = await getAnonClient()
      .from("readings")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) {
      console.error("reading fetch failed:", error.message);
      return null;
    }
    return (data as ReadingRow | null) ?? null;
  } catch (err) {
    console.error("reading fetch threw:", err);
    return null;
  }
}

async function incrementViewCount(id: string): Promise<void> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  try {
    const supabase = getServiceClient();
    const { data } = await supabase
      .from("readings")
      .select("view_count")
      .eq("id", id)
      .maybeSingle();
    const current = (data as { view_count?: number } | null)?.view_count ?? 0;
    await supabase
      .from("readings")
      .update({ view_count: current + 1 })
      .eq("id", id);
  } catch (err) {
    console.error("view_count increment failed:", err);
  }
}

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumiere-tarot.vercel.app";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const reading = await getReading(id);
  const base = siteUrl();
  if (!reading) {
    return {
      title: "結果が見つかりません - Lumière Tarot",
      alternates: { canonical: `${base}/r/${id}` },
    };
  }
  const card = ALL_CARDS.find((c) => c.id === reading.drawn[0]?.cardId);
  const title = card
    ? `${card.nameJa} の解釈 - Lumière Tarot`
    : `タロットの結果 - Lumière Tarot`;
  const description = reading.question
    ? `「${reading.question}」へのタロットの答え。`
    : "Lumière Tarot で引いたタロットの結果と、AI による個別解釈。";
  return {
    title,
    description,
    alternates: { canonical: `${base}/r/${id}` },
    openGraph: {
      title,
      description,
      url: `${base}/r/${id}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const POSITION_LABEL: Record<number, string> = {
  0: "過去",
  1: "現在",
  2: "未来",
};

function orientationLabel(o: Orientation): string {
  return o === "reversed" ? "（逆位置）" : "（正位置）";
}

export default async function ResultSharePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const reading = await getReading(id);
  if (!reading) notFound();

  // fire-and-forget
  void incrementViewCount(id);

  const drawnCards = reading.drawn.map((d) => {
    const card = ALL_CARDS.find((c) => c.id === d.cardId);
    return { card, orientation: d.orientation };
  });

  const shareUrl = `${siteUrl()}/r/${id}`;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="lumiere-divider">Shared Reading</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">
          {reading.spread === "three" ? "3枚スプレッドの結果" : "1枚引きの結果"}
        </h1>
        <p className="text-sm text-lumiere-ink/70">
          Lumière Tarot で引かれた、ある瞬間のタロット。
        </p>
      </header>

      {reading.question && (
        <div className="flex flex-col gap-1.5 rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-4 text-sm text-lumiere-ink/85 shadow-card">
          <span className="text-[0.7rem] uppercase tracking-[0.22em] text-lumiere-rose-500">
            {reading.spread === "three" ? "テーマ" : "問い"}
          </span>
          <p className="leading-relaxed">{reading.question}</p>
        </div>
      )}

      <section
        id="result-block"
        className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-6 shadow-card"
      >
        {reading.spread === "single" && drawnCards[0]?.card && (
          <div className="flex justify-center">
            <TarotCard
              drawn={{
                card: drawnCards[0].card,
                orientation: drawnCards[0].orientation,
              }}
              imageSize="lg"
            />
          </div>
        )}

        {reading.spread === "three" && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {drawnCards.map((d, i) =>
              d.card ? (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-xs uppercase tracking-[0.22em] text-lumiere-rose-500">
                    {POSITION_LABEL[i] ?? ""}
                  </span>
                  <TarotCard
                    drawn={{ card: d.card, orientation: d.orientation }}
                    imageSize="md"
                  />
                </div>
              ) : null,
            )}
          </div>
        )}

        <article className="flex flex-col gap-3">
          <h2 className="text-[0.7rem] uppercase tracking-[0.22em] text-lumiere-rose-500">
            AI による個別解釈
          </h2>
          {reading.spread === "three" ? (
            <ThreeBody text={reading.ai_interpretation} />
          ) : (
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-lumiere-ink/85">
              {reading.ai_interpretation}
            </p>
          )}
        </article>

        <ShareBar
          shareUrl={shareUrl}
          shareText={defaultShareText(reading, drawnCards, shareUrl)}
          resultElementId="result-block"
        />
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/reading/single"
          className="rounded-full bg-lumiere-button px-6 py-2 text-sm font-medium text-white shadow-glow transition hover:opacity-95"
        >
          自分も占ってみる
        </Link>
        <Link
          href="/"
          className="rounded-full border border-lumiere-lavender-100 bg-white px-6 py-2 text-sm font-medium text-lumiere-mute transition hover:bg-lumiere-pink-50"
        >
          トップへ
        </Link>
      </div>

      <p className="text-xs text-lumiere-mute">
        引かれた日時:{" "}
        {new Date(reading.created_at).toLocaleString("ja-JP", {
          dateStyle: "long",
          timeStyle: "short",
        })}
      </p>
    </div>
  );
}

function defaultShareText(
  reading: ReadingRow,
  drawnCards: { card?: { nameJa: string }; orientation: Orientation }[],
  url: string,
): string {
  const labels = drawnCards.map((d) =>
    d.card ? `${d.card.nameJa}${orientationLabel(d.orientation)}` : "?",
  );
  const cardPart =
    reading.spread === "three"
      ? `→ 過去: ${labels[0]} / 現在: ${labels[1]} / 未来: ${labels[2]}`
      : `→ ${labels[0]}`;
  const lines = ["🌙 Lumière Tarot で占ってみました"];
  if (reading.question) lines.push("", `「${reading.question}」`);
  lines.push(cardPart, "", "あなたも引いてみる？", url, "", "#LumiereTarot");
  return lines.join("\n");
}

function ThreeBody({ text }: { text: string }) {
  const parts = text.split(/\n##\s+/);
  const intro = parts[0]?.replace(/^##\s+/, "").trim();
  const sections = parts.slice(1).map((chunk) => {
    const newlineIdx = chunk.indexOf("\n");
    if (newlineIdx === -1) return { heading: chunk.trim(), body: "" };
    return {
      heading: chunk.slice(0, newlineIdx).trim(),
      body: chunk.slice(newlineIdx + 1).trim(),
    };
  });
  return (
    <div className="flex flex-col gap-4 text-sm leading-relaxed text-lumiere-ink/85">
      {intro && !intro.startsWith("##") && (
        <p className="whitespace-pre-wrap">{intro}</p>
      )}
      {sections.map((s, i) => (
        <section key={`${i}-${s.heading}`} className="flex flex-col gap-1.5">
          <h3 className="font-serif text-base text-lumiere-purple-700">
            {s.heading}
          </h3>
          <p className="whitespace-pre-wrap">{s.body}</p>
        </section>
      ))}
    </div>
  );
}
