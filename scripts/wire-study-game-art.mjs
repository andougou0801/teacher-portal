// あとから ふえた もやもやの絵（moya-art-*.js）と 図（figure8.js）を
// icons.js・sw.js・data.js に つなぎこむ。
//
//   使いかた： node scripts/wire-study-game-art.mjs
//
// ★なぜ スクリプトに するか（決定146）
//   絵は 何人もの 担当が 同時に 作る。その人たちに 共有ファイル（icons.js・sw.js）を
//   さわらせると **おたがいを 上書きして こわれる**（じっさいに 起きた）。
//   だから 絵係は `moya-art-*.js` の 1ファイルだけを 作り、つなぎこみは ここで まとめて やる。
//
// ★`sw.js` の CORE に 入れわすれた ファイルは **オフラインの ときだけ 動かない**。
//   画面では 気づけない。いちばん 見えにくい こわれ方なので 機械で やる。
import fs from "node:fs";

const ICONS = "public/study-game/js/icons.js";
const SW = "public/study-game/sw.js";
const DATA = "public/study-game/js/data.js";

// [ファイルの しっぽ, 大文字の しっぽ, 関数名の しっぽ]
const MODS = [
  ["y1", "Y1", "Y1"], ["y2", "Y2", "Y2"], ["y3", "Y3", "Y3"],
  ["z1", "Z1", "Z1"], ["z2", "Z2", "Z2"], ["z3", "Z3", "Z3"],
  ["t1", "T1", "T1"], ["t2", "T2", "T2"], ["t3", "T3", "T3"],
];

let icons = fs.readFileSync(ICONS, "utf8");
let added = 0;
for (const [file, up, fn] of MODS) {
  const path = `public/study-game/js/moya-art-${file}.js`;
  if (!fs.existsSync(path)) { console.log(`・moya-art-${file}.js は まだ ない`); continue; }
  if (icons.includes(`moya-art-${file}.js`)) continue;
  // ① import
  const lastImport = icons.lastIndexOf('} from "./moya-art-');
  const eol = icons.indexOf("\n", lastImport);
  icons = icons.slice(0, eol + 1) +
    `import { moyaArt${fn}, MOYA_NAMES_${up}, MOYA_ART_${up} } from "./moya-art-${file}.js";\n` +
    icons.slice(eol + 1);
  // ② MOYA_NAMES に まぜる
  const namesEnd = icons.indexOf("\n};", icons.indexOf("export const MOYA_NAMES = {"));
  icons = icons.slice(0, namesEnd) + `\n  ...MOYA_NAMES_${up},` + icons.slice(namesEnd);
  // ③ moya() の ふりわけ（さいごの if の あと）
  const ret = icons.indexOf("  return moyaArt(id, mood, size);");
  icons = icons.slice(0, ret) +
    `  if (MOYA_ART_${up}[id]) return moyaArt${fn}(id, mood, size);\n` +
    icons.slice(ret);
  added++;
}
if (added) fs.writeFileSync(ICONS, icons);
console.log(`icons.js に つないだ もやもやの ファイル：${added}`);

// ── sw.js の CORE。足りない js を ぜんぶ 入れる ──
let sw = fs.readFileSync(SW, "utf8");
const jsFiles = fs.readdirSync("public/study-game/js").filter((n) => n.endsWith(".js"));
const missing = jsFiles.filter((n) => !sw.includes(`"js/${n}"`));
if (missing.length) {
  const anchor = sw.indexOf('"js/figure7.js",');
  const eol = sw.indexOf("\n", anchor);
  sw = sw.slice(0, eol + 1) + missing.map((n) => `  "js/${n}",`).join("\n") + "\n" + sw.slice(eol + 1);
  // 版を 上げる（上げないと 古いキャッシュが のこる）
  sw = sw.replace(/const VERSION = "sg-v(\d+)"/, (m, n) => `const VERSION = "sg-v${Number(n) + 1}"`);
  fs.writeFileSync(SW, sw);
}
console.log(`sw.js の CORE に 足した：${missing.length}件${missing.length ? "（" + missing.join(" ") + "）" : ""}`);
console.log(`sw.js の 版：${sw.match(/const VERSION = "([^"]+)"/)[1]}`);

// ── data.js の V を 上げる（問題データの キャッシュを 捨てる）──
let data = fs.readFileSync(DATA, "utf8");
const before = data.match(/const V = "(\d+)"/)[1];
data = data.replace(/const V = "(\d+)"/, (m, n) => `const V = "${Number(n) + 1}"`);
fs.writeFileSync(DATA, data);
console.log(`data.js の V：${before} → ${data.match(/const V = "(\d+)"/)[1]}`);
