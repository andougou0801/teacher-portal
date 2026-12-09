// はじめの画面と「じぶんを えらぼう」。
// 文字入力は1か所もない（出席ばんごうと かおを えらぶだけ）。
import { $, el, clear, toast } from "../util.js";
import { face } from "../icons.js";
import {
  listSlots,
  createSlot,
  openSlot,
  MAX_SLOTS,
  state,
  deviceDay,
  saveSettings,
  myGrade,
  save,
} from "../store.js";
import { limitSec } from "../session.js";
import { todaySubject, townName, forceSubject, SUBJECTS } from "../subject.js";
import { availableSubjects, grades as availableGrades } from "../data.js";
import { isDebug } from "../debug.js";
import { refreshUnlocks } from "../srs.js";
import { WEAPONS } from "../rpg.js";
import { go, applySettings } from "../app.js";
import { sfx } from "../audio.js";

let pickedNo = 0;
let pickedFace = -1;
let pickedGrade = 0;
let pressTimer = 0;

export function enterStart() {
  paintLogo();
  const box = $("#start-slots");
  clear(box);
  const slots = listSlots();
  slots.forEach((s) => {
    const btn = el("button", "slot-btn");
    btn.type = "button";
    btn.innerHTML = `<span class="slot-face">${face(s.face, "", 44)}</span><span>${s.no}ばん</span>`;
    btn.addEventListener("click", () => {
      // ★前の子が 行っていた まちを 引きつがない
      forceSubject("");
      openSlot(s.slot);
      refreshUnlocks();
      go("town");
    });
    box.appendChild(btn);
  });
  const newBtn = $("#btn-new");
  newBtn.disabled = slots.length >= MAX_SLOTS;
  newBtn.textContent = slots.length ? "ほかの ひと" : "はじめて あそぶ";
  $("#start-note").textContent = slots.length >= MAX_SLOTS
    ? "この タブレットは いっぱいです。せんせいに いってね"
    : "きろくは この タブレットの なかだけ。どこにも おくりません。";
}

/**
 * はじめの画面の 名前は「きょうの まち」。
 * ★ずっと「かずのまち」に して おくと、こくごの日に ひらいた子も
 *   先生も「このアプリは 算数だけ」と 思ってしまう。
 *   （きょうが どちらかは 日づけで きまる。子どもは えらべない）
 */
function paintLogo() {
  // ★学年を わたす（ぜんぶの 学年の 教科が 出ない ように）
  const subject = todaySubject(availableSubjects(myGrade()));
  const logo = $("#logo");
  if (logo) logo.textContent = townName(subject);
  const en = $(".logo-en");
  if (en) en.textContent = SUBJECTS[subject]?.en || "";
  const sub = $(".logo-sub");
  if (sub) {
    sub.textContent =
      subject === "japanese"
        ? "ことばを とりもどして まちを つくろう"
        : "かずを とりもどして まちを つくろう";
  }
}

