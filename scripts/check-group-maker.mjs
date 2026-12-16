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
const L = new Function(m[1] + "\nreturn { normCommittee, makeTickets, allocA, allocB, findIssues, mulberry32, effPrefs, sexOf };")();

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
      fixed: null, priority: false, sex: rng() < 0.5 ? "m" : "f", prev: null,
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

// 個人情報の守り（あとの変更で外れないように、ファイルの中身を確かめる）
{
  const scripts = html.replace(/\/\*ALLOC-BEGIN\*\/[\s\S]*?\/\*ALLOC-END\*\//, "");
  check("守り CSPで通信を止めている", /http-equiv="Content-Security-Policy"[^>]*default-src 'none'[^>]*connect-src 'none'/.test(html));
  check("守り CSPで送信フォームを止めている", /form-action 'none'/.test(html));
  for (const w of ["localStorage", "sessionStorage", "indexedDB", "document.cookie", "fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "serviceWorker", "<iframe", "<link "]) {
    check("守り 使っていない：" + w, !scripts.includes(w));
  }
  check("守り 外部のscriptを読まない", !/<script[^>]+src=/i.test(html));
  check("守り ネットなし版はデータを入れる前に写す", /var PAGE_SOURCE = "<!DOCTYPE html>\\n" \+ document\.documentElement\.outerHTML;/.test(html) &&
    html.indexOf("var PAGE_SOURCE") < html.indexOf("var S = {"));
  check("守り 画面に「外部に送信されません」", html.includes("データは外部に送信されません"));
}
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

// ---------- 方法(b)とルール ----------
function checkRules(label, R, committees, students, rules) {
  const issues = L.findIssues(committees, students, R.assign, rules);
  const all = Object.values(issues).flat();
  check(`${label}: ルール違反なし`, all.length === 0, JSON.stringify(all.slice(0, 3)));
  const cnt = {};
  Object.values(R.assign).forEach((a) => { cnt[a.c] = (cnt[a.c] || 0) + 1; });
  check(`${label}: 定員の最大を超えない`, committees.every((c) => (cnt[c.key] || 0) <= c.max));
  check(`${label}: 固定の子は固定のところ`, students.filter((s) => s.fixed).every((s) => R.assign[s.key] && R.assign[s.key].c === s.fixed));
  check(`${label}: 決まった子は（前期を除いた）自分の希望`, Object.entries(R.assign).every(([k, a]) => {
    const s = students.find((x) => x.key === k);
    return a.how === "fixed" || (L.effPrefs(s).indexOf(a.c) >= 0 && L.effPrefs(s).indexOf(a.c) === a.rank);
  }));
}
function summary(label, R, students, ms, seats) {
  const by = [0, 0, 0]; let none = 0, cost = 0;
  students.forEach((s) => { const a = R.assign[s.key]; if (!a) { none++; return; } if (a.rank >= 0) { by[a.rank]++; cost += [0, 1, 4][a.rank]; } });
  rows.push({ シナリオ: label, 人数: students.length, 定員合計: seats, 第1: by[0], 第2: by[1], 第3: by[2], 未決定: none, 抽選の回: "-", ミリ秒: ms.toFixed(1) });
  return { none, cost, by };
}
const big = [
  ["B1 120人・10委員会", scenario({ perClass: 30, comms: 10, max: 12, fixedCount: 5, priorityCount: 3 })],
  ["B2 人気集中", scenario({ perClass: 30, comms: 10, max: 12, weights: [12, 12, 2, 2, 2, 2, 2, 2, 2, 2], seed: 2 })],
  ["B5 400人・30クラブ", scenario({ grades: [4, 5, 6], classes: 4, perClass: 34, comms: 30, max: 15, seed: 5, fixedCount: 10 })],
];
for (const [label, sc] of big) {
  const seats = sc.committees.reduce((x, c) => x + c.max, 0);
  const A = L.allocA(sc.committees, sc.students, { seed: "テスト-1", k: 3 });
  const t0 = performance.now();
  const B = L.allocB(sc.committees, sc.students, { seed: "テスト-1", k: 3 });
  const ms = performance.now() - t0;
  checkRules(`${label}(b)`, B, sc.committees, sc.students, {});
  const sa = summary(label + " (a)", A, sc.students, 0, seats), sb = summary(label + " (b)", B, sc.students, ms, seats);
  check(`${label}: (b)の未決定は(a)以下`, sb.none <= sa.none, `a=${sa.none} b=${sb.none}`);
  check(`${label}: (b)は1秒以内`, ms < 1000, ms.toFixed(0) + "ms");
  const B2 = L.allocB(sc.committees, sc.students.slice().reverse(), { seed: "テスト-1", k: 3 });
  check(`${label}: (b)も並び順に左右されない`, same(B.assign, B2.assign));
}

// ルールつき：前期と同じ不可・学年の枠・学級の上限・別々にしたい2人
{
  const sc = scenario({ perClass: 30, comms: 10, max: 12, weights: [8, 8, 3, 3, 2, 2, 2, 2, 2, 2], seed: 7, fixedCount: 3, priorityCount: 2 });
  sc.committees.forEach((c, i) => { c.min = 8; if (i < 4) c.quota = { "5": 5, "6": 7 }; });
  sc.students.forEach((s, i) => { if (i % 4 === 0) s.prev = s.prefs[0]; }); // 4人に1人は第1希望が前期と同じ
  const pairs = [];
  for (let i = 1; i < 60; i += 6) pairs.push([sc.students[i].key, sc.students[i + 60].key]);
  // 同じ第1希望どうしをペアにして、ぶつかりやすくする
  for (let i = 2; i < 100; i += 9) { const a = sc.students[i]; const b = sc.students.find((x) => x !== a && x.prefs[0] === a.prefs[0] && !x.fixed); if (b) pairs.push([a.key, b.key]); }
  const rules = { classCap: 4, pairs };
  for (const m of ["a", "b"]) {
    const opt = { seed: "ルール-1", k: 3, rules, sixthFirst: true };
    const R = m === "a" ? L.allocA(sc.committees, sc.students, opt) : L.allocB(sc.committees, sc.students, { ...opt, balanceSex: true, balanceClass: true });
    checkRules(`R ルールつき(${m})`, R, sc.committees, sc.students, rules);
    const prevHit = sc.students.filter((s) => s.prev && !s.fixed && R.assign[s.key] && R.assign[s.key].c === s.prev);
    check(`R ルールつき(${m}): 前期と同じ委員会に入った子がいない`, prevHit.length === 0);
    summary(`R ルールつき(${m})`, R, sc.students, 0, 120);
  }
  // 最小人数をなるべく満たす
  const sc2 = scenario({ perClass: 30, comms: 10, max: 16, weights: [10, 10, 10, 1, 1, 1, 1, 1, 1, 1], seed: 8 });
  sc2.committees.forEach((c) => { c.min = 9; });
  const under = (R) => sc2.committees.filter((c) => Object.values(R.assign).filter((a) => a.c === c.key).length < c.min).length;
  const off = L.allocB(sc2.committees, sc2.students, { seed: "x", k: 3 }), on = L.allocB(sc2.committees, sc2.students, { seed: "x", k: 3, fillMin: true });
  check("M 最小人数：調整すると不足の委員会が減る（または同じ）", under(on) <= under(off), `off=${under(off)} on=${under(on)}`);
  summary(`M 最小人数 調整なし（不足${under(off)}）`, off, sc2.students, 0, 160);
  summary(`M 最小人数 調整あり（不足${under(on)}）`, on, sc2.students, 0, 160);
  // 男女のバランス
  const sc3 = scenario({ perClass: 30, comms: 10, max: 12, seed: 9 });
  const gap = (R) => sc3.committees.reduce((x, c) => { const mem = sc3.students.filter((s) => R.assign[s.key] && R.assign[s.key].c === c.key); const m = mem.filter((s) => s.sex === "m").length; return x + Math.max(0, Math.abs(2 * m - mem.length) - 1); }, 0);
  const b0 = L.allocB(sc3.committees, sc3.students, { seed: "x", k: 3 }), b1 = L.allocB(sc3.committees, sc3.students, { seed: "x", k: 3, balanceSex: true });
  check("G 男女のバランス：調整すると差が減る（または同じ）", gap(b1) <= gap(b0), `off=${gap(b0)} on=${gap(b1)}`);
  check("G 男女のバランス：未決定は増えない", Object.keys(b1.assign).length >= Object.keys(b0.assign).length);
  console.log(`男女の差の合計：調整なし ${gap(b0)} → 調整あり ${gap(b1)}`);
}
check("性別のゆれ", L.sexOf("男子") === "m" && L.sexOf("Ｆ") === "f" && L.sexOf("") === "");

// (b)で席が足りないとき：優先する子・くじ番号の小さい子が入る（2026-12-16 に見つかった不具合の再発防止）
{
  const mk = (key, extra = {}) => ({ key, grade: "6", cls: "1", no: key, name: "児童" + key, prefs: ["a", "x"], answered: true, fixed: null, priority: false, prev: null, ...extra });
  const comms2 = [{ key: "a", label: "A", min: 0, max: 0 }, { key: "x", label: "X", min: 0, max: 1 }];
  let wrongTicket = 0, wrongPri = 0, wrongPriA = 0, beaten = 0, beatenCases = 0;
  for (let i = 0; i < 100; i++) {
    const st = [mk("1"), mk("2")];
    const r = L.allocB(comms2, st, { seed: "t" + i, k: 2 });
    const inKey = Object.keys(r.assign)[0], outKey = inKey === "1" ? "2" : "1";
    if (!(Object.keys(r.assign).length === 1 && r.tickets[inKey] < r.tickets[outKey])) wrongTicket++;
    const st2 = [mk("1", { priority: true }), mk("2")];
    const r2 = L.allocB(comms2, st2, { seed: "t" + i, k: 2 });
    if (!r2.assign["1"]) wrongPri++;
    // (a)：優先する子が先に決まり、くじ番号で勝っていた子には「優先する子が先」の記録が付く
    const comms3 = [{ key: "a", label: "A", min: 0, max: 1 }, { key: "x", label: "X", min: 0, max: 0 }];
    const r3 = L.allocA(comms3, st2, { seed: "t" + i, k: 2 });
    if (!r3.assign["1"]) wrongPriA++;
    if (r3.tickets["2"] < r3.tickets["1"]) {
      beatenCases++;
      if ((r3.rejected["2"] || []).some((x) => x.beatenBy === "priority")) beaten++;
    } else if ((r3.rejected["2"] || []).some((x) => x.beatenBy)) beaten = -999;
  }
  check("(b) 席が足りないとき、くじ番号の小さい子が入る", wrongTicket === 0, `ちがう回 ${wrongTicket}`);
  check("(b) 席が足りないとき、優先する子が入る", wrongPri === 0, `ちがう回 ${wrongPri}`);
  check("(a) 優先する子が入る", wrongPriA === 0);
  check("(a) 優先に先を越された子に、その記録が付く", beatenCases > 0 && beaten === beatenCases, `${beaten}/${beatenCases}`);
}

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
