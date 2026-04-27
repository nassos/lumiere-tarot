# 月夜の卓 (Tsukiyo no Taku) — Tarot Site MVP

メジャーアルカナ22枚のタロット占いサイト。1枚引きと過去・現在・未来の3枚スプレッドが選べる。

## スタック

- Next.js 15 (App Router) / TypeScript / React 19
- Tailwind CSS 3
- 占いロジックはクライアントサイド乱数（サーバー処理なし）
- データは `lib/cards.ts` にハードコード（22枚 × 正逆位置）

## セットアップ

```bash
cd tarot-site
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く。

## スクリプト

| コマンド | 用途 |
|---------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | 本番ビルド |
| `npm run start` | 本番サーバー起動（要 build 済み） |
| `npm run lint` | Lint |
| `npm run typecheck` | TypeScript 型チェック |

## 構成

```
tarot-site/
├── app/
│   ├── layout.tsx        # 共通レイアウト・ヘッダー・フッター
│   ├── page.tsx          # トップ
│   ├── globals.css       # Tailwind + テーマ
│   ├── reading/
│   │   ├── single/       # 1枚引き
│   │   └── three/        # 3枚スプレッド
│   ├── about/            # 当サイトについて
│   ├── terms/            # 利用規約
│   └── privacy/          # プライバシー
├── components/
│   ├── TarotCard.tsx     # 結果用カード
│   └── CardBack.tsx      # 裏面カード（演出用）
└── lib/
    ├── cards.ts          # 22枚のメジャーアルカナデータ
    └── draw.ts           # ドロー関数 / スプレッド定義
```

## 次のステップ候補（MVP後）

- マイナーアルカナ56枚を追加（合計78枚化）
- カード結果の SEO 個別ページ（/cards/[slug]）
- localStorage に占い履歴を保存
- シェア用 OGP 画像の動的生成
- GA4 / PostHog の計測導入
- 単発課金 or サブスクの導線（Stripe 連携）

## 法的留意点

- 占い結果は娯楽目的の旨をフッター・規約で明示済み
- 効果断定や保証表現を避ける文言にしている
- アクセス解析や広告を入れる場合は、プライバシーポリシーと Cookie 同意の更新が必要
