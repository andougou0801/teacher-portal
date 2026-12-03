// 算数の単元で つかえる漢字を「**その学年の 配当字まで**」に 広げる（決定138）。
//
// ★なぜ（2026-12-03 先生の判断）
//   これまで 算数は「**前の学年まで**」の漢字しか つかえなかった。
//   そのため 4年算数で 積・辺・位・仮・帯・垂・以・満 が つかえず、
//   「面せき」「へん」「かぶんすう」「いじょう」のような 混ぜ書きに なっていた。
//   4年の算数で 出てくる ことばは 4年の国語で 習う 字なので、
//   **学年の 中では 出会う**。読みやすさを とって 学年相当までに そろえる。
//
// ★すでに 書き終えた 問題は 変えない。広げるだけなので こわれない。
//   3年算数（x01〜x22）の 990問は かな書きの まま のこる。
//   読みやすさを そろえ直すなら 本文の 書きかえが 必要（別の 仕事）。
//
// 使い方： node scripts/widen-math-kanji.mjs [--grade=4] [--dry]
import fs from "node:fs";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const grade = Number((args.find((a) => a.startsWith("--grade=")) || "--grade=4").slice(8));

const pool = JSON.parse(fs.readFileSync("docs/study-game/questions/kanji-pool.json", "utf8"));
const cum = [];
for (let gi = 1; gi <= grade; gi++) {
  const h = pool.grades[String(gi)]?.haitou;
  if (!h) throw new Error(gi + "年の 配当表が ない");
  cum.push(...h);
}
const want = [...new Set(cum)];
if (want.length !== cum.length) throw new Error("配当表に かぶりが ある");
console.log(`${grade}年までの 配当字： ${want.length}字`);

const dir = "docs/study-game/questions/units/";
let changed = 0;
for (const f of fs.readdirSync(dir).filter((n) => n.startsWith(`g${grade}-math-`))) {
  const p = dir + f;
  const u = JSON.parse(fs.readFileSync(p, "utf8"));
  const before = u.allowedKanji?.length || 0;
  // 広げるだけ。もとに あって 配当表に ない字は のこす（記号などの ため）
  const merged = [...new Set([...(u.allowedKanji || []), ...want])];
  if (merged.length === before) continue;
  u.allowedKanji = merged;
  if (!dry) fs.writeFileSync(p, JSON.stringify(u, null, 2) + "\n");
  console.log(`  ${f}: ${before} → ${merged.length}`);
  changed++;
}
console.log(dry ? `（下見）${changed}ファイル` : `${changed}ファイルを 書きかえた`);
