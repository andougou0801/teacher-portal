// たたかう画面。もんだいを1問ずつ出す。
// ★「まける」は作らない。まちがえたら もやもやが へんしんして、おなじ型を もういちど出す。
import { $, el, clear, sleep, toast } from "../util.js";
import { moya, iconLabel } from "../icons.js";
import { BUILDINGS } from "../content.js";
import { state, save } from "../store.js";
import { loadUnit, unitMeta, pickItems, skillMeta} from "../data.js";
import {
  rec,
  answer as srsAnswer,
  dueSkills,
  refreshUnlocks,
  unitProgress,
  passLine,
  PASS_MIN_JUDGEABLE,
  noteWrong,
  noteFixed,
  wrongQueue,
} from "../srs.js";
import * as session from "../session.js";
import { ask, showHintNow, cancel as cancelQuiz } from "../quiz.js";
import { sfx, resetStreak } from "../audio.js";
import { go } from "../app.js";
import { atk, monsterHp, grantClearedWeapons, grantReachedWears } from "../rpg.js";

// 1回（15分）の問題数は 合計20問。
// 小1が 1つの ことに 集中できる 長さから 決めた（6+8+6）。
// ここを かえると、けいけんちの 計算（第2段）も かえる必要がある。
const QUESTIONS_BY_STAGE = { review: 6, focus: 8, free: 6 };
let target = 8;
let running = false;
let stop = false;
let queue = [];
let stageInfo = null;
let answered = 0;
let hp = 0;
let hpMax = 0;
let hits = 0; // あてた回数（バーは これで 見せる＝1問で かならず 1こま 減る）
let correctCount = 0;
let gained = {};
let wrongTries = {};
// この ぼうけんを はじめた とき、もう 時間が おわって いたか（決定201）
let startedOver = false;
// ★はなまるの 判定に つかう 3つ。
//   judgeable … まるつけの できる 問題の 数（なぞり書きは かぞえない）
//   missed    … そのうち まちがえた 数
//   rescued   … とちゅうで やさしくした 回か どうか
let judgeable = 0;
let missed = 0;
let rescued = false;
// この回で「まちがえた → 正解に した」数（しゅぎょうの 手ごたえ）
let fixedNow = 0;

export function enterBreak() {
  /* 中身は runBreak が書く */
}

export async function enter(params = {}) {
  if (params.resume) return;
  if (running) return;
  running = true;
  // ★この ぼうけんを はじめた とき、もう 時間が おわって いたか（決定201）。
  //   おわりの けっかは **ここで きめた もの**で はらう。
  //   おわった ときの 時計で 見ると、14分に はじめた ぼうけんが
  //   16分に おわった だけで **その回ぜんぶが 0**に なって しまう。
  startedOver = session.isOver();
  stop = false;
  answered = 0;
  correctCount = 0;
  gained = {};
  wrongTries = {};
  judgeable = 0;
  missed = 0;
  rescued = false;
  fixedNow = 0;
  resetStreak();

  try {
    stageInfo = await buildQueue(params);
  } catch (err) {
    console.error(err);
    toast("もんだいが よみこめませんでした");
    running = false;
    go("town");
    return;
  }
  if (!queue.length) {
    toast("いまは もんだいが ありません");
    running = false;
    go("town");
    return;
  }
  // もやもやの こさ（HP）を きめる。式は rpg.js を見ること。
  hpMax = monsterHp(queue.length);
  hp = hpMax;
  hits = 0;
  paintMonster(stageInfo.monster, "normal");
  paintDots();
  await runLoop();
  running = false;
}

