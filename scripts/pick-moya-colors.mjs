// これから 作る もやもやの 体の色を **まとめ役が 先に 決める**。
//
//   使いかた： node scripts/pick-moya-colors.mjs 44
//
// ★なぜ これを 作るか（決定169）
//   5年の とき、絵係が 何人も 同時に 走り、**それぞれが「いまある色」を 測って
//   選んだ**ので、あとから できた ファイルと ぶつかった。3回 起きた（決定161）。
//   しまいには **p3 が q2 から にげ、q2 が p3 から にげて、2分で ΔE2.36 に
//   もどる**という 追いかけっこに なった。止めたのは まとめ役が 色を 1つ
//   計算して「これを つかえ」と 指定した ときだった。
//   **なら さいしょから まとめ役が ぜんぶ 決めれば よい。**
//
// ★決め方
//   いまある 色（moya-art*.js の `color:`）を ぜんぶ 読み、
//   候補の 格子（色あい 1度きざみ × 彩度 × 明るさ）から
//   **「いちばん 近い 相手との ΔE」が いちばん 大きい色**を 1つずつ 取って いく
//   （貪欲法／farthest-point）。取った 色も つぎからは「いまある色」に 入れる。
//
// ★明るさは L*10〜90 に おさめる。まっ白・まっ黒は 48pxで 顔が 消える。
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = join(root, "public", "study-game", "js");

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

/** HSL → #RRGGBB */
function hsl(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const t = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x]
    : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + t.map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0").toUpperCase()).join("");
}

// ── いまある 体の色 ──
const have = [];
for (const name of readdirSync(jsDir).filter((n) => /^moya-art.*\.js$/.test(n))) {
  const src = readFileSync(join(jsDir, name), "utf8");
  const seen = new Set();
  for (const m of src.matchAll(/^ {2}([a-z][a-z0-9]{3,}): \{/gm)) {
    const seg = src.slice(m.index, m.index + 4000);
    const col = seg.match(/^ +color: "(#[0-9A-Fa-f]{6})"/m);
    if (!col || seen.has(m[1])) continue;
    seen.add(m[1]);
    have.push(lab(col[1].toUpperCase()));
  }
}

// ── 候補の 格子 ──
const cand = [];
for (let h = 0; h < 360; h += 2) {
  for (const s of [0.25, 0.4, 0.55, 0.7, 0.85, 1]) {
    for (let l = 0.14; l <= 0.88; l += 0.04) {
      const hex = hsl(h, s, l);
      const L = lab(hex);
      if (L[0] < 10 || L[0] > 90) continue;
      cand.push({ hex, lab: L, h, s, l });
    }
  }
}

const want = Number(process.argv[2] || 44);
const taken = [];
const pool = [...have];
for (let i = 0; i < want; i++) {
  let best = null;
  for (const c of cand) {
    let min = Infinity;
    for (const p of pool) {
      const d = dE(c.lab, p);
      if (d < min) min = d;
      if (min <= (best ? best.min : 0)) break;
    }
    if (!best || min > best.min) best = { ...c, min };
  }
  taken.push(best);
  pool.push(best.lab);
}

console.log(`いまある もやもや：${have.length}体`);
console.log(`えらんだ 色：${taken.length}色`);
console.log(`いちばん きゅうくつな ところ：ΔE ${Math.min(...taken.map((t) => t.min)).toFixed(2)}`);
console.log("（参考：いまある 221体どうしの いちばん 近い となりは 中央値 13.9・最小 3.17）\n");
for (const [i, t] of taken.entries()) {
  console.log(
    `${String(i + 1).padStart(2)}  ${t.hex}  h${String(t.h).padStart(3)} s${String(Math.round(t.s * 100)).padStart(3)} ` +
      `L*${String(Math.round(t.lab[0])).padStart(2)}  いちばん近い相手との ΔE ${t.min.toFixed(1)}`,
  );
}
