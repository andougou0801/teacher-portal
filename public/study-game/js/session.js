// 1日の時間の管理。
// ・1秒ごとに数えて、すぐ保存する（タブを閉じても巻きもどらない）
// ・画面がかくれたとき、60秒さわらなかったときは止める
// ・時間を使いきったら、**いま やって いる ぼうけんの さいごまで**。
//   それが おわったら きょうは おしまい（決定201）
import { state, save, saveNow, bumpDeviceDay, newToday } from "./store.js";
import { dayKey, dayDiff } from "./util.js";
import { DEFAULT_MINUTES } from "./content.js";
import { isDebug } from "./debug.js";

let tick = 0;
let lastTouch = Date.now();
// のこり2分の しらせを もう 出したか。
// 日が かわった とき と、じゅぎょうタイマーを 差しかえた ときに もどす。
let soonTold = false;
const listeners = new Set();

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      /* 1つが失敗しても他を止めない */
    }
  });
}

export function limitSec() {
  const t = state.teacher || {};
  // ★じゅぎょうタイマーは **その日かぎり**（決定199）。
  //   押した日が きょうでなければ、1日の めやすに もどる。
  const classOn = t.classTimer > 0 && t.classTimerDay === dayKey();
  const minutes = classOn ? t.classTimer : t.minutes > 0 ? t.minutes : DEFAULT_MINUTES;
  return minutes * 60;
}

/**
 * きのうまでの じゅぎょうタイマーを 消す（決定199）。
 * limitSec() は 日で 見て いる ので これが なくても 時間は 正しいが、
 * せんせいモードの 画面に 45ふんが 押された まま 見えて いると
 * 「まだ きいて いる」と 思わせて しまう。見ためも そろえる。
 */
export function dropStaleClassTimer() {
  const t = state.teacher || {};
  if (t.classTimer > 0 && t.classTimerDay !== dayKey()) {
    t.classTimer = 0;
    t.classTimerDay = "";
    saveNow();
    return true;
  }
  return false;
}

export function usedSec() {
  return state.today?.sec || 0;
}

export function remainSec() {
  return Math.max(0, limitSec() - usedSec());
}

export function isOver() {
  if (isDebug()) return false; // かくにんモード：時間で 止めない
  return remainSec() <= 0;
}

/**
 * ★「れんしゅうモード」は やめた（決定201）。
 *
 *   前は 15分を つかいきった あとも 何問でも 続けられ、ざいりょうだけが
 *   止まって いた。ところが 段・ちから★・単元の％・「できるように なったこと」は
 *   **止まらずに 増え続けて いた**。長く やった子ほど のびる、つまり
 *   「ごほうびは 時間では なく 学びに」が **さかさまに 折れて いた**。
 *
 *   いまは こう する。
 *   ・15分を またいでも、**いま やって いる ぼうけんは さいごまで**。
 *     とちゅうで 切ると、その回に やった ことが まるごと 消える。
 *     ごほうびが 出るかは「その ぼうけんを **はじめた とき**に
 *     まだ 時間が あったか」で きめる（battle.js の startedOver）。
 *   ・その ぼうけんが おわったら、きょうは おしまい。
 *     町の ボタンは「きょうは おしまい」に なり、つぎは 作れない。
 *
 *   これで「キリの いい ところで 終わる」形に なる。
 */

// ★ざいりょうの 1日の上限（DAILY_MATERIAL_CAP）は **読まなく なった**（決定191）。
//   ざいりょうは 1問ごとでは なく「単元を 1つ 通すたびに 1棟ぶん」に なったので、
//   1日に 入る 量を かぞえる 意味が なくなった。
//   止めるのは 15分だけ。15分を すぎて はじめた ぼうけんでは battle.js が はらわない
//   （決定201。はじめた ときの 時計で きめる）。

export function touch() {
  lastTouch = Date.now();
}

export function start() {
  stop();
  touch();
  dropStaleClassTimer();
  tick = setInterval(() => {
    if (!state.today) return;
    if (document.hidden) return;
    if (Date.now() - lastTouch > 60000) return; // 60秒さわっていない＝止める
    if (state.today.day !== dayKey()) {
      // 時計を まえに もどされたときは、新しい1日に しない
      if (dayDiff(dayKey(), state.today.day) < 0) {
        state.today.sec = 24 * 3600;
        saveNow();
        emit();
        return;
      }
      // 日がかわったので、きょうの分をリセットする
      // 何もしていない日は 記録に のこさない
      if (state.today.items > 0) {
        state.days.push({
          d: state.today.day,
          items: state.today.items,
          ok: state.today.ok,
          newSkills: state.today.newSkills || [],
        });
        if (state.days.length > 60) state.days = state.days.slice(-60);
      }
      // ★形は store.js の newToday() に そろえる（ここで 手書きすると 中身が ずれる）
      state.today = newToday();
      soonTold = false; // 日が かわったので しらせを もう一度 出せる ように
      // 日が かわったら じゅぎょうタイマーも おろす（決定199）
      dropStaleClassTimer();
      saveNow();
      emit();
      return;
    }
    const was = isOver();
    state.today.sec = (state.today.sec || 0) + 1;
    // 端末ぜんたいの合計（枠を作り直して やり直すのを 見つけるため）。
    // 毎秒 書くと 古い端末では おもいので、5秒ごとに まとめて 書く。
    if (state.today.sec % 5 === 0) bumpDeviceDay(5);
    save("today");
    // おわりが とつぜん 来ると びっくりするので、2分前に 1回だけ 知らせる。
    // ★前は remainSec() === 120 の ぴったり一致だった（決定200）。
    //   じゅぎょうタイマーを とちゅうで 差しかえて 120秒を またぐと、
    //   その回は **一度も 出ない**。「以下」で 見て、1日1回だけ 出す。
    if (!soonTold && remainSec() <= 120 && remainSec() > 0) {
      soonTold = true;
      document.dispatchEvent(new CustomEvent("time-soon"));
    }
    if (!was && isOver()) emit();
    if (state.today.sec % 10 === 0) emit();
  }, 1000);
  document.addEventListener("pointerdown", touch, { passive: true });
  document.addEventListener("keydown", touch, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveNow();
    else touch();
  });
}

export function stop() {
  clearInterval(tick);
  tick = 0;
}

/**
 * じゅぎょうタイマー（せんせいモードでだけ差しかえ。**きょう 1日かぎり**）
 * ★ここで「きょう つかった時間」を 0 にもどしてはいけない。
 *   もどすと、タイマーを 押すだけで 何時間でも 遊べてしまう（1日の 持ち時間が こわれる）。
 * ★押した日を のこす。あしたは limitSec() が これを 読まなく なる（決定199）。
 */
export function setClassTimer(minutes) {
  state.teacher.classTimer = minutes | 0;
  state.teacher.classTimerDay = dayKey();
  // 時間が のびたら、のこり2分の しらせも もう一度 出す（決定200）
  soonTold = false;
  saveNow();
  emit();
}

export function clearClassTimer() {
  state.teacher.classTimer = 0;
  state.teacher.classTimerDay = "";
  soonTold = false;
  saveNow();
  emit();
}