async function buildQueue(params) {
  queue = [];
  if (params.mode === "review") {
    target = QUESTIONS_BY_STAGE.review;
    const due = dueSkills();
    const byUnit = new Map();
    const used = new Set();
    // ★まず「まえに まちがえた **その問題**」を 入れる（決定186）。
    //   6問の うち 4問まで。のこりは これまで どおり 期限の 来た スキルから。
    //   ぜんぶを まちがえた 問題に すると、まだ つまずいて いない ことの
    //   ふく習が 止まり、わすれる ほうが 早くなる。
    for (const w of wrongQueue(4)) {
      if (queue.length >= target) break;
      try {
        if (!byUnit.has(w.u)) byUnit.set(w.u, await loadUnit(w.u));
        const it = (byUnit.get(w.u).items || []).find((x) => x.id === w.i);
        if (it && !used.has(it.id)) {
          used.add(it.id);
          queue.push(it);
        }
      } catch {
        /* その単元が よみこめない ときは とばす */
      }
    }
    for (const d of due) {
      if (queue.length >= target) break;
      const unitId = d.skill.unitId;
      if (!byUnit.has(unitId)) byUnit.set(unitId, await loadUnit(unitId));
      const unit = byUnit.get(unitId);
      const picked = pickItems(unit, { skill: d.skill.id, level: rec(d.skill.id).lv, count: 1, exclude: used });
      if (picked[0]) {
        used.add(picked[0].id);
        queue.push(picked[0]);
      }
    }
    // 期限の来た問題が 少ない日でも、6問に そろえる
    // （3問だけの ステージに なると、ごほうびの つり合いが くずれるため）
    if (queue.length < target) {
      const open = state.progress.unlockedUnits || ["u01"];
      const candidates = [];
      for (const id of open) {
        const m = unitMeta(id);
        for (const sk of m?.skills || []) candidates.push({ id, skill: sk.id, stage: rec(sk.id).stage });
      }
      candidates.sort((a, b) => a.stage - b.stage);
      for (const c of candidates) {
        if (queue.length >= target) break;
        if (!byUnit.has(c.id)) byUnit.set(c.id, await loadUnit(c.id));
        const picked = pickItems(byUnit.get(c.id), { skill: c.skill, level: rec(c.skill).lv, count: 1, exclude: used });
        if (picked[0]) {
          used.add(picked[0].id);
          queue.push(picked[0]);
        }
      }
    }
    return {
      key: "review",
      title: "もういちどの もり",
      // ふくしゅう せんようの なかま（12体のうちの1体）
      monster: "osaraimoya",
      unitId: null,
      back: "もどってきた もやもや",
    };
  }

  // はじめの「きょうの しごと」だけ8問。
  // えらんで ぼうけん と、2回目からの しごとは6問（1日ぜんぶで だいたい20問に なるように）。
  const doneAlready = !!(state.today.stages || {})[`focus:${params.unitId || "u01"}`];
  target = params.kind === "free" || doneAlready ? QUESTIONS_BY_STAGE.free : QUESTIONS_BY_STAGE.focus;
  const unitId = params.unitId || "u01";
  const unit = await loadUnit(unitId);
  const meta = unitMeta(unitId);
  const skills = meta?.skills || [];
  const used = new Set();

  // ① ウォームアップ（かんたんに できるところから）
  const warm = pickItems(unit, { level: 1, count: 2, exclude: used });
  warm.forEach((it) => {
    used.add(it.id);
    queue.push(it);
  });

  // ② まえに 正解した スキルの「たしかめ」（12問ぶん あとに もう一度 出す約束）
  //    この単元の ぶんだけ 取り出す（ほかの単元の 予約は のこしておく。
  //    取り出して 捨てると、その たしかめは 二度と 来なくなる）
  const confirms = takeDueConfirms(2, (skillId) => skills.some((s) => s.id === skillId));
  for (const c of confirms) {
    const picked = pickItems(unit, { skill: c.skill, level: rec(c.skill).lv, count: 1, exclude: used });
    if (picked[0]) {
      used.add(picked[0].id);
      queue.push(picked[0]);
    }
  }

  // ③ のこりは スキルを 1問ずつ 順ぐりに（どれか1つだけ 出ないことが ないように）
  //    すすんでいない スキルから さきに 出す
  const ordered = [...skills].sort((a, b) => {
    const ra = rec(a.id);
    const rb = rec(b.id);
    return ra.stage - rb.stage || ra.seen - rb.seen;
  });
  let guard = 0;
  while (queue.length < target && guard++ < 10) {
    let added = false;
    for (const s of ordered) {
      if (queue.length >= target) break;
      const picked = pickItems(unit, { skill: s.id, level: rec(s.id).lv, count: 1, exclude: used });
      if (picked[0]) {
        used.add(picked[0].id);
        queue.push(picked[0]);
        added = true;
      }
    }
    if (!added) break;
  }

  // ④ ★なぞり書き（trace）は ○×が つかないので、合格ラインの かぞえに 入らない。
  //    なぞり書きだらけの 回に なると、ぜんぶ やりきっても
  //    「〇問中 〇問」も はなまるも 出ない（j10 かたかなを かく、が まさに それ）。
  //    ○×の つく問題が その単元に あるなら、4問は かならず 入れかえる（決定189）。
  const countJudgeable = () => queue.filter((it) => it.type !== "trace").length;
  if (countJudgeable() < PASS_MIN_JUDGEABLE) {
    for (let i = queue.length - 1; i >= 0 && countJudgeable() < PASS_MIN_JUDGEABLE; i--) {
      if (queue[i].type !== "trace") continue;
      const sameSkill = pickItems(unit, {
        skill: queue[i].skill,
        level: rec(queue[i].skill).lv,
        count: 12,
        exclude: used,
      }).find((it) => it.type !== "trace");
      // おなじ スキルに なければ、単元の どこからでも よい
      const swap =
        sameSkill ||
        pickItems(unit, { level: 1, count: 999, exclude: used }).find((it) => it.type !== "trace");
      if (!swap) break;
      used.delete(queue[i].id);
      used.add(swap.id);
      queue[i] = swap;
    }
  }

  return {
    key: `focus:${unitId}`,
    title: meta?.title || "ぼうけん",
    monster: meta?.monster || "kazumoya",
    unitId,
    unitData: unit,
    back: meta?.title || "",
  };
}

