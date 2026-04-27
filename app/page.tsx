import Link from "next/link";
import { CardBack } from "@/components/CardBack";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      <section className="flex flex-col items-center gap-8 py-10 text-center">
        <div className="flex items-center gap-3">
          <CardBack size="sm" shimmer />
          <CardBack size="md" />
          <CardBack size="sm" shimmer />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-5xl text-mystic-gold md:text-6xl">
            今夜のあなたへ、一枚のヒントを。
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/75">
            22枚のメジャーアルカナで、立ち止まって考えたい問いに小さな灯をともします。
            気が向いたタイミングで、軽やかに引いてみてください。
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/reading/single"
            className="rounded-full bg-mystic-gold px-8 py-3 font-medium text-midnight-950 shadow-glow transition hover:bg-mystic-gold/90"
          >
            1枚引きを始める
          </Link>
          <Link
            href="/reading/three"
            className="rounded-full border border-mystic-gold/60 px-8 py-3 font-medium text-mystic-gold transition hover:bg-mystic-gold/10"
          >
            3枚スプレッドで読む
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <FeatureCard
          title="1枚引き"
          subtitle="Single Card"
          body="今日の流れや気になっている一つの問いに。短い解釈で、すぐに自分の状況へ照らせます。"
          href="/reading/single"
        />
        <FeatureCard
          title="3枚スプレッド"
          subtitle="Past · Present · Future"
          body="背景・現在・行く先の三つの視点から、いま向き合っているテーマを丁寧に読み解きます。"
          href="/reading/three"
        />
      </section>

      <section className="rounded-2xl border border-white/10 bg-midnight-900/60 p-8 text-sm leading-relaxed text-white/75">
        <h2 className="mb-3 font-serif text-2xl text-mystic-gold">
          このサイトについて
        </h2>
        <p>
          月夜の卓は、メジャーアルカナ22枚で気軽にタロットを楽しめるサイトです。
          結果は娯楽の範囲でお楽しみください。あなたの「ちょっと立ち止まりたい瞬間」のお供になれば嬉しいです。
        </p>
      </section>
    </div>
  );
}

function FeatureCard({
  title,
  subtitle,
  body,
  href,
}: {
  title: string;
  subtitle: string;
  body: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-midnight-900/60 p-7 transition hover:border-mystic-gold/50 hover:bg-midnight-800/60"
    >
      <span className="text-xs uppercase tracking-widest text-mystic-violet">
        {subtitle}
      </span>
      <h3 className="font-serif text-2xl text-mystic-gold">{title}</h3>
      <p className="text-sm text-white/75">{body}</p>
      <span className="mt-2 text-xs text-mystic-gold/70 transition group-hover:text-mystic-gold">
        読む →
      </span>
    </Link>
  );
}
