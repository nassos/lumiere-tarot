// Major Arcana 22枚の Rider-Waite-Smith Tarot 画像を Wikimedia Commons から取得して
// public/cards/ に保存するスクリプト。Pamela Colman Smith の原画は public domain。
//
// 使い方: tarot-site/ で `npm run cards:download`
// Node 20+（fetch がグローバルに使える）が必要。

import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "cards");

// Wikimedia Commons の Rider-Waite-Smith Tarot ファイル名 → ローカル保存名
const CARDS = [
  { id: 0, src: "RWS_Tarot_00_Fool.jpg", out: "00-fool.jpg" },
  { id: 1, src: "RWS_Tarot_01_Magician.jpg", out: "01-magician.jpg" },
  { id: 2, src: "RWS_Tarot_02_High_Priestess.jpg", out: "02-high-priestess.jpg" },
  { id: 3, src: "RWS_Tarot_03_Empress.jpg", out: "03-empress.jpg" },
  { id: 4, src: "RWS_Tarot_04_Emperor.jpg", out: "04-emperor.jpg" },
  { id: 5, src: "RWS_Tarot_05_Hierophant.jpg", out: "05-hierophant.jpg" },
  { id: 6, src: "RWS_Tarot_06_Lovers.jpg", out: "06-lovers.jpg" },
  { id: 7, src: "RWS_Tarot_07_Chariot.jpg", out: "07-chariot.jpg" },
  { id: 8, src: "RWS_Tarot_08_Strength.jpg", out: "08-strength.jpg" },
  { id: 9, src: "RWS_Tarot_09_Hermit.jpg", out: "09-hermit.jpg" },
  { id: 10, src: "RWS_Tarot_10_Wheel_of_Fortune.jpg", out: "10-wheel-of-fortune.jpg" },
  { id: 11, src: "RWS_Tarot_11_Justice.jpg", out: "11-justice.jpg" },
  { id: 12, src: "RWS_Tarot_12_Hanged_Man.jpg", out: "12-hanged-man.jpg" },
  { id: 13, src: "RWS_Tarot_13_Death.jpg", out: "13-death.jpg" },
  { id: 14, src: "RWS_Tarot_14_Temperance.jpg", out: "14-temperance.jpg" },
  { id: 15, src: "RWS_Tarot_15_Devil.jpg", out: "15-devil.jpg" },
  { id: 16, src: "RWS_Tarot_16_Tower.jpg", out: "16-tower.jpg" },
  { id: 17, src: "RWS_Tarot_17_Star.jpg", out: "17-star.jpg" },
  { id: 18, src: "RWS_Tarot_18_Moon.jpg", out: "18-moon.jpg" },
  { id: 19, src: "RWS_Tarot_19_Sun.jpg", out: "19-sun.jpg" },
  { id: 20, src: "RWS_Tarot_20_Judgement.jpg", out: "20-judgement.jpg" },
  { id: 21, src: "RWS_Tarot_21_World.jpg", out: "21-world.jpg" },
];

const BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const USER_AGENT =
  "LumiereTarotImageDownloader/1.0 (https://github.com/nassos/hayate-cc-company; tarot-site MVP)";

await mkdir(OUT_DIR, { recursive: true });

let succeeded = 0;
let failed = 0;
const failures = [];

for (const card of CARDS) {
  const url = BASE + card.src;
  const dest = join(OUT_DIR, card.out);

  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": USER_AGENT },
    });

    if (!res.ok) {
      console.error(
        `✗ ${pad(card.id)}. ${card.src} → HTTP ${res.status} ${res.statusText}`,
      );
      failed++;
      failures.push(card);
      continue;
    }

    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(dest, buf);
    console.log(
      `✓ ${pad(card.id)}. ${card.out.padEnd(28)} (${(buf.length / 1024).toFixed(1)} KB)`,
    );
    succeeded++;
  } catch (e) {
    console.error(`✗ ${pad(card.id)}. ${card.src} → ${e.message}`);
    failed++;
    failures.push(card);
  }
}

console.log("");
console.log(`Done. ${succeeded}/${CARDS.length} succeeded, ${failed} failed.`);
console.log(`Saved to: ${OUT_DIR}`);

if (failed > 0) {
  console.log("");
  console.log("Failed downloads — please check the Wikimedia Commons file name");
  console.log("  https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck");
  console.log("and either fix `src` in this script or place the file manually:");
  for (const f of failures) {
    console.log(`  - ${f.src} → public/cards/${f.out}`);
  }
}

console.log("");
console.log(
  "ライセンス: Rider-Waite-Smith Tarot (1909) by Pamela Colman Smith / A.E. Waite — public domain.",
);

function pad(n) {
  return String(n).padStart(2, "0");
}
