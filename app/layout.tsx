import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://lumiere-tarot.example.com";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
  preload: false,
});

const notoSerifJP = Noto_Serif_JP({
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif-jp",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lumière Tarot - 恋の迷いに、タロットがそっと答える。",
    template: "%s | Lumière Tarot",
  },
  description:
    "AI × 詳細解釈 + 相性鑑定対応のオンラインタロット鑑定。Lumière Tarot は、恋愛のお悩みにやさしく寄り添う、無料からはじめられるタロット占いサービスです。",
};

export const viewport: Viewport = {
  themeColor: "#fdf3f7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${cormorant.variable} ${notoSansJP.variable} ${notoSerifJP.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lumiere-purple-700 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          メインコンテンツへスキップ
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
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
          <span aria-hidden className="text-lumiere-gold">
            ✦
          </span>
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
        <div className="flex flex-wrap justify-center gap-5">
          <Link href="/cards" className="hover:text-lumiere-purple-600">
            カード一覧
          </Link>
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
