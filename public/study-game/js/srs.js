// おぼえる仕組み（復習の間隔と、むずかしさの自動調整）。
// 日づけだけで管理する（時刻は使わない。端末の時計のずれで壊れないように）。
import { state, save, myGrade } from "./store.js";
import { dayKey, addDays, dayDiff, clamp } from "./util.js";
import { allSkills, unitMeta, skillMeta, units, allUnits, availableSubjects } from "./data.js";
import { subjectOfUnit } from "./subject.js";
import { isDebug } from "./debug.js";

/** stage ごとの「つぎに出す日」までの日数 */
const GAP = [1, 2, 4, 7, 14, 30];
/** 1回の復習でだす上限 */
export const REVIEW_CAP = 8;
/** 「ばっちりおぼえた」とみなす stage */
export const MASTER_STAGE = 2;
/**
 * 「わすれない」と みなす stage。GAP の いちばん 上（＝5）。
 * ★`MASTER_STAGE` は **2つの 役目を 兼ねて いた**。
 *   ・ふく習の 間かく …… 段は 5まで 上がる ので、1→2→4→7→14→30日 と
 *     6段 ぜんぶ 使われて いる。**200日ぶん 動く。**
 *   ・子どもに 見せる 数 …… 地図の % ・ちから★・ぶき・たてもの が
 *     ぜんぶ `unitProgress()`（段2 が 天井）を 見て いる。
 *     だから **40日ほどで 44単元 ぜんぶ 100%**に なり、
 *     そのあとは ふく習が 正常に 動いて いるのに 見える 数字は
 *     ぜんぶ てっぺんの まま、という ことに なって いた。
 * ★`MASTER_STAGE` を 2→5 に すると いまの 100% が 40% に、★5が ★2に
 *   **下がる**（`content.js` の「ここの数は 1年間 かえない」に ぶつかる）。
 *   なので 下を 変えずに **上に 1段 足す**（決定193）。
 */
export const KEEP_STAGE = GAP.length - 1;

function def() {
  return {
    lv: 1,
    stage: 0,
    due: "",
    seen: 0,
    ok: 0,
    last5: 0,
    first: "",
    upDay: "",
    stageDay: "",
    downDay: "",
  };
}

export function rec(skillId) {
  let r = state.srs[skillId];
  if (!r || typeof r !== "object") {
    r = def();
    state.srs[skillId] = r;
  }
  if (typeof r.lv !== "number") r.lv = 1;
  if (typeof r.stage !== "number") r.stage = 0;
  return r;
}

export function isMastered(skillId) {
  const r = state.srs[skillId];
  return !!r && r.stage >= MASTER_STAGE;
}

/** 直近5問の正誤（下のビットが新しい） */
function pushLast5(r, correct) {
  r.last5 = ((r.last5 << 1) | (correct ? 1 : 0)) & 0b11111;
}

function bits(n) {
  let c = 0;
  for (let i = 0; i < 5; i++) if (n & (1 << i)) c++;
  return c;
}

/**
 * 1問答えたあとの更新。
 * - 正解：stage +1、つぎに出す日を先にのばす
 * - まちがい：stage −1（下は0）、つぎの日にもう一度
 * - レベルは「直近5問の8割以上 かつ 最後の3問が正解」で +1（2日続けて条件を満たしたときだけ）
 * - 「2問つづけてまちがい」で即 −1
 */
