import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "月夜の卓 - タロット占い",
    template: "%s | 月夜の卓",
  },
  description:
    "メジャーアルカナ22枚のタロットで、今日のあなたへヒントを。1枚引きと過去・現在・未来の3枚スプレッドが選べます。",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="star-field relative">
        <div className="relative z-10 flex min-h-screen flex-col">
          <header className="border-b border-white/5 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
              <Link href="/" className="font-serif text-2xl text-mystic-gold">
                月夜の卓
              </Link>
              <nav className="flex items-center gap-6 text-sm text-white/70">
                <Link href="/reading/single" className="hover:text-mystic-gold">
                  1枚引き
                </Link>
                <Link href="/reading/three" className="hover:text-mystic-gold">
                  3枚スプレッド
                </Link>
                <Link href="/about" className="hover:text-mystic-gold">
                  当サイトについて
                </Link>
              </nav>
            </div>
          </header>

          <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
            {children}
          </main>

          <footer className="border-t border-white/5">
            <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
              <p>占いの結果は娯楽目的のものです。重要な決断は信頼できる方とご相談ください。</p>
              <div className="flex gap-4">
                <Link href="/terms" className="hover:text-mystic-gold">
                  利用規約
                </Link>
                <Link href="/privacy" className="hover:text-mystic-gold">
                  プライバシー
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
