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

// ★名ぼを 手で 書いて いた ときの 事故（決定167）
//   ここは y1〜t3 の 9ファイルを **手で ならべた 名ぼ**だった。
//   5年の p1〜q3 の 6ファイルが できた とき、名ぼに 入って いないので
//   **だまって とばされた**。「icons.js に つないだ：0」と 出るだけ。
//   しかも sw.js の CORE には 入る（あちらは フォルダを 読んで いる）ので、
//   オフラインでも エラーに ならず、**5年の もやもやが 1体も 出ない**まま
//   気づけない ところだった。
//   だから **フォルダを 読んで、ファイルが 名のって いる 名まえを そのまま 使う**。
const mods = [];
for (const n of fs.readdirSync("public/study-game/js").sort()) {
  const m = /^moya-art-([a-z0-9]+)\.js$/.exec(n);
  if (!m) continue;
  const src = fs.readFileSync(`public/study-game/js/${n}`, "utf8");
  const fn = src.match(/export function (moyaArt[A-Za-z0-9]*)/)?.[1];
  const art = src.match(/export (?:const|\{[^}]*?)\s*(MOYA_ART_[A-Z0-9]+)/)?.[1] ||
    src.match(/(MOYA_ART_[A-Z0-9]+)/)?.[1];
  const names = src.match(/(MOYA_NAMES_[A-Z0-9]+)/)?.[1];
  if (!fn || !art || !names) { console.log(`× ${n}: 名のって いる 名まえが 読めない。手で 見ること`); continue; }
  mods.push({ file: m[1], fn, art, names });
}

let icons = fs.readFileSync(ICONS, "utf8");
let added = 0;
for (const { file, fn, art, names } of mods) {
  if (icons.includes(`moya-art-${file}.js`)) continue;
  // ① import
  const lastImport = icons.lastIndexOf('} from "./moya-art-');
  const eol = icons.indexOf("\n", lastImport);
  icons = icons.slice(0, eol + 1) +
    `import { ${fn}, ${names}, ${art} } from "./moya-art-${file}.js";\n` +
    icons.slice(eol + 1);
  // ② MOYA_NAMES に まぜる
  const namesEnd = icons.indexOf("\n};", icons.indexOf("export const MOYA_NAMES = {"));
  icons = icons.slice(0, namesEnd) + `\n  ...${names},` + icons.slice(namesEnd);
  // ③ moya() の ふりわけ（さいごの if の あと）
  const ret = icons.indexOf("  return moyaArt(id, mood, size);");
  icons = icons.slice(0, ret) +
    `  if (${art}[id]) return ${fn}(id, mood, size);\n` +
    icons.slice(ret);
  added++;
  console.log(`  つないだ: moya-art-${file}.js（${fn} / ${art} / ${names}）`);
}
if (added) fs.writeFileSync(ICONS, icons);
console.log(`icons.js に つないだ もやもやの ファイル：${added}／ぜんぶで ${mods.length}ファイル`);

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
