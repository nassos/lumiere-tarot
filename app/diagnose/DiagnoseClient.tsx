"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cardSlug } from "@/lib/cards";
import {
  diagnoseCard,
  QUESTIONS,
  type Answers,
} from "@/lib/diagnose";

type Phase = "intro" | 0 | 1 | 2;

export default function DiagnoseClient() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<string[]>([]);

  function start() {
    setAnswers([]);
    setPhase(0);
  }

  function selectOption(value: string) {
    const next = [...answers, value];
    setAnswers(next);
    if (next.length < 3) {
      setPhase((next.length as Phase));
      return;
    }
    const card = diagnoseCard(next as Answers);
    router.push(`/diagnose/result/${cardSlug(card)}`);
  }

  function back() {
    if (phase === "intro") return;
    if (phase === 0) {
      setPhase("intro");
      setAnswers([]);
      return;
    }
    setAnswers((prev) => prev.slice(0, -1));
    setPhase(((phase as number) - 1) as Phase);
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3 text-center">
        <span className="lumiere-divider">Your Card</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">
          あなたを表す1枚診断
        </h1>
        <p className="text-sm text-lumiere-ink/70">
          3 つの質問に答えると、22 枚のメジャーアルカナの中から、今のあなたを表す1枚をお届けします。
        </p>
      </header>

      {phase === "intro" && <Intro onStart={start} />}

      {typeof phase === "number" && (
        <QuestionStage
          step={phase}
          total={QUESTIONS.length}
          onSelect={selectOption}
          onBack={back}
        />
      )}
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex flex-col items-center gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 text-center shadow-card">
      <p className="text-sm leading-relaxed text-lumiere-ink/85">
        今のあなたの気持ちと向き合いながら、3 つの質問にゆっくり答えてみてください。
        <br />
        どのカードが出るか、まずは試してみましょう。
      </p>
      <button
        type="button"
        onClick={onStart}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-lumiere-button px-8 py-3 text-sm font-medium text-white shadow-glow transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lumiere-purple-400 focus-visible:ring-offset-2"
      >
        <span aria-hidden>✦</span>
        診断をはじめる
        <span aria-hidden>✦</span>
      </button>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-lumiere-mute">
        <Link
          href="/reading/single"
          className="underline hover:text-lumiere-purple-700"
        >
          1枚引きを試す
        </Link>
        <span>·</span>
        <Link
          href="/cards"
          className="underline hover:text-lumiere-purple-700"
        >
          カード一覧
        </Link>
      </div>
    </section>
  );
}

function QuestionStage({
  step,
  total,
  onSelect,
  onBack,
}: {
  step: number;
  total: number;
  onSelect: (value: string) => void;
  onBack: () => void;
}) {
  const q = QUESTIONS[step];
  if (!q) return null;
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-lumiere-rose-500">
        <span>
          Question {step + 1} / {total}
        </span>
        <button
          type="button"
          onClick={onBack}
          className="rounded-full px-3 py-1 text-lumiere-mute transition hover:bg-lumiere-pink-50 hover:text-lumiere-purple-700"
        >
          ← 戻る
        </button>
      </div>

      <div className="flex flex-col gap-2 rounded-3xl border border-lumiere-lavender-100 bg-white p-7 shadow-card">
        <h2 className="font-serif text-2xl text-lumiere-ink">{q.prompt}</h2>
        <p className="text-xs text-lumiere-mute">{q.caption}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {q.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelect(opt.value)}
            className="rounded-2xl border border-lumiere-lavender-100 bg-white px-5 py-4 text-left text-sm font-medium text-lumiere-ink shadow-card transition hover:border-lumiere-purple-300 hover:bg-lumiere-pink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lumiere-purple-400"
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div
        aria-hidden
        className="mx-auto flex w-fit items-center gap-1.5 pt-2"
      >
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-6 rounded-full transition ${
              i <= step
                ? "bg-lumiere-rose-400"
                : "bg-lumiere-lavender-100"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
