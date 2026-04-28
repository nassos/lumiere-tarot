"use client";

import { useRef, useState } from "react";
import type { Orientation } from "@/lib/cards";

type DrawnInput = { cardId: number; orientation: Orientation };

type Props = {
  spread: "single" | "three";
  question: string;
  drawn: DrawnInput[];
  onComplete?: (text: string) => void;
};

type Status = "idle" | "streaming" | "done" | "error";

export function AiInterpretation({
  spread,
  question,
  drawn,
  onComplete,
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [text, setText] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  async function start() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("streaming");
    setText("");
    setErrorMsg(null);

    let accumulated = "";
    try {
      const resp = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spread, question, drawn }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        throw new Error(
          (data as { error?: string }).error ?? `エラーが発生しました (HTTP ${resp.status})`,
        );
      }
      if (!resp.body) throw new Error("レスポンスがありません");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setText((prev) => prev + chunk);
      }
      setStatus("done");
      if (accumulated.trim()) onComplete?.(accumulated);
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "解釈の生成に失敗しました",
      );
    }
  }

  if (status === "idle") {
    return (
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-lumiere-button px-7 py-3 text-sm font-medium text-white shadow-glow transition hover:opacity-95"
        >
          <span aria-hidden className="text-lumiere-gold/90">
            ✦
          </span>
          AI で個別の解釈を読む
          <span aria-hidden className="text-lumiere-gold/90">
            ✦
          </span>
        </button>
        <p className="text-xs text-lumiere-mute">
          あなたの問いに合わせて、AI が解釈を書き起こします（無料）
        </p>
      </div>
    );
  }

  return (
    <article
      aria-live="polite"
      className="flex flex-col gap-4 rounded-3xl border border-lumiere-lavender-100 bg-white/90 p-6 shadow-card"
    >
      <header className="flex items-center justify-between">
        <span className="text-[0.7rem] uppercase tracking-[0.22em] text-lumiere-rose-500">
          AI による個別解釈
        </span>
        <StatusBadge status={status} />
      </header>

      {errorMsg ? (
        <p className="text-sm text-rose-700">
          {errorMsg}
          <span className="ml-2 text-xs text-lumiere-mute">
            （しばらくしてから再度お試しください）
          </span>
        </p>
      ) : spread === "three" ? (
        <ThreeSpreadBody text={text} streaming={status === "streaming"} />
      ) : (
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-lumiere-ink/85">
          {text}
          {status === "streaming" && (
            <span aria-hidden className="ml-1 animate-pulse text-lumiere-purple-500">
              ▌
            </span>
          )}
        </p>
      )}

      {(status === "done" || status === "error") && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={start}
            className="rounded-full border border-lumiere-purple-300 bg-white px-5 py-1.5 text-xs font-medium text-lumiere-purple-700 transition hover:bg-lumiere-lavender-50"
          >
            もう一度生成
          </button>
        </div>
      )}
    </article>
  );
}

function StatusBadge({ status }: { status: Status }) {
  if (status === "streaming") {
    return (
      <span className="text-xs text-lumiere-purple-600">生成中…</span>
    );
  }
  if (status === "error") {
    return <span className="text-xs text-rose-600">エラー</span>;
  }
  return <span className="text-xs text-lumiere-mute">完了</span>;
}

type Section = { heading: string; body: string };

function parseSections(text: string): { intro: string; sections: Section[] } {
  // 期待フォーマット: "## 過去\n本文\n## 現在\n本文..."
  const parts = text.split(/\n##\s+/);
  const intro = parts[0]?.replace(/^##\s+/, "").trim();
  const rest = parts.slice(1);
  const sections: Section[] = [];
  for (const chunk of rest) {
    const newlineIdx = chunk.indexOf("\n");
    if (newlineIdx === -1) {
      sections.push({ heading: chunk.trim(), body: "" });
    } else {
      sections.push({
        heading: chunk.slice(0, newlineIdx).trim(),
        body: chunk.slice(newlineIdx + 1).trim(),
      });
    }
  }
  // 先頭が "## 過去" で始まる場合 intro は空文字
  return { intro: intro.startsWith("##") ? "" : intro, sections };
}

function ThreeSpreadBody({
  text,
  streaming,
}: {
  text: string;
  streaming: boolean;
}) {
  const { intro, sections } = parseSections(text);
  return (
    <div className="flex flex-col gap-4 text-sm leading-relaxed text-lumiere-ink/85">
      {intro && <p className="whitespace-pre-wrap">{intro}</p>}
      {sections.map((s, i) => (
        <section key={`${i}-${s.heading}`} className="flex flex-col gap-1.5">
          <h3 className="font-serif text-base text-lumiere-purple-700">
            {s.heading}
          </h3>
          <p className="whitespace-pre-wrap">{s.body}</p>
        </section>
      ))}
      {streaming && (
        <span aria-hidden className="animate-pulse text-lumiere-purple-500">
          ▌
        </span>
      )}
    </div>
  );
}
