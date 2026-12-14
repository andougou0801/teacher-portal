// 希望組み分けメーカー（public/tools/group-maker.html）の振り分け部分を、
// ダミーデータで確かめるスクリプト。
//   node scripts/check-group-maker.mjs
// HTMLの /*ALLOC-BEGIN*/ 〜 /*ALLOC-END*/ をそのまま取り出して動かすので、
// ツール本体を直したら、このスクリプトをもう一度実行する。
// 名前はすべて「児童001」のような記号で、実在の人とは関係ない。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "..", "public", "tools", "group-maker.html"), "utf8");

// 画面の処理を含めた全体が、文法として正しいか（読み込めるか）
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
scripts.forEach((code) => new Function(code));

const m = /\/\*ALLOC-BEGIN\*\/([\s\S]*?)\/\*ALLOC-END\*\//.exec(html);
if (!m) throw new Error("ALLOC-BEGIN / ALLOC-END が見つかりません");
const L = new Function(m[1] + "\nreturn { normCommittee, makeTickets, allocA, mulberry32 };")();

// ---------- ダミーデータ ----------
function scenario({ grades = [5, 6], classes = 2, perClass = 30, comms = 10, max = 12, weights = null, fixedCount = 0, priorityCount = 0, seed = 1, blankRate = 0 }) {
  const rng = L.mulberry32(seed);
  const committees = Array.from({ length: comms }, (_, i) => ({ key: "委員" + String.fromCharCode(65 + (i % 26)) + (i >= 26 ? i : ""), max }));
  const w = weights || committees.map(() => 1);
  const pick = (excl) => {
    let tot = 0;
    committees.forEach((c, i) => { if (!excl.includes(i)) tot += w[i]; });
    let x = rng() * tot;
    for (let i = 0; i < committees.length; i++) { if (excl.includes(i)) continue; x -= w[i]; if (x < 0) return i; }
    return committees.length - 1;
  };
  const students = [];
  let n = 1;
  for (const g of grades) for (let c = 1; c <= classes; c++) for (let no = 1; no <= perClass; no++) {
    const p1 = pick([]), p2 = pick([p1]), p3 = pick([p1, p2]);
    const blank = rng() < blankRate;
    students.push({
      key: `${g}-${c}-${no}`, grade: String(g), cls: String(c), no: String(no), name: "児童" + String(n++).padStart(3, "0"),
      prefs: blank ? [null, null, null] : [committees[p1].key, committees[p2].key, committees[p3].key],
      fixed: null, priority: false,
    });
  }
  for (let i = 0; i < fixedCount; i++) students[i * 7].fixed = committees[i % comms].key;
  for (let i = 0; i < priorityCount; i++) students[i * 11 + 3].priority = true;
  return { committees, students };
}

// ---------- 必ず成り立つこと ----------
const fails = [];
const rows = [];
function check(name, cond, detail = "") { if (!cond) fails.push(`${name} ${detail}`); }
const same = (a, b) => JSON.stringify(Object.keys(a).sort().map((k) => [k, a[k].c])) === JSON.stringify(Object.keys(b).sort().map((k) => [k, b[k].c]));

