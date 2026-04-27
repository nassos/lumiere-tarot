"use client";

import { useState } from "react";
import { CardBack } from "@/components/CardBack";
import { TarotCard } from "@/components/TarotCard";
import { drawCards, THREE_CARD_POSITIONS, type DrawnCard } from "@/lib/draw";

export default function ThreeCardReadingPage() {
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[] | null>(null);
  const [revealing, setRevealing] = useState(false);

  function handleDraw() {
    setRevealing(true);
    setDrawn(null);
    setTimeout(() => {
      setDrawn(drawCards(3));
      setRevealing(false);
    }, 800);
  }

  function handleReset() {
    setDrawn(null);
    setQuestion("");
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

      {!drawn && !revealing && (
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
            3枚を引く
          </button>
        </section>
      )}

      {revealing && (
        <section className="flex flex-col items-center gap-4 py-10">
          <div className="flex gap-4">
            <CardBack shimmer />
            <CardBack shimmer />
            <CardBack shimmer />
          </div>
          <p className="text-sm text-lumiere-ink/70">カードを並べています…</p>
        </section>
      )}

      {drawn && (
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
                <TarotCard
                  key={`${pos.key}-${d.card.id}-${d.orientation}`}
                  drawn={d}
                  positionLabel={pos.labelJa}
                  positionDescription={pos.description}
                />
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