export function answer(skillId, correct) {
  const r = rec(skillId);
  const today = dayKey();
  const before = { lv: r.lv, stage: r.stage };
  r.seen++;
  if (correct) r.ok++;
  pushLast5(r, correct);

  // ★1日に1段までしか すすまない。
  // そうしないと、同じ日に3回あたっただけで「ばっちりおぼえた」になってしまい、
  // 日をあけて ためす という 仕組みが はたらかなくなる。
  if (correct) {
    if (r.stageDay !== today || isDebug()) {
      r.stage = clamp(r.stage + 1, 0, GAP.length - 1);
      r.stageDay = today;
    }
    r.due = addDays(today, GAP[r.stage]);
    if (!r.first) r.first = today;
  } else {
    // ★段を下げるのは「2問つづけて まちがえた」ときだけ、しかも1日1回まで。
    //   上げるのが1日1段なのに 下げるのが 何回でもだと、
    //   1回に同じスキルが 4〜16回 出る この作りでは、
    //   正答率95%未満の子の段が **一生 上がらない**（シミュレーションで確認）。
    if ((r.last5 & 0b11) === 0 && r.downDay !== today) {
      r.stage = clamp(r.stage - 1, 0, GAP.length - 1);
      r.downDay = today;
    }
    r.due = addDays(today, 1);
  }

  // レベルを上げる（あわてて上げない）
  const last3ok = (r.last5 & 0b111) === 0b111;
  const rate = r.seen >= 5 ? bits(r.last5) / 5 : 0;
  // レベルを上げるのは「きのうも きょうも 条件を みたした」ときだけ。
  // 何週間も前の1回を おぼえていて いきなり 上がる、ということが ないようにする。
  if (correct && last3ok && rate >= 0.8) {
    if (r.upDay && r.upDay !== today && dayDiff(today, r.upDay) <= 3) {
      r.lv = clamp(r.lv + 1, 1, 5);
      r.upDay = today;
    } else {
      r.upDay = today;
    }
  }
  // レベルを下げる（下げたことは画面に出さない）
  if (!correct && (r.last5 & 0b11) === 0) {
    r.lv = clamp(r.lv - 1, 1, 5);
  }

  // その単元を「どの日にやったか」を おぼえておく（単元の開放を 日数で しばるため）
  const unitId = skillMeta(skillId)?.unitId;
  if (unitId) {
    const days = state.progress.unitDays || (state.progress.unitDays = {});
    const list = days[unitId] || (days[unitId] = []);
    if (!list.includes(today)) {
      list.push(today);
      // ★3日ぶんしか のこして いなかった。合格ラインを「何日目か」で
      //   ゆるめる ために 日数が いるので 8日ぶん のこす。
      //   単元の 開放は 日数を 見なく なった（決定190）が、合格ラインで つかう。
      if (list.length > 8) list.shift();
    }
  }

  const newlyMastered = before.stage < MASTER_STAGE && r.stage >= MASTER_STAGE;
  save("srs", "progress");
  return { newlyMastered, levelUp: r.lv > before.lv, rec: r };
}

/**
 * 合格ライン＝「〇問中 〇問 できたら つぎへ いけるよ」の 〇問め。
 *
 * ★なぜ 日数で ゆるめるか
 *   ずっと 8問中6問の ままだと、その単元が どうしても 6問に とどかない 子は
 *   **つぎの 単元に 一生 行けない**。ゲームの ほうが あきらめる ことに なる。
 *   3日目から 5問、5日目から 4問（半分）まで 下げる。下げても
 *   「半分 できた」は 必要なので、てきとうに 押すだけでは 通らない。
 *
 * ★なぜ 割合で 持つか
 *   1回の 問題数は 8問（きょうの しごと）と 6問（2回目・えらんで ぼうけん）が ある。
 *   さらに なぞり書きを 分母から 外すので、分母は その場で きまる。
 */
const PASS_RATIO = [
  [5, 0.5], // 5日目から 半分
  [3, 0.625], // 3日目から 8問中5問
  [0, 0.75], // はじめは 8問中6問
];

/** まるつけの できる 問題が これより 少ない回は 判定しない */
export const PASS_MIN_JUDGEABLE = 4;

/** その単元に さわった 日数 */
function unitDayCount(unitId) {
  return ((state.progress.unitDays || {})[unitId] || []).length;
}

/** その回の 合格ライン（何問 できれば つぎへ いけるか） */
export function passLine(unitId, judgeable) {
  const days = unitDayCount(unitId);
  const ratio = (PASS_RATIO.find(([d]) => days >= d) || [0, 0.75])[1];
  return Math.max(1, Math.ceil(judgeable * ratio));
}

/* =========== まちがえた その問題（しゅぎょう） =========== */
/**
 * ★新しい ステージを 1つ 足す のでは なく、**いまある ふくしゅう**
 *   （もういちどの もり）の 中身を かえる（決定186）。
 *   ステージが 4つに なると、1日15分で ぜんぶは 回りきらず、
 *   「ぜんぶ やらないと いけない」が 生まれる。
 * ★ひかえるのは **その問題**（単元id＋問題id）。スキルだけだと
 *   「同じ スキルの べつの 問題」が 出て、つまずいた ところに もどれない。
 */
const WRONG_CAP = 100;

export function noteWrong(unitId, itemId, skillId) {
  if (!unitId || !itemId) return;
  const list = state.progress.wrongs || (state.progress.wrongs = []);
  if (list.some((w) => w.i === itemId)) return;
  list.push({ u: unitId, i: itemId, s: skillId });
  // ふるい ものから すてる。ためこむと「やる ことが へらない」画面に なる
  while (list.length > WRONG_CAP) list.shift();
}

