# Tarot card images

Major Arcana 22枚の画像を `00-fool.jpg` 〜 `21-world.jpg` の規約で配置するディレクトリ。

## 取得方法

```bash
cd tarot-site
npm run cards:download
```

スクリプトは Wikimedia Commons から **Rider-Waite-Smith Tarot (1909)** の画像を取得します。
原画は Pamela Colman Smith / A.E. Waite による作品で **public domain**。

## 命名規則
- `<id 2桁>-<英名 kebab-case>.jpg`
- 例: `00-fool.jpg`, `17-star.jpg`, `21-world.jpg`

## 任意の画像差し替え
ブランドに合わせたオリジナル画像を使う場合も、上記の命名でこのディレクトリに置けばコード側はそのまま動作します。
画像が無い場合は、絵文字 (`Card.icon`) + カード名のフォールバック表示になります。
