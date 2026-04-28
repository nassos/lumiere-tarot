"use client";

import { useEffect, useState } from "react";

type Props = {
  shareUrl: string;
  shareText: string;
  resultElementId: string;
};

type ToastState = { kind: "ok" | "err"; message: string } | null;

export function ShareBar({ shareUrl, shareText, resultElementId }: Props) {
  const [toast, setToast] = useState<ToastState>(null);
  const [hasNativeShare, setHasNativeShare] = useState(false);

  useEffect(() => {
    setHasNativeShare(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  function flash(message: string, kind: "ok" | "err" = "ok") {
    setToast({ kind, message });
    setTimeout(() => setToast(null), 2400);
  }

  function shareToX() {
    const url = new URL("https://twitter.com/intent/tweet");
    url.searchParams.set("text", shareText);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  function shareToLine() {
    const url = new URL("https://social-plugins.line.me/lineit/share");
    url.searchParams.set("url", shareUrl);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      flash("URL をコピーしました");
    } catch {
      flash("コピーに失敗しました", "err");
    }
  }

  async function copyForInstagram() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      flash("URL をコピー。Instagram のストーリーズに貼ってください");
    } catch {
      flash("コピーに失敗しました", "err");
    }
  }

  async function downloadImage() {
    const target = document.getElementById(resultElementId);
    if (!target) {
      flash("画像化対象が見つかりません", "err");
      return;
    }
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(target, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      link.download = `lumiere-tarot-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      flash("画像を保存しました");
    } catch {
      flash("画像保存に失敗しました", "err");
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({
        title: "Lumière Tarot",
        text: shareText,
        url: shareUrl,
      });
    } catch (err) {
      // ユーザーがキャンセルした場合は無視
      if ((err as { name?: string })?.name === "AbortError") return;
      flash("シェアに失敗しました", "err");
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[0.7rem] uppercase tracking-[0.22em] text-lumiere-rose-500">
          シェア
        </span>
        <ShareButton onClick={shareToX} label="X" emoji="𝕏" />
        <ShareButton onClick={shareToLine} label="LINE" emoji="💬" />
        <ShareButton
          onClick={copyForInstagram}
          label="Instagram"
          emoji="📸"
        />
        <ShareButton onClick={copyUrl} label="URL コピー" emoji="🔗" />
        <ShareButton
          onClick={downloadImage}
          label="画像で保存"
          emoji="🖼"
        />
        {hasNativeShare && (
          <ShareButton onClick={nativeShare} label="その他" emoji="↗" />
        )}
      </div>
      {toast && (
        <p
          aria-live="polite"
          className={`text-xs ${
            toast.kind === "ok" ? "text-lumiere-purple-700" : "text-rose-700"
          }`}
        >
          {toast.message}
        </p>
      )}
    </div>
  );
}

function ShareButton({
  onClick,
  label,
  emoji,
}: {
  onClick: () => void;
  label: string;
  emoji: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-full border border-lumiere-lavender-100 bg-white px-3.5 py-1.5 text-xs font-medium text-lumiere-ink/85 shadow-card transition hover:bg-lumiere-pink-50 hover:text-lumiere-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lumiere-purple-400"
    >
      <span aria-hidden>{emoji}</span>
      {label}
    </button>
  );
}