function verify(label, { committees, students }, opt = {}) {
  const t0 = performance.now();
  const R = L.allocA(committees, students, { seed: "テスト-1", k: 3, ...opt });
  const ms = performance.now() - t0;
  const cnt = {};
  Object.values(R.assign).forEach((a) => { cnt[a.c] = (cnt[a.c] || 0) + 1; });
  const fixedIn = {};
  students.forEach((s) => { if (s.fixed) fixedIn[s.fixed] = (fixedIn[s.fixed] || 0) + 1; });

  check(`${label}: 定員の最大を超えない`, committees.every((c) => (cnt[c.key] || 0) <= Math.max(c.max, fixedIn[c.key] || 0)));
  check(`${label}: 名簿にいない子が入っていない`, Object.keys(R.assign).every((k) => students.some((s) => s.key === k)));
  check(`${label}: 固定の子は固定のところ`, students.filter((s) => s.fixed).every((s) => R.assign[s.key] && R.assign[s.key].c === s.fixed && R.assign[s.key].how === "fixed"));
  check(`${label}: 記録の順位が希望の順位と一致`, Object.entries(R.assign).every(([k, a]) => students.find((s) => s.key === k).prefs.indexOf(a.c) === a.rank));
  check(`${label}: 決まった子は自分の希望のどれか（固定以外）`, Object.entries(R.assign).every(([, a]) => a.how === "fixed" || a.rank >= 0));
  // 第1希望が定員内なら全員決定
  committees.forEach((c) => {
    const apps = students.filter((s) => !s.fixed && s.prefs[0] === c.key);
    if (apps.length <= c.max - (fixedIn[c.key] || 0)) check(`${label}: 第1希望が定員内なら決定 ${c.key}`, apps.every((s) => R.assign[s.key] && R.assign[s.key].c === c.key));
  });
  // 決まらなかった子は、希望したところがすべてその回で満員だった
  students.filter((s) => !R.assign[s.key]).forEach((s) => {
    check(`${label}: 未決定の子の外れ記録が希望の数と一致 ${s.key}`, R.rejected[s.key].length === s.prefs.filter(Boolean).length);
  });
  // 優先：抽選で優先の子が落ち、優先でない子が受かっていない
  R.log.filter((l) => l.lottery).forEach((l) => {
    const pri = (k) => students.find((s) => s.key === k).priority;
    if (l.lose.some(pri)) check(`${label}: 優先の子が後回しになっていない ${l.c}`, l.win.every(pri));
    if (opt.sixthFirst) {
      const six = (k) => students.find((s) => s.key === k).grade === "6";
      if (l.lose.some((k) => six(k) && !pri(k))) check(`${label}: 6年が5年より後回しになっていない ${l.c}`, l.win.every((k) => six(k) || pri(k)));
    }
    // 抽選の回では、空きはちょうど埋まる
    check(`${label}: 抽選の回で空きが埋まる ${l.c}`, l.win.length === l.room);
  });
  // くじ番号は 1〜人数 の並べ替え
  const t = Object.values(R.tickets).sort((a, b) => a - b);
  check(`${label}: くじ番号が1〜人数`, t.length === students.length && t.every((v, i) => v === i + 1));
  // 同じ合言葉なら同じ結果、読み込んだ順が逆でも同じ結果
  check(`${label}: 同じ合言葉で同じ結果`, same(R.assign, L.allocA(committees, students, { seed: "テスト-1", k: 3, ...opt }).assign));
  check(`${label}: 並び順に左右されない`, same(R.assign, L.allocA(committees, students.slice().reverse(), { seed: "テスト-1", k: 3, ...opt }).assign));
  // ちがう合言葉でも、抽選なしで決まった第1希望は変わらない
  const R2 = L.allocA(committees, students, { seed: "テスト-2", k: 3, ...opt });
  Object.entries(R.assign).forEach(([k, a]) => {
    if (a.how === "direct" && a.rank === 0) check(`${label}: 抽選なしの第1希望は合言葉で変わらない ${k}`, R2.assign[k] && R2.assign[k].c === a.c);
  });
  if (R.log.some((l) => l.lottery)) check(`${label}: ちがう合言葉なら抽選の結果が変わる`, !same(R.assign, R2.assign));

  const by = [0, 0, 0];
  let none = 0;
  students.forEach((s) => { const a = R.assign[s.key]; if (!a) none++; else if (a.rank >= 0) by[a.rank]++; });
  const seats = committees.reduce((x, c) => x + c.max, 0);
  rows.push({ シナリオ: label, 人数: students.length, 定員合計: seats, 第1: by[0], 第2: by[1], 第3: by[2], 未決定: none, 抽選の回: R.log.filter((l) => l.lottery).length, ミリ秒: ms.toFixed(1) });
  return R;
}

verify("S1 120人・10委員会", scenario({ perClass: 30, comms: 10, max: 12, fixedCount: 5, priorityCount: 3 }));
verify("S2 人気集中", scenario({ perClass: 30, comms: 10, max: 12, weights: [12, 12, 2, 2, 2, 2, 2, 2, 2, 2], seed: 2 }));
verify("S2 人気集中・6年優先", scenario({ perClass: 30, comms: 10, max: 12, weights: [12, 12, 2, 2, 2, 2, 2, 2, 2, 2], seed: 2, priorityCount: 4 }), { sixthFirst: true });
verify("S3 定員不足", scenario({ perClass: 30, comms: 10, max: 10, seed: 3 }));
verify("S4 未回答まじり", scenario({ perClass: 30, comms: 10, max: 13, seed: 4, blankRate: 0.05 }));
verify("S5 400人・30クラブ", scenario({ grades: [4, 5, 6], classes: 4, perClass: 34, comms: 30, max: 15, seed: 5, fixedCount: 10 }));

// 委員会名のゆれ
check("名前のゆれ: 放送委員会=放送", L.normCommittee("放送委員会") === L.normCommittee(" 放送 "));
check("名前のゆれ: 全角=半角", L.normCommittee("ＰＣクラブ") === L.normCommittee("PC"));

console.table(rows);
if (fails.length) {
  console.log(`\n✗ 期待と違う：${fails.length}件`);
  fails.slice(0, 40).forEach((f) => console.log("  - " + f));
  process.exitCode = 1;
} else {
  console.log("\n✓ すべての確認に合格（0件 期待と違う）");
}