/** 「12問あとに たしかめる」の予約から、いま出すぶんを 取り出す */
function takeDueConfirms(max, accept) {
  const list = state.today.pendingConfirm;
  if (!Array.isArray(list) || !list.length) return [];
  const now = state.today.items || 0;
  const due = list
    .filter((c) => c && typeof c.at === "number" && c.at <= now && (!accept || accept(c.skill)))
    .slice(0, max);
  if (due.length) {
    state.today.pendingConfirm = list.filter((c) => !due.includes(c));
    save("today");
  }
  return due;
}

function paintMonster(id, mood) {
  const box = $("#battle-monster");
  box.innerHTML = `<div class="moya-wrap">${moya(id, mood, 110)}</div><div class="hp-bar" id="hp-bar"></div>`;
  paintHp();
}

/**
 * もやもやの こさ（HP）。
 * ★1問で けずれるのは いつも 全体の 1/(問題数) ぶん。
 *   強くなっても HPが 同じだけ 上がるので、見た目の へり方は かわらない。
 *   かわるのは「どの段の もやもやに 行けるか」のほう。
 */
function paintHp() {
  const bar = $("#hp-bar");
  if (!bar) return;
  clear(bar);
  const total = queue.length || 1;
  // ★見せ方は「あてた回数」で決める。
  //   こうげきりょくが 強くても HPが 同じだけ 上がるので、
  //   へり方は いつも 1問＝1こま。さいごの1問で かならず 0になる。
  const left = hp <= 0 ? 0 : Math.max(0, total - hits);
  for (let i = 0; i < total; i++) {
    const seg = el("i", i < left ? "" : "is-gone");
    bar.appendChild(seg);
  }
  // こさが うすくなるほど、もやもやも うすく・小さく なる
  const wrap = $("#battle-monster .moya-wrap");
  if (wrap) {
    const r = total > 0 ? left / total : 0;
    wrap.style.opacity = String(0.55 + 0.45 * r);
    wrap.style.transform = `scale(${0.82 + 0.18 * r})`;
  }
}

