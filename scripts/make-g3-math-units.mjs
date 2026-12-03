// 3年（算数）の単元ファイルの ひな形を **3学期ぶん いっぺんに** 作る。問題は まだ入れない。
//
//   使いかた： node scripts/make-g3-math-units.mjs
//
// ★なぜ いっぺんに 作るか（運営者の 2026-12-03 の 案）
//   2年までは 1学期→2学期→3学期と 順に 作って いたが、
//   **算数は 学期の あいだに つながりが ない**（国語の 漢字のように
//   「前の 学期で ならった 字しか つかえない」が ない）。
//   だから 22単元 ぜんぶ 先に 作って、問題係を **同時に** 走らせられる。
//
// ★中身は 学習指導要領（平成29年告示・第2章第3節 算数・第3学年）の 原文で 確かめた
//   （国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/chap2-3.htm）。
//   3年で はじめて 出て くる ところ：
//     A(1)   万の単位／10倍・100倍・1000倍・1/10
//     A(2)   3位数・4位数の加減とその筆算
//     A(3)   2位数3位数に1位数2位数をかける乗法とその筆算
//     A(4)   **除法**（意味・余り・除法と乗法減法の関係）
//     A(5)   **小数**（1/10の位）と その加減
//     A(6)   **分数**（単位分数の幾つ分・同分母の加減）
//     A(7)   数量の関係を表す式（**□を用いる**）
//     A(8)   **そろばん**
//     B(1)   二等辺三角形・正三角形／角／円（中心・半径・直径）・球
//     C(1)   長さ（km）・重さ（g・kg）
//     C(2)   **秒**／時刻と時間を求める
//     D(1)   表／**棒グラフ**
//   〔用語・記号〕等号　不等号　小数点　1/10の位　数直線　分母　分子　**÷**
//   ★3年から ÷ が つかえる（2年までは 検査で 止めて いた）。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const manifestPath = join(root, "docs", "study-game", "questions", "manifest.json");

