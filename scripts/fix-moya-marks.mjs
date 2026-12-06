// 体が 明るい もやもやの、**見えない しるし**を こい色に 変える。
//
//   使いかた： node scripts/fix-moya-marks.mjs [--dry]
//
// ★なぜ いるか（決定179・182）
//   クリーム `#FFF4E2` は この ゲームの しるしの 色。
//   体が 明るい もやもやでは **体と ほとんど 同じ 明るさ**に なり、消える。
//   いちばん ひどいのは くらべもや2（#E8E63A）で **コントラスト比 1.22**。
//   白い 紙に 白で かいて いるのと 同じ。
//
// ★どこを 変えて、どこを 変えないか（ここが いちばん 大事）
//   クリームが 使われる ところは 2種類 ある。
//     ① **すみ色の ふちが ある**（`fill="#FFF4E2" stroke="${INK}"`）
//        … ふちで 形が 読めるので **見える**。さわらない。
//        口・まど・ふだ など 51か所が これ。
//     ② **ふちが ない**（`fill="none" stroke="#FFF4E2"` の 線や、
//        stroke なしの ぬりつぶし）… **見えない**。ここだけ 変える。
//   さいしょ「3.0未満の 53体」を ぜんぶ 直そうと したが、
//   その うち 18体は ①だけ だった。**測った 数字より、
//   どう 描かれて いるかを 見る。**
//
// ★代わりの 色の 決め方
//   体の 色あい（H）と あざやかさ（S）は そのままに、
//   明るさ（L）を **コントラスト比 4.5 に とどくまで** 下げる。
//   そうすると その子の 色の なかまの こい色に なり、
//   ばらばらの 黒を 置くより 絵として まとまる。
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = join(root, "public", "study-game", "js");
const CREAM = "#FFF4E2";
const WANT = 4.5; // 文字の きじゅん。図形の 3.0 より きびしく する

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

function toHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  const l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}
function toHex(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const t = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x]
    : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + t.map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0").toUpperCase()).join("");
}

/** 体の 色あいを のこした まま、比が WANT に とどく いちばん 明るい こい色 */
function darkFor(body) {
  const [h, s] = toHsl(body);
  for (let l = 0.3; l >= 0.02; l -= 0.01) {
    const hex = toHex(h, Math.min(1, s), l);
    if (ratio(body, hex) >= WANT) return hex;
  }
  return "#0A0A0A";
}

/** ふちの ない クリームか（＝見えない しるしか） */
function isBare(tag) {
  if (/stroke="#FFF4E2"/.test(tag)) return true; // クリームの 線そのもの
  const hasInk = /stroke="\$\{(?:INK|ink)\}"/.test(tag) || /stroke="#2B2A28"/i.test(tag);
  return !hasInk; // ぬりつぶしで ふちが ない
}

const dry = process.argv.includes("--dry");
let monsters = 0, places = 0;
const rows = [];
for (const name of readdirSync(jsDir).filter((n) => /^moya-art.*\.js$/.test(n))) {
  const path = join(jsDir, name);
  let src = readFileSync(path, "utf8");
  const starts = [...src.matchAll(/^ {2}([a-z][a-z0-9]{3,}): \{/gm)];
  const seen = new Set();
  const edits = [];
  for (let i = 0; i < starts.length; i++) {
    const id = starts[i][1];
    if (seen.has(id)) continue;
    seen.add(id);
    const a = starts[i].index;
    const b = i + 1 < starts.length ? starts[i + 1].index : src.length;
    const seg = src.slice(a, b);
    const body = (seg.match(/^ +color: "(#[0-9A-Fa-f]{6})"/m) || [])[1];
    if (!body) continue;
    const bodyHex = body.toUpperCase();
    if (ratio(bodyHex, CREAM) >= 3.0) continue; // いまの まま 見える
    const dark = darkFor(bodyHex);
    let hit = 0;
    // この かたまりの 中の「図形タグ」と「関数よびだし」だけを 見る。
    // ★コメントの 中の 色は 変えない。
    const rep = (text) =>
      text
        .replace(/<[a-z]+\b[^>]*\/?>/g, (tag) =>
          tag.includes(CREAM) && isBare(tag) ? (hit += (tag.match(/#FFF4E2/g) || []).length, tag.split(CREAM).join(dark)) : tag,
        )
        .replace(/\b[a-zA-Z]+\([^)]*\)/g, (call) =>
          call.includes(CREAM) ? (hit += (call.match(/#FFF4E2/g) || []).length, call.split(CREAM).join(dark)) : call,
        );
    // コメントを よけて 置きかえる
    let out = "";
    let rest = seg;
    for (;;) {
      const m = /\/\*[\s\S]*?\*\/|\/\/[^\n]*/.exec(rest);
      if (!m) { out += rep(rest); break; }
      out += rep(rest.slice(0, m.index)) + m[0];
      rest = rest.slice(m.index + m[0].length);
    }
    if (hit) {
      edits.push([a, b, out]);
      monsters++;
      places += hit;
      rows.push({ id, body: bodyHex, dark, hit, r: ratio(bodyHex, dark), was: ratio(bodyHex, CREAM), name });
    }
  }
  if (edits.length && !dry) {
    for (const [a, b, out] of edits.reverse()) src = src.slice(0, a) + out + src.slice(b);
    writeFileSync(path, src, "utf8");
  }
}

rows.sort((x, y) => x.was - y.was);
console.log(`しるしを 変えた もやもや：${monsters}体／${places}か所\n`);
for (const r of rows) {
  console.log(
    `  ${r.id.padEnd(22)} 体 ${r.body}  ${CREAM} → ${r.dark}   ` +
      `比 ${r.was.toFixed(2)} → ${r.r.toFixed(2)}  (${r.hit}か所)`,
  );
}
if (dry) console.log("\n（--dry なので 書きこんで いません）");