function paintDots() {
  const box = $("#battle-dots");
  clear(box);
  for (let i = 0; i < queue.length; i++) {
    const dot = el("i");
    if (i < answered) dot.className = "is-ok";
    else if (i === answered) dot.className = "is-now";
    box.appendChild(dot);
  }
  // 色だけだと 1年生には「あと いくつ」が わからないので、数でも 出す
  const count = el("span", "progress-count", `${Math.min(answered + 1, queue.length)} / ${queue.length}`);
  box.appendChild(count);
}

async function showJudge(correct, item) {
  const judge = $("#judge");
  judge.hidden = false;
  judge.className = `judge ${correct ? "is-ok" : "is-ng"}`;
  clear(judge);
  // まちがいの印は ×や△に しない（せめられている ように 見えるため）
  const mark = el("div", "mark j-pop", correct ? "○" : "🌱");
  judge.appendChild(mark);
  if (correct) {
    judge.appendChild(el("div", "", "できた！"));
  } else {
    judge.appendChild(el("div", "", "もうすこし！"));
    const right = el("div", "proof");
    right.textContent = answerText(item);
    judge.appendChild(right);
  }
  // 待たされるのが いちばん いやなので、4ひょうし（0.4秒）すぎたら
  // どこを おしても つぎへ 行けるようにする
  const wait = correct ? 650 : 2200;
  const next = el("button", "btn", "つぎへ");
  next.type = "button";
  next.style.marginTop = "10px";
  next.style.visibility = "hidden";
  judge.appendChild(next);
  let done = false;
  const skip = () => {
    done = true;
  };
  setTimeout(() => {
    if (judge.hidden) return;
    next.style.visibility = "visible";
    judge.addEventListener("click", skip, { once: true });
  }, 400);
  const started = Date.now();
  while (!done && Date.now() - started < wait) await sleep(60);
  judge.hidden = true;
}

function answerText(item) {
  if (item.type === "choice") {
    const c = item.choices[item.answer];
    if (typeof c === "string") return `こたえ： ${c}`;
    if (c && c.label) return `こたえ： ${c.label}`;
    // ★絵の こたえも 名前で 言う（決定198）。前は「こたえを よく みてね」と
    //   34pxの 太字で 出して いて、まちがえた 子に 何も 教えて いなかった。
    if (c && c.icon && iconLabel(c.icon)) return `こたえ： ${iconLabel(c.icon)}`;
    return "こたえを よく みてね";
  }
  if (item.type === "order") {
    return `こたえ： ${item.answer.map((i) => item.tokens[i]).join(" ")}`;
  }
  return `こたえ： ${item.answer}`;
}

/**
 * ざいりょうを「その単元の たてもの 1棟ぶん」で はらう（決定191）。
 *
 * ★1問1個を やめた わけ
 *   1日12個 × 200日 ＝ 2400個 入るのに、1学年の 町に いるのは 約800個。
 *   **3ばい 入りすぎて いた**。上限12が それを かくす ブレーキに なって
 *   いたので、上限を 上げると 町が 1か月で 建ちおわる。
 *   出どころを「問題の数」から「単元を 通した こと」に うつせば、
 *   1年ぶんの 入りが 1年ぶんの 町と **ぴったり** そろう。
 *
 * ★はんぶんずつ はらう わけ
 *   合格した ときだけに すると、合格できない 子は 何日も
 *   **町が 1ミリも 動かない**。さいごまで やりきれば はんぶん。
 *   合格したら のこり半分（あわせて ちょうど 1棟）。
 *
 * @param {string} unitId その単元
 * @param {boolean} passedNow この回で 合格したか
 * @returns {{mat:string, n:number}|null} はらった ぶん
 */
