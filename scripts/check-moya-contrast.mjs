// もやもやの **しるしが 体の上で 読めるか**を 機械で 見る。
//
//   使いかた： node scripts/check-moya-contrast.mjs [moya-art-r1.js …]
//              （ファイルを 書かないと moya-art*.js ぜんぶ）
//
// ★なぜ いるか（決定179）
//   まとめ役が 絵係に「この色は 明るいから しるしは こい色に」と
//   **目で 見て** 書いて わたした。絵係が 実測したら **2つ 外れて いた**
//   （#C266FF は クリームで 2.91、#C24E00 は 4.40。どちらも 4.5に 届かない）。
//   明るさは 目では 当てられない。**測る。**
//
// ★WCAG の 相対輝度で コントラスト比を 出す。4.5 を 下まわる ものを ならべる。
// ★もやの つぶ（soft）は **わざと 体に 近い 色**なので はずす。
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = join(root, "public", "study-game", "js");

/** WCAG の 相対輝度 */
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((p) => p.split(/[\\/]/).pop())
  : readdirSync(jsDir).filter((n) => /^moya-art.*\.js$/.test(n));

const bad = [];
let bodies = 0;
for (const name of files) {
  // ★コメントの 中の 色は かぞえない。
  //   絵係は「となりの 子は #FF3333」の ように **ほかの 体の色を
  //   メモで 書いて いる**。それを しるしと 思って 2件 出した。
  const src = readFileSync(join(jsDir, name), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, (s) => s.replace(/#[0-9A-Fa-f]{6}/g, "#______"))
    .replace(/\/\/[^\n]*/g, (s) => s.replace(/#[0-9A-Fa-f]{6}/g, "#______"));
  const seen = new Set();
  // ★1体ぶんの かたまりは **つぎの 体の はじまりまで**で 切る。
  //   さいしょ「6000字ぶん」で 切って いたので となりの 体まで 読み、
  //   ほかの 子の 体の色を「読めない しるし」と 言って 148件 出した。
  //   決定174（まるごと 同じ 問題）と 同じ まちがい方。
  //   **新しい 検査は まず 既存に かけて、出すぎたら 判定を うたがう。**
  const starts = [...src.matchAll(/^ {2}([a-z][a-z0-9]{3,}): \{/gm)];
  for (let si = 0; si < starts.length; si++) {
    const m = starts[si];
    const end = si + 1 < starts.length ? starts[si + 1].index : src.length;
    const seg = src.slice(m.index, end);
    const body = seg.match(/^ +color: "(#[0-9A-Fa-f]{6})"/m);
    if (!body || seen.has(m[1])) continue;
    seen.add(m[1]);
    bodies++;
    const bodyHex = body[1].toUpperCase();
    // soft（もやの つぶ）は わざと 体に 近い 色。はずす。
    const soft = (seg.match(/^ +soft: "(#[0-9A-Fa-f]{6})"/m) || [])[1]?.toUpperCase();
    const used = new Set();
    for (const c of seg.matchAll(/#[0-9A-Fa-f]{6}/g)) used.add(c[0].toUpperCase());
    for (const hex of used) {
      if (hex === bodyHex || hex === soft) continue;
      const r = ratio(bodyHex, hex);
      // ★すみ色（輪かく）は 体より ずっと こいので ふつう 通る。
      //   通らない ものだけ ならべる。
      if (r < 4.5) bad.push({ file: name, id: m[1], bodyHex, hex, r });
    }
  }
}

bad.sort((a, b) => a.r - b.r);
console.log(`もやもや ${bodies}体／ファイル ${files.length}`);
console.log(`体の上で **コントラスト比 4.5 を 下まわる 色**： ${bad.length}件\n`);
for (const b of bad) {
  console.log(
    `  ${b.r.toFixed(2).padStart(5)}  ${b.id.padEnd(22)} 体 ${b.bodyHex} ↔ ${b.hex}  (${b.file})`,
  );
}
if (!bad.length) console.log("  なし");
console.log(
  "\n★4.5を 下まわる 色が ぜんぶ まちがいとは かぎりません。" +
    "\n  かげ・うすい つぶ・体の 一部の 色分けなら そのままで よい。" +
    "\n  **しるし（もよう）に つかって いたら 読めません。**その ときだけ 直すこと。",
);
