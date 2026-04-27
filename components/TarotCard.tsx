"use client";

import Image from "next/image";
import { useState } from "react";
import type { DrawnCard } from "@/lib/draw";

type Props = {
  drawn: DrawnCard;
  positionLabel?: string;
  positionDescription?: string;
  imageSize?: "sm" | "md" | "lg";
};

export function TarotCard({
  drawn,
  positionLabel,
  positionDescription,
  imageSize = "md",
}: Props) {
  const { card, orientation } = drawn;
  const isReversed = orientation === "reversed";
  const stackOnMobile = imageSize !== "sm";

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

      <div
        className={
          stackOnMobile
            ? "flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6"
            : "flex items-center gap-4"
        }
      >
        <CardArt key={card.id} card={card} reversed={isReversed} size={imageSize} />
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

export function TarotCardFace({
  card,
  reversed,
  size = "md",
}: {
  card: DrawnCard["card"];
  reversed: boolean;
  size?: "md" | "lg" | "fill";
}) {
  return <CardArt key={card.id} card={card} reversed={reversed} size={size} />;
}

function CardArt({
  card,
  reversed,
  size,
}: {
  card: DrawnCard["card"];
  reversed: boolean;
  size: "sm" | "md" | "lg" | "fill";
}) {
  const [imageOk, setImageOk] = useState(true);

  const dim = {
    sm: "h-32 w-20",
    md: "h-56 w-36",
    lg: "h-80 w-52",
    fill: "h-full w-full",
  }[size];

  const iconSize = {
    sm: "text-3xl",
    md: "text-5xl",
    lg: "text-6xl",
    fill: "text-4xl",
  }[size];

  const romanSize = size === "sm" ? "text-[9px]" : "text-[10px]";

  return (
    <div
      className={`${dim} relative shrink-0 overflow-hidden rounded-xl border-2 border-lumiere-purple-300 bg-gradient-to-br from-lumiere-lavender-100 via-white to-lumiere-pink-100 shadow-card-lg`}
      style={{ transform: reversed ? "rotate(180deg)" : undefined }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-2 text-center">
        <span className={`${iconSize} opacity-70`} aria-hidden>
          {card.icon}
        </span>
        <span className="font-serif text-[11px] leading-tight text-lumiere-purple-700">
          {card.nameJa}
        </span>
      </div>

      {imageOk && (
        <Image
          src={`/cards/${card.image}`}
          alt=""
          fill
          sizes="(max-width: 768px) 144px, 224px"
          onError={() => setImageOk(false)}
          className="object-cover"
        />
      )}

      <span
        className={`absolute left-1 top-1 z-10 rounded bg-white/85 px-1.5 py-0.5 ${romanSize} tracking-widest text-lumiere-purple-700 backdrop-blur-sm`}
      >
        {toRoman(card.id)}
      </span>
      <span
        className={`absolute bottom-1 right-1 z-10 rounded bg-white/85 px-1.5 py-0.5 ${romanSize} tracking-widest text-lumiere-purple-700 backdrop-blur-sm`}
      >
        {toRoman(card.id)}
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