function payUnitMaterial(unitId, passedNow) {
  const b = BUILDINGS.find((x) => x.unit === unitId);
  if (!b) return null;
  const p = state.progress;
  if (!p.matPaid) p.matPaid = {};
  const done = p.matPaid[unitId] || 0;
  const want = passedNow ? 2 : 1;
  if (done >= want) return null;
  const half = Math.ceil(b.cost / 2);
  // 0→1 は はんぶん、1→2 は のこり、0→2（1回目で 合格）は まるごと
  const n = want === 2 ? b.cost - (done === 1 ? half : 0) : half;
  p.materials[b.mat] = (p.materials[b.mat] || 0) + n;
  p.matPaid[unitId] = want;
  gained[b.mat] = (gained[b.mat] || 0) + n;
  return { mat: b.mat, n };
}

async function runBreak() {
  state.today.breakDone = true;
  save("today");
  go("break");
  const label = $("#break-count");
  for (let t = 20; t > 0; t--) {
    label.textContent = String(t);
    await sleep(1000);
    if (stop) break;
  }
  go("battle", { resume: true });
}

async function runLoop() {
  while (answered < queue.length && !stop) {
    let item = queue[answered];
    // うまくいっていない日は、のこりを やさしくして「できた」で おわらせる
    if (rescued) {
      // ふくしゅう（いろいろな単元）でも きくように、その問題の単元から えらび直す
      const unitId = skillMeta(item.skill)?.unitId;
      try {
        const u = unitId ? await loadUnit(unitId) : stageInfo.unitData;
        const easier = u
          ? pickItems(u, {
              skill: item.skill,
              level: 1,
              count: 1,
              // いま並んでいる問題と おなじものを 出さない
              exclude: new Set(queue.map((q) => q.id)),
            })
          : [];
        if (easier[0]) {
          item = easier[0];
          queue[answered] = item;
        }
      } catch {
        /* よみこめなくても そのままの問題を 出す */
      }
    }
    paintDots();
    const res = await ask(item);
    if (stop || res.cancelled) break;

    state.today.items = (state.today.items || 0) + 1;
    // ★なぞり書き（trace）は **なぞれば かならず 正解**に なる。
    //   はなまるの 分母に 入れると、45問 ぜんぶ なぞり書きの 単元（1年こくご j10）は
    //   **ただ 指を うごかすだけで はなまるが つく**。そこだけは かぞえない。
    if (item.type !== "trace") {
      judgeable++;
      if (!res.correct) missed++;
    }
    const unitOfItem = skillMeta(item.skill)?.unitId || stageInfo.unitId;
    if (res.correct) {
      if (noteFixed(item.id)) fixedNow++;
    } else {
      noteWrong(unitOfItem, item.id, item.skill);
    }
    const out = srsAnswer(item.skill, res.correct);
    if (res.correct) {
      correctCount++;
      state.today.ok = (state.today.ok || 0) + 1;
      sfx.correct();
      const plain = answerPlain(item);
      // 「できたしょうこ」として見せるので、こたえまで書ける問題だけを えらぶ
      if (plain.includes("→") && (!state.today.hardest || (item.level || 1) >= (state.today.hardest.level || 0))) {
        state.today.hardest = { text: plain, level: item.level || 1 };
      }
      if (out.newlyMastered && !state.today.newSkills.includes(item.skill)) {
        state.today.newSkills.push(item.skill);
      }
      // 「できた」の直後に その日の はじめての正解なら、12問あとに もう一度 たしかめる
      if (out.rec.stage === 1 && out.rec.ok <= 2) {
        state.today.pendingConfirm = state.today.pendingConfirm || [];
        if (!state.today.pendingConfirm.some((c) => c.skill === item.skill)) {
          state.today.pendingConfirm.push({ skill: item.skill, at: (state.today.items || 0) + 12 });
        }
      }
      // ★ざいりょうは **1問ごとには 出さない**（決定191）。
      //   単元を 1つ 通すたびに、その たてもの 1棟ぶんを まとめて はらう。
      // ★とどめ：さいごの問題に 正解したら、のこりが いくつでも 0にする
      const isLast = answered >= queue.length - 1;
      hits++;
      hp = isLast ? 0 : Math.max(0, hp - atk());
      paintHp();
      $("#battle-monster").classList.add("is-hit");
      setTimeout(() => $("#battle-monster").classList.remove("is-hit"), 260);
      await showJudge(true, item);
    } else {
      sfx.again();
      showHintNow(item);
      await showJudge(false, item);
      // もやもやが へんしんして、おなじ型を あとで もういちど
      wrongTries[item.skill] = (wrongTries[item.skill] || 0) + 1;
      if (wrongTries[item.skill] <= 2) {
        const unitId = skillMeta(item.skill)?.unitId;
        if (unitId) {
          try {
            const unit = await loadUnit(unitId);
            const again = pickItems(unit, {
              skill: item.skill,
              level: Math.max(1, rec(item.skill).lv),
              count: 1,
              exclude: new Set(queue.map((q) => q.id)),
            });
            // ★入れ足すのではなく、あとの1問と 入れかえる。
            //   足すと まるの数が ふえて、まちがえた子ほど ゴールが とおくなって見える。
            //   ただし「まだ1回も出ていないスキル」を けずらない（けずると その単元が
            //   いつまでも おわらない）。けずれる場所が なければ、2問までなら 足す。
            if (again[0]) {
              const seenSkills = new Set(queue.slice(0, answered + 1).map((q) => q.skill));
              let at = -1;
              for (let i = answered + 3; i < queue.length; i++) {
                if (seenSkills.has(queue[i].skill)) {
                  at = i;
                  break;
                }
              }
              if (at >= 0) queue[at] = again[0];
              else if (queue.length < target + 2) queue.push(again[0]);
            }
          } catch {
            /* よみこめなくても 止めない */
          }
        }
        $("#battle-monster").classList.add("is-henshin");
        sfx.henshin();
        setTimeout(() => $("#battle-monster").classList.remove("is-henshin"), 320);
      }
    }
    answered++;
    save("today", "progress");
    paintDots();

    // 4問こえて 正答率が6わりを 下回ったら、のこりを やさしくする（1回だけ）
    if (!rescued && answered >= 4 && correctCount / answered < 0.6) {
      rescued = true;
    }

    // 1回の まんなかで 20びょうの やすみ（10分より みじかい回には 入れない）
    if (
      !state.today.breakDone &&
      session.limitSec() >= 600 &&
      session.usedSec() >= session.limitSec() / 2 &&
      session.remainSec() >= 180 && // おわりまぎわには 入れない
      answered < queue.length
    ) {
      await runBreak();
    }
  }
  if (stop) return;
  finishStage();
}

