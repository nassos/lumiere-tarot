import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ALL_CARDS,
  cardRoman,
  cardSlug,
  findCardBySlug,
  type Card,
} from "@/lib/cards";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return ALL_CARDS.map((card) => ({ slug: cardSlug(card) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const card = findCardBySlug(slug);
  if (!card) return { title: "カードが見つかりません" };

  const description = `${card.nameJa}（${card.name}）の意味と恋愛での解釈。正位置・逆位置のメッセージを、Lumière Tarot がやさしい言葉でお届けします。${card.keywordsJa.join("・")}`;

  return {
    title: `${card.nameJa}（${card.name}）の意味と恋愛での解釈`,
    description,
    alternates: { canonical: `/cards/${slug}` },
    openGraph: {
      title: `${card.nameJa}（${card.name}）の意味と恋愛での解釈 | Lumière Tarot`,
      description,
      images: [{ url: `/cards/${card.image}` }],
      type: "article",
    },
  };
}

function neighbors(card: Card) {
  const idx = ALL_CARDS.findIndex((c) => c.id === card.id);
  const prev = idx > 0 ? ALL_CARDS[idx - 1] : null;
  const next = idx < ALL_CARDS.length - 1 ? ALL_CARDS[idx + 1] : null;
  return { prev, next };
}

export default async function CardDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const card = findCardBySlug(slug);
  if (!card) notFound();

  const { prev, next } = neighbors(card);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-12">
      <nav className="text-xs text-lumiere-ink/60">
        <Link href="/cards" className="hover:text-lumiere-purple-700">
          ← メジャーアルカナ22枚
        </Link>
      </nav>

      <header className="grid gap-8 md:grid-cols-[280px_1fr] md:items-center">
        <div className="relative mx-auto aspect-[2/3] w-56 overflow-hidden rounded-2xl border-2 border-lumiere-purple-300 bg-gradient-to-br from-lumiere-lavender-100 via-white to-lumiere-pink-100 shadow-card-lg md:w-full">
          <Image
            src={`/cards/${card.image}`}
            alt={`${card.nameJa}（${card.name}）`}
            fill
            sizes="(max-width: 768px) 224px, 280px"
            priority
            className="object-cover"
          />
          <span className="absolute left-2 top-2 rounded bg-white/85 px-2 py-0.5 text-xs tracking-widest text-lumiere-purple-700 backdrop-blur-sm">
            {cardRoman(card)}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <span className="lumiere-divider">Major Arcana · {cardRoman(card)}</span>
          <h1 className="font-serif text-4xl text-lumiere-ink md:text-5xl">
            {card.nameJa}
            <span className="ml-3 text-base text-lumiere-mute md:text-lg">
              {card.name}
            </span>
          </h1>
          <ul className="flex flex-wrap gap-2 text-sm text-lumiere-ink/70">
            {card.keywordsJa.map((kw) => (
              <li
                key={kw}
                className="rounded-full border border-lumiere-lavender-100 bg-lumiere-pink-50 px-3 py-1"
              >
                {kw}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-6 shadow-card">
        <h2 className="text-xs uppercase tracking-[0.22em] text-lumiere-rose-500">
          正位置 (Upright)
        </h2>
        <p className="text-base leading-relaxed text-lumiere-ink/85">
          {card.upright}
        </p>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-6 shadow-card">
        <h2 className="text-xs uppercase tracking-[0.22em] text-lumiere-rose-500">
          逆位置 (Reversed)
        </h2>
        <p className="text-base leading-relaxed text-lumiere-ink/85">
          {card.reversed}
        </p>
      </section>

      <section className="flex flex-col gap-5 rounded-3xl border border-lumiere-rose-300/60 bg-gradient-to-br from-lumiere-pink-50 via-white to-lumiere-lavender-50 p-7 shadow-card">
        <header className="flex items-center gap-2">
          <span aria-hidden className="text-xl">💗</span>
          <h2 className="font-serif text-2xl text-lumiere-ink">
            {card.nameJa}の恋愛での意味
          </h2>
        </header>

        <div className="flex flex-col gap-3 rounded-2xl bg-white/85 p-5 shadow-card">
          <h3 className="text-xs uppercase tracking-[0.22em] text-lumiere-rose-500">
            正位置 · 恋愛
          </h3>
          <p className="text-base leading-relaxed text-lumiere-ink/85">
            {card.loveUpright}
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-white/85 p-5 shadow-card">
          <h3 className="text-xs uppercase tracking-[0.22em] text-lumiere-rose-500">
            逆位置 · 恋愛
          </h3>
          <p className="text-base leading-relaxed text-lumiere-ink/85">
            {card.loveReversed}
          </p>
        </div>

        <p className="text-xs text-lumiere-mute">
          ※ 解釈は娯楽目的でのご提供です。
          <a href="/terms" className="ml-1 underline hover:text-lumiere-purple-700">
            利用規約
          </a>
          をご確認のうえお楽しみください。
        </p>
      </section>

      <section className="flex flex-col items-center gap-4 rounded-3xl bg-white/70 p-8 text-center shadow-card md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-xl text-lumiere-ink">
            気になるテーマでカードを引いてみる
          </p>
          <p className="text-sm text-lumiere-ink/70">
            あなたの問いに今のヒントを。無料で1枚引きから試せます。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/reading/single"
            className="inline-flex items-center justify-center rounded-full bg-lumiere-button px-6 py-3 text-sm font-medium text-white shadow-glow transition hover:opacity-95"
          >
            1枚引きで試す
          </Link>
          <Link
            href="/reading/three"
            className="inline-flex items-center justify-center rounded-full border border-lumiere-purple-300 bg-white px-6 py-3 text-sm font-medium text-lumiere-purple-700 transition hover:bg-lumiere-lavender-50"
          >
            3枚スプレッドへ
          </Link>
        </div>
      </section>

      <nav
        aria-label="カード一覧のナビゲーション"
        className="flex items-stretch justify-between gap-3 border-t border-lumiere-lavender-100 pt-6 text-sm"
      >
        {prev ? (
          <Link
            href={`/cards/${cardSlug(prev)}`}
            className="flex flex-1 flex-col gap-1 rounded-2xl border border-lumiere-lavender-100 bg-white/70 p-4 transition hover:border-lumiere-purple-300 hover:bg-white"
          >
            <span className="text-[11px] uppercase tracking-widest text-lumiere-rose-500">
              ← 前のカード
            </span>
            <span className="font-serif text-base text-lumiere-ink">
              {prev.nameJa}
            </span>
          </Link>
        ) : (
          <span className="flex-1" />
        )}
        {next ? (
          <Link
            href={`/cards/${cardSlug(next)}`}
            className="flex flex-1 flex-col items-end gap-1 rounded-2xl border border-lumiere-lavender-100 bg-white/70 p-4 text-right transition hover:border-lumiere-purple-300 hover:bg-white"
          >
            <span className="text-[11px] uppercase tracking-widest text-lumiere-rose-500">
              次のカード →
            </span>
            <span className="font-serif text-base text-lumiere-ink">
              {next.nameJa}
            </span>
          </Link>
        ) : (
          <span className="flex-1" />
        )}
      </nav>
    </div>
  );
}
