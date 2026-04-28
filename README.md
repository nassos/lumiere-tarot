# Lumière Tarot

**恋愛特化のタロット占いサイト。** 22 枚のメジャーアルカナで 1 枚引きと 3 枚スプレッドができ、AI が質問の文脈に合わせて個別の解釈を返します。

> 「恋の迷いに、タロットがそっと答える」

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

---

## 開発の経緯

土曜の朝に「占いサイトって、もう少し AI で個別に解釈してくれてもいいんじゃないか」と思い立って始めたら、夜には MVP から AI 解釈バックエンドまで動くものができていた、というプロジェクトです。

ChatGPT を毎日触っていると、固定テンプレが返ってくるだけの占いサイトに違和感を覚えるようになりました。占い師に対面で見てもらえば文脈を読んだ解釈をくれるけれど 1 回数千円。「カードを引く儀式感」と「文脈を読む AI 解釈」の両立を、無料でやれる場所をつくる、というのが出発点でした。

個人開発のスピード感を引き出すために、Claude Code（CLI）と Codex を「検証可能タスク専任の AI 社員」として並列稼働させる体制を組んでいます。設計判断・ブランド方向は自分、定型実装やテストは Codex、調査・統合判断は Claude Code、という分担です。

---

## 主要機能

| 機能 | 内容 |
|---|---|
| **1 枚引き** | 質問を 1 文書いてカードを 1 枚引く |
| **3 枚スプレッド** | 過去・現在・未来をカード 3 枚で読む |
| **AI 個別解釈** | 質問とカードを OpenAI 互換 API に渡し、ストリーミング表示 |
| **結果の共有 URL** | `/r/[shortId]` で結果を永続保存し、SNS でシェア可能 |
| **「あなたを表す 1 枚」診断** | 3 問でメジャーアルカナの 1 枚を提示する診断コンテンツ |
| **22 カード詳細ページ** | 各カードの恋愛での意味まで掘り下げた SSG ページ（SEO ロングテール） |

---

## 技術スタック

| レイヤー | 技術 | 採用理由 |
|---|---|---|
| フレームワーク | Next.js 15（App Router）| SSG + Streaming + SEO 設計が一発で揃う |
| 言語 | TypeScript（strict） | 個人開発でも型がないと夜眠れない |
| スタイル | Tailwind CSS 3 | 速度命、カスタムテーマで Lumière のブランド色を定義 |
| AI ランタイム | OpenAI SDK（`gpt-5.4-mini` default） | コスト最安・自動キャッシュ・自宅 LM 互換 |
| データ永続化 | Supabase（PostgreSQL + RLS） | バイラル装置の結果保存とレート制限カウンタ |
| 解析 | GA4（`@next/third-parties/google`） | 公式 wrapper |
| インフラ | Vercel | Next.js と 1:1 |

---

## 設計上の主な意思決定

### 1. AI ランタイムを Anthropic SDK → OpenAI 互換 API に乗り換え

最初は Anthropic SDK + Claude Haiku 4.5 で組んでいましたが、`scripts/compare-models.ts` で実測比較したうえで OpenAI SDK に乗り換えました。

- **Haiku 4.5**: フォーマット遵守が弱い、prompt caching の最低長 4,096 tok に届かず実質キャッシュ無効
- **Sonnet 4.6**: 品質はいいが価格は約 3 倍
- **`gpt-5.4-mini`**: 入力 25% 安・出力 10% 安、≥1,024 tok の prefix で自動キャッシュ
- **決め手**: OpenAI 互換 API は Ollama / vLLM / LM Studio がすべて実装している。将来 7〜13B 級の自宅 LM へ移行する際、`baseURL` を変えるだけで切り替えられる

### 2. provider-agnostic な prompt 設計

`lib/prompt.ts` を低レベル primitive と高レベル adapter に分離し、`buildAnthropicRequest()` と `buildOpenAIRequest()` を併設。本気で気が変わったら 30 行で Anthropic に戻せるし、`baseURL` を変えれば自宅 LM にも向けられます。

