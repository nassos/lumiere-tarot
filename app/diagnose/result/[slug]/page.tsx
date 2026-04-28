import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ALL_CARDS,
  cardRoman,
  cardSlug,
  findCardBySlug,
} from "@/lib/cards";
import { ShareBar } from "@/components/ShareBar";
import { getCardMessage } from "@/lib/diagnose";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return ALL_CARDS.map((card) => ({ slug: cardSlug(card) }));
}

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumiere-tarot.vercel.app";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const card = findCardBySlug(slug);
  if (!card) {
    return {
      title: "診断結果が見つかりません - Lumière Tarot",
    };
  }
  const title = `あなたを表す1枚は「${card.nameJa}」 | Lumière Tarot 診断`;
  const description = `Lumière Tarot の診断で、今のあなたを表す1枚は「${card.nameJa}（${card.name}）」でした。${card.keywordsJa.join("・")}`;
  return {
    title,
    description,
    alternates: { canonical: `/diagnose/result/${slug}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl()}/diagnose/result/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function DiagnoseResultPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const card = findCardBySlug(slug);
  if (!card) notFound();

  const message = getCardMessage(card.id);
  const shareUrl = `${siteUrl()}/diagnose/result/${slug}`;
  const shareText = [
    `🌙 Lumière Tarot の「あなたを表す1枚診断」をやってみました`,
    "",
    `→ わたしは「${card.nameJa}（${card.name}）」でした`,
    "",
    "あなたはどのカード？",
    shareUrl,
    "",
    "#LumiereTarot #タロット占い #1枚診断",
  ].join("\n");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col items-center gap-3 text-center">
        <span className="lumiere-divider">Your Card</span>
        <h1 className="font-serif text-3xl text-lumiere-ink md:text-4xl">
          今のあなたを表す1枚は
        </h1>
        <p className="font-serif text-5xl text-lumiere-ink md:text-6xl">
          {card.nameJa}
        </p>
        <p className="text-sm text-lumiere-mute">
          {card.name} · {cardRoman(card)}
        </p>
      </header>

      <section
        id="result-block"
        className="flex flex-col items-center gap-7 rounded-3xl border border-lumiere-rose-300/60 bg-gradient-to-br from-lumiere-pink-50 via-white to-lumiere-lavender-50 p-8 shadow-card"
      >
        <div className="relative aspect-[2/3] w-56 overflow-hidden rounded-2xl border-2 border-lumiere-purple-300 shadow-card-lg">
          <Image
            src={`/cards/${card.image}`}
            alt={`${card.nameJa}（${card.name}）`}
            fill
            sizes="(max-width: 768px) 224px, 280px"
            priority
            className="object-cover"
          />
        </div>

        <ul className="flex flex-wrap justify-center gap-2 text-sm text-lumiere-ink/70">
          {card.keywordsJa.map((kw) => (
            <li
              key={kw}
              className="rounded-full border border-lumiere-lavender-100 bg-white/85 px-3 py-1"
            >
              {kw}
            </li>
          ))}
        </ul>

        <article className="flex flex-col gap-3 rounded-2xl bg-white/85 p-6 shadow-card">
          <h2 className="text-[0.7rem] uppercase tracking-[0.22em] text-lumiere-rose-500">
            あなたへのメッセージ
          </h2>
          <p className="text-base leading-relaxed text-lumiere-ink/85">
            {message}
          </p>
        </article>

        <ShareBar
          shareUrl={shareUrl}
          shareText={shareText}
          resultElementId="result-block"
        />
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-lumiere-lavender-100 bg-white/80 p-6 shadow-card">
        <h2 className="font-serif text-xl text-lumiere-ink">
          {card.nameJa}についてもっと読む
        </h2>
        <div className="flex flex-col gap-2 text-sm text-lumiere-ink/85">
          <p>
            <strong className="font-semibold">正位置:</strong> {card.upright}
          </p>
          <p>
            <strong className="font-semibold">逆位置:</strong> {card.reversed}
          </p>
        </div>
        <Link
          href={`/cards/${slug}`}
          className="self-start text-sm text-lumiere-purple-700 underline hover:text-lumiere-purple-500"
        >
          {card.nameJa}の詳細・恋愛での意味を見る →
        </Link>
      </section>

      <section className="flex flex-col items-center gap-4 rounded-3xl bg-white/70 p-7 text-center shadow-card md:flex-row md:justify-between md:text-left">
        <p className="text-sm text-lumiere-ink/70">
          もう一度診断してみる、または実際にカードを引いてみますか？
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href="/diagnose"
            className="inline-flex items-center justify-center rounded-full border border-lumiere-purple-300 bg-white px-5 py-2 text-sm font-medium text-lumiere-purple-700 transition hover:bg-lumiere-lavender-50"
          >
            もう一度診断
          </Link>
          <Link
            href="/reading/single"
            className="inline-flex items-center justify-center rounded-full bg-lumiere-button px-5 py-2 text-sm font-medium text-white shadow-glow transition hover:opacity-95"
          >
            1枚引きを試す
          </Link>
        </div>
      </section>
    </div>
  );
}