/** その問題に 正解した。ひかえから 消して「なおした 数」を 1 ふやす */
export function noteFixed(itemId) {
  const list = state.progress.wrongs;
  if (!Array.isArray(list) || !itemId) return false;
  const at = list.findIndex((w) => w.i === itemId);
  if (at < 0) return false;
  list.splice(at, 1);
  state.progress.fixed = (state.progress.fixed || 0) + 1;
  return true;
}

/** ふく習に 出す「まちがえた その問題」（ふるい じゅんに） */
export function wrongQueue(limit = 4) {
  const list = state.progress.wrongs;
  if (!Array.isArray(list)) return [];
  return list.slice(0, limit);
}

export function wrongCount() {
  return (state.progress.wrongs || []).length;
}

/** きょう復習に出すスキル（期限ぎれが古い順。上限8） */
export function dueSkills(limit = REVIEW_CAP) {
  const today = dayKey();
  const list = [];
  for (const s of allSkills()) {
    const r = state.srs[s.id];
    if (!r || !r.due) continue;
    const over = dayDiff(today, r.due);
    if (over >= 0) list.push({ skill: s, over, rec: r });
  }
  list.sort((a, b) => b.over - a.over);
  return list.slice(0, limit);
}

/** その単元の進み具合（0〜1）。stage を2で頭打ちにして数える */
export function unitProgress(unitId) {
  const meta = unitMeta(unitId);
  if (!meta || !meta.skills?.length) return 0;
  let sum = 0;
  for (const s of meta.skills) {
    const r = state.srs[s.id];
    sum += Math.min(r ? r.stage : 0, MASTER_STAGE);
  }
  return sum / (meta.skills.length * MASTER_STAGE);
}

/**
 * その単元の「わすれない」ぐあい（0〜1）。stage を 5で 頭打ちに して 数える。
 * ★`unitProgress()` とは **べつの 数**。あちらは 一文字も 変えて いない ので、
 *   いま 100% の 子は 100% の まま、★5 の 子は ★5 の まま。
 *   足すだけ なので、すでに 遊んで いる 子の 数字が 1つも 下がらない。
 * ★段2→5 には GAP で 4＋7＋14＝**最低25日**の 間かくが 要る。
 *   1学年 44単元 ぜんぶを ここまで 持って くるには 65〜70日 かかる
 *   （いまの「40日で 見えるものが 尽きる」に 対して）。
 */
export function unitKeep(unitId) {
  const meta = unitMeta(unitId);
  if (!meta || !meta.skills?.length) return 0;
  let sum = 0;
  for (const s of meta.skills) {
    const r = state.srs[s.id];
    sum += Math.min(r ? r.stage : 0, KEEP_STAGE);
  }
  return sum / (meta.skills.length * KEEP_STAGE);
}

/** その単元が「わすれない」に なったか（ぜんぶの スキルが 段5） */
export function isKept(unitId) {
  return unitKeep(unitId) >= 1;
}

/**
 * その単元の ぜんぶの スキルを **1回いじょう できたか**。
 * ★`unitProgress() >= 0.5` だけだと 穴が ある。0.5 は
 *   Σmin(段,2)÷(スキル数×2) なので、2スキルの 単元（u02・u06・u07・u08）は
 *   **(2,0) でも 0.5**。片方を **一度も 正解しない まま** つぎが ひらく。
 *   3スキルの 単元でも (2,1,0) で 0.5 に なる。
 *   「すすみぐあい0.5＝ぜんぶの スキルを 1回は できた」という 下の コメントは
 *   そのままでは 本当では なかった（決定193）。
 * ★閾値を 1.0 に 上げるのでは なく これを 併記する。1.0 は
 *   「ぜんぶの スキルが 段2」で ゆるめる 仕組みが なく、初日は 物理的に
 *   届かない（決定190 で 外した ものが 戻る）。
 * ★段0 の スキルは `buildQueue` の ③ が **いちばん 先に** 出す
 *   （stage の 小さい順に ならべて 1問ずつ）ので、かならず 届く。
 *   なぞり書きしか ない スキルでも `srsAnswer` は よばれる ので 止まらない。
 */
export function allSkillsTouched(unitId) {
  const meta = unitMeta(unitId);
  if (!meta || !meta.skills?.length) return false;
  return meta.skills.every((s) => (state.srs[s.id]?.stage || 0) >= 1);
}

/** その力で「ばっちりおぼえた」スキルの数 */
export function masteredByPower(power) {
  return myGradeSkills().filter((s) => s.power === power && isMastered(s.id)).length;
}

