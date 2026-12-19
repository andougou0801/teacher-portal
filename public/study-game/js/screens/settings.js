// せってい と せんせいモード。
// せんせいモードは「タイトルを3びょう ながおし」＋4けたの あんしょうばんごう。
// かいほうコードは この中だけで 入れる（子どもは 画面に たどりつけない）。
import { $, el, clear, toast } from "../util.js";
import {
  state,
  save,
  saveNow,
  saveSettings,
  saveTeacher,
  listSlots,
  deleteSlot,
  exportJSON,
  importJSON,
  readSlotSrs,
  readSlotProgress,
  openSlot,
  deviceDay,
  myGrade,
  setMyGrade,
} from "../store.js";
import { units, allSkills, skillMeta, availableSubjects, grades } from "../data.js";
import { moya, face } from "../icons.js";
import { runTrace } from "../trace.js";
import { subjectMode, setSubjectMode, subjectName } from "../subject.js";
import { isDebug, setDebug } from "../debug.js";
import { MAT_ORDER } from "../content.js";
import { dayKey, addDays } from "../util.js";
import { rec, refreshUnlocks, unitProgress, unitKeep, isKept } from "../srs.js";
import * as session from "../session.js";
import * as speech from "../speech.js";
import { makeCode, readCode } from "../savecode.js";
import { applySettings, go } from "../app.js";
import { sfx } from "../audio.js";

const SIZES = [
  { v: 1, label: "ふつう" },
  { v: 1.15, label: "おおきい" },
  { v: 1.3, label: "もっと おおきい" },
];

export function enterSettings() {
  const body = $("#settings-body");
  clear(body);

  body.appendChild(
    toggleRow("おと", state.settings.sound !== false, (on) => {
      state.settings.sound = on;
      saveSettings();
      applySettings();
      if (on) sfx.tap();
    }),
  );

  if (speech.available()) {
    body.appendChild(
      toggleRow("よみあげ ボタン", state.settings.speech !== false, (on) => {
        state.settings.speech = on;
        saveSettings();
        applySettings();
        enterSettings();
      }),
    );
    if (state.settings.speech !== false) {
      body.appendChild(
        toggleRow("もんだいを じどうで よむ", state.settings.autoSpeak === true, (on) => {
          state.settings.autoSpeak = on;
          saveSettings();
        }),
      );
      body.appendChild(
        el("p", "note", "教室で みんなが いっせいに 鳴らすと しじが とおりません。はじめは オフです。"),
      );
    }
  } else {
    body.appendChild(
      el("p", "note", "この タブレットには よみあげの こえが 入っていません（なくても あそべます）"),
    );
  }

  const sizeRow = el("div", "set-row");
  sizeRow.appendChild(el("span", "s-name", "もじの おおきさ"));
  const sizeWrap = el("div", "row");
  SIZES.forEach((s) => {
    const b = el("button", "toggle", s.label);
    b.type = "button";
    b.setAttribute("aria-pressed", String((state.settings.textSize || 1) === s.v));
    b.addEventListener("click", () => {
      state.settings.textSize = s.v;
      saveSettings();
      applySettings();
      enterSettings();
    });
    sizeWrap.appendChild(b);
  });
  sizeRow.appendChild(sizeWrap);
  body.appendChild(sizeRow);

  const info = el("div", "card kv");
  info.innerHTML = `
    <b>おうちの人・せんせいへ</b><br>
    ・きろくは この タブレットの 中だけに あります。どこにも おくっていません<br>
    ・1日 15ふんで「きょうの ぶんは おわり」に なります（せんせいモードで 10〜20ふんに できます）<br>
    ・15ふんを すぎても、いま やって いる ぼうけんは さいごまで できます。それが おわると きょうは おしまいです<br>
    ・ガチャ・課金・広告・外部リンクは ありません<br>
    ・入れるのは しゅっせきばんごうと かおだけ。なまえは 入れません<br>
    ・きぶんが わるい・目が つかれたら すぐ やめてください<br>
    ・タブレットを かえると きろくは うつりません（せんせいモードの セーブコードで うつせます）`;
  body.appendChild(info);

  const t = el("button", "btn", "せんせいモード");
  t.type = "button";
  t.addEventListener("click", () => {
    // ★あんしょうばんごうが まだ ないときは、ここからは 登録させない。
    //   ここから登録できると、子どもが 自分で 番号を きめて
    //   じゅぎょうタイマーや かいほうコードを さわれてしまう。
    if (!state.teacher.pin) {
      toast("せんせいが さいしょに とうろくします（タイトルを 3びょう ながおし）", 5000);
      return;
    }
    go("teacher");
  });
  body.appendChild(t);
}

function toggleRow(name, on, onChange) {
  const row = el("div", "set-row");
  row.appendChild(el("span", "s-name", name));
  const btn = el("button", "toggle", on ? "オン" : "オフ");
  btn.type = "button";
  btn.setAttribute("aria-pressed", String(on));
  btn.addEventListener("click", () => {
    const next = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(next));
    btn.textContent = next ? "オン" : "オフ";
    onChange(next);
  });
  row.appendChild(btn);
  return row;
}