### 3. 22 カード SSG + per-card OG でロングテール SEO

22 枚それぞれを `/cards/[slug]` で `generateStaticParams` により静的化し、`generateMetadata` でカード別の title / description / canonical / OpenGraph を出力。さらに各カードに「恋愛での意味」セクションを置くことで、「[カード名] 恋愛」「[カード名] 復縁」のロングテールクエリを 22 ページ × 数バリエーションで取りに行く設計です。

### 4. バイラル装置（結果共有 URL + OG 画像）

引いた結果は `nanoid` で 10 文字の shortId を発行し、`/r/[shortId]` で誰でも閲覧可能な共有 URL になります。OG 画像は per-result で動的生成（Vercel 本番）/ 静的フォールバック（Windows ローカルの `next/og` バグ回避）を `process.env.VERCEL` で分岐。

### 5. IP × 日次レート制限

`/api/interpret` と `/api/readings` に IP ハッシュ（SHA-256 + pepper）ベースの日次レート制限を実装。生 IP は保存しない設計。env で上限を可変（`LUMIERE_INTERPRET_RATE_LIMIT` / `LUMIERE_READINGS_RATE_LIMIT`）。

---

## ディレクトリ構成

```
lumiere-tarot/
├── app/
│   ├── api/
│   │   ├── interpret/        # AI 解釈ストリーミング API
│   │   └── readings/         # 結果保存 + レート制限
│   ├── cards/[slug]/         # 22 カード詳細（SSG + 恋愛での意味）
│   ├── diagnose/             # 「あなたを表す 1 枚診断」
│   │   └── result/[slug]/    # 結果ページ + per-card OG 画像
│   ├── r/[id]/               # 結果の共有 URL + per-result OG 画像
│   ├── reading/{single,three}/ # 1 枚引き / 3 枚スプレッド
│   ├── about, privacy, terms  # 法務・案内ページ
│   ├── sitemap.ts, robots.ts
│   └── layout.tsx, page.tsx
├── components/
│   ├── TarotCard.tsx, CardBack.tsx, CardFlipper.tsx
│   ├── AiInterpretation.tsx  # 解釈の streaming 表示
│   └── ShareBar.tsx          # X / LINE / Instagram / DL / Web Share
├── lib/
│   ├── cards.ts              # 22 枚 + 恋愛での意味
│   ├── prompt.ts             # provider-agnostic prompt builder
│   ├── diagnose.ts           # 64 通り → 22 枚マッピング
│   ├── db.ts                 # Supabase クライアント
│   ├── rate-limit.ts         # 共通レート制限ロジック
│   ├── short-id.ts, share-text.ts, draw.ts
└── supabase/
    └── migrations/           # readings + interpret_attempts
```

---

## ローカル起動

```bash
cp .env.example .env.local
# 必要な env を埋める（OpenAI key、Supabase URL/anon/service_role 等）

npm install
npm run dev
# http://localhost:3000

# 動作確認
npm run typecheck
npm run build

# AI モデル比較（要 API Key）
npm run compare:models    # Anthropic
npm run compare:openai    # OpenAI
```

Supabase スキーマは `supabase/migrations/` の SQL を Supabase ダッシュボードの SQL エディタで実行してください。

---

## 既知の制約と判断

- **`next/og` の Windows ローカルバグ**: `@vercel/og` 同梱フォントのパス解決が `ERR_INVALID_URL` になるため、ローカルでは静的フォールバック画像に redirect しています。Vercel 本番では動的 OG が動きます
- **login 未実装**: 公開直後は匿名運用で反応観察に集中。課金導入時（Stripe）と同時に Supabase Auth を導入予定
- **マイナーアルカナ未対応**: メジャー 22 枚で「最小で意味のあるデッキ」として MVP 化、Phase 3 で追加予定

---

## ライセンス

MIT License — [LICENSE](LICENSE) を参照してください。