/** その力に いくつ スキルが あるか（星の満点を 出すのに つかう） */
/**
 * ★その子の 学年の スキルだけを 数える（決定183）。
 *   前は allSkills()（**6学年ぶん 793スキル**）を 分母に して いた。
 *   3年の子が 3年を ぜんぶ ばっちりに しても ★1〜2までしか 行かず、
 *   「のびない」と 思わせて いた。
 */
function myGradeSkills() {
  const g = myGrade();
  const out = [];
  for (const subject of availableSubjects(g)) {
    for (const u of units(subject, g)) for (const sk of u.skills || []) out.push({ ...sk, unitId: u.unitId });
  }
  return out;
}

export function totalByPower(power) {
  return myGradeSkills().filter((s) => s.power === power).length;
}

export function masteredCount() {
  return allSkills().filter((s) => isMastered(s.id)).length;
}

/** きょう取り組む単元（まだ終わっていない、いちばん前の単元） */
export function focusUnit(subject = "math") {
  return focusInfo(subject).id;
}

/**
 * きょうの しごとが **どういう 日なのか**。"new" / "back" / "keep"。
 * ★ぜんぶの 単元が 100% に なると `focusInfo` の 3つめの まわし
 *   （日づけで 順ぐり）に おちて、**すでに 100% の 単元**が
 *   「きょうの しごと」に 出る。いままで その 理由を 一言も 出して
 *   いなかったので、子どもには「なぜか 前に やった ところに
 *   もどされた」と しか 見えなかった（決定193）。
 */
export function focusKind(subject = "math") {
  return focusInfo(subject).kind;
}

function focusInfo(subject = "math") {
  // ★その子の 学年の 単元だけを 見る。前の学年に もどらせない（決定60）。
  const mine = new Set(units(subject, myGrade()).map((u) => u.unitId));
  const all = state.progress.unlockedUnits || ["u01"];
  const open = all.filter((id) => subjectOfUnit(id) === subject && mine.has(id));
  if (!open.length) {
    // その教科を まだ 1つも ひらいていない＝その学年の さいしょの単元
    const first = units(subject, myGrade())[0];
    return { id: first ? first.unitId : "u01", kind: "new" };
  }
  // まだ半分も すすんでいない単元を いちばん前から
  for (const id of open) {
    if (unitProgress(id) < 0.5) return { id, kind: "new" };
  }
  // つぎに、半分はすすんだが まだ終わっていない単元
  for (const id of open) {
    if (unitProgress(id) < 1) return { id, kind: "back" };
  }
  // ★ぜんぶ終わったあと、いつも最後の単元を出すと、同じ材料しか たまらない。
  //   日によって かわる ようにして、材料が かたよらないようにする。
  const day = Number(dayKey().slice(-2)) || 1;
  return { id: open[day % open.length], kind: "keep" };
}

/**
 * せんせいの にげ道：この単元の **つぎを 1つ ひらく**。条件は 見ない。
 * ★けっか画面の「せんせい：このまま つぎへ すすめる」は、`passed` を
 *   書いて `refreshUnlocks()` を よぶ だけ だった。でも 自動開放には
 *   すすみぐあいの 条件も あるので、**1回目で とどかなかった 子**
 *   （すすみぐあい 0.3 など）では **何も ひらかないのに**
 *   「つぎの ばしょが ひらきました」と 出て いた＝うそ。
 *   決定193 で 条件を 1つ ふやした ので、なおさら 当たりやすく なる。
 *   にげ道は 条件を 見ずに ひらく。ひらいた単元を かえす（なければ null）。
 */
export function openNextUnit(unitId) {
  const subject = subjectOfUnit(unitId);
  const list = units(subject, myGrade());
  const i = list.findIndex((u) => u.unitId === unitId);
  const next = i >= 0 ? list[i + 1] : null;
  if (!next) return null;
  const open = new Set(state.progress.unlockedUnits || ["u01"]);
  if (open.has(next.unitId)) return null;
  open.add(next.unitId);
  const order = allUnits().map((u) => u.unitId);
  state.progress.unlockedUnits = order.filter((id) => open.has(id));
  save("progress");
  return next.unitId;
}

/** 単元の自動開放：いまの単元が半分すすんだら、つぎの単元をひらく */
/**
 * 単元の自動開放。教科ごとに、前から じゅんに ひらいていく。
 * ★条件は 2つ だけ。どちらも「できたか どうか」で、日づけは 見ない（決定190）。
 *   ・その単元の すすみぐあいが 半分いじょう、**かつ** ぜんぶの スキルを 1回は できた
 *     （0.5 だけでは (2,0) で 通って しまう。決定193）
 *   ・その単元で 1回は 合格ラインに とどいた
 */
