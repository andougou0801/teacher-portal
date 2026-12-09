// 正解の 位置を **その 単元の いちばん 下**まで ちらす。
//
//   使いかた： node scripts/balance-answer-positions.mjs v22,v02,x08 [--dry]
//
// ★shuffle-study-game-choices.mjs と どう ちがうか（決定166）
//   あちらは id の たねで **ぜんぶ ならべ直す**。だから「1問 下げたい」だけでも
//   30問の 札の ならびが 変わる。j04 は 下限まで あと 1問なのに 30問 動く。
//   **ねだんが 合わない。**
//   こちらは「いちばん 下に とどくのに **ひつような 問題だけ**」動かす。
//
// ★やる ことは **札の ならべかえ だけ**。
//   札の 文字を 1字も 作らない。はずれを 1枚も 消さない。
//   だから「まちがえ方に 意味の ある 大はずれ」（÷2 わすれ・位ちがい・0）は
//   ぜんぶ のこる。ならびが 変わるだけ。
//
// ★さわらない 問題
//   ・type が choice 以外（input・order・trace）… 位置が ない
//   ・札に 絵の ばしょを さす ことばが ある（ひだり・まん中・みぎ・上・下…）
//     かつ figure が ある … 札と 絵が くっついて いる
//   ・札が 2まいの 問題に 位置2は 当てない（作れない）
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");

/** 絵の ばしょを さす ことば */
const POSITIONAL = ["ひだり", "左", "まん中", "まんなか", "みぎ", "右", "うえ", "上", "した", "下", "ア", "イ", "ウ"];

/**
 * 札が 絵に ひもづいて いるか（figure が ある ときだけ 意味を もつ）。
 *
 * ★ここは きいて いなかった（決定200）。
 *   札は 文字列の ほかに {label:"うえ"} や {icon:"apple"} の 形が ある。
 *   前は `String(c)` で 読んで いたので、その 2つは どちらも
 *   "[object Object]" に なり、**ばしょを さす 札を 見分けられて いなかった**。
 *   その けっか ならびが ちらされ、「うえ／した」の ボタンが
 *   下・上の 順に ならぶ 問題が 20問 のこって いた
 *   （なおし方は scripts/order-figure-choices.mjs）。
 * ★{icon:…} の 札も 動かしては いけない。ならびは 絵の ならびで きまる。
 */
function labelOf(c) {
  if (typeof c === "string") return c;
  if (c && typeof c.label === "string") return c.label;
  return "";
}

function pointsAtFigure(it) {
  if (!it.figure) return false;
  const choices = it.choices || [];
  if (choices.some((c) => c && typeof c === "object" && typeof c.icon === "string")) return true;
  return choices.some((c) => POSITIONAL.includes(labelOf(c).trim()));
}

/**
 * ホールの 定理で「1つの 位置に 入れて よい いちばん 少ない 問数」を 出す。
 * 札 k まいの 問題は 位置 0〜k-1 しか 使えない＝使える 位置は 先頭から つづく。
 * だから どの p でも （札が p まい以下の 問題の 数）≦ p × L。
 */
function floorMax(ks) {
  const kmax = Math.max(...ks);
  for (let L = 1; L <= ks.length; L++) {
    let ok = true;
    for (let p = 1; p <= kmax; p++) {
      if (ks.filter((k) => k <= p).length > p * L) {
        ok = false;
        break;
      }
    }
    if (ok) return L;
  }
  return ks.length;
}

/**
 * 位置を 割りふる。
 * ・札の 少ない 問題から 先に 決める（使える 位置が 少ない＝きゅうくつな 方が 先）
 * ・そのとき **まだ 空きが いちばん 多い 位置**に 入れる
 * ・直前2問と 同じ 位置には しない（3回 つづくと「ここを おせば いい」に なる）
 * ・どうしても 無理なら つづきを ゆるす（下限を こわさない ことが 先）
 */
