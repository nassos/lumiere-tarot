import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ALL_CARDS, cardSlug, cardRoman } from "@/lib/cards";

export const metadata: Metadata = {
  title: "メジャーアルカナ22枚の意味一覧",
  description:
    "タロットカードのメジャーアルカナ22枚それぞれの意味、キーワード、正位置・逆位置の解釈をまとめた一覧。気になるカードからやさしい解説をお読みいただけます。",
  alternates: { canonical: "/cards" },
};

export default function CardsIndexPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="lumiere-divider">Major Arcana</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">
          メジャーアルカナ22枚
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-lumiere-ink/70">
          各カードの意味、キーワード、正位置と逆位置の解釈をまとめています。
          気になるカードがあれば、やさしい言葉で書かれた解説をご覧ください。
        </p>
      </header>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {ALL_CARDS.map((card) => (
          <li key={card.id}>
            <Link
              href={`/cards/${cardSlug(card)}`}
              className="group flex h-full flex-col gap-3 rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-4 shadow-card transition hover:-translate-y-0.5 hover:border-lumiere-purple-300 hover:bg-white"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-lumiere-purple-300 bg-gradient-to-br from-lumiere-lavender-100 via-white to-lumiere-pink-100">
                <Image
                  src={`/cards/${card.image}`}
                  alt={`${card.nameJa}（${card.name}）`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute left-2 top-2 rounded bg-white/85 px-1.5 py-0.5 text-[10px] tracking-widest text-lumiere-purple-700 backdrop-blur-sm">
                  {cardRoman(card)}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-serif text-xl text-lumiere-ink">
                  {card.nameJa}
                  <span className="ml-2 text-xs text-lumiere-mute">
                    {card.name}
                  </span>
                </h2>
                <ul className="flex flex-wrap gap-1.5 text-[11px] text-lumiere-ink/70">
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
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