export function refreshUnlocks() {
  const open = new Set(state.progress.unlockedUnits || ["u01"]);
  let changed = false;
  if (isDebug()) {
    // かくにんモード：ぜんぶの単元を ひらく
    for (const u of allUnits()) {
      if (!open.has(u.unitId)) {
        open.add(u.unitId);
        changed = true;
      }
    }
  }
  for (const subject of availableSubjects(myGrade())) {
    const list = units(subject, myGrade());
    if (!list.length) continue;
    // その教科の さいしょの単元は いつでも ひらいている
    if (!open.has(list[0].unitId)) {
      open.add(list[0].unitId);
      changed = true;
    }
    for (let i = 0; i < list.length; i++) {
      const u = list[i];
      if (!open.has(u.unitId)) continue;
      // ★「1回も 合格して いない 単元」では つぎを ひらかない（本人の お願い①）。
      //   すすみ具合（0.5）だけだと、まちがえても 日を あければ 上がる ので、
      //   **1回ぶんも そろえずに** つぎへ 行けて しまう。
      //   ★すでに ここまで 来て いた 子は 止めない。openSlot が、合格の 記録が
      //     ない 子の ひらいて いる 単元を ぜんぶ「合格ずみ」に して から ここへ 来る。
      // ★むかしは「ちがう日に 2回いじょう やった こと」も 条件だった。
      //   その せいで、15分 まるまる がんばっても **その日は ぜったいに
      //   つぎの 単元へ 行けなかった**（決定190）。
      //   止めるのは 時間（1日15分）だけに して、すすむ・すすまないは
      //   「できたか どうか」で きめる。日づけでは きめない。
      const everPassed = !!state.progress.passed?.[u.unitId];
      // ★0.5 だけでは **ぜんぶの スキルを 1回は できた**が 成り立たない。
      //   `allSkillsTouched` を 併記する（決定193）。
      //   すでに ひらいて いる 単元は 閉じない（`open` は 足すだけ）ので、
      //   ここまで 来て いた 子が もどされる ことは ない。
      if (
        unitProgress(u.unitId) >= 0.5 &&
        allSkillsTouched(u.unitId) &&
        everPassed &&
        list[i + 1] &&
        !open.has(list[i + 1].unitId)
      ) {
        open.add(list[i + 1].unitId);
        changed = true;
      }
    }
    // せんせいモードのコードで ひらいた分（累積開放）
    // ★むかしは `subject === "math"` の ときだけ 見て いたので、
    //   **こくごには 一切 きかなかった**。しかも `settings.js` が
    //   `units()` を 引数なしで よんで いた（＝さんすうの 全6学年132単元）ので、
    //   番号の きじゅんが ここ（その子の 学年の 22単元）と ちがい、
    //   2年の 8単元目（通算30）を おすと `Math.min(30, 22)` で
    //   **その学年の さんすう 22単元 ぜんぶ**が ひらいて いた（決定194）。
    const upto =
      (subject === "japanese"
        ? state.progress.teacherUnlockJp
        : state.progress.teacherUnlock) | 0;
    for (let i = 0; i < Math.min(upto, list.length); i++) {
      if (!open.has(list[i].unitId)) {
        open.add(list[i].unitId);
        changed = true;
      }
    }
  }
  // ★その子の 学年の 単元だけを のこす（決定183）。
  //   `defProgress()` が `unlockedUnits: ["u01"]` を 入れる ので、
  //   3年の子の「えらんで ぼうけん」に **1年の いちばん 最初の 単元**が
  //   1つだけ ならんで いた。自分で えらべる ところが それ しか ない ので、
  //   「1年生から やらされて いる」と いちばん 強く 感じる 画面に なって いた。
  //   ★下の 学年は `due` で もりに 混ざって 出る（決定62）。
  //     ここで 消しても ふく習は なくならない。
  //   ★かくにんモードは わざと ぜんぶ 開ける ので、そこでは けずらない。
  if (!isDebug()) {
    const mine = new Set();
    for (const subject of availableSubjects(myGrade())) {
      for (const u of units(subject, myGrade())) mine.add(u.unitId);
    }
    for (const id of [...open]) {
      if (!mine.has(id)) {
        open.delete(id);
        changed = true;
      }
    }
  }
  if (changed) {
    const order = allUnits().map((u) => u.unitId);
    state.progress.unlockedUnits = order.filter((id) => open.has(id));
    save("progress");
  }
  return state.progress.unlockedUnits;
}

