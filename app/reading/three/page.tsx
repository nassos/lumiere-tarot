"use client";

import Link from "next/link";
import { useState } from "react";
import { CardBack } from "@/components/CardBack";
import { TarotCard, TarotCardFace } from "@/components/TarotCard";
import { drawCards, THREE_CARD_POSITIONS, type DrawnCard } from "@/lib/draw";

type Phase = "idle" | "shuffling" | "revealing" | "result";

const SHUFFLE_MS = 1500;
const REVEAL_MS = 1700;

export default function ThreeCardReadingPage() {
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[] | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  function handleDraw() {
    setDrawn(null);
    setPhase("shuffling");

    setTimeout(() => {
      setDrawn(drawCards(3));
      setPhase("revealing");

      setTimeout(() => {
        setPhase("result");
      }, REVEAL_MS);
    }, SHUFFLE_MS);
  }

  function handleReset() {
    setDrawn(null);
    setQuestion("");
    setPhase("idle");
  }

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
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例: 半年後の二人の関係について"
              maxLength={140}
              className="rounded-xl border border-lumiere-lavender-100 bg-lumiere-pink-50 px-4 py-3 text-lumiere-ink placeholder:text-lumiere-mute focus:border-lumiere-purple-400 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleDraw}
            className="rounded-full bg-lumiere-button px-8 py-3 font-medium text-white shadow-glow transition hover:opacity-95"
          >
            ✦ 3枚を引く ✦
          </button>
        </section>
      )}

      {phase === "shuffling" && <ShufflingStage />}

      {phase === "revealing" && drawn && <RevealingStage drawn={drawn} />}

      {phase === "result" && drawn && (
        <section className="flex flex-col gap-6">
          {question && (
            <div className="rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-4 text-sm text-lumiere-ink/85 shadow-card">
              <span className="mr-2 text-xs uppercase tracking-widest text-lumiere-rose-500">
                あなたのテーマ
              </span>
              {question}
            </div>
          )}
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
      <p className="text-sm tracking-widest text-lumiere-rose-500">
        ✦ シャッフル中… ✦
      </p>
    </section>
  );
}

function RevealingStage({ drawn }: { drawn: DrawnCard[] }) {
  const labels = ["過去", "現在", "未来"];
  return (
    <section className="flex flex-col items-center gap-6 py-10">
      <div className="lumiere-perspective relative flex min-h-[18rem] w-full items-center justify-center">
        <div className="grid w-full max-w-3xl grid-cols-3 place-items-center gap-3 px-2 md:gap-6">
          {drawn.map((d, i) => (
            <div key={i} className="relative flex flex-col items-center gap-3">
              <div
                className="absolute inset-0 rounded-full bg-lumiere-rose-300/50 blur-3xl lumiere-anim-glow"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
              <div
                className="lumiere-anim-flip-in"
                style={{ animationDelay: `${i * 0.35}s` }}
              >
                <TarotCardFace
                  card={d.card}
                  reversed={d.orientation === "reversed"}
                />
              </div>
              <span
                className="text-[11px] uppercase tracking-widest text-lumiere-rose-500 opacity-0 lumiere-anim-flip-in"
                style={{ animationDelay: `${i * 0.35 + 0.4}s` }}
              >
                {labels[i]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-sm tracking-widest text-lumiere-rose-500">
        3枚のカードが選ばれました
      </p>
    </section>
  );
}