function answerPlain(item) {
  const q = item.prompt.join(" ");
  if (item.type === "input") return `${q} → ${item.answer}`;
  if (item.type === "order") return `${q} → ${item.answer.map((i) => item.tokens[i]).join(" ")}`;
  const c = item.choices?.[item.answer];
  const label = typeof c === "string" ? c : c?.label || "";
  return label ? `${q} → ${label}` : q;
}

function finishStage() {
  state.today.stages = state.today.stages || {};
  state.today.stages[stageInfo.key] = true;

  // もやもやが なかまになる（その単元が 半分 すすんだとき）
  // ★きょうの ぶんが おわった **あとに はじめた** ぼうけんでは、
  //   なかまも つぎの場所も ふえない（決定201）。いまは その ぼうけん自体に
  //   入れない ので、ここを 通るのは かくにんモードの ときだけ。
  let newFriend = null;
  let newWeapons = [];
  let newWears = [];
  let hanamaru = false;
  let hanamaruFirst = false;
  // 合格ライン（本人の お願い①「〇問中 〇問 正解で つぎに 進める」）
  // pass が null の 回は **判定しない**（けっか画面にも 何も 出さない）
  let pass = null;
  let need = 0;
  let got = 0;
  let paidNow = null;
  if (!startedOver) {
    if (stageInfo.unitId) {
      const p = state.progress;
      if (unitProgress(stageInfo.unitId) >= 0.5 && !(p.friends || []).includes(stageInfo.unitId)) {
        p.friends.push(stageInfo.unitId);
        newFriend = stageInfo.unitId;
      }
      // ★合格ライン。まるつけの できる 問題が 4問に とどかない 回は 判定しない
      //   （なぞり書きだけの 単元・とちゅうで やめた 回）。
      if (judgeable >= PASS_MIN_JUDGEABLE) {
        // ★分母は **はじめに きめた 問題数**で 止める。
        //   まちがえると 同じ型が あとに 入る が、入れ先が なければ
        //   うしろに 2問まで 足される（6問 → 8問に なる ことが ある）。
        //   出た ぶんを そのまま 分母に すると、**まちがえた子ほど
        //   合格ラインが 上がる**。それでは 直す ための 作りが 罰に なる。
        need = passLine(stageInfo.unitId, Math.min(judgeable, target));
        got = judgeable - missed;
        pass = got >= need;
        if (pass) {
          if (!p.passed) p.passed = {};
          p.passed[stageInfo.unitId] = true;
        }
      }

      // ★はなまる：この1回を **1問も まちがえずに** おわらせた しるし。
      //   ・ごほうびは つけない（ざいりょうも ぶきも なかまも ふえない）。
      //     つけると「やさしい単元を 何回も やり直す」のが いちばん 得に なり、
      //     学びと ごほうびが きりはなれる（決定29 でやらないと きめた かたち）。
      //   ・ふくしゅう（もういちどの もり）には つけない。単元が まざるので
      //     どの単元に つけるのか きまらない。
      //   ・きょうの ぶんが おわった あとに はじめた 回では つけない（決定201）。
      //   ・まるつけの できる 問題が 4問 未満の 回は 判定しない。
      //   ・1回 ついたら 消えない。あとから いつでも 取れる。
      if (judgeable >= PASS_MIN_JUDGEABLE && missed === 0 && !rescued) {
        hanamaru = true;
        // 古い きろくを よみこんだ ときに 入れものが ない ことが あるので ここでも 作る
        if (!p.hanamaru) p.hanamaru = {};
        if (!p.hanamaru[stageInfo.unitId]) {
          p.hanamaru[stageInfo.unitId] = true;
          hanamaruFirst = true;
        }
      }

      // ★ざいりょう（決定191）。さいごまで やりきったら はんぶん、
      //   合格したら のこり半分。あわせて ちょうど この単元の たてもの 1棟ぶん。
      //   2回目から 先は 0。くりかえしは ざいりょうでは なく
      //   ステータス（レベル・ちから・ぶき）が のびる。
      //   ★とちゅうで やめた 回は ここに 来ない（stop のとき finishStage を よばない）。
      paidNow = payUnitMaterial(stageInfo.unitId, pass === true);
    }
    // ★ぶきと みにつけるものは **どの ぼうけんでも** ここで わたす（決定207）。
    //   ふくしゅう（単元が まざる 回）で ばっちりに なった ぶんも ここで とどく。
    //   ぶき：単元を ぜんぶ ばっちり／みにつけるもの：ばっちりの 数が とどいた（運では 出さない）
    newWeapons = grantClearedWeapons();
    newWears = grantReachedWears();
    refreshUnlocks();
  }
  save();
  go("result", {
    title: stageInfo.title,
    monster: stageInfo.monster,
    answered,
    correctCount,
    gained,
    newFriend,
    newWeapons,
    newWears,
    hanamaru,
    hanamaruFirst,
    paidNow,
    unitId: stageInfo.unitId,
    pass,
    need,
    got,
    fixedNow,
  });
}

$("#btn-quit").addEventListener("click", () => {
  stop = true;
  running = false;
  cancelQuiz();
  $("#judge").hidden = true;
  // とちゅうで やめると ステージは 最初からに なる。だまって 消えると
  // 1年生には「きえた」と 見えるので、ひとこと 出す。
  toast("また さいしょから だよ。とけた ぶんは のこるよ", 4000);
  go("town");
});
