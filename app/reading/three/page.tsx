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
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-widest text-mystic-violet">
          Past · Present · Future
        </span>
        <h1 className="font-serif text-4xl text-mystic-gold">3枚スプレッド</h1>
        <p className="text-sm text-white/70">
          過去・現在・未来の3つの視点から、いま向き合っているテーマを読み解きます。
        </p>
      </header>

      {!drawn && !revealing && (
        <section className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-midnight-900/60 p-8">
          <label className="flex flex-col gap-2 text-sm text-white/80">
            <span>テーマを、ひとことで（任意）</span>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例: 半年後に向けたキャリアの方向性"
              maxLength={140}
              className="rounded-lg border border-white/10 bg-midnight-950 px-4 py-3 text-white placeholder:text-white/30 focus:border-mystic-gold/60 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleDraw}
            className="rounded-full bg-mystic-gold px-8 py-3 font-medium text-midnight-950 shadow-glow transition hover:bg-mystic-gold/90"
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
          <p className="text-sm text-white/70">カードを並べています…</p>
        </section>
      )}

      {drawn && (
        <section className="flex flex-col gap-6">
          {question && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
              <span className="mr-2 text-xs uppercase tracking-widest text-mystic-violet">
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
              className="rounded-full border border-mystic-gold/60 px-6 py-2 text-sm font-medium text-mystic-gold transition hover:bg-mystic-gold/10"
            >
              もう一度引く
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-white/15 px-6 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5"
            >
              最初に戻る
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
