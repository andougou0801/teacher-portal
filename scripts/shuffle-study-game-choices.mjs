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

function isPositional(choices) {
  return choices.some((c) => typeof c === "string" && POSITIONAL.includes(c.trim()));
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

/** たねから 作る 並べかえ（Fisher-Yates を きまった 乱数で まわす） */
function shuffled(n, seed) {
  const idx = [...Array(n).keys()];
  let s = seed || 1;
  for (let i = n - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    const j = s % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

function fixItem(item) {
  if (item.type !== "choice" || !Array.isArray(item.choices)) return false;
  if (item.choices.length < 2) return false;
  if (isPositional(item.choices)) return false;
  const n = item.choices.length;
  const order = shuffled(n, seedOf(item.id));
  const newChoices = order.map((k) => item.choices[k]);
  const newAnswer = order.indexOf(item.answer);
  if (newAnswer < 0) throw new Error(`${item.id}: answer が 選たくしの 外`);
  if (newChoices.every((c, i) => c === item.choices[i])) return false;
  item.choices = newChoices;
  item.answer = newAnswer;
  return true;
}

function run(dir, pick, dry, only) {
  let files = 0;
  let changed = 0;
  for (const name of readdirSync(dir).filter((n) => n.endsWith(".json"))) {
    if (only && !only.some((k) => name.includes(k))) continue;
    const path = join(dir, name);
    const data = JSON.parse(readFileSync(path, "utf8"));
    const lists = Array.isArray(data.items) ? [data.items] : Object.values(data).filter(Array.isArray);
    let n = 0;
    for (const list of lists) for (const item of list) if (pick(item) && fixItem(item)) n++;
    if (n) {
      files++;
      changed += n;
      if (!dry) writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf8");
    }
  }
  return { files, changed };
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
