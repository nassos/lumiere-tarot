import { ALL_CARDS, type Card, type Orientation } from "./cards";

export type DrawnCard = {
  card: Card;
  orientation: Orientation;
};

function pickOrientation(): Orientation {
  return Math.random() < 0.5 ? "upright" : "reversed";
}

export function drawCards(count: number): DrawnCard[] {
  if (count <= 0) return [];
  if (count > ALL_CARDS.length) {
    throw new Error(
      `Cannot draw ${count} cards from a deck of ${ALL_CARDS.length}.`,
    );
  }

  const pool = [...ALL_CARDS];
  const result: DrawnCard[] = [];
  for (let i = 0; i < count; i++) {
    const index = Math.floor(Math.random() * pool.length);
    const [card] = pool.splice(index, 1);
    result.push({ card, orientation: pickOrientation() });
  }
  return result;
}

export const THREE_CARD_POSITIONS = [
  { key: "past", labelJa: "過去", description: "今の状況に影響している背景" },
  { key: "present", labelJa: "現在", description: "今あなたが向き合っているテーマ" },
  { key: "future", labelJa: "未来", description: "進んだ先に現れる流れ" },
] as const;

export type ThreeCardPosition = (typeof THREE_CARD_POSITIONS)[number];
