// 2年3学期（算数）の単元ファイルの ひな形を 作る。問題は まだ入れない。
//
//   使いかた： node scripts/make-g2-term3-units.mjs
//
// ★中身は 学習指導要領（平成29年告示・第2章第3節 算数・第2学年）の 原文で 確かめた。
//   （国立教育政策研究所 https://erid.nier.go.jp/files/COFS/h29e/chap2-3.htm）
//   2年に のこって いた 中身は この6つ：
//     C(1)ア(ア) 長さの単位（ミリメートル(mm)，センチメートル(cm)，**メートル(m)**）
//     A(2)イ(ア) 数量の関係に着目し，計算の仕方を考えたり…（テープ図で 考える）
//     A(1)ア(カ) **1/2，1/3など簡単な分数**について知ること
//     B(1)ア(ウ) 正方形や長方形の面で構成される**箱の形**をしたものについて理解し，
//                それらを構成したり分解したりすること
//     A(1)ア(エ) 一つの数をほかの数の**積**としてみる ＋
//     A(3)ア(オ) 簡単な場合について，**2位数と1位数との乗法**の計算の仕方を知ること
//     （さいごの v22 は 2年ぜんたいの まとめ）
// ★〔用語・記号〕は 2年までで「直線 直角 頂点 辺 面 単位 × ＞ ＜」。
//   **÷ は 3年**なので、ここでは ぜったいに つかわない。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const manifestPath = join(root, "docs", "study-game", "questions", "manifest.json");

export const G2_TERM3 = [
  {
    unitId: "v17",
    order: 17,
    title: "長い ものの ながさ（m）",
    youryou: "C(1)ア(ア)(イ)",
    monster: "meetorumoya",
    building: "nagasanomichi",
    skills: [
      { id: "v17-tani", name: "m と cm", power: "compare" },
      { id: "v17-yomu", name: "ながい ものを はかる", power: "compare" },
      { id: "v17-keisan", name: "ながさの けいさん", power: "count" },
    ],
  },
  {
    unitId: "v18",
    order: 18,
    title: "図を つかって かんがえよう",
    youryou: "A(2)イ(ア)",
    monster: "teepumoya",
    building: "zunokoya",
    skills: [
      { id: "v18-yomu", name: "テープ図を よむ", power: "read" },
      { id: "v18-shiki", name: "図から しきを 作る", power: "read" },
      { id: "v18-toku", name: "図で ときほぐす", power: "count" },
    ],
  },
  {
    unitId: "v19",
    order: 19,
    title: "分数（1/2・1/3・1/4）",
    youryou: "A(1)ア(カ)",
    monster: "bunmoya",
    building: "wakenohiroba",
    skills: [
      { id: "v19-wakeru", name: "おなじ 大きさに 分ける", power: "shape" },
      { id: "v19-yomu", name: "分数を よむ", power: "read" },
      { id: "v19-kurabe", name: "大きさを くらべる", power: "compare" },
    ],
  },
  {
    unitId: "v20",
    order: 20,
    title: "はこの形",
    youryou: "B(1)ア(ウ)",
    monster: "hakomoya",
    building: "hakonokoubou",
    skills: [
      { id: "v20-men", name: "面を 見る", power: "shape" },
      { id: "v20-hen", name: "辺と ちょうてん", power: "shape" },
      { id: "v20-tsukuru", name: "はこを 組み立てる", power: "shape" },
    ],
  },
  {
    unitId: "v21",
    order: 21,
    title: "ばいと 大きい かけ算",
    youryou: "A(1)ア(エ)・A(3)ア(オ)",
    monster: "baimoya",
    building: "bainotou",
    skills: [
      { id: "v21-bai", name: "なんばい", power: "count" },
      { id: "v21-shiki", name: "ばいの しき", power: "read" },
      { id: "v21-ookii", name: "2けたに かける", power: "count" },
    ],
  },
  {
    unitId: "v22",
    order: 22,
    title: "2年の まとめ",
    youryou: "第2学年 ぜんたい",
    monster: "shiagemoya",
    building: "shiagenohiroba",
    skills: [
      { id: "v22-kazu", name: "かずと けいさん", power: "count" },
      { id: "v22-katachi", name: "かたちと ながさ", power: "shape" },
      { id: "v22-bunshou", name: "文の もんだい", power: "read" },
    ],
  },
];

function main() {
  let made = 0;
  for (const u of G2_TERM3) {
    const file = join(unitDir, `g2-math-${u.unitId}.json`);
    if (existsSync(file)) {
      console.log(`・${u.unitId} は すでに ある（さわらない）`);
      continue;
    }
    writeFileSync(
      file,
      JSON.stringify(
        {
          schemaVersion: 1,
          unitId: u.unitId,
          grade: 2,
          subject: "math",
          term: 3,
          order: u.order,
          title: u.title,
          monster: u.monster,
          building: u.building,
          skills: u.skills,
          items: [],
        },
        null,
        2,
      ) + "\n",
      "utf8",
    );
    made++;
    console.log(`○ ${u.unitId} ${u.title}（${u.youryou}）`);
  }

  const m = JSON.parse(readFileSync(manifestPath, "utf8"));
  let group = m.grades.find((g) => g.grade === 2 && g.subject === "math" && g.term === 3);
  if (!group) {
    group = { grade: 2, subject: "math", term: 3, units: [] };
    m.grades.push(group);
  }
  for (const u of G2_TERM3) {
    if (group.units.some((x) => x.unitId === u.unitId)) continue;
    group.units.push({
      unitId: u.unitId,
      title: u.title,
      order: u.order,
      file: `units/g2-math-${u.unitId}.json`,
      monster: u.monster,
      building: u.building,
      skills: u.skills,
    });
  }
  group.units.sort((a, b) => a.order - b.order);
  m.grades.sort(
    (a, b) =>
      a.grade - b.grade ||
      (a.subject === "math" ? 0 : 1) - (b.subject === "math" ? 0 : 1) ||
      a.term - b.term,
  );
  m.updated = new Date().toISOString().slice(0, 10);
  writeFileSync(manifestPath, JSON.stringify(m, null, 2) + "\n", "utf8");
  console.log(`\n作った単元：${made}／manifest の2年算数3学期：${group.units.length}単元`);
}

main();
