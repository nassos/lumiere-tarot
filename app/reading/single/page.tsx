"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AiInterpretation } from "@/components/AiInterpretation";
import { CardBack } from "@/components/CardBack";
import { CardFlipper } from "@/components/CardFlipper";
import { ShareBar } from "@/components/ShareBar";
import { TarotCard, TarotCardFace } from "@/components/TarotCard";
import { drawCards, type DrawnCard } from "@/lib/draw";
import { buildShareText } from "@/lib/share-text";

type Phase = "idle" | "shuffling" | "revealing" | "result";

const SHUFFLE_MS = 1500;
const FLIP_DELAY_MS = 800; // 裏面が出てから flip するまでの間
const RESULT_DELAY_MS = 2200; // revealing 開始から result へ移るまで

export default function SingleReadingPage() {
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [flipped, setFlipped] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  function handleDraw() {
    setDrawn(null);
    setFlipped(false);
    setShareUrl(null);
    setPhase("shuffling");

    setTimeout(() => {
      const [card] = drawCards(1);
      setDrawn(card);
      setPhase("revealing");
    }, SHUFFLE_MS);
  }

  function handleReset() {
    setDrawn(null);
    setQuestion("");
    setShareUrl(null);
    setPhase("idle");
    setFlipped(false);
  }

  async function handleAiComplete(text: string) {
    if (!drawn) return;
    try {
      const resp = await fetch("/api/readings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          spread: "single",
          drawn: [
            { cardId: drawn.card.id, orientation: drawn.orientation },
          ],
          aiInterpretation: text,
        }),
      });
      if (!resp.ok) return;
      const data = (await resp.json()) as { url?: string };
      if (data.url) {
        const origin =
          typeof window !== "undefined" ? window.location.origin : "";
        setShareUrl(`${origin}${data.url}`);
      }
    } catch {
      // 保存失敗は静かに無視（ShareBar は表示されない）
    }
  }

  useEffect(() => {
    if (phase !== "revealing") return;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    timeouts.push(setTimeout(() => setFlipped(true), FLIP_DELAY_MS));
    timeouts.push(setTimeout(() => setPhase("result"), RESULT_DELAY_MS));
    return () => timeouts.forEach(clearTimeout);
  }, [phase]);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="lumiere-divider">Single Card</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">1枚引き</h1>
        <p className="text-sm text-lumiere-ink/70">
          心に浮かんだ問いを軽く心の中で唱え、カードを引いてみてください。
        </p>
      </header>

      <nav className="flex items-center gap-2 self-start rounded-full border border-lumiere-lavender-100 bg-white p-1 text-xs font-medium shadow-card">
        <span className="rounded-full bg-lumiere-button px-4 py-1.5 text-white">
          1枚引き
        </span>
        <Link
          href="/reading/three"
          className="rounded-full px-4 py-1.5 text-lumiere-ink/70 transition hover:bg-lumiere-pink-50 hover:text-lumiere-purple-700"
        >
          3枚スプレッドへ →
        </Link>
      </nav>

      {phase === "idle" && (
        <section className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
          <label className="flex flex-col gap-2 text-sm text-lumiere-ink/85">
            <span>気になっていることを、ひとことで（任意）</span>
            <input
              type="text"
              name="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例: 今のあの人との関係、どう向き合えば…"
              maxLength={140}
              autoComplete="off"
              className="rounded-xl border border-lumiere-lavender-100 bg-lumiere-pink-50 px-4 py-3 text-lumiere-ink placeholder:text-lumiere-mute focus:border-lumiere-purple-400 focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lumiere-purple-400 focus-visible:ring-offset-2"
            />
          </label>
          <button
            type="button"
            onClick={handleDraw}
            className="rounded-full bg-lumiere-button px-8 py-3 font-medium text-white shadow-glow transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lumiere-purple-400 focus-visible:ring-offset-2"
          >
            <span aria-hidden>✦ </span>カードを引く<span aria-hidden> ✦</span>
          </button>
        </section>
      )}

      {phase === "shuffling" && <ShufflingStage />}

      {phase === "revealing" && drawn && (
        <RevealingStage drawn={drawn} flipped={flipped} />
      )}

      {phase === "result" && drawn && (
        <section className="flex flex-col gap-6">
          {question && (
            <div className="flex flex-col gap-1.5 rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-4 text-sm text-lumiere-ink/85 shadow-card">
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-lumiere-rose-500">
                あなたの問い
              </span>
              <p className="leading-relaxed">{question}</p>
            </div>
          )}
          <div id="result-block" className="flex flex-col gap-6">
            <div className="lumiere-anim-heart">
              <TarotCard drawn={drawn} imageSize="lg" />
            </div>
            <AiInterpretation
              spread="single"
              question={question}
              drawn={[
                { cardId: drawn.card.id, orientation: drawn.orientation },
              ]}
              onComplete={handleAiComplete}
            />
          </div>
          {shareUrl && (
            <ShareBar
              shareUrl={shareUrl}
              shareText={buildShareText({
                spread: "single",
                question,
                drawn: [
                  { cardId: drawn.card.id, orientation: drawn.orientation },
                ],
                shareUrl,
              })}
              resultElementId="result-block"
            />
          )}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDraw}
              className="rounded-full border border-lumiere-purple-300 bg-white px-6 py-2 text-sm font-medium text-lumiere-purple-700 transition hover:bg-lumiere-lavender-50"
            >
              もう一度引く
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-lumiere-lavender-100 bg-white px-6 py-2 text-sm font-medium text-lumiere-mute transition hover:bg-lumiere-pink-50"
            >
              最初に戻る
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

function ShufflingStage() {
  return (
    <section className="flex flex-col items-center gap-6 py-10">
      <div className="relative flex h-60 w-60 items-center justify-center">
        <div className="absolute inset-6 rounded-full bg-lumiere-rose-300/30 blur-3xl" />
        <div className="absolute inset-10 rounded-full border border-lumiere-rose-300/40 lumiere-anim-pulse-ring" />
        <div className="absolute lumiere-anim-shuffle-a">
          <CardBack />
        </div>
        <div className="absolute lumiere-anim-shuffle-b">
          <CardBack />
        </div>
        <div className="absolute lumiere-anim-shuffle-c">
          <CardBack />
        </div>
      </div>
      <p
        aria-live="polite"
        className="text-sm tracking-widest text-lumiere-rose-500"
      >
        <span aria-hidden>✦ </span>シャッフル中…<span aria-hidden> ✦</span>
      </p>
    </section>
  );
}

function RevealingStage({
  drawn,
  flipped,
}: {
  drawn: DrawnCard;
  flipped: boolean;
}) {
  return (
    <section className="flex flex-col items-center gap-6 py-10">
      <div className="relative flex items-center justify-center">
        <div
          className={`absolute inset-0 rounded-full bg-lumiere-rose-300/60 blur-3xl ${
            flipped ? "lumiere-anim-glow" : "opacity-0"
          }`}
        />
        <Sparkles active={flipped} />
        <div className="lumiere-anim-card-land">
          <CardFlipper
            size="lg"
            flipped={flipped}
            front={
              <TarotCardFace
                card={drawn.card}
                reversed={drawn.orientation === "reversed"}
                size="fill"
              />
            }
            back={<CardBack size="fill" />}
          />
        </div>
      </div>
      <p
        aria-live="polite"
        className="text-sm tracking-widest text-lumiere-rose-500"
      >
        {flipped ? "カードが選ばれました" : "カードを置いています…"}
      </p>
    </section>
  );
}

function Sparkles({ active }: { active: boolean }) {
  if (!active) return null;
  const positions = [
    { className: "-top-2 -left-6 text-2xl text-lumiere-gold", delay: "0.05s" },
    { className: "-top-3 right-0 text-xl text-lumiere-rose-500", delay: "0.25s" },
    { className: "top-1/2 -left-10 text-lg text-lumiere-purple-400", delay: "0.45s" },
    { className: "top-1/3 -right-10 text-base text-lumiere-gold", delay: "0.6s" },
    { className: "-bottom-2 left-2 text-xl text-lumiere-rose-400", delay: "0.35s" },
    { className: "-bottom-3 -right-3 text-2xl text-lumiere-gold", delay: "0.15s" },
  ] as const;

  return (
    <>
      {positions.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className={`absolute lumiere-anim-sparkle ${p.className}`}
          style={{ animationDelay: p.delay }}
        >
          ✦
        </span>
      ))}
    </>
  );
}