export const G3_MATH = [
  // ───────── 1学期 ─────────
  { unitId: "x01", term: 1, order: 1, title: "かけ算の きまり", youryou: "A(3)ア(ウ)・内容の取扱い(3)",
    monster: "kukuhyoumoya", building: "kukunohyou",
    skills: [
      { id: "x01-hyou", name: "九九の 表を 読む", power: "read" },
      { id: "x01-zero", name: "0と 1の かけ算", power: "count" },
      { id: "x01-kimari", name: "かけ算の きまりを つかう", power: "count" },
    ] },
  { unitId: "x02", term: 1, order: 2, title: "わり算", youryou: "A(4)ア(ア)(イ)(エ)",
    monster: "warimoya", building: "warizanhiroba",
    skills: [
      { id: "x02-imi", name: "わり算の いみ", power: "read" },
      { id: "x02-toubun", name: "同じ数ずつ 分ける", power: "count" },
      { id: "x02-keisan", name: "わり算の 計算", power: "count" },
    ] },
  { unitId: "x03", term: 1, order: 3, title: "たし算と ひき算の ひっ算", youryou: "A(2)ア(ア)(イ)",
    monster: "hissan3moya", building: "hissanotou",
    skills: [
      { id: "x03-tasu", name: "3けた・4けたの たし算", power: "count" },
      { id: "x03-hiku", name: "3けた・4けたの ひき算", power: "count" },
      { id: "x03-bun", name: "文の もんだい", power: "read" },
    ] },
  { unitId: "x04", term: 1, order: 4, title: "長い 長さ（km）", youryou: "C(1)ア(ア)(イ)",
    monster: "kiromoya", building: "kirononomichi",
    skills: [
      { id: "x04-tani", name: "km と m", power: "compare" },
      { id: "x04-michinori", name: "道のりと きょり", power: "compare" },
      { id: "x04-keisan", name: "長さの 計算", power: "count" },
    ] },
  { unitId: "x05", term: 1, order: 5, title: "あまりの ある わり算", youryou: "A(4)ア(ア)",
    monster: "amarimoya", building: "amarinokura",
    skills: [
      { id: "x05-amari", name: "あまりを 出す", power: "count" },
      { id: "x05-tashikame", name: "答えの たしかめ", power: "count" },
      { id: "x05-bamen", name: "あまりを どう するか", power: "read" },
    ] },
  { unitId: "x06", term: 1, order: 6, title: "大きい かず（一億まで）", youryou: "A(1)ア(ア)(イ)(ウ)",
    monster: "okumoya", building: "okunokura",
    skills: [
      { id: "x06-yomu", name: "大きい かずを 読む", power: "count" },
      { id: "x06-bai", name: "10倍・100倍と 1/10", power: "count" },
      { id: "x06-daisho", name: "かずの 大小（＞＜）", power: "compare" },
    ] },
  { unitId: "x07", term: 1, order: 7, title: "ぼうグラフと 表", youryou: "D(1)ア(ア)(イ)",
    monster: "bougurafumoya", building: "gurafunooka",
    skills: [
      { id: "x07-yomu", name: "ぼうグラフを 読む", power: "read" },
      { id: "x07-memori", name: "めもりの 大きさ", power: "compare" },
      { id: "x07-hyou", name: "表に まとめる", power: "read" },
    ] },
  { unitId: "x08", term: 1, order: 8, title: "かけ算の ひっ算（2けた×1けた）", youryou: "A(3)ア(ア)",
    monster: "kakehissanmoya", building: "kakezankoubou3",
    skills: [
      { id: "x08-kurikomi", name: "くり上がりの ない ひっ算", power: "count" },
      { id: "x08-kuriari", name: "くり上がりの ある ひっ算", power: "count" },
      { id: "x08-bun", name: "文の もんだい", power: "read" },
    ] },
  // ───────── 2学期 ─────────
  { unitId: "x09", term: 2, order: 9, title: "円と 球", youryou: "B(1)ア(ウ)",
    monster: "enmoya", building: "ennohiroba",
    skills: [
      { id: "x09-chushin", name: "中心・半径・直径", power: "shape" },
      { id: "x09-kaku", name: "コンパスで かく", power: "shape" },
      { id: "x09-kyu", name: "球の こと", power: "shape" },
    ] },
  { unitId: "x10", term: 2, order: 10, title: "かけ算の ひっ算（3けた×1けた）", youryou: "A(3)ア(ア)",
    monster: "sanketamoya", building: "sanketakoubou",
    skills: [
      { id: "x10-hissan", name: "3けた×1けたの ひっ算", power: "count" },
      { id: "x10-kufu", name: "計算の くふう", power: "count" },
      { id: "x10-bun", name: "文の もんだい", power: "read" },
    ] },
  { unitId: "x11", term: 2, order: 11, title: "時間と 秒", youryou: "C(2)ア(ア)(イ)",
    monster: "byoumoya", building: "byounotokei",
    skills: [
      { id: "x11-byou", name: "秒を しる", power: "compare" },
      { id: "x11-motomeru", name: "時こくと 時間を 出す", power: "count" },
      { id: "x11-tani", name: "時間の たんい", power: "compare" },
    ] },
  { unitId: "x12", term: 2, order: 12, title: "重さ（g と kg）", youryou: "C(1)ア(ア)(イ)",
    monster: "omosamoya", building: "hakarinoie",
    skills: [
      { id: "x12-hakaru", name: "はかりを 読む", power: "compare" },
      { id: "x12-tani", name: "g と kg と t", power: "compare" },
      { id: "x12-keisan", name: "重さの 計算", power: "count" },
    ] },
  { unitId: "x13", term: 2, order: 13, title: "小数", youryou: "A(5)ア(ア)",
    monster: "shousuumoya", building: "shousuunotou",
    skills: [
      { id: "x13-imi", name: "小数の いみ", power: "read" },
      { id: "x13-yomu", name: "小数を 読む・書く", power: "count" },
      { id: "x13-daisho", name: "小数の 大小", power: "compare" },
    ] },
  { unitId: "x14", term: 2, order: 14, title: "分数", youryou: "A(6)ア(ア)(イ)",
    monster: "bunsuumoya", building: "bunsuunoie",
    skills: [
      { id: "x14-imi", name: "分数の いみ", power: "read" },
      { id: "x14-tani", name: "単位分数の いくつ分", power: "count" },
      { id: "x14-daisho", name: "分数の 大小", power: "compare" },
    ] },
  { unitId: "x15", term: 2, order: 15, title: "三角形と 角", youryou: "B(1)ア(ア)(イ)",
    monster: "sankakumoya3", building: "sankakunomon",
    skills: [
      { id: "x15-nitouhen", name: "二等辺三角形", power: "shape" },
      { id: "x15-seisankaku", name: "正三角形", power: "shape" },
      { id: "x15-kaku", name: "角の 大きさ", power: "compare" },
    ] },
  { unitId: "x16", term: 2, order: 16, title: "□を つかった 式", youryou: "A(7)ア(ア)",
    monster: "shikakumoya", building: "shikakunomon",
    skills: [
      { id: "x16-arawasu", name: "ばめんを □の 式に する", power: "read" },
      { id: "x16-motomeru", name: "□に 入る かずを 出す", power: "count" },
      { id: "x16-yomu", name: "式と 図を つなぐ", power: "read" },
    ] },
  // ───────── 3学期 ─────────
  { unitId: "x17", term: 3, order: 17, title: "かけ算の ひっ算（2けた×2けた）", youryou: "A(3)ア(ア)",
    monster: "nikenikemoya", building: "nikenikekoubou",
    skills: [
      { id: "x17-hissan", name: "2けた×2けたの ひっ算", power: "count" },
      { id: "x17-mitsumori", name: "答えの 見つもり", power: "compare" },
      { id: "x17-bun", name: "文の もんだい", power: "read" },
    ] },
  { unitId: "x18", term: 3, order: 18, title: "小数の たし算・ひき算", youryou: "A(5)ア(イ)",
    monster: "shousuukeisanmoya", building: "shousuukoubou",
    skills: [
      { id: "x18-tasu", name: "小数の たし算", power: "count" },
      { id: "x18-hiku", name: "小数の ひき算", power: "count" },
      { id: "x18-bun", name: "文の もんだい", power: "read" },
    ] },
  { unitId: "x19", term: 3, order: 19, title: "分数の たし算・ひき算", youryou: "A(6)ア(ウ)",
    monster: "bunsuukeisanmoya", building: "bunsuukoubou",
    skills: [
      { id: "x19-tasu", name: "分数の たし算", power: "count" },
      { id: "x19-hiku", name: "分数の ひき算", power: "count" },
      { id: "x19-bun", name: "文の もんだい", power: "read" },
    ] },
  { unitId: "x20", term: 3, order: 20, title: "そろばん", youryou: "A(8)ア(ア)(イ)",
    monster: "sorobanmoya", building: "sorobandou",
    skills: [
      { id: "x20-yomu", name: "そろばんの かずを 読む", power: "read" },
      { id: "x20-oku", name: "かずを 入れる", power: "count" },
      { id: "x20-keisan", name: "そろばんで 計算", power: "count" },
    ] },
  { unitId: "x21", term: 3, order: 21, title: "かけ算と わり算の つかい分け", youryou: "A(3)イ・A(4)イ",
    monster: "tsukaiwakemoya", building: "wakaremichi",
    skills: [
      { id: "x21-erabu", name: "かけ算か わり算か", power: "read" },
      { id: "x21-bai", name: "何倍かを 出す", power: "count" },
      { id: "x21-bun", name: "2つの 式で とく", power: "read" },
    ] },
  { unitId: "x22", term: 3, order: 22, title: "3年の まとめ", youryou: "第3学年 ぜんたい",
    monster: "shimemoya", building: "shimenomon",
    skills: [
      { id: "x22-kazu", name: "かずと 計算", power: "count" },
      { id: "x22-zukei", name: "かたちと たんい", power: "shape" },
      { id: "x22-bunshou", name: "文の もんだい", power: "read" },
    ] },
];