/* ================= せんせいモード ================= */
let unlocked = false;

/**
 * あんしょうばんごうを しまう ための ハッシュ（決定200）。
 *
 * ★前は どこが まずかったか
 *   crypto.subtle（SHA-256）を つかい、それが 無い ところでは
 *   `plain:1234` と **番号を そのまま** しまって いた。まずい ことが 2つ。
 *   ・子どもが ブラウザの きろくを のぞくと 番号が そのまま 読める
 *   ・crypto.subtle は https と localhost でしか つかえない。
 *     **https で きめた 番号が、ふつうの http では 一致しない**。
 *     正しい 番号なのに 入れない、という ことが おきる
 *
 * ★4けたの 番号は、どんな ハッシュでも 1万とおり 試せば 破れる。
 *   だから ここで まもれるのは「そのまま 書いて おかない」ことだけ。
 *   それなら **どこでも 同じ 計算**に して、一致しない 事故を なくす ほうが よい。
 *   （先生の 番号は 子どもから かくす ための もので、秘密の かぎでは ない）
 */
const PIN_SALT = "kazunomachi-pin";

function digest(text) {
  // FNV-1a を 2本（ちがう たねで）まわして 16けたに する。
  // 外の ライブラリも crypto も つかわない ので、どの 端末でも 同じ 答えに なる。
  let a = 0x811c9dc5;
  let b = 0x01000193;
  const src = `${PIN_SALT}:${text}`;
  for (let i = 0; i < src.length; i++) {
    const c = src.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193) >>> 0;
    b = Math.imul(b + c, 0x85ebca6b) >>> 0;
    b = (b ^ (b >>> 13)) >>> 0;
  }
  return a.toString(16).padStart(8, "0") + b.toString(16).padStart(8, "0");
}

/**
 * 前の やり方で しまった 番号とも くらべる（決定200）。
 * もう 番号を きめて いる 先生が、入れなく ならない ように する。
 * 合ったら その場で 新しい 形に 書きかえる（1回だけ）。
 */
async function matchesPin(input, stored) {
  if (!stored) return false;
  if (digest(input) === stored) return true;
  if (stored === `plain:${input}`) return true;
  try {
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
      const old = [...new Uint8Array(buf)]
        .map((x) => x.toString(16).padStart(2, "0"))
        .join("")
        .slice(0, 16);
      if (old === stored) return true;
    }
  } catch {
    /* つかえない ときは 前の 形では なかった、という ことに する */
  }
  return false;
}

/** 画面を はなれたら かぎを かけ直す（開けっぱなしに しない） */
export function lockTeacher() {
  unlocked = false;
}

export function enterTeacher(params = {}) {
  const body = $("#teacher-body");
  clear(body);
  if (!state.teacher.pin) {
    if (!params.setup) {
      body.appendChild(
        el(
          "div",
          "card kv",
          "あんしょうばんごうは、タイトルの もじを 3びょう ながおしすると とうろくできます（せんせい用）。",
        ),
      );
      return;
    }
    body.appendChild(pinForm("あんしょうばんごうを きめてください（4けた）", async (pin) => {
      state.teacher.pin = digest(pin);
      saveTeacher();
      unlocked = true;
      enterTeacher();
    }));
    return;
  }
  if (!unlocked) {
    body.appendChild(pinForm("あんしょうばんごう（4けた）", async (pin) => {
      if (await matchesPin(pin, state.teacher.pin)) {
        // 前の 形で しまって あった ときは、ここで 新しい 形に 書きかえる
        if (state.teacher.pin !== digest(pin)) {
          state.teacher.pin = digest(pin);
          saveTeacher();
        }
        unlocked = true;
        enterTeacher();
      } else {
        toast("ばんごうが ちがいます");
      }
    }));
    return;
  }
  renderTeacher(body);
}

function pinForm(label, onOk) {
  const box = el("div", "card");
  box.appendChild(el("div", "s-name", label));
  const view = el("div", "answer-box");
  let value = "";
  box.appendChild(view);
  const pad = el("div", "numpad");
  const paint = () => {
    view.textContent = "•".repeat(value.length);
  };
  for (let d = 1; d <= 9; d++) addKey(String(d));
  addKey("0");
  const del = el("button", "np-del", "けす");
  del.type = "button";
  del.addEventListener("click", () => {
    value = "";
    paint();
  });
  pad.appendChild(del);
  const ok = el("button", "np-ok", "けってい");
  ok.type = "button";
  ok.addEventListener("click", () => {
    if (value.length !== 4) {
      toast("4けた 入れてください");
      return;
    }
    onOk(value);
  });
  pad.appendChild(ok);
  box.appendChild(pad);
  return box;

  function addKey(ch) {
    const b = el("button", "", ch);
    b.type = "button";
    b.addEventListener("click", () => {
      if (value.length >= 4) return;
      value += ch;
      paint();
    });
    pad.appendChild(b);
  }
}

