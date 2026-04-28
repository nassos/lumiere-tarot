"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AiInterpretation } from "@/components/AiInterpretation";
import { CardBack } from "@/components/CardBack";
import { CardFlipper } from "@/components/CardFlipper";
import { ShareBar } from "@/components/ShareBar";
import { TarotCard, TarotCardFace } from "@/components/TarotCard";
import { drawCards, THREE_CARD_POSITIONS, type DrawnCard } from "@/lib/draw";
import { buildShareText } from "@/lib/share-text";

type Phase = "idle" | "shuffling" | "revealing" | "result";

const SHUFFLE_MS = 1500;
// 各カードがめくれる時刻（revealing 開始からの経過 ms）
const FLIP_AT = [900, 2100, 3300] as const;
const RESULT_AT = 4700;
const LABELS = ["過去", "現在", "未来"] as const;

export default function ThreeCardReadingPage() {
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[] | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [flipped, setFlipped] = useState<boolean[]>([false, false, false]);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  function handleDraw() {
    setDrawn(null);
    setFlipped([false, false, false]);
    setShareUrl(null);
    setPhase("shuffling");

    setTimeout(() => {
      setDrawn(drawCards(3));
      setPhase("revealing");
    }, SHUFFLE_MS);
  }

  function handleReset() {
    setDrawn(null);
    setQuestion("");
    setShareUrl(null);
    setPhase("idle");
    setFlipped([false, false, false]);
  }

  async function handleAiComplete(text: string) {
    if (!drawn) return;
    try {
      const resp = await fetch("/api/readings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          spread: "three",
          drawn: drawn.map((d) => ({
            cardId: d.card.id,
            orientation: d.orientation,
          })),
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
      // 保存失敗は静かに無視
    }
  }

  useEffect(() => {
    if (phase !== "revealing") return;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    FLIP_AT.forEach((at, idx) => {
      timeouts.push(
        setTimeout(() => {
          setFlipped((prev) => {
            const next = [...prev];
            next[idx] = true;
            return next;
          });
        }, at),
      );
    });
    timeouts.push(setTimeout(() => setPhase("result"), RESULT_AT));
    return () => timeouts.forEach(clearTimeout);
  }, [phase]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="lumiere-divider">Past · Present · Future</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">3枚スプレッド</h1>
        <p className="text-sm text-lumiere-ink/70">
          過去・現在・未来の3つの視点から、いま向き合っているテーマを読み解きます。
        </p>
      </header>

      <nav className="flex items-center gap-2 self-start rounded-full border border-lumiere-lavender-100 bg-white p-1 text-xs font-medium shadow-card">
        <Link
          href="/reading/single"
          className="rounded-full px-4 py-1.5 text-lumiere-ink/70 transition hover:bg-lumiere-pink-50 hover:text-lumiere-purple-700"
        >
          ← 1枚引きへ
        </Link>
        <span className="rounded-full bg-lumiere-button px-4 py-1.5 text-white">
          3枚スプレッド
        </span>
      </nav>

      {phase === "idle" && (
        <section className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
          <label className="flex flex-col gap-2 text-sm text-lumiere-ink/85">
            <span>テーマを、ひとことで（任意）</span>
            <input
              type="text"
              name="theme"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例: 半年後の二人の関係について…"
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
            <span aria-hidden>✦ </span>3枚を引く<span aria-hidden> ✦</span>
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
                あなたのテーマ
              </span>
              <p className="leading-relaxed">{question}</p>
            </div>
          )}
          <div id="result-block" className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-3">
              {drawn.map((d, i) => {
                const pos = THREE_CARD_POSITIONS[i];
                return (
                  <div
                    key={`${pos.key}-${d.card.id}-${d.orientation}`}
                    className="lumiere-anim-heart"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  >
                    <TarotCard
                      drawn={d}
                      positionLabel={pos.labelJa}
                      positionDescription={pos.description}
                    />
                  </div>
                );
              })}
            </div>
            <AiInterpretation
              spread="three"
              question={question}
              drawn={drawn.map((d) => ({
                cardId: d.card.id,
                orientation: d.orientation,
              }))}
              onComplete={handleAiComplete}
            />
          </div>
          {shareUrl && (
            <ShareBar
              shareUrl={shareUrl}
              shareText={buildShareText({
                spread: "three",
                question,
                drawn: drawn.map((d) => ({
                  cardId: d.card.id,
                  orientation: d.orientation,
                })),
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
  drawn: DrawnCard[];
  flipped: boolean[];
}) {
  return (
    <section className="flex flex-col items-center gap-8 py-10">
      <div className="grid w-full max-w-3xl grid-cols-3 place-items-center gap-3 px-2 md:gap-8">
        {drawn.map((d, i) => (
          <div key={i} className="relative flex flex-col items-center gap-3">
            <div
              className={`absolute inset-x-0 top-0 mx-auto h-44 w-32 rounded-full bg-lumiere-rose-300/60 blur-3xl ${
                flipped[i] ? "lumiere-anim-glow" : "opacity-0"
              }`}
            />
            <div
              className="lumiere-anim-card-land"
              style={{ animationDelay: `${i * 200}ms` }}
            >
              <CardFlipper
                size="md"
                flipped={flipped[i]}
                front={
                  <TarotCardFace
                    card={d.card}
                    reversed={d.orientation === "reversed"}
                    size="fill"
                  />
                }
                back={<CardBack size="fill" />}
              />
            </div>
            <span
              className={`text-[11px] uppercase tracking-widest transition duration-500 ${
                flipped[i]
                  ? "text-lumiere-rose-500 opacity-100"
                  : "text-lumiere-mute opacity-50"
              }`}
            >
              {LABELS[i]}
            </span>
          </div>
        ))}
      </div>
      <p
        aria-live="polite"
        className="text-sm tracking-widest text-lumiere-rose-500"
      >
        {flipped[2]
          ? "3枚すべて開きました"
          : flipped[0] || flipped[1]
            ? "次のカードを開きます…"
            : "カードを並べました。一枚ずつ開きます…"}
      </p>
    </section>
  );
}
