"use client";

import { useState } from "react";
import { CardBack } from "@/components/CardBack";
import { TarotCard } from "@/components/TarotCard";
import { drawCards, type DrawnCard } from "@/lib/draw";

export default function SingleReadingPage() {
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard | null>(null);
  const [revealing, setRevealing] = useState(false);

  function handleDraw() {
    setRevealing(true);
    setDrawn(null);
    setTimeout(() => {
      const [card] = drawCards(1);
      setDrawn(card);
      setRevealing(false);
    }, 600);
  }

  function handleReset() {
    setDrawn(null);
    setQuestion("");
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="lumiere-divider">Single Card</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">1枚引き</h1>
        <p className="text-sm text-lumiere-ink/70">
          心に浮かんだ問いを軽く心の中で唱え、カードを引いてみてください。
        </p>
      </header>

      {!drawn && !revealing && (
        <section className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
          <label className="flex flex-col gap-2 text-sm text-lumiere-ink/85">
            <span>気になっていることを、ひとことで（任意）</span>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例: 今のあの人との関係、どう向き合えばいい？"
              maxLength={140}
              className="rounded-xl border border-lumiere-lavender-100 bg-lumiere-pink-50 px-4 py-3 text-lumiere-ink placeholder:text-lumiere-mute focus:border-lumiere-purple-400 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleDraw}
            className="rounded-full bg-lumiere-button px-8 py-3 font-medium text-white shadow-glow transition hover:opacity-95"
          >
            カードを引く
          </button>
        </section>
      )}

      {revealing && (
        <section className="flex flex-col items-center gap-4 py-10">
          <CardBack shimmer />
          <p className="text-sm text-lumiere-ink/70">カードを選んでいます…</p>
        </section>
      )}

      {drawn && (
        <section className="flex flex-col gap-6">
          {question && (
            <div className="rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-4 text-sm text-lumiere-ink/85 shadow-card">
              <span className="mr-2 text-xs uppercase tracking-widest text-lumiere-rose-500">
                あなたの問い
              </span>
              {question}
            </div>
          )}
          <TarotCard drawn={drawn} />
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
