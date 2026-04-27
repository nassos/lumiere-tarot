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
    <article className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-midnight-900/70 p-6 shadow-glow backdrop-blur">
      {positionLabel && (
        <header className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-widest text-mystic-violet">
            {positionLabel}
          </span>
          {positionDescription && (
            <span className="text-xs text-white/50">{positionDescription}</span>
          )}
        </header>
      )}

      <div className="flex items-center gap-4">
        <CardVisual card={card} reversed={isReversed} />
        <div className="flex flex-col gap-1">
          <h3 className="font-serif text-2xl text-mystic-gold">
            {card.nameJa}
            <span className="ml-2 text-sm text-white/50">{card.name}</span>
          </h3>
          <p className="text-xs uppercase tracking-wider text-white/60">
            {isReversed ? "逆位置 (Reversed)" : "正位置 (Upright)"}
          </p>
          <ul className="mt-1 flex flex-wrap gap-2 text-[11px] text-white/70">
            {card.keywordsJa.map((kw) => (
              <li
                key={kw}
                className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5"
              >
                {kw}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-white/85">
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
      className="flex h-32 w-20 shrink-0 flex-col items-center justify-between rounded-lg border border-mystic-gold/40 bg-gradient-to-br from-midnight-700 via-midnight-800 to-midnight-950 p-2 shadow-inner"
      style={{ transform: reversed ? "rotate(180deg)" : undefined }}
    >
      <span className="text-[10px] tracking-widest text-mystic-gold/80">
        {roman}
      </span>
      <span className="font-serif text-xs leading-tight text-white/85">
        {card.nameJa}
      </span>
      <span className="text-[9px] tracking-widest text-mystic-gold/70">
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
