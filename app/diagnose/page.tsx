import type { Metadata } from "next";
import DiagnoseClient from "./DiagnoseClient";

export const metadata: Metadata = {
  title: "あなたを表す1枚診断",
  description:
    "3 つの質問に答えるだけで、22 枚のメジャーアルカナの中から今のあなたを表す 1 枚をお届けします。Lumière Tarot の無料タロット診断。",
  alternates: { canonical: "/diagnose" },
  openGraph: {
    title: "あなたを表す1枚診断 | Lumière Tarot",
    description:
      "3 つの質問に答えるだけで、22 枚のタロットから今のあなたを表す 1 枚を診断します。",
    type: "website",
  },
};

export default function DiagnosePage() {
  return <DiagnoseClient />;
}
