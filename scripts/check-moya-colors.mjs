// もやもやの 体の色が 近すぎないかを 機械で 見る。
//
//   使いかた： node scripts/check-moya-colors.mjs [--all] [--limit=12]
//
// ★なぜ いるか（決定161）
//   絵係は 同時に 何人も 走る。**それぞれが「いまある色」を 測って 選ぶ**ので、
//   あとから できた ファイルと ぶつかる。じっさいに 3回 起きた：
//     ・t3 の 7色のうち 4色が z1/t1/t2 と ΔE 3.6〜12.7
//     ・z1 の 8色ぜんぶを 選び直し（ちょうもや ↔ しごと4もや が ΔE 3.6）
//     ・p1 の 8色のうち 3色が q1/q2 と ΔE 6.06〜6.57
//   **人の 目では 気づけない。**48pxで ならべても「同じ色」に 見えるだけで、
//   どの ファイルの どの子と ぶつかって いるかは 分からない。
//
// ★ΔE25 は もう 出せない。既存どうしが そう ならんで いない（決定144）。
//   だから **「下から N組」を ならべて 見る**道具に する。しきい値で 止めない。
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = join(root, "public", "study-game", "js");

/** #RRGGBB → CIELab（D65・sRGB） */
function lab(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = [f((n >> 16) & 255), f((n >> 8) & 255), f(n & 255)];
  const x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047;
  const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
  const z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883;
  const k = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * k(y) - 16, 500 * (k(x) - k(y)), 200 * (k(y) - k(z))];
}
const dE = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/**
 * 1体の「体の色」を 取り出す。
 * ★**`color:` フィールドが 体の色**。どの ファイルも これを 持って いる
 *   （29ファイルぜんぶで 確かめた）。
 * ★さいしょは「かたまりの 中の 最初の fill」で 取って いた。**まちがい。**
 *   最初の fill は 共通の すみ色（線の色）で、**3組が ΔE 0.00 に 見えた**。
 *   じっさいは keitai3moya #CE0AFF / kuraberu3moya #3A00AD で ちがって いた。
 *   **道具を 作ったら、まず 道具を うたがう。**
 * ★1体は ファイルに 2回 出る（PARTS と ART）。さいしょだけ のこす。
 */
function bodies(src, file) {
  const out = [];
  const seen = new Set();
  for (const m of src.matchAll(/^ {2}([a-z][a-z0-9]{3,}): \{/gm)) {
    const seg = src.slice(m.index, m.index + 4000);
    const col = seg.match(/^ +color: "(#[0-9A-Fa-f]{6})"/m);
    const name = seg.match(/name: "([^"]+)"/);
    if (!col || seen.has(m[1])) continue;
    seen.add(m[1]);
    out.push({ id: m[1], name: name ? name[1] : "", hex: col[1].toUpperCase(), file });
  }
  return out;
}

const all = [];
for (const name of readdirSync(jsDir).filter((n) => /^moya-art.*\.js$/.test(n))) {
  all.push(...bodies(readFileSync(join(jsDir, name), "utf8"), name));
}
for (const b of all) b.lab = lab(b.hex);

const pairs = [];
for (let i = 0; i < all.length; i++) {
  for (let j = i + 1; j < all.length; j++) {
    pairs.push({ a: all[i], b: all[j], d: dE(all[i].lab, all[j].lab) });
  }
}
pairs.sort((x, y) => x.d - y.d);

const args = process.argv.slice(2);
const limit = Number((args.find((a) => a.startsWith("--limit=")) || "--limit=12").slice(8));
const ds = pairs.map((p) => p.d).sort((a, b) => a - b);
const near = new Map();
for (const p of pairs) {
  if (!near.has(p.a.id) || near.get(p.a.id).d > p.d) near.set(p.a.id, { d: p.d, with: p.b });
  if (!near.has(p.b.id) || near.get(p.b.id).d > p.d) near.set(p.b.id, { d: p.d, with: p.a });
}
const nd = [...near.values()].map((v) => v.d).sort((a, b) => a - b);
console.log(`もやもや：${all.length}体／ファイル ${new Set(all.map((b) => b.file)).size}`);
console.log(`どの2体を とっても いちばん 近いのは ΔE ${ds[0].toFixed(2)}`);
console.log(`「いちばん 近い となり」の ΔE：中央値 ${nd[Math.floor(nd.length / 2)].toFixed(2)}／最小 ${nd[0].toFixed(2)}`);
console.log(`\n■ 近い 組 下から ${limit}組（**同じ ファイルの 中は 形で 分かれて いれば よい。
　ちがう ファイル どうし＝ちがう 学年なら、48pxで となりに 出る ことは 少ない**）`);
for (const p of pairs.slice(0, limit)) {
  const same = p.a.file === p.b.file ? "（同じファイル）" : "";
  console.log(
    `  ΔE ${p.d.toFixed(2).padStart(6)}  ${p.a.hex} ${p.a.id}（${p.a.file}）` +
      ` ↔ ${p.b.hex} ${p.b.id}（${p.b.file}）${same}`,
  );
}
if (args.includes("--all")) {
  console.log("\n■ ぜんぶの 体の色");
  for (const b of all.sort((x, y) => x.lab[0] - y.lab[0])) {
    console.log(`  L*${b.lab[0].toFixed(0).padStart(3)}  ${b.hex}  ${b.id.padEnd(22)} ${b.file}`);
  }
}
