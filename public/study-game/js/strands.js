// 単元の「すじ」＝ どの単元から つづいて いるか（決定187）。
//
// 本人の お願い③：
//   「単元の つながりが 分かる ようにしたい。算数で いうと
//     1けた＋1けた、くり上がりの ある 計算、2けた＋2けたなど」
//
// ★きかいで つけない。132単元の 題を ぜんぶ 見て 手で つけた。
//   ことばの 言いかえ（キーワード）で つけると「数」の 字を 拾いすぎて、
//   264単元の うち 66単元が 分けられず、通った ぶんも 当てに ならなかった
//   （`scripts/probe-study-game-strands.cjs`）。
//
// ★1単元は 1本の すじにだけ 入れる。
//   すじの 中の **となりどうしが つながって いる**ことが だいじなので、
//   「どちらにも 入る」ものは **子どもに とって つながりが 見える ほう**に 入れる。
//   例：「いくつと いくつ」は 数の しくみでも あるが、
//       たしざんの 前の 一歩と して 見せた ほうが 役に 立つ。
//
// ★「〇年の まとめ」は どの すじにも 入れない（つながりが ない ので）。
//
// ならびは `data.js` の `allUnits()` の 順（学年 → 単元ばんごう）を つかう。
// ここでは 入れものだけ きめて、順番は 持たない（二重に 持つと ずれる）。

/** すじの 名前（子どもに 見せる ことば） */
export const STRAND_NAMES = {
  kazu: "かずの しくみ",
  tashi: "たしざんと ひきざん",
  kake: "かけ算",
  wari: "わり算",
  shousuu: "小数",
  bunsuu: "分数",
  seisuu: "数の せいしつ",
  shiki: "式の きまり",
  zukei: "形",
  rittai: "立体の 形",
  menseki: "広さと かさ",
  nagasa: "長さ・かさ・重さ",
  jikan: "時こくと 時間",
  wariai: "わりあいと 比",
  zu: "図に かいて かんがえる",
  ichi: "ものの いち",
  data: "しらべて あらわす",
  soroban: "そろばん",
};

/** 単元id → すじ。算数132単元ぶん（国語は これから） */
export const STRAND_OF = {
  // ---- かずの しくみ ----
  u01: "kazu", u02: "kazu", u14: "kazu", u17: "kazu",
  v05: "kazu", v15: "kazu", x06: "kazu", z01: "kazu", z05: "kazu", p01: "kazu",

  // ---- たしざんと ひきざん ----
  // ★「いくつと いくつ」を ここに 入れる。たしざんの 前の 一歩だから。
  u03: "tashi", u04: "tashi", u05: "tashi", u06: "tashi", u09: "tashi",
  u11: "tashi", u13: "tashi", u18: "tashi",
  v02: "tashi", v03: "tashi", v07: "tashi", v16: "tashi", x03: "tashi",

  // ---- かけ算 ----
  v12: "kake", v13: "kake", v14: "kake", v21: "kake",
  x01: "kake", x08: "kake", x10: "kake", x17: "kake",

  // ---- わり算 ----
  x02: "wari", x05: "wari", x21: "wari", z02: "wari", z04: "wari",

  // ---- 小数 ----
  x13: "shousuu", x18: "shousuu", z09: "shousuu", z10: "shousuu", z17: "shousuu",
  p05: "shousuu", p06: "shousuu",

  // ---- 分数 ----
  v19: "bunsuu", x14: "bunsuu", x19: "bunsuu", z12: "bunsuu", z13: "bunsuu",
  p09: "bunsuu", p10: "bunsuu", p11: "bunsuu",
  r04: "bunsuu", r05: "bunsuu", r06: "bunsuu", r08: "bunsuu",

  // ---- 数の せいしつ ----
  p02: "seisuu", p03: "seisuu", p04: "seisuu",

  // ---- 式の きまり ----
  // 「けいさんの くふう」→「□を つかった 式」→「計算の きまり」→「文字と 式」
  v08: "shiki", x16: "shiki", z14: "shiki", r03: "shiki", r07: "shiki",

  // ---- 形（平面） ----
  u12: "zukei", u21: "zukei", v10: "zukei", v11: "zukei",
  x09: "zukei", x15: "zukei", z03: "zukei", z06: "zukei", z07: "zukei",
  p07: "zukei", p08: "zukei", p19: "zukei",
  r01: "zukei", r02: "zukei", r14: "zukei", r15: "zukei",

  // ---- 立体の 形 ----
  v20: "rittai", z15: "rittai", p20: "rittai",

  // ---- 広さと かさ ----
  z11: "menseki", p15: "menseki", p16: "menseki",
  r09: "menseki", r10: "menseki", r11: "menseki",

  // ---- 長さ・かさ・重さ ----
  u07: "nagasa", u10: "nagasa", v04: "nagasa", v06: "nagasa", v17: "nagasa",
  x04: "nagasa", x12: "nagasa",

  // ---- 時こくと 時間 ----
  u15: "jikan", v09: "jikan", x11: "jikan",

  // ---- わりあいと 比 ----
  z18: "wariai", z19: "wariai", p13: "wariai", p14: "wariai", p17: "wariai",
  p21: "wariai", r12: "wariai", r13: "wariai", r16: "wariai", r17: "wariai",
  r18: "wariai",

  // ---- 図に かいて かんがえる ----
  u19: "zu", u20: "zu", v18: "zu",

  // ---- ものの いち ----
  u16: "ichi", z16: "ichi",

  // ---- しらべて あらわす ----
  u08: "data", v01: "data", x07: "data", z08: "data", z20: "data",
  p12: "data", p18: "data", r19: "data", r20: "data", r21: "data",

  // ---- そろばん ----
  x20: "soroban", z21: "soroban",

  // ---- すじに 入れない ----
  // u22 v22 x22 z22 p22 r22（〇年の まとめ）
};

import { allUnits, unitMeta } from "./data.js";

export function strandOf(unitId) {
  return STRAND_OF[unitId] || "";
}

/**
 * その単元の **まえ2つ・いま・つぎ1つ**。
 *
 * ★見せるのは この4つ だけ。すじ ぜんたい（13単元 など）を ならべると、
 *   のこりを かぞえる 地図に なり、「ここまで しか 来て いない」が 見える。
 * ★つぎは **1つ だけ**。2つ 先まで 見せると 予定表に なる。
 */
export function strandPath(unitId) {
  const key = strandOf(unitId);
  if (!key) return null;
  const list = allUnits().filter((u) => STRAND_OF[u.unitId] === key);
  const at = list.findIndex((u) => u.unitId === unitId);
  if (at < 0) return null;
  const withGrade = (u) => u && { unitId: u.unitId, title: u.title, grade: unitMeta(u.unitId)?.grade || 0 };
  return {
    key,
    name: STRAND_NAMES[key],
    before: list.slice(Math.max(0, at - 2), at).map(withGrade),
    now: withGrade(list[at]),
    next: withGrade(list[at + 1]) || null,
  };
}
