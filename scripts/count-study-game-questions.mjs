// 公開文（src/lib/tools.ts）に 書く 数を 数えなおす。
//
// ★なんのため
//   単元・問題・図の 数は tools.ts の 文の 中に 手で 書いて ある。
//   問題を 足すたびに ずれて いくのに、ずれても 誰も 気づけなかった。
//   2026-12-09 の 時点で「12054問」と 書いて あったが、本当は 12099問 だった（決定199）。
//   公開文を さわる 前に これを 走らせて、出た 数と 文を そろえる。
//
//   使い方： node scripts/count-study-game-questions.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "study-game", "data", "units");

const byGrade = {};
const skills = new Set();
let units = 0;
let total = 0;
let figures = 0;

for (const name of readdirSync(dir).sort()) {
  const m = name.match(/^g(\d)-.*\.json$/);
  if (!m) continue; // manifest.json など
  const unit = JSON.parse(readFileSync(join(dir, name), "utf8"));
  const items = unit.items || unit.questions || [];
  units += 1;
  total += items.length;
  byGrade[m[1]] = (byGrade[m[1]] || 0) + items.length;
  for (const item of items) {
    if (item.figure) figures += 1;
    if (item.skill) skills.add(item.skill);
  }
}

console.log(`単元　：${units}`);
console.log(`問題　：${total}`);
console.log(`図　　：${figures}（問題に figure が ついて いる 数）`);
console.log(`スキル：${skills.size}`);
for (const g of Object.keys(byGrade).sort()) console.log(`　${g}年：${byGrade[g]}問`);