function renderTeacher(body) {
  // ⓪ はなまるの 数（1問も まちがえずに おわらせた 単元）。
  //    ★数を 出すのは **ここだけ**。子どもの 画面には
  //      「264このうち 12こ」のような 合計を 出さない。
  //      合計が 見えると、学ぶ ためでは なく わくを うめる ために やりはじめ、
  //      しかも 取れて いない 252こを かぞえる 画面に なる。
  const hana = el("div", "card");
  hana.appendChild(el("div", "s-name", "はなまる（1問も まちがえずに おわった 単元）"));
  const hrows = [];
  for (const sl of listSlots()) {
    const n = Object.keys(readSlotProgress(sl.slot).hanamaru || {}).length;
    if (n > 0) hrows.push(`${sl.no}ばん：${n}単元`);
  }
  if (hrows.length) {
    const kv = el("div", "kv");
    kv.innerHTML = hrows.map((r) => `・${r}`).join("<br>");
    hana.appendChild(kv);
  } else {
    hana.appendChild(el("p", "note", "まだ ありません。1回の ぼうけんを ぜんぶ 正解すると つきます。"));
  }
  hana.appendChild(
    el(
      "p",
      "note",
      "ごほうびは つきません（ざいりょう・ぶき・なかまは ふえません）。見ための しるしだけです。なぞり書きの 問題は 数に 入れません。",
    ),
  );
  body.appendChild(hana);

  // ① この端末の子の「つまずいているところ」（サーバーが無いので、この端末ぶんだけ）
  const stuck = el("div", "card");
  stuck.appendChild(el("div", "s-name", "つまずいているところ（この タブレットの子）"));
  const rows = [];
  for (const s of listSlots()) {
    const srs = readSlotSrs(s.slot);
    const bad = Object.entries(srs)
      .filter(([, r]) => r && r.seen >= 3 && r.ok / r.seen < 0.6)
      .sort((a, b) => a[1].ok / a[1].seen - b[1].ok / b[1].seen)
      .slice(0, 3)
      .map(([id]) => skillMeta(id)?.name || id);
    if (bad.length) rows.push(`${s.no}ばん：${bad.join("／")}`);
  }
  if (rows.length) {
    const ul = el("div", "kv");
    ul.innerHTML = rows.map((r) => `・${r}`).join("<br>");
    stuck.appendChild(ul);
  } else {
    stuck.appendChild(el("p", "note", "いまのところ、つまずいている子は いません（3回以上やって正答6割未満のものを出します）"));
  }
  stuck.appendChild(
    el(
      "p",
      "note",
      `この タブレットで きょう あそんだ 合計：${Math.floor(deviceDay().sec / 60)}分`,
    ),
  );
  body.appendChild(stuck);

  // じゅぎょうタイマー
  const timer = el("div", "card");
  // ★「おわると もとに もどります」と 書いて いたが、手で 押すまで 戻って いなかった。
  //   いまは 日が かわれば 自動で 戻る（決定199）ので、そう 書く。
  timer.appendChild(
    el("div", "s-name", "じゅぎょうタイマー（きょう 1日かぎり。あしたは めやすに もどります）"),
  );
  const row = el("div", "row");
  [5, 10, 15, 20, 45].forEach((m) => {
    const b = el("button", "toggle", `${m}ふん`);
    b.type = "button";
    b.setAttribute("aria-pressed", String(state.teacher.classTimer === m));
    b.addEventListener("click", () => {
      session.setClassTimer(m);
      toast(`${m}ふんに しました`);
      renderTeacherReload();
    });
    row.appendChild(b);
  });
  const off = el("button", "toggle", "もとに もどす");
  off.type = "button";
  off.addEventListener("click", () => {
    session.clearClassTimer();
    toast("1日のめやすに もどしました");
    renderTeacherReload();
  });
  row.appendChild(off);
  timer.appendChild(row);
  timer.appendChild(
    el(
      "p",
      "note",
      `いま つかった 時間：${Math.floor(session.usedSec() / 60)}ふん ／ めやす ${Math.floor(
        session.limitSec() / 60,
      )}ふん`,
    ),
  );
  body.appendChild(timer);

  // 1日のめやす
  const day = el("div", "card");
  day.appendChild(el("div", "s-name", "1日の学習時間（上限）"));
  const dayRow = el("div", "row");
  [10, 15, 20].forEach((m) => {
    const b = el("button", "toggle", `${m}ふん`);
    b.type = "button";
    b.setAttribute("aria-pressed", String((state.teacher.minutes || 15) === m));
    b.addEventListener("click", () => {
      state.teacher.minutes = m;
      saveTeacher();
      renderTeacherReload();
    });
    dayRow.appendChild(b);
  });
  day.appendChild(dayRow);
  body.appendChild(day);

  // かいほうコード
  const unlock = el("div", "card");
  unlock.appendChild(el("div", "s-name", "単元ひらきコード（4けた・転入や欠席の子を追いつかせる）"));
  unlock.appendChild(
    el(
      "p",
      "note",
      "4けた：まえの2けたが その学年の 中の 単元のばんごう、うしろの2けたが 段（1〜5）。例 0402＝4つめの 単元まで、段2で ひらきます。さんすうと こくご 両方に ききます。ふだんは 子どもの すすみぐあいで じどうに ひらくので、入れなくてだいじょうぶです。",
    ),
  );
  const codeInput = el("input", "code-input");
  codeInput.type = "text";
  codeInput.inputMode = "numeric";
  codeInput.maxLength = 4;
  codeInput.placeholder = "0402";
  unlock.appendChild(codeInput);
  const codeBtn = el("button", "btn", "ひらく");
  codeBtn.type = "button";
  codeBtn.addEventListener("click", () => {
    const v = codeInput.value.replace(/[^0-9]/g, "");
    if (v.length !== 4) {
      toast("4けたの すうじを 入れてください");
      return;
    }
    const unitNo = parseInt(v.slice(0, 2), 10);
    const step = parseInt(v.slice(2), 10);
    // ★その子の 学年の 中の 単元数で みる（むかしは 全6学年132で みて いた）。
    const most = Math.max(
      ...availableSubjects(myGrade()).map((sub) => units(sub, myGrade()).length),
      0,
    );
    if (unitNo < 1 || unitNo > most) {
      toast(`1〜${most} の あいだで 入れてください`, 4000);
      return;
    }
    openUpTo(unitNo, step);
    toast(`${unitNo}つめの 単元まで ひらきました（さんすう・こくご 両方）`, 4000);
  });
  unlock.appendChild(codeBtn);
  // コードを 覚えていなくても、単元を おすだけで 開けるようにする
  unlock.appendChild(el("p", "note", "単元を おして ひらくこともできます（そこまで ぜんぶ 開きます）"));
  // ★むかしは `units()`（さんすう 全6学年132単元）を ならべて いた。
  //   3年の先生の 画面に 1年の単元が ならび、おした 番号と ひらく 場所が
  //   ずれて いた。いまは **その子の 学年の 教科ごと**に ならべる（決定194）。
  for (const subject of availableSubjects(myGrade())) {
    const list = units(subject, myGrade());
    if (!list.length) continue;
    unlock.appendChild(el("div", "note", `${subjectName(subject)}（${list.length}単元）`));
    const unitRow = el("div", "row");
    list.forEach((u, i) => {
      const b = el("button", "toggle");
      b.type = "button";
      b.style.minWidth = "auto";
      // 絵（その単元の もやもや）も つけて、ぱっと 見分けられるようにする
      b.innerHTML = `<span style="display:inline-block;width:26px;height:26px;vertical-align:-6px">${moya(
        u.monster,
        "normal",
        26,
      )}</span> ${String(i + 1).padStart(2, "0")} ${u.title}`;
      b.addEventListener("click", () => {
        openUpTo(i + 1, 2);
        toast(`${u.title} まで ひらきました`);
      });
      unitRow.appendChild(b);
    });
    unlock.appendChild(unitRow);
  }
  body.appendChild(unlock);

  // セーブコード
  const code = el("div", "card");
  code.appendChild(el("div", "s-name", "セーブコード（タブレットを かえるとき）"));
  if (state.slot) {
    const text = makeCode();
    const show = el("div", "savecode", text);
    code.appendChild(show);
    const copy = el("button", "btn", "コードを コピー");
    copy.type = "button";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        toast("コピーしました");
      } catch {
        // コピーが つかえない端末では、えらびやすいように 全部 えらんでおく
        const range = document.createRange();
        range.selectNodeContents(show);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        toast("ながおしして コピーしてください");
      }
    });
    code.appendChild(copy);
    code.appendChild(
      el(
        "p",
        "note",
        // ★むかしは「紙に ひかえて おくと」と 書いて いた。コードは **450文字ほど**
        //   ある ので、手で 書きうつすのは むり。コピーして メールや メモに
        //   はる のが 本当の つかい方 なので、そう 書く。
        // ★「入らない もの」を 書いて いなかった（決定199）。カレンダー・しょうごう・
        //   まちがえた ひかえは コードに 入らない。書いて ないと、うつしたあとに
        //   きろくの カレンダーが 空に なって いて、子どもが おどろく。
        "コードを コピーして、メモや メールに はって おいてください（450文字ほど あるので、手で 書きうつすのは むずかしいです）。学年・すすみぐあい・はなまる・たてもの・ざいりょう・ぶき・ふくが 入ります。カレンダー・しょうごう・まちがえた ひかえは 入りません（ぜんぶ うつすなら 下の「ファイルに 書き出す」を つかって ください）。なまえは 入っていません。",
      ),
    );
  } else {
    code.appendChild(el("p", "note", "先に 子どもを えらぶと コードが 出ます"));
  }
  const codeIn = el("input", "code-input");
  codeIn.type = "text";
  codeIn.placeholder = "コードを 入れて もどす";
  code.appendChild(codeIn);
  const codeApply = el("button", "btn", "この コードで もどす");
  codeApply.type = "button";
  codeApply.addEventListener("click", () => {
    if (!state.slot) {
      toast("先に 子どもを えらんでください");
      return;
    }
    try {
      readCode(codeIn.value);
      refreshUnlocks();
      toast("もどしました");
      renderTeacherReload();
    } catch (err) {
      toast(err.message || "コードが よめません", 4000);
    }
  });
  code.appendChild(codeApply);
  body.appendChild(code);

  // 書き出し・読みこみ
  const file = el("div", "card");
  file.appendChild(el("div", "s-name", "きろくの 書き出し・読みこみ（学期の おわりに）"));
  const outBtn = el("button", "btn", "ファイルに 書き出す");
  outBtn.type = "button";
  outBtn.addEventListener("click", () => {
    if (!state.slot) {
      toast("先に 子どもを えらんでください");
      return;
    }
    const blob = new Blob([exportJSON()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `kazunomachi-${state.profile.no}ban.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  file.appendChild(outBtn);
  const inLabel = el("label", "btn", "ファイルから 読みこむ");
  const inFile = document.createElement("input");
  inFile.type = "file";
  inFile.accept = "application/json,.json";
  inFile.style.display = "none";
  inFile.addEventListener("change", async () => {
    const f = inFile.files?.[0];
    if (!f) return;
    try {
      importJSON(await f.text());
      refreshUnlocks();
      toast("読みこみました");
      renderTeacherReload();
    } catch (err) {
      toast(err.message || "この ファイルは つかえません", 4000);
    }
  });
  inLabel.appendChild(inFile);
  file.appendChild(inLabel);
  body.appendChild(file);

  // 保存枠の かんり
  const slots = el("div", "card");
  slots.appendChild(el("div", "s-name", "この タブレットの 子ども（さいだい6人）"));
  const list = listSlots();
  if (!list.length) slots.appendChild(el("p", "note", "まだ だれも いません"));
  // ★いま どの子を 見て いるか（決定200）。
  //   前は ここに「けす」しか なく、セーブコードの ところには
  //   「先に 子どもを えらぶと コードが 出ます」と 書いて あるのに、
  //   **えらぶ 場所が 画面に なかった**。いったん 出て → はじめの画面 →
  //   その子 → 町 → せってい → あんしょうばんごうを 入れ直し、だった。
  list.forEach((s) => {
    const row = el("div", "set-row");
    const now = state.slot === s.slot;
    row.appendChild(
      el("span", "s-name", `${now ? "▶ " : ""}${s.no}ばん（さいご：${s.updated || "-"}）`),
    );
    if (!now) {
      const pick = el("button", "toggle", "この子に する");
      pick.type = "button";
      pick.addEventListener("click", () => {
        saveNow(); // いまの子の きろくを 先に しまう
        openSlot(s.slot);
        refreshUnlocks();
        toast(`${s.no}ばんに しました`);
        renderTeacherReload();
      });
      row.appendChild(pick);
    }
    const del = el("button", "toggle danger", "けす");
    del.type = "button";
    del.addEventListener("click", () => {
      if (del.dataset.sure !== "1") {
        del.dataset.sure = "1";
        del.textContent = "ほんとに けす？";
        return;
      }
      deleteSlot(s.slot);
      saveNow();
      toast(`${s.no}ばんの きろくを けしました`);
      renderTeacherReload();
    });
    row.appendChild(del);
    slots.appendChild(row);
  });
  slots.appendChild(
    el(
      "p",
      "note",
      "学年の おわりは、ここで 全員を けしてください（タブレットを 次の学年に わたす前に）。",
    ),
  );
  body.appendChild(slots);

  // ★かおを えらび直す（決定200）。
  //   いままで profile.face を 書きかえて いたのは セーブコードの 読みこみ
  //   だけで、4月に いきおいで 押した 子は **1年間 そのまま**だった。
  //   子どもの せっていには 置かない。15分の 中で さわる ものを ふやさない。
  if (state.slot) {
    const faceCard = el("div", "card");
    faceCard.appendChild(el("div", "s-name", `かおを かえる（いま ${state.profile.no}ばん）`));
    const faceRow = el("div", "row");
    for (let i = 0; i < 6; i++) {
      const b = el("button", "toggle");
      b.type = "button";
      b.innerHTML = face(i, state.progress?.wearing || "", 56);
      b.setAttribute("aria-label", `${i + 1}ばんめの かお`);
      b.setAttribute("aria-pressed", String(state.profile.face === i));
      b.addEventListener("click", () => {
        state.profile.face = i;
        save("profile");
        saveNow();
        toast("かおを かえました");
        renderTeacherReload();
      });
      faceRow.appendChild(b);
    }
    faceCard.appendChild(faceRow);
    body.appendChild(faceCard);
  }

  // この子の 学年
  body.appendChild(gradeCard());

  // きょうの教科（さんすう／こくご）
  const subj = el("div", "card");
  subj.appendChild(el("div", "s-name", "きょうの教科"));
  subj.appendChild(
    el(
      "p",
      "note",
      // ★ここの文は 2026-12-07 に 直した。前は「同じ日に両方はやらせません」と
      //   書いて あったが、「じどう」の あいだは 子どもが まちの右上から
      //   となりの まちへ 行ける（subject.js の canSwitchSubject）。
      //   先生が それを 知らないと、固定しないまま 授業に 入って しまう。
      "1日15分は2教科の合計です。「じどう」にしておくと、ひらいたときの まちが 日ごとに 入れかわります。子どもは まちの右上の ボタンで となりの まちへ 行けます（15分は 2つの合計なので のびません）。授業で使うときだけ、片方に固定してください。固定している間は、となりの まちへの ボタンは 出ません。",
    ),
  );
  const subjRow = el("div", "row");
  for (const [mode, label] of [
    ["auto", "じどう"],
    ["math", "さんすう"],
    ["japanese", "こくご"],
  ]) {
    const b = el("button", "toggle", label);
    b.type = "button";
    b.setAttribute("aria-pressed", String(subjectMode() === mode));
    b.addEventListener("click", () => {
      setSubjectMode(mode);
      saveSettings();
      toast(`${label} に しました`);
      renderTeacherReload();
    });
    subjRow.appendChild(b);
  }
  subj.appendChild(subjRow);
  subj.appendChild(
    el("p", "note", `いま ひらいている教科：${availableSubjects().map((s) => subjectName(s)).join("・")}`),
  );
  body.appendChild(subj);

  // ★かくにんモード（おとな用の裏モード）
  body.appendChild(debugCard());

  // なぞり書きの しさく（国語を 入れる前の ためし）
  // ⑧ 先生向けの「はじめての使い方」1枚（印刷用）。同じ フォルダの sensei.html。
  //   ★外部リンクでは ない（同じ オリジン）。子どもの 画面には 出さず、ここだけ。
  const guide = el("div", "card");
  guide.appendChild(el("div", "s-name", "はじめての使い方（先生用・印刷できます）"));
  const guideLink = el("a", "btn", "使い方を ひらく");
  guideLink.href = "sensei.html";
  guideLink.target = "_blank";
  guideLink.rel = "noopener";
  guide.appendChild(guideLink);
  guide.appendChild(
    el("p", "note", "初回の 設定・子どもの 登録・毎日の 流れ・こまった ときを 1枚に まとめて あります。職員室に はって おけます。"),
  );
  body.appendChild(guide);

  const trace = el("div", "card");
  trace.appendChild(el("div", "s-name", "なぞり書きの ためし（国語の しさく）"));
  trace.appendChild(
    el(
      "p",
      "note",
      "指で なぞって ためせます。ゆびの 太さで 通りにくくないか、1年生の 指で 通せるかを 見てください。",
    ),
  );
  const traceRow = el("div", "row");
  for (const ch of ["あ", "い", "う"]) {
    const b = el("button", "btn", ch);
    b.type = "button";
    b.addEventListener("click", () => openTrace(ch));
    traceRow.appendChild(b);
  }
  trace.appendChild(traceRow);
  body.appendChild(trace);

  // あんしょうばんごうの 変更（子どもに 見られたときのため）
  const pin = el("div", "card");
  pin.appendChild(el("div", "s-name", "あんしょうばんごうを かえる"));
  const pinBtn = el("button", "btn", "かえる");
  pinBtn.type = "button";
  pinBtn.addEventListener("click", () => {
    clear(body);
    body.appendChild(
      pinForm("あたらしい あんしょうばんごう（4けた）", async (next) => {
        state.teacher.pin = digest(next);
        saveTeacher();
        toast("かえました");
        renderTeacherReload();
      }),
    );
  });
  pin.appendChild(pinBtn);
  pin.appendChild(
    el(
      "p",
      "note",
      "わすれたときは、この タブレットの ブラウザの「サイトのデータを消去」で 全部 消すと 初めからになります（子どもの きろくも 消えます）。",
    ),
  );
  body.appendChild(pin);
}

/**
 * かくにんモード（おとな用の裏モード）。
 * ふだんの しばり（1日15分・1日12個・単元はじゅんに開放・1日1段）を 外して、
 * ぜんぶの機能を 一気に 確かめるためのもの。
 * ★先生モードの中だけに置く（子どもは あんしょうばんごうが ないと 入れない）。
 */
/**
 * この子は 何年生か。
 * ★学年は「どこから はじめるか」だけを きめる（決定60）。
 *   前の学年を やり直させない。学校で もう 習っているため。
 *   町も きろくも 学年を またいで のこる（決定63）。
 */
function gradeCard() {
  const card = el("div", "card");
  card.appendChild(el("div", "s-name", "この子の 学年"));
  if (!state.slot) {
    card.appendChild(el("p", "note", "先に 子どもを えらんでください。"));
    return card;
  }
  const have = grades();
  card.appendChild(
    el(
      "p",
      "note",
      "その学年の さいしょの単元から はじまります。前の学年は やり直させません（学校で もう ならっているため）。まちと きろくは 学年が 上がっても のこります。",
    ),
  );
  const row = el("div", "row");
  for (let g = 1; g <= 6; g++) {
    const b = el("button", "toggle", `${g}年`);
    b.type = "button";
    const ready = have.includes(g);
    b.disabled = !ready;
    b.setAttribute("aria-pressed", String(myGrade() === g));
    if (!ready) b.title = "この学年の もんだいは まだ ありません";
    b.addEventListener("click", () => {
      setMyGrade(g);
      refreshUnlocks();
      toast(`${g}年生に しました`);
      renderTeacherReload();
    });
    row.appendChild(b);
  }
  card.appendChild(row);
  const missing = [1, 2, 3, 4, 5, 6].filter((g) => !have.includes(g));
  if (missing.length) {
    card.appendChild(
      el("p", "note", `もんだいが あるのは ${have.join("・")}年だけです（${missing.join("・")}年は これから）。`),
    );
  }
  card.appendChild(gradeStatus());
  return card;
}

/**
 * この子が いま 学年の どこまで 来たか（先生だけに 見せる）。
 * ★子どもの 画面には 出さない（学年ぜんたいの 数は 先生モードだけ）。
 * ★「学年を 上げる 時期です」を 出す ために ある。よく できる子は
 *   1学年を 65〜70日で「わすれない」まで 持って いける ので、
 *   200日 使う には 学年を 上げる しか ない。ところが いままで
 *   **終わった ことが どこにも 出て いなかった**ので、気づかれない 子は
 *   のこり 130日を ふく習だけで すごす ことに なって いた（決定193）。
 */
function gradeStatus() {
  const box = el("div", "card");
  const g = myGrade();
  const list = [];
  for (const subject of availableSubjects(g)) list.push(...units(subject, g));
  if (!list.length) {
    box.appendChild(el("p", "note", "この学年の もんだいは まだ ありません。"));
    return box;
  }
  const open = new Set(state.progress.unlockedUnits || []);
  const opened = list.filter((u) => open.has(u.unitId)).length;
  const done = list.filter((u) => unitProgress(u.unitId) >= 1).length;
  const kept = list.filter((u) => isKept(u.unitId)).length;
  const keepPct = Math.round(
    (list.reduce((a, u) => a + unitKeep(u.unitId), 0) / list.length) * 100,
  );
  box.appendChild(el("div", "s-name", `${g}年の すすみ`));
  box.appendChild(
    el(
      "p",
      "note",
      `ひらいた ${opened}／${list.length}単元　ばっちり ${done}／${list.length}　わすれない ${kept}／${list.length}（ぜんたい ${keepPct}%）`,
    ),
  );
  if (kept >= list.length) {
    box.appendChild(
      el(
        "p",
        "note",
        `この子は ${g}年ぶんを ぜんぶ「わすれない」に しました。学年を 上げる 時期です。上の ボタンで かえられます（まちも きろくも のこります）。`,
      ),
    );
  } else if (done >= list.length) {
    box.appendChild(
      el(
        "p",
        "note",
        `${g}年ぶんは ぜんぶ「ばっちり」です。いまは 日を あけて「わすれない」に して いる ところ（段2→5に 最低25日 かかります）。急ぐ 必要が あれば 学年を 上げて ください。`,
      ),
    );
  }
  return box;
}

function debugCard() {
  const card = el("div", "card");
  card.appendChild(el("div", "s-name", "かくにんモード（おとな用）"));
  card.appendChild(
    el(
      "p",
      "note",
      "オンにすると、1日15分・1日の材料12個・単元の開放・1日1段のしばりが すべて外れます。ぜんぶの単元がひらき、何問でも続けられます。子どもに使わせないでください。オンの間は、画面の上に帯が出ます。",
    ),
  );
  const row = el("div", "row");
  const toggle = el("button", "toggle", isDebug() ? "オン" : "オフ");
  toggle.type = "button";
  toggle.setAttribute("aria-pressed", String(isDebug()));
  toggle.addEventListener("click", () => {
    setDebug(!isDebug());
    toast(isDebug() ? "かくにんモードを オンに しました" : "ふつうに もどしました");
    renderTeacherReload();
  });
  row.appendChild(toggle);
  card.appendChild(row);

  if (!isDebug()) return card;

  // ---- オンのときだけ出す、確かめ用の道具 ----
  card.appendChild(el("p", "note", "— 確かめ用（この子の記録を書きかえます）—"));
  const tools = el("div", "row");

  const tool = (label, fn) => {
    const b = el("button", "btn", label);
    b.type = "button";
    b.addEventListener("click", () => {
      if (!state.slot) {
        toast("先に 子どもを えらんでください");
        return;
      }
      fn();
      saveNow();
      renderTeacherReload();
    });
    tools.appendChild(b);
  };

  tool("きょうの分をリセット", () => {
    state.today.sec = 0;
    state.today.stages = {};
    state.today.mats = 0;
    state.today.breakDone = false;
    toast("きょうの時間・ステージ・材料を 0に もどしました");
  });

  tool("ざいりょう +100", () => {
    for (const m of MAT_ORDER) state.progress.materials[m] = (state.progress.materials[m] || 0) + 100;
    toast("材料を 100ずつ ふやしました");
  });

  tool("ふくしゅうを いま出す", () => {
    const today = dayKey();
    let n = 0;
    for (const r of Object.values(state.srs || {})) {
      if (r && r.stage > 0) {
        r.due = today;
        n++;
      }
    }
    toast(`${n}この スキルを ふくしゅうに 出しました`);
  });

  tool("ぜんぶ ばっちりに", () => {
    const today = dayKey();
    for (const s of allSkills()) {
      const r = rec(s.id);
      r.stage = 5;
      r.lv = 5;
      r.seen = Math.max(r.seen, 10);
      r.ok = Math.max(r.ok, 10);
      r.first = r.first || today;
      r.due = addDays(today, 30);
    }
    refreshUnlocks();
    toast("ぜんぶのスキルを「ばっちり」に しました（武器・称号・レベルが そろいます）");
  });

  tool("この子を まっさらに", () => {
    state.srs = {};
    state.days = [];
    state.progress.materials = { ki: 0, ishi: 0, glass: 0, nendo: 0 };
    state.progress.buildings = {};
    state.progress.friends = [];
    state.progress.weapons = [];
    state.progress.weapon = "kinobo";
    state.progress.wears = [];
    state.progress.wearing = "";
    state.progress.newItems = [];
    state.progress.unitDays = {};
    state.progress.unlockedUnits = ["u01"];
    state.profile.titles = [];
    state.today.sec = 0;
    state.today.stages = {};
    state.today.mats = 0;
    state.today.items = 0;
    state.today.ok = 0;
    state.today.newSkills = [];
    state.today.built = [];
    refreshUnlocks();
    toast("この子の きろくを まっさらに しました");
  });

  card.appendChild(tools);
  return card;
}

/** なぞり書きを ためす（国語を 入れる前の しさく） */
function openTrace(ch) {
  const overlay = $("#overlay");
  overlay.hidden = false;
  clear(overlay);
  const sheet = el("div", "sheet trace-sheet");
  sheet.appendChild(el("h3", "", `「${ch}」を なぞろう`));
  sheet.appendChild(el("p", "note", "オレンジの 点から、ばんごうの じゅんに なぞってね"));
  const pad = el("div", "");
  sheet.appendChild(pad);
  const msg = el("div", "trace-msg", "");
  sheet.appendChild(msg);
  const row = el("div", "row");
  const again = el("button", "btn", "もういちど");
  again.type = "button";
  const close = el("button", "btn", "とじる");
  close.type = "button";
  row.appendChild(again);
  row.appendChild(close);
  sheet.appendChild(row);
  overlay.appendChild(sheet);

  let cleanup = () => {};
  const start = () => {
    msg.textContent = "";
    cleanup();
    cleanup = runTrace(pad, ch, () => {
      msg.textContent = "できた！";
      sfx.levelup();
    });
  };
  again.addEventListener("click", start);
  close.addEventListener("click", () => {
    cleanup();
    overlay.hidden = true;
  });
  start();
}

/** その単元まで まとめて ひらく（累積開放。欠席・転入の子が 1回で 追いつける） */
/**
 * せんせいが「ここまで ひらく」と きめる（転入・欠席の子を 追いつかせる）。
 * ★むかしは `units()` を **引数なし**で よんで いた。きていは さんすう・全6学年
 *   なので 番号は 1〜132 に なり、`srs.js` が 当てる 先は その子の 学年の
 *   22単元。**番号の きじゅんが ちがった**ので、2年の 8単元目（通算30）を
 *   おすと `Math.min(30, 22)` で その学年の さんすうが **ぜんぶ** ひらいた。
 *   しかも `srs.js` は さんすうの ときだけ 見て いたので
 *   **こくごには 一切 きかなかった**（決定194）。
 * ★いまは その子の 学年の 中の 番号（1〜22）で、さんすうと こくご 両方に きく。
 */
function openUpTo(unitNo, step) {
  if (!state.slot) {
    toast("先に 子どもを えらんでください（はじめの画面で ばんごうを おす）", 4000);
    return;
  }
  const g = myGrade();
  const lv = Math.min(5, Math.max(1, step));
  for (const subject of availableSubjects(g)) {
    const list = units(subject, g);
    if (!list.length) continue;
    const n = Math.min(unitNo, list.length);
    if (subject === "japanese") state.progress.teacherUnlockJp = n;
    else state.progress.teacherUnlock = n;
    const openIds = new Set(list.slice(0, n).map((u) => u.unitId));
    for (const sk of allSkills()) {
      if (!openIds.has(sk.unitId)) continue;
      const r = rec(sk.id);
      r.lv = Math.max(r.lv, lv);
    }
  }
  save();
  refreshUnlocks();
}

function renderTeacherReload() {
  const body = $("#teacher-body");
  clear(body);
  renderTeacher(body);
}
