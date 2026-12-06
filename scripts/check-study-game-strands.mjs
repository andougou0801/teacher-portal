// すじ（strand）の つけわすれ・つけまちがいを さがす。
// つかい方: node scripts/check-study-game-strands.mjs
import { readFileSync } from "node:fs";
import { STRAND_OF, STRAND_NAMES } from "../public/study-game/js/strands.js";

const man = JSON.parse(
  readFileSync(new URL("../public/study-game/data/manifest.json", import.meta.url), "utf8"),
);

const subjectOf = {};
const titleOf = {};
const order = [];
for (const g of man.grades || []) {
  for (const u of g.units || []) {
    subjectOf[u.unitId] = g.subject;
    titleOf[u.unitId] = u.title;
    order.push(u.unitId);
  }
}

const errors = [];
const warns = [];

// ① 知らない 単元id が 入って いないか
for (const id of Object.keys(STRAND_OF)) {
  if (!subjectOf[id]) errors.push(`${id}: そんな単元は ない`);
  else if (subjectOf[id] !== "math") errors.push(`${id}: 算数では ない（${subjectOf[id]}）`);
  if (!STRAND_NAMES[STRAND_OF[id]]) errors.push(`${id}: すじ「${STRAND_OF[id]}」に 名前が ない`);
}

// ② 算数の 単元で すじが ついて いない もの（まとめ だけは よい）
for (const id of order) {
  if (subjectOf[id] !== "math") continue;
  if (STRAND_OF[id]) continue;
  if (/まとめ/.test(titleOf[id] || "")) continue;
  errors.push(`${id}「${titleOf[id]}」: すじが ついて いない`);
}

// ③ 1本に 1単元しか ない すじ（前も つぎも 出ない ので 見せる いみが ない）
const bucket = {};
for (const id of order) {
  const s = STRAND_OF[id];
  if (!s) continue;
  (bucket[s] = bucket[s] || []).push(id);
}
for (const [s, list] of Object.entries(bucket)) {
  if (list.length < 2) warns.push(`すじ「${STRAND_NAMES[s]}」は ${list.length}単元 しか ない`);
}

// ④ すじの 中で 学年が もどって いないか（ならびは manifest 順）
for (const [s, list] of Object.entries(bucket)) {
  let last = 0;
  for (const id of list) {
    const g = (man.grades || []).find((x) => (x.units || []).some((u) => u.unitId === id))?.grade || 0;
    if (g < last) errors.push(`すじ「${STRAND_NAMES[s]}」: ${id} で 学年が ${last} → ${g} に もどる`);
    last = g;
  }
}

console.log("算数の単元", order.filter((id) => subjectOf[id] === "math").length);
console.log("すじが ついた単元", Object.keys(STRAND_OF).length, "／ すじの数", Object.keys(bucket).length);
for (const [s, list] of Object.entries(bucket)) {
  console.log(`  ${STRAND_NAMES[s]}（${list.length}）: ${list.map((id) => titleOf[id]).join(" → ")}`);
}
if (warns.length) {
  console.log("\n気をつける こと");
  warns.forEach((w) => console.log("  ・" + w));
}
if (errors.length) {
  console.log("\nまちがい", errors.length, "件");
  errors.forEach((e) => console.log("  ×" + e));
  process.exit(1);
}
console.log("\nまちがいは ありません");
