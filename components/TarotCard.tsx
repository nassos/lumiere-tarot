import type { DrawnCard } from "@/lib/draw";

type Props = {
  drawn: DrawnCard;
  positionLabel?: string;
  positionDescription?: string;
};

export function TarotCard({ drawn, positionLabel, positionDescription }: Props) {
  const { card, orientation } = drawn;
  const isReversed = orientation === "reversed";

  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-lumiere-lavender-100 bg-white p-6 shadow-card">
      {positionLabel && (
        <header className="flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-widest text-lumiere-rose-500">
            {positionLabel}
          </span>
          {positionDescription && (
            <span className="text-xs text-lumiere-mute">{positionDescription}</span>
          )}
        </header>
      )}

      <div className="flex items-center gap-4">
        <CardVisual card={card} reversed={isReversed} />
        <div className="flex flex-col gap-1">
          <h3 className="font-serif text-2xl text-lumiere-ink">
            {card.nameJa}
            <span className="ml-2 text-sm text-lumiere-mute">{card.name}</span>
          </h3>
          <p className="text-xs uppercase tracking-wider text-lumiere-purple-600">
            {isReversed ? "逆位置 (Reversed)" : "正位置 (Upright)"}
          </p>
          <ul className="mt-1 flex flex-wrap gap-2 text-[11px] text-lumiere-ink/70">
            {card.keywordsJa.map((kw) => (
              <li
                key={kw}
                className="rounded-full border border-lumiere-lavender-100 bg-lumiere-pink-50 px-2 py-0.5"
              >
                {kw}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-lumiere-ink/85">
        {isReversed ? card.reversed : card.upright}
      </p>
    </article>
  );
}

function CardVisual({
  card,
  reversed,
}: {
  card: DrawnCard["card"];
  reversed: boolean;
}) {
  const roman = toRoman(card.id);
  return (
    <div
      className="flex h-32 w-20 shrink-0 flex-col items-center justify-between rounded-lg border border-lumiere-purple-300/60 bg-gradient-to-br from-lumiere-lavender-100 via-white to-lumiere-pink-100 p-2 shadow-inner"
      style={{ transform: reversed ? "rotate(180deg)" : undefined }}
    >
      <span className="text-[10px] tracking-widest text-lumiere-purple-600">
        {roman}
      </span>
      <span className="font-serif text-xs leading-tight text-lumiere-purple-700">
        {card.nameJa}
      </span>
      <span className="text-[9px] tracking-widest text-lumiere-purple-600">
        {roman}
      </span>
    </div>
  );
}

function toRoman(num: number): string {
  if (num === 0) return "0";
  const map: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let n = num;
  let out = "";
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}