function assign(items, cap, used) {
  const order = items
    .map((it, i) => ({ i, k: it.choices.length }))
    .sort((a, b) => a.k - b.k || a.i - b.i);
  const load = [...used];
  const out = new Array(items.length).fill(null);
  for (const { i, k } of order) {
    const cands = [];
    for (let p = 0; p < k; p++) if (load[p] < cap) cands.push(p);
    if (!cands.length) return null;
    // 空きの 多い 順。同じなら 位置の 小さい 順（決め方を いつも 同じに する）
    cands.sort((a, b) => load[a] - load[b] || a - b);
    const prev1 = out[i - 1];
    const prev2 = out[i - 2];
    const run = prev1 !== null && prev1 === prev2 ? prev1 : -1;
    const pick = cands.find((p) => p !== run) ?? cands[0];
    out[i] = pick;
    load[pick]++;
  }
  return out;
}

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const keys = (args.find((a) => !a.startsWith("--")) || "").split(",").filter(Boolean);
if (!keys.length) {
  console.log("単元を 書いて ください： node scripts/balance-answer-positions.mjs v22,x08");
  process.exit(1);
}

let touchedFiles = 0;
let touchedItems = 0;
for (const key of keys) {
  const name = ["g1", "g2", "g3", "g4", "g5"]
    .flatMap((g) => ["math", "japanese"].map((s) => `${g}-${s}-${key}.json`))
    .find((n) => {
      try {
        readFileSync(join(unitDir, n));
        return true;
      } catch {
        return false;
      }
    });
  if (!name) {
    console.log(`× ${key}: 単元ファイルが 見つかりません`);
    continue;
  }
  const path = join(unitDir, name);
  const src = readFileSync(path, "utf8");
  const data = JSON.parse(src);

  const movable = [];
  const frozen = [];
  for (const it of data.items) {
    if (it.type !== "choice" || typeof it.answer !== "number" || !Array.isArray(it.choices)) continue;
    (pointsAtFigure(it) ? frozen : movable).push(it);
  }
  if (!movable.length) {
    console.log(`・${name}: 動かせる 選たく問題が ない`);
    continue;
  }

  const before = {};
  for (const it of [...movable, ...frozen]) before[it.answer] = (before[it.answer] || 0) + 1;
  const total = movable.length + frozen.length;
  const cap = floorMax([...movable, ...frozen].map((it) => it.choices.length));

  // ★凍結した 問題の ぶんは **もう 席が うまって いる**。
  //   だから その ぶんを 先に 数えてから 動かせる 問題を 配る。
  const used = [0, 0, 0, 0, 0, 0];
  for (const it of frozen) used[it.answer]++;
  let plan = null;
  for (let c = cap; c <= total && !plan; c++) {
    const a = assign(movable, c, used);
    if (a) plan = { a, cap: c };
  }
  if (!plan) {
    console.log(`× ${name}: 配れません`);
    continue;
  }

  let n = 0;
  for (let i = 0; i < movable.length; i++) {
    const it = movable[i];
    const want = plan.a[i];
    if (it.answer === want) continue;
    const correct = it.choices[it.answer];
    const rest = it.choices.filter((_, j) => j !== it.answer);
    const next = [...rest.slice(0, want), correct, ...rest.slice(want)];
    // ★札の 中みが 1つも 変わって いない ことを ここで 確かめる
    const sort = (a) => [...a].map(String).sort();
    if (JSON.stringify(sort(next)) !== JSON.stringify(sort(it.choices))) {
      console.log(`× ${name} ${it.id}: 札の 中みが 変わる。止めました`);
      process.exit(1);
    }
    if (next[want] !== correct) {
      console.log(`× ${name} ${it.id}: 正解の 札が ずれる。止めました`);
      process.exit(1);
    }
    it.choices = next;
    it.answer = want;
    n++;
  }

  const after = {};
  for (const it of [...movable, ...frozen]) after[it.answer] = (after[it.answer] || 0) + 1;
  const mxB = Math.max(...Object.values(before));
  const mxA = Math.max(...Object.values(after));
  const pct = (v) => ((100 * v) / total).toFixed(1) + "%";
  console.log(
    `${n ? "★" : "・"}${name}: 選たく${total}問（凍結${frozen.length}）` +
      ` いちばん 多い 位置 ${pct(mxB)} → ${pct(mxA)}（下限 ${pct(cap)}` +
      `${plan.cap > cap ? `／凍結が あるので 実際は ${pct(plan.cap)}` : ""}）／${n}問 動かした`,
  );
  if (n && !dry) {
    writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf8");
    touchedFiles++;
    touchedItems += n;
  } else if (n) {
    touchedFiles++;
    touchedItems += n;
  }
}
console.log(`\n${touchedFiles}ファイル ${touchedItems}問`);
if (dry) console.log("（--dry なので 書きこんで いません）");
