import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lumière Tarot - 恋の迷いに、タロットがそっと答える。",
    template: "%s | Lumière Tarot",
  },
  description:
    "AI × 詳細解釈 + 相性鑑定対応のオンラインタロット鑑定。Lumière Tarot は、恋愛のお悩みにやさしく寄り添う、無料からはじめられるタロット占いサービスです。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-lumiere-lavender-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-serif text-lumiere-ink"
        >
          <span className="text-lumiere-gold">✦</span>
          <span className="text-xl font-semibold tracking-wider">
            Lumière Tarot
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-lumiere-ink/70 md:flex">
          <Link href="/#experience" className="transition hover:text-lumiere-purple-600">
            占い体験
          </Link>
          <Link href="/#features" className="transition hover:text-lumiere-purple-600">
            特徴
          </Link>
          <Link href="/#pricing" className="transition hover:text-lumiere-purple-600">
            料金
          </Link>
          <Link href="/#faq" className="transition hover:text-lumiere-purple-600">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/reading/single"
            className="hidden text-sm font-medium text-lumiere-purple-600 transition hover:text-lumiere-purple-700 sm:inline"
          >
            ログイン
          </Link>
          <Link
            href="/reading/single"
            className="rounded-full bg-lumiere-button px-5 py-2 text-sm font-medium text-white shadow-glow transition hover:opacity-95"
          >
            今すぐ無料で試す
          </Link>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-lumiere-lavender-100 bg-white/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-8 text-xs text-lumiere-mute md:flex-row md:justify-between">
        <p>© 2026 Lumière Tarot — All readings are for entertainment purposes.</p>
        <div className="flex gap-5">
          <Link href="/about" className="hover:text-lumiere-purple-600">
            About
          </Link>
          <Link href="/terms" className="hover:text-lumiere-purple-600">
            利用規約
          </Link>
          <Link href="/privacy" className="hover:text-lumiere-purple-600">
            プライバシー
          </Link>
        </div>
      </div>
    </footer>
  );
}
