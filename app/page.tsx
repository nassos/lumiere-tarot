import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <FeatureSection />
      <StepsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-8 md:py-24">
        <div className="flex flex-col gap-7">
          <span className="lumiere-divider">Lumière Tarot</span>
          <h1 className="text-balance font-serif text-5xl leading-tight text-lumiere-ink md:text-6xl">
            恋の迷いに、
            <br />
            タロットがそっと
            <br />
            答える。
          </h1>
          <p className="max-w-md text-base leading-relaxed text-lumiere-ink/70">
            AI × 詳細解釈 + 相性鑑定対応。
            <br />
            カードの示すヒントを丁寧にあなたへお届けします。
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/reading/single"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lumiere-button px-8 py-3.5 text-sm font-medium text-white shadow-glow transition hover:opacity-95"
            >
              <span aria-hidden className="text-lumiere-gold/90">
                ✦
              </span>
              1枚引きで試す
              <span aria-hidden className="text-lumiere-gold/90">
                ✦
              </span>
            </Link>
            <Link
              href="/reading/three"
              className="inline-flex items-center justify-center rounded-full border border-lumiere-purple-300 bg-white px-8 py-3.5 text-sm font-medium text-lumiere-purple-700 transition hover:bg-lumiere-lavender-50"
            >
              3枚スプレッドで読む
            </Link>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto flex h-[460px] w-full max-w-md items-center justify-center">
      {/* 装飾の円 */}
      <div className="absolute -top-6 -right-6 h-40 w-40 rounded-full bg-lumiere-rose-300/30 blur-3xl" />
      <div className="absolute bottom-0 -left-8 h-48 w-48 rounded-full bg-lumiere-lavender-200/40 blur-3xl" />

      {/* 後ろのカード */}
      <div className="absolute left-4 top-12 h-72 w-44 -rotate-12 rounded-2xl border border-lumiere-lavender-200 bg-white/70 shadow-card backdrop-blur" />
      <div className="absolute right-4 top-8 h-72 w-44 rotate-12 rounded-2xl border border-lumiere-pink-200 bg-white/70 shadow-card backdrop-blur" />

      {/* 中央のカード（プレビュー） */}
      <article className="relative z-10 flex h-[420px] w-60 flex-col items-center justify-between rounded-3xl border border-lumiere-lavender-200 bg-white p-6 shadow-card-lg">
        <div
          aria-hidden
          className="flex w-full items-center justify-between text-[10px] uppercase tracking-widest text-lumiere-gold"
        >
          <span>✦ Lumière</span>
          <span>11:24</span>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="relative h-48 w-32 overflow-hidden rounded-xl border-2 border-lumiere-purple-300 bg-gradient-to-br from-lumiere-lavender-100 via-white to-lumiere-pink-100 shadow-card-lg">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url(/cards/17-star.jpg)" }}
              aria-hidden
            />
            <span className="absolute left-1 top-1 z-10 rounded bg-white/85 px-1.5 py-0.5 text-[10px] tracking-widest text-lumiere-purple-700 backdrop-blur-sm">
              XVII
            </span>
            <span className="absolute bottom-1 right-1 z-10 rounded bg-white/85 px-1.5 py-0.5 text-[10px] tracking-widest text-lumiere-purple-700 backdrop-blur-sm">
              XVII
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] uppercase tracking-widest text-lumiere-rose-500">
              The Star · 恋愛運
            </span>
            <span className="font-serif text-3xl text-lumiere-purple-700">92%</span>
          </div>
        </div>

        <div className="w-full rounded-full bg-lumiere-button py-2 text-center text-xs font-medium text-white">
          詳しい鑑定を見る
        </div>
      </article>
    </div>
  );
}

