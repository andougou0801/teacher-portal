// えらぶ問題の 選たくしの ならび順を ちらす。
//
//   使いかた： node scripts/shuffle-study-game-choices.mjs [--drafts] [--units] [--dry]
//
// ★なぜ いるか
//   問題を 書くと、どうしても **正しい ものを さいしょに 書いて しまう**。
//   2年3学期の 下書き 270問を 数えたら、えらぶ問題 113問の うち
//   **86問（76%）が いちばん上が 正解**だった（v18・v21・v22 は 100%）。
//   これだと 子どもは「上を えらべば あたる」を おぼえて しまい、
//   **考えないほうが 点が とれる** ゲームに なる。
//
// ★ちらしかた
//   id を たねに した **いつも おなじ 並べかえ**（じっこうする たびに
//   変わると、検査や 差分が 読めなく なる）。
//
// ★ぜったいに ちらしては いけない もの
//   選たくしが「あ・い・う」「ひだり・みぎ」のように **絵の ばしょを さして いる**とき。
//   絵の 左から あ・い・う と ならんで いるので、順を 変えると 答えが 合わなく なる。
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const draftDir = join(root, "docs", "study-game", "questions", "drafts");
const unitDir = join(root, "docs", "study-game", "questions", "units");

/** 絵の ばしょを さす ことば。1つでも 入って いたら さわらない */
const POSITIONAL = [
  "あ", "い", "う", "え", "お",
  "ひだり", "みぎ", "まんなか", "うえ", "した",
  "1ばんめ", "2ばんめ", "3ばんめ",
  "ひだりの", "みぎの",
];

function labelOf(c) {
  if (typeof c === "string") return c;
  if (c && typeof c.label === "string") return c.label;
  return "";
}

function isPositional(choices) {
  return choices.some((c) => POSITIONAL.includes(labelOf(c).trim()));
}

/**
 * 数だけの 選たくし（「2」「3」「4」など）は、ちらさずに **小さい順に ならべる**。
 * ★ばらばらに すると 読みにくい（「3／2／4」は 目が すべる）。
 * ★**ここの 理由づけは まちがって いた**（決定152）。
 *   もとは「小さい順なら ならびは 答えの 大きさで 決まるので、
 *   『上を えらべば あたる』には ならない」と 書いて あった。
 *   ところが **はずれが いつも 答えより 大きい**と、
 *   小さい順に しても **答えは いつも いちばん上**に なる。
 *   じっさい u01 は **81%が いちばん上**だった。
 *   → 位置を 散らすには **はずれを 上下から 選び分ける**しか ない
 *     （答えが 3 なら [3,4,5]／[2,3,4]／[1,2,3]）。これは 人が やる 仕事。
 */
function isNumeric(choices) {
  return choices.length > 1 && choices.every((c) => /^\d+$/.test(labelOf(c).trim()));
}

/** id から 作る たね（いつも おなじ 数に なる） */
function seedOf(id) {
  let h = 2166136261;
  for (const ch of String(id)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

/**
 * 並べかえ。**選たくしの 中みと id から 決める**ので、
 * 何回 走らせても おなじ ならびに なる（＝2回目は 何も 変わらない）。
 * ★さいしょは「いまの ならび」を かきまぜる やり方に して いたが、
 *   それだと **走らせる たびに ならびが 変わって**、差分が 読めなく なる。
 */
function orderOf(id, choices) {
  return [...Array(choices.length).keys()].sort(
    (a, b) => seedOf(id + "\u0000" + labelOf(choices[a])) - seedOf(id + "\u0000" + labelOf(choices[b])),
  );
}

function fixItem(item) {
  if (item.type !== "choice" || !Array.isArray(item.choices)) return false;
  if (item.choices.length < 2) return false;
  if (isPositional(item.choices)) return false;
  const n = item.choices.length;
  const order = isNumeric(item.choices)
    ? [...Array(n).keys()].sort(
        (a, b) => Number(labelOf(item.choices[a])) - Number(labelOf(item.choices[b])),
      )
    : orderOf(item.id, item.choices);
  const newChoices = order.map((k) => item.choices[k]);
  const newAnswer = order.indexOf(item.answer);
  if (newAnswer < 0) throw new Error(`${item.id}: answer が 選たくしの 外`);
  if (newChoices.every((c, i) => c === item.choices[i])) return false;
  item.choices = newChoices;
  item.answer = newAnswer;
  return true;
}

/**
 * その ファイルの「正解の 位置」が もう ちらばって いるか。
 * ★人が **はずれを 選び分けて** 位置を 直した 単元を、この 道具が
 *   ならべ直して **元に もどして しまう**のを ふせぐ（決定153）。
 *   74単元を 手で 直した あとに うっかり 走らせると、ぜんぶ 消える。
 */
function alreadySpread(lists) {
  const pos = new Map();
  let m = 0;
  for (const list of lists) {
    for (const it of list) {
      if (it?.type !== "choice" || typeof it.answer !== "number") continue;
      pos.set(it.answer, (pos.get(it.answer) || 0) + 1);
      m++;
    }
  }
  if (m < 10) return false; // 少なすぎて 割合が 意味を もたない
  return Math.max(...pos.values()) / m <= 0.35;
}

function run(dir, pick, dry, only) {
  let files = 0;
  let changed = 0;
  let skipped = 0;
  for (const name of readdirSync(dir).filter((n) => n.endsWith(".json"))) {
    if (only && !only.some((k) => name.includes(k))) continue;
    const path = join(dir, name);
    const data = JSON.parse(readFileSync(path, "utf8"));
    const lists = Array.isArray(data.items) ? [data.items] : Object.values(data).filter(Array.isArray);
    if (alreadySpread(lists)) {
      skipped++;
      console.log(`・${name}: もう ちらばって いる（どの 位置も 35%以下）ので さわらない`);
      continue;
    }
    let n = 0;
    for (const list of lists) for (const item of list) if (pick(item) && fixItem(item)) n++;
    if (n) {
      files++;
      changed += n;
      if (!dry) writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf8");
    }
  }
  return { files, changed, skipped };
}

// --only v17,v18 のように 書くと、その 名まえを ふくむ ファイルだけ さわる。
// ★すでに 単元に とりこんだ 下書きまで ちらすと、差分が 読めなく なるので、
//   ふつうは --only で しぼる。
const args = process.argv.slice(2);
const dry = args.includes("--dry");
const onlyArg = args.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.slice(7).split(",").filter(Boolean) : null;
const doUnits = args.includes("--units");
const doDrafts = args.includes("--drafts") || !doUnits;
const pick = () => true;

if (doDrafts) {
  const r = run(draftDir, pick, dry, only);
  console.log(`下書き：${r.files}ファイル ${r.changed}問を ちらした`);
}
if (doUnits) {
  const r = run(unitDir, pick, dry, only);
  console.log(`単元：${r.files}ファイル ${r.changed}問を ちらした`);
}
if (dry) console.log("（--dry なので 書きこんで いません）");
