import { ALL_CARDS, type Orientation } from "@/lib/cards";

export type ShareDrawn = { cardId: number; orientation: Orientation };

function cardLabel(d: ShareDrawn): string {
  const card = ALL_CARDS.find((c) => c.id === d.cardId);
  if (!card) return "?";
  const suffix = d.orientation === "reversed" ? "（逆）" : "";
  return `${card.nameJa}${suffix}`;
}

type BuildArgs = {
  spread: "single" | "three";
  question: string;
  drawn: ShareDrawn[];
  shareUrl: string;
};

export function buildShareText({
  spread,
  question,
  drawn,
  shareUrl,
}: BuildArgs): string {
  const lines: string[] = ["🌙 Lumière Tarot で占ってみました"];
  if (question.trim()) {
    lines.push("", `「${question.trim()}」`);
  }
  if (spread === "single") {
    lines.push(`→ ${cardLabel(drawn[0])}`);
  } else {
    const labels = drawn.map(cardLabel);
    lines.push(
      `→ 過去: ${labels[0]} / 現在: ${labels[1]} / 未来: ${labels[2]}`,
    );
  }
  lines.push("", "あなたも引いてみる？", shareUrl, "", "#LumiereTarot #タロット占い");
  return lines.join("\n");
}
