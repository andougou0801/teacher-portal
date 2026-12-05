// 6年の 検算が **ほんとうに はたらくか**を たしかめる。
//
//   使いかた： node scripts/test-check-g6.mjs
//
// ★なぜ いるか（決定168）
//   検査を 足しただけでは「動いて いる」とは 言えない。
//   5年の ときは **わざと まちがえた 39組**を 作って、
//   ぜんぶ 捕まる ことと、正しい ほうを まちがいと 言わない ことを たしかめた。
//   それを やらずに 係を 出すと、**検査が 何も 見て いない**のに
//   「エラー0」と 出て、まちがった 問題が 1000問 入る。
//
// ★やり方
//   1組は「正しい 答え」と「わざと ずらした 答え」の 2つ。
//   ・正しい ほうで エラーが 出たら **まちがい警報**（いちばん こわい）
//   ・まちがえた ほうで エラーが 出なかったら **見のがし**
//   どちらも 0で なければ 合格に しない。
import { execFileSync } from "node:child_process";
import { writeFileSync, unlinkSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checker = join(root, "scripts", "check-study-game-questions.mjs");

/** [きいて いる こと, 正しい 答え, わざと ずらした 答え, 何の 検算か] */
const CASES = [
  // ── A(1) 分数の かけ算・わり算 ───────────────────────────
  ["5分の2 × 3分の4 は?", "15分の8", "15分の6", "分数×分数"],
  ["4分の3 × 3分の2 は?", "2分の1", "12分の5", "約分される 分数×分数"],
  ["3分の2 × 6 は?", "4", "9", "分数×整数"],
  ["6分の5 ÷ 2 は?", "12分の5", "3分の5", "分数÷整数"],
  ["4分の3 ÷ 8分の3 は?", "2", "32分の9", "分数÷分数"],
  ["5分の3 ÷ 10分の9 は?", "3分の2", "6分の1", "約分される 分数÷分数"],
  ["1と 2分の1 × 3分の2 は?", "1", "6分の5", "帯分数×分数"],
  ["2分の1 × 3分の1 × 4分の1 は?", "24分の1", "12分の1", "分数3つの かけ算"],
  ["8分の7 ÷ 4分の7 は?", "2分の1", "2", "わる数の ほうが 大きい"],
  // ── A(1) 逆数 ──────────────────────────────────────
  ["5分の3の 逆数は?", "3分の5", "5分の3", "逆数"],
  ["4の 逆数は?", "4分の1", "4", "整数の 逆数"],
  // ── B(3) 円の 面積 ─────────────────────────────────
  ["半径 3cmの 円の 面積は?", "28.26cm2", "18.84cm2", "円の面積（半径）"],
  ["半径 10cmの 円の 面積は?", "314cm2", "62.8cm2", "円の面積と 円周の 取りちがえ"],
  ["直径 8cmの 円の 面積は?", "50.24cm2", "200.96cm2", "直径を 半径と して しまう"],
  ["半径 5mの 円の 面積は?", "78.5m2", "78.5cm2", "たんいちがい"],
  // ── B(4) 角柱・円柱の 体積 ──────────────────────────
  ["底面積が 12cm2、高さが 5cmの 角柱の 体積は?", "60cm3", "17cm3", "角柱の体積"],
  ["底面積が 20cm2、高さが 7cmの 三角柱の 体積は?", "140cm3", "70cm3", "÷2して しまう"],
  ["半径 2cm、高さ 10cmの 円柱の 体積は?", "125.6cm3", "62.8cm3", "円柱の体積"],
  ["半径 5cm、高さ 4cmの 円柱の 体積は?", "314cm3", "62.8cm3", "高さの かけわすれ"],
  // ── C(2) 比 ───────────────────────────────────────
  ["3 : 4 の 比の値は?", "4分の3", "3分の4", "比の値（ひっくり返し）"],
  ["8 : 2 の 比の値は?", "4", "4分の1", "比の値（整数に なる）"],
  // ── C(1) 反比例 ────────────────────────────────────
  ["反比例の 表で きまった数は 24。x が 4の とき y は?", "6", "20", "反比例"],
  ["反比例で x が 2の とき y は 12。x が 3の とき y は?", "8", "18", "反比例（2点から）"],
  // ── B(1) 拡大図・縮図 ──────────────────────────────
  ["3倍の 拡大図で、5cmの 辺は 何cm?", "15cm", "8cm", "拡大図"],
  ["2分の1の 縮図で、12cmの 辺は 何cm?", "6cm", "24cm", "縮図"],
  // ── D(1) 代表値 ────────────────────────────────────
  ["4, 6, 8, 10, 12 の 平均値は?", "8", "10", "平均値"],
  ["3, 5, 9, 11, 2 の 中央値は?", "5", "9", "ならべかえずに まん中を とる"],
  ["1, 2, 2, 2, 7, 9 の 最頻値は?", "2", "2.5", "最頻値と 平均の 取りちがえ"],
  ["2, 4, 6, 8 の 中央値は?", "5", "6", "ぐう数こ の 中央値"],
  ["10, 20, 30 の 平均値は?", "20", "60", "平均と 合計の 取りちがえ"],
  // ── D(2) 場合の数 ──────────────────────────────────
  ["4人が 1れつに ならぶ ならび方は 何とおり?", "24", "12", "ならべ方（ぜんぶ）"],
  ["3人が 1れつに ならぶ ならび方は 何とおり?", "6", "3", "ならべ方（3人）"],
  ["5人から 2人を えらぶ えらび方は 何とおり?", "10", "20", "組み合わせを 順列に して しまう"],
  ["4こから 3こを えらぶ えらび方は 何とおり?", "4", "24", "組み合わせ（4こから3こ）"],
  ["5人から 3人を えらんで 1れつに ならべる ならべ方は 何とおり?", "60", "10", "順列を 組み合わせに して しまう"],
];

/** 読まない はずの もの（読んで しまったら 行きすぎ） */
const MUST_SKIP = [
  ["1時間の 3分の2は 何分?", "40", "もとに する 量が ある 文"],
  ["2, 3, 3, 4, 4 の 最頻値は?", "3", "いちばん 多い 数が 2つ ある"],
  ["何とおりか 考えよう。", "6", "数が ない"],
];

function run(items) {
  const dir = mkdtempSync(join(tmpdir(), "g6check-"));
  const file = join(dir, "r99.json");
  writeFileSync(file, JSON.stringify({ r99: items }), "utf8");
  let out = "";
  try {
    out = execFileSync(process.execPath, [checker, file], { encoding: "utf8" });
  } catch (e) {
    out = (e.stdout || "") + (e.stderr || "");
  }
  try {
    unlinkSync(file);
    rmSync(dir, { recursive: true, force: true });
  } catch {
    /* 消せなくても 気に しない */
  }
  return out;
}

function item(id, prompt, answer) {
  return {
    id,
    skill: "r99-s1",
    level: 3,
    type: "input",
    prompt: [prompt],
    answer,
    hint: "もういちど 考えよう",
    reward: "ki",
  };
}

// ① 正しい 答えだけを ならべる → エラー 0 で なければ まちがい警報
const good = CASES.map((c, i) => item(`r99-${String(i + 1).padStart(3, "0")}`, c[0], c[1]));
const outGood = run(good);
const falseAlarm = [];
for (let i = 0; i < CASES.length; i++) {
  const id = `r99-${String(i + 1).padStart(3, "0")}`;
  if (new RegExp(`${id}[^\\n]*計算が合わない`).test(outGood) || outGood.includes(`${id}：`)) {
    falseAlarm.push(`${id} ${CASES[i][3]}「${CASES[i][0]}」正しい ${CASES[i][1]}`);
  }
}

// ② わざと ずらした 答え → 1つずつ 入れて、捕まるかを 見る
const missed = [];
const caught = [];
for (let i = 0; i < CASES.length; i++) {
  const id = "r99-001";
  const out = run([item(id, CASES[i][0], CASES[i][2])]);
  if (/計算が合わない/.test(out)) caught.push(CASES[i][3]);
  else missed.push(`${CASES[i][3]}「${CASES[i][0]}」ずらした答え ${CASES[i][2]}（正しくは ${CASES[i][1]}）`);
}

// ③ 読まない はずの もの
const overreach = [];
for (const [q, a, why] of MUST_SKIP) {
  const out = run([item("r99-001", q, a)]);
  if (/計算が合わない/.test(out)) overreach.push(`${why}「${q}」`);
}

console.log(`わざと まちがえた ${CASES.length}組`);
console.log(`  捕まえた：${caught.length}／${CASES.length}`);
console.log(`  見のがし：${missed.length}`);
for (const m of missed) console.log(`    × ${m}`);
console.log(`  まちがい警報（正しいのに エラー）：${falseAlarm.length}`);
for (const f of falseAlarm) console.log(`    × ${f}`);
console.log(`  行きすぎ（読んでは いけない ものを 読んだ）：${overreach.length}`);
for (const o of overreach) console.log(`    × ${o}`);

const ng = missed.length + falseAlarm.length + overreach.length;
console.log(ng ? `\n★まだ ${ng}件 あります。係を 出す 前に 直すこと。` : "\n★ぜんぶ 合格。係を 出して よい。");
process.exit(ng ? 1 : 0);