function ProblemSection() {
  const problems = [
    { title: "恋愛で\n迷っている", icon: "♡" },
    { title: "気持ちが\n分からない", icon: "?" },
    { title: "進展に\n迷っている", icon: "→" },
    { title: "相性が\n知りたい", icon: "∞" },
  ];

  return (
    <section className="px-6 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3">
          <span className="lumiere-divider">Your Worries</span>
          <h2 className="text-center font-serif text-3xl text-lumiere-ink md:text-4xl">
            こんなお悩み、ありませんか？
          </h2>
        </div>

        <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {problems.map((p) => (
            <div
              key={p.title}
              className="flex flex-col items-center gap-4 rounded-2xl border border-lumiere-lavender-100 bg-white px-4 py-7 text-center shadow-card"
            >
              <span
                aria-hidden
                className="flex h-14 w-14 items-center justify-center rounded-full bg-lumiere-pink-100 font-serif text-2xl text-lumiere-rose-500"
              >
                {p.icon}
              </span>
              <span className="whitespace-pre-line text-sm font-medium text-lumiere-ink">
                {p.title}
              </span>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-lumiere-ink/70">
          ひとつでも当てはまったら、きっと Lumière Tarot のカードが寄り添えます。
        </p>
      </div>
    </section>
  );
}

function FeatureSection() {
  const features = [
    {
      icon: "♡",
      title: "やさしく寄り添う言葉",
      body: "断定ではなく、あなたの気持ちにそっと寄り添う解釈をお届けします。読んだ後、心が少し軽くなる文章を心がけています。",
    },
    {
      icon: "✦",
      title: "AIによる個別鑑定",
      body: "あなたの問いとカードの組み合わせを踏まえ、個別に解釈をお届け。一般的な解説では触れない、あなただけのヒントを。",
    },
    {
      icon: "∞",
      title: "気軽に何度でも",
      body: "1枚引きから3枚スプレッドまで。忙しい日常の合間に、気になった瞬間にすぐ占えます。スマホでもサクサク。",
    },
  ];

  return (
    <section
      id="features"
      className="bg-white/40 px-6 py-20 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3">
          <span className="lumiere-divider">Our Features</span>
          <h2 className="text-center font-serif text-3xl text-lumiere-ink md:text-4xl">
            あなたに寄り添うタロット占い
          </h2>
        </div>

        <div className="grid w-full gap-5 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className="flex flex-col gap-5 rounded-3xl border border-lumiere-lavender-100 bg-lumiere-card-feature p-7 shadow-card"
            >
              <span
                aria-hidden
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lumiere-lavender-100 font-serif text-xl text-lumiere-purple-600"
              >
                {f.icon}
              </span>
              <h3 className="font-serif text-xl text-lumiere-ink">{f.title}</h3>
              <p className="text-sm leading-relaxed text-lumiere-ink/70">
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section id="experience" className="px-6 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3">
          <span className="lumiere-divider">How it works</span>
          <h2 className="text-center font-serif text-3xl text-lumiere-ink md:text-4xl">
            占いの流れ
          </h2>
        </div>

        <div className="flex w-full flex-col items-center gap-4 md:flex-row md:items-stretch md:gap-3">
          <StepCard step="STEP 1" title="悩みを入力">
            <div className="flex flex-col gap-3">
              <div className="rounded-xl border border-lumiere-lavender-100 bg-lumiere-pink-50 px-4 py-5 text-xs leading-relaxed text-lumiere-ink/60">
                今の悩みや気になることを
                <br />
                自由に入力してください…
                <div className="mt-3 text-right text-[10px] text-lumiere-mute">0 / 200</div>
              </div>
              <div className="rounded-full bg-lumiere-button py-2.5 text-center text-xs font-medium text-white">
                次へ
              </div>
            </div>
          </StepCard>

          <Arrow />

          <StepCard step="STEP 2" title="カードを選ぶ">
            <div className="flex flex-col items-center gap-4 pt-4">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-20 w-12 rounded-md border ${
                      i === 1
                        ? "-translate-y-2 border-lumiere-rose-500 bg-gradient-to-br from-lumiere-pink-100 to-lumiere-lavender-100 shadow-card"
                        : "border-lumiere-lavender-200 bg-white"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-lumiere-ink/60">
                直感でカードを選んでください
              </span>
            </div>
          </StepCard>

          <Arrow />

          <StepCard step="STEP 3" title="結果を見る">
            <div className="flex flex-col items-center gap-3 pt-2">
              <div className="relative h-28 w-20 overflow-hidden rounded-md border border-lumiere-purple-300/60 bg-gradient-to-br from-lumiere-lavender-100 to-white">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url(/cards/17-star.jpg)" }}
                  aria-hidden
                />
                <span className="absolute left-0.5 top-0.5 z-10 rounded bg-white/85 px-1 py-0.5 text-[8px] tracking-widest text-lumiere-purple-700">
                  XVII
                </span>
                <span className="absolute bottom-0.5 right-0.5 z-10 rounded bg-white/85 px-1 py-0.5 text-[8px] tracking-widest text-lumiere-purple-700">
                  XVII
                </span>
              </div>
              <span className="text-[11px] uppercase tracking-widest text-lumiere-purple-700">
                THE STAR
              </span>
              <span className="text-xs text-lumiere-ink/60">恋愛運</span>
              <span className="font-serif text-2xl text-lumiere-rose-500">92%</span>
            </div>
          </StepCard>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="flex w-full flex-1 flex-col gap-5 rounded-3xl border border-lumiere-lavender-100 bg-white p-6 shadow-card md:max-w-xs">
      <header className="flex flex-col gap-1">
        <span className="lumiere-divider !gap-2 !text-[10px]">{step}</span>
        <h3 className="font-serif text-lg text-lumiere-ink">{title}</h3>
      </header>
      <div className="flex-1">{children}</div>
    </article>
  );
}

function Arrow() {
  return (
    <span
      aria-hidden
      className="hidden text-2xl text-lumiere-lavender-300 md:flex md:items-center"
    >
      →
    </span>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="bg-white/40 px-6 py-20 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3">
          <span className="lumiere-divider">Pricing</span>
          <h2 className="text-center font-serif text-3xl text-lumiere-ink md:text-4xl">
            料金プラン
          </h2>
        </div>

        <div className="grid w-full gap-5 md:grid-cols-2">
          {/* 無料プラン */}
          <article className="flex flex-col gap-5 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
            <header className="flex flex-col gap-2">
              <h3 className="font-serif text-xl text-lumiere-ink">無料プラン</h3>
            </header>
            <ul className="flex flex-col gap-3 text-sm text-lumiere-ink/75">
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-1 text-lumiere-gold">
                  ✦
                </span>
                お試し鑑定
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-1 text-lumiere-gold">
                  ✦
                </span>
                一部機能利用可
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-1 text-lumiere-gold">
                  ✦
                </span>
                まずは気軽に体験
              </li>
            </ul>
            <Link
              href="/reading/single"
              className="mt-2 rounded-full border border-lumiere-purple-300 bg-white py-3 text-center text-sm font-medium text-lumiere-purple-700 transition hover:bg-lumiere-lavender-50"
            >
              無料で試す
            </Link>
          </article>

          {/* 有料プラン */}
          <article className="relative flex flex-col gap-5 rounded-3xl bg-lumiere-cta p-8 text-white shadow-card-lg">
            <span className="absolute -top-3 right-6 rounded-full bg-lumiere-button px-4 py-1 text-[11px] font-medium tracking-wider shadow-glow">
              おすすめ
            </span>
            <header className="flex flex-col gap-2">
              <h3 className="font-serif text-xl">有料鑑定プラン</h3>
              <p className="font-serif text-3xl text-lumiere-rose-300">
                {new Intl.NumberFormat("ja-JP", {
                  style: "currency",
                  currency: "JPY",
                }).format(980)}
                〜
              </p>
            </header>
            <ul className="flex flex-col gap-3 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-1 text-lumiere-rose-300">
                  ✦
                </span>
                詳細な鑑定全展開
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-1 text-lumiere-rose-300">
                  ✦
                </span>
                相性・詳細鑑定対応
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-1 text-lumiere-rose-300">
                  ✦
                </span>
                保存・印刷・共有可
              </li>
            </ul>
            <Link
              href="/reading/three"
              className="mt-2 rounded-full bg-white py-3 text-center text-sm font-medium text-lumiere-purple-700 shadow-glow transition hover:bg-lumiere-pink-50"
            >
              有料鑑定を始める
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "本当に無料で試せますか？",
      a: "はい、無料プランで基本的な鑑定をお試しいただけます。登録不要のお試し体験もご用意しております。気軽にカードからのヒントをお楽しみください。",
    },
    {
      q: "会員登録は必要ですか？",
      a: "1枚引き・3枚スプレッドの基本鑑定は登録不要で体験いただけます。鑑定履歴の保存や有料鑑定をご利用の際は、メールアドレスでの登録をお願いしております。",
    },
    {
      q: "結果はどのくらいで表示されますか？",
      a: "カードを引いた直後に結果と解釈をお届けします。AIによる個別解釈の場合も、通常10秒以内に表示されます。",
    },
    {
      q: "スマホからも利用できますか？",
      a: "はい、スマホ・タブレット・PCいずれからも快適にご利用いただけます。アプリのインストールは不要です。",
    },
  ];

  return (
    <section id="faq" className="px-6 py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-3">
          <span className="lumiere-divider">FAQ</span>
          <h2 className="text-center font-serif text-3xl text-lumiere-ink md:text-4xl">
            よくある質問
          </h2>
        </div>

        <div className="flex w-full flex-col gap-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-lumiere-lavender-100 bg-white px-5 py-4 shadow-card open:bg-lumiere-pink-50"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
                <div className="flex items-center gap-3 text-sm font-medium text-lumiere-ink">
                  <span
                    aria-hidden
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-lumiere-rose-400 text-[11px] font-semibold text-white"
                  >
                    Q
                  </span>
                  {f.q}
                </div>
                <span
                  aria-hidden
                  className="text-lumiere-mute transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pl-9 text-sm leading-relaxed text-lumiere-ink/75">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="bg-lumiere-cta px-6 py-24 text-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
        <h2 className="font-serif text-3xl leading-tight md:text-4xl">
          あなたの恋のヒント、
          <br />
          今すぐ受け取ろう
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-white/80">
          まずは無料で、気になる未来をタロットでのぞいてみませんか？
        </p>
        <Link
          href="/reading/single"
          className="inline-flex items-center gap-2 rounded-full bg-lumiere-button px-12 py-4 text-base font-medium shadow-glow transition hover:opacity-95"
        >
          <span aria-hidden className="text-lumiere-gold">
            ✦
          </span>
          今すぐ占う
          <span aria-hidden className="text-lumiere-gold">
            ✦
          </span>
        </Link>
        <p className="text-xs text-white/60">
          ※やさしく寄り添う、恋愛特化のタロット鑑定サービスです
        </p>
      </div>
    </section>
  );
}