export function enterWho() {
  pickedNo = 0;
  pickedFace = -1;
  pickedGrade = 0;
  // ★学年を きく 画面（決定183）。
  //   ここが ないと `createSlot` の 既定で **全員 1年生**に なる。
  //   3年生の クラスに 配った 日に、35人ぜんいんが 1年の 問題を 見る。
  //   先生が あとから 直すには 1台ずつ せんせいモードに 入って
  //   17画面ぶん スクロールする ことに なり、35台で 25〜35分 かかる。
  //   **子どもが 自分で 1回 押せば、先生の 作業は 0に なる。**
  const grades = $("#who-grades");
  clear(grades);
  const have = new Set(availableGrades());
  for (let g = 1; g <= 6; g++) {
    const b = el("button", "", `${g}ねん`);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    // まだ 問題が ない 学年は 出さない（押せない ボタンを ならべない）
    if (!have.has(g)) continue;
    b.addEventListener("click", () => {
      pickedGrade = g;
      grades.querySelectorAll("button").forEach((c) => c.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      updateOk();
    });
    grades.appendChild(b);
  }
  const nums = $("#who-numbers");
  clear(nums);
  // ★もう つかって いる ばんごうを しるす（決定200）。
  //   前は 1〜40が ぜんぶ 同じ 見ためで、同じ「7ばん」が 2つ できた。
  //   2つ ならぶと 本人も 先生も どちらが 自分のか 分からない。
  //   おせない ボタンには しない（1年生には 理由が わからないため）。
  //   押したら「あなたの まち？」と きいて、その子の まちへ もどす。
  const taken = new Map(listSlots().map((sl) => [sl.no, sl]));
  // 40こ ならべると 1年生は 自分の ばんごうを さがせないので、10ずつに くぎる
  for (let start = 1; start <= 40; start += 10) {
    const label = el("div", "numgroup", `${start} 〜 ${start + 9}`);
    nums.appendChild(label);
    for (let i = start; i < start + 10; i++) {
      const used = taken.get(i);
      const b = el("button", used ? "is-used" : "", String(i));
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      if (used) b.setAttribute("aria-label", `${i}ばん（もう あります）`);
      b.addEventListener("click", () => {
        if (used) {
          askIsYours(used);
          return;
        }
        pickedNo = i;
        nums.querySelectorAll("button").forEach((c) => c.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        updateOk();
      });
      nums.appendChild(b);
    }
  }
  const faces = $("#who-faces");
  clear(faces);
  for (let i = 0; i < 6; i++) {
    const b = el("button");
    b.type = "button";
    b.innerHTML = face(i, "", 72);
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", `${i + 1}ばんめの かお`);
    b.addEventListener("click", () => {
      pickedFace = i;
      [...faces.children].forEach((c) => c.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      updateOk();
    });
    faces.appendChild(b);
  }
  updateOk();
}

function updateOk() {
  // ★「おせないボタン」に しない。1年生には 理由が わからないため。
  //   おしたら、まだ えらんでいない ところへ つれていく。
  const btn = $("#who-ok");
  btn.disabled = false;
  btn.textContent = pickedNo > 0 ? `${pickedNo}ばんで はじめる` : "これで はじめる";
}

/**
 * もう ある ばんごうを 押した とき（決定200）。
 * ★新しく 作らせない。同じ ばんごうが 2つ できると、本人も 先生も
 *   どちらが 自分の まちか 分からなく なる。
 * ★「ちがう」と 言える ように して おく。おなじ クラスでも、
 *   まえに この タブレットを つかった 子の ばんごうかも しれない。
 */
function askIsYours(slot) {
  const overlay = $("#overlay");
  overlay.hidden = false;
  clear(overlay);
  const sheet = el("div", "sheet who-confirm");
  sheet.innerHTML = `
    <h3>${slot.no}ばんの まちは もう あるよ</h3>
    <div class="who-big">${face(slot.face, "", 140)}</div>
    <p class="note">これは あなたの まち？<br>ちがう ときは、ほかの ばんごうを えらんでね。</p>`;
  const row = el("div", "row");
  const mine = el("button", "btn btn-main", "わたしの まち");
  mine.type = "button";
  mine.addEventListener("click", () => {
    overlay.hidden = true;
    forceSubject("");
    openSlot(slot.slot);
    refreshUnlocks();
    go("town");
  });
  const other = el("button", "btn", "ちがう");
  other.type = "button";
  other.addEventListener("click", () => {
    overlay.hidden = true;
  });
  row.appendChild(mine);
  row.appendChild(other);
  sheet.appendChild(row);
  overlay.appendChild(sheet);
}

/** 「あなたは ○ばん で いいですか？」の たしかめ画面 */
function confirmWho() {
  const overlay = $("#overlay");
  overlay.hidden = false;
  clear(overlay);
  const sheet = el("div", "sheet who-confirm");
  sheet.innerHTML = `
    <h3>これで いい？</h3>
    <div class="who-big">${face(pickedFace, "", 140)}</div>
    <div class="who-no">${pickedGrade}ねんせい・${pickedNo}ばん</div>
    <p class="note">学年と ばんごうと かおを たしかめてね。<br>ちがう ときは「なおす」を おしてね。</p>`;
  const row = el("div", "row");
  const ok = el("button", "btn btn-main", "これで いい");
  ok.type = "button";
  ok.addEventListener("click", () => {
    overlay.hidden = true;
    // ★新しい枠を つくって 1日を やり直す、という 抜け道を ふさぐ。
    //   ★ここは もともと「めやすの 2倍」の 決めうちだった（決定200）。
    //     1台を 6人で つかうと 6×15＝90分 なのに、30分で 止まる。
    //     **3人目が 初日に 枠を 作れない**。「さいだい6人」と 言って いる
    //     運用が、その日のうちに 破れて いた。
    //     いま いる 人数ぶん（＋これから 作る 1人ぶん＋よゆう 1人ぶん）まで
    //     みとめる。1人しか いない 端末では いままでと 同じ 2倍。
    const allow = limitSec() * (listSlots().length + 2);
    if (!isDebug() && deviceDay().sec > allow) {
      toast("きょうは この タブレットで たくさん あそびました。せんせいに いってね", 5000);
      return;
    }
    const slot = createSlot(pickedNo, pickedFace, pickedGrade);
    if (!slot) {
      toast("この タブレットは いっぱいです");
      return;
    }
    forceSubject("");
    openSlot(slot);
    // ★2年いじょうから はじめる 子に、**下の 学年ぶんの ぶきを 先に わたす**（決定61・183）。
    //   ぶきは 1年算数の u01〜u08 にしか ひもづいて いない。
    //   わたさないと じぶん画面に
    //   「つぎの ぶきは かずのつえ。10までの かずを ばっちりに すると もらえるよ」
    //   と 出て、ゲームの ほうから「1年の 単元を やれ」と 言う ことに なる。
    //   ★わたすのは **ぶきだけ**。ざいりょうも 建物も わたさない。
    if (pickedGrade > 1) {
      state.progress.weapons = WEAPONS.filter((w) => w.unit).map((w) => w.id);
      save("progress");
    }
    refreshUnlocks();
    sfx.levelup();
    go("town");
  });
  const back = el("button", "btn", "なおす");
  back.type = "button";
  back.addEventListener("click", () => {
    overlay.hidden = true;
  });
  row.appendChild(ok);
  row.appendChild(back);
  sheet.appendChild(row);
  overlay.appendChild(sheet);
}

function install() {
  $("#btn-new").addEventListener("click", () => go("who"));

  // 音は はじめ オフ（教室で いっせいに 鳴らないように）。
  // 家で あそぶ子が すぐ つけられるよう、はじめの画面に 大きなボタンを 置く。
  const soundBtn = $("#btn-sound");
  const paintSound = () => {
    const on = state.settings.sound !== false;
    soundBtn.textContent = on ? "🔊 おと オン" : "🔈 おと オフ";
    soundBtn.setAttribute("aria-pressed", String(on));
  };
  paintSound();
  soundBtn.addEventListener("click", () => {
    state.settings.sound = state.settings.sound === false;
    saveSettings();
    applySettings();
    paintSound();
    if (state.settings.sound) sfx.item();
  });
  $("#who-ok").addEventListener("click", () => {
    if (pickedGrade <= 0) {
      toast("① なんねんせいか えらんでね");
      $("#who-grades")?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    if (pickedNo <= 0) {
      toast("② じぶんの ばんごうを えらんでね");
      $("#who-numbers")?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    if (pickedFace < 0) {
      toast("③ じぶんの かおを えらんでね");
      $("#who-faces")?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    // ★ばんごうの とりちがえを ふせぐ：大きく出して、もう一度 たしかめる
    confirmWho();
  });

  // タイトルを3秒ながおしで せんせいモード（子どもは気づかない入口）
  const logo = $("#logo");
  const start = () => {
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => {
      // ★ここで だれかの記録を かってに 開かない（前の子の まちが 見えてしまう）。
      //   子どもを えらぶ必要の ある きのうは、せんせいモードの 中で 知らせる。
      sfx.item();
      go("teacher", { setup: true });
    }, 3000);
  };
  const stop = () => clearTimeout(pressTimer);
  logo.addEventListener("pointerdown", start, { passive: true });
  logo.addEventListener("pointerup", stop, { passive: true });
  logo.addEventListener("pointercancel", stop, { passive: true });
  logo.addEventListener("pointerleave", stop, { passive: true });
}

install();