function main() {
  let made = 0;
  for (const u of G3_MATH) {
    const file = join(unitDir, `g3-math-${u.unitId}.json`);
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
          grade: 3,
          subject: "math",
          term: u.term,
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
  }
  console.log(`作った単元：${made}`);

  const m = JSON.parse(readFileSync(manifestPath, "utf8"));
  for (const term of [1, 2, 3]) {
    let group = m.grades.find((g) => g.grade === 3 && g.subject === "math" && g.term === term);
    if (!group) {
      group = { grade: 3, subject: "math", term, units: [] };
      m.grades.push(group);
    }
    for (const u of G3_MATH.filter((x) => x.term === term)) {
      if (group.units.some((x) => x.unitId === u.unitId)) continue;
      group.units.push({
        unitId: u.unitId,
        title: u.title,
        order: u.order,
        file: `units/g3-math-${u.unitId}.json`,
        monster: u.monster,
        building: u.building,
        skills: u.skills,
      });
    }
    group.units.sort((a, b) => a.order - b.order);
    console.log(`3年算数 ${term}学期：${group.units.length}単元`);
  }
  m.grades.sort(
    (a, b) =>
      a.grade - b.grade ||
      (a.subject === "math" ? 0 : 1) - (b.subject === "math" ? 0 : 1) ||
      a.term - b.term,
  );
  m.updated = new Date().toISOString().slice(0, 10);
  writeFileSync(manifestPath, JSON.stringify(m, null, 2) + "\n", "utf8");
}

main();
