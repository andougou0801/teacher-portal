// 1問を画面に出して、こたえを受け取るところ。
// ・こたえ方は「えらぶ」「かずを入れる」「ならべる」の3つ
// ・制限時間はつけない。36秒こまっていたら、だまって「ヒント みる？」を出す
import { $, el, clear } from "./util.js";
import { renderFigure } from "./figure.js";
import { icon, iconLabel } from "./icons.js";
import { sfx } from "./audio.js";
import * as speech from "./speech.js";
import { state } from "./store.js";
import { runTrace } from "./trace.js";

const HINT_MS = 36000;

// いま出している問題の「おわり」。やめたときに、ここから片づける。
let activeFinish = null;

/** とちゅうでやめたとき（やめるボタン）。待っているところを きれいに終わらせる。 */
export function cancel() {
  if (activeFinish) activeFinish(false, "", true);
}

function promptText(item) {
  return item.prompt.join(" ");
}

function renderChoices(item, box, done) {
  const wrap = el("div", "choices");
  (item.choices || []).forEach((c, i) => {
    const btn = el("button", "choice");
    btn.type = "button";
    if (typeof c === "string") {
      btn.textContent = c;
    } else if (c && c.icon) {
      btn.innerHTML = icon(c.icon, 72);
      // ★絵の 名前で 読む（決定198）。前は「${i + 1}ばんめ」と 書いて いて、
      //   「まえから Nばんめは どれ？」の とき、読み上げが 答えを ばらして いた。
      //   名前を しらない 絵の ときだけ 位置に にげる。
      btn.setAttribute("aria-label", iconLabel(c.icon) || `${i + 1}ばんめ`);
    } else if (c && c.label) {
      btn.innerHTML = `<span class="c-label">${c.label}</span>`;
    }
    btn.addEventListener("click", () => {
      if (box.dataset.locked) return;
      box.dataset.locked = "1";
      const correct = i === item.answer;
      btn.classList.add(correct ? "is-ok" : "is-ng");
      if (!correct) {
        const right = wrap.children[item.answer];
        if (right) right.classList.add("is-ok");
      }
      done(correct);
    });
    wrap.appendChild(btn);
  });
  box.appendChild(wrap);
}

function renderInput(item, box, done) {
  const view = el("div", "answer-box");
  view.textContent = "";
  box.appendChild(view);
  const pad = el("div", "numpad");
  // ★打てる けた数は **答えの けた数ぶん**（さいてい2けた）。
  //   ずっと 2けたで 止めて いたので、**答えが 3けた以上の 331問は、
  //   子どもが どう おしても 不正解に なって いた**（決定151）。
  //   3年の「大きい数」は 6けた（100000）まで ある。
  //   ・けた数より 多く 打てない ように するのは、打ちまちがいを ふせぐ ため。
  //   ・1けたの 答えでも 2けたまでは 打てる（前と 同じ。
  //     「1けただよ」と 教えて しまわない ため）。
  const maxLen = Math.max(2, String(item.answer ?? "").length);
  let value = "";
  const paint = () => {
    view.textContent = value === "" ? "" : value;
  };
  const press = (label, cls, fn) => {
    const b = el("button", cls, label);
    b.type = "button";
    b.addEventListener("click", fn);
    pad.appendChild(b);
    return b;
  };
  for (let d = 1; d <= 9; d++) {
    press(String(d), "", () => {
      if (box.dataset.locked) return;
      if (value.length >= maxLen) return;
      value += String(d);
      paint();
    });
  }
  press("0", "", () => {
    if (box.dataset.locked) return;
    if (value.length >= maxLen) return;
    value += "0";
    paint();
  });
  press("けす", "np-del", () => {
    if (box.dataset.locked) return;
    value = "";
    paint();
  });
  const ok = press("これ！", "np-ok", () => {
    if (box.dataset.locked) return;
    if (value === "") return;
    box.dataset.locked = "1";
    done(value === String(item.answer), value);
  });
  ok.setAttribute("aria-label", "これでいい");
  box.appendChild(pad);

  // キーボードがある端末では、数字キーとEnterも使えるようにする
  const onKey = (e) => {
    if (box.dataset.locked) return;
    if (/^[0-9]$/.test(e.key) && value.length < 2) {
      value += e.key;
      paint();
    } else if (e.key === "Backspace") {
      value = value.slice(0, -1);
      paint();
    } else if (e.key === "Enter" && value !== "") {
      box.dataset.locked = "1";
      done(value === String(item.answer), value);
    }
  };
  box._onKey = onKey;
  document.addEventListener("keydown", onKey);
}

function renderOrder(item, box, done) {
  const need = item.answer.length;
  const slots = el("div", "order-slots");
  const picked = [];
  // ★札が「ふうせんを ふくらませた」のような 文のときは、字を 小さくする。
  //   1字の札と 同じ大きさで 出すと、はこからも 画面からも はみ出す。
  const longest = Math.max(...(item.tokens || [""]).map((t) => [...t].length));
  const longClass = longest > 4 ? " is-long" : "";
  for (let i = 0; i < need; i++) slots.appendChild(el("div", "order-slot" + longClass, ""));
  box.appendChild(slots);
  const tokens = el("div", "order-tokens");
  (item.tokens || []).forEach((t, i) => {
    // ★長さは 札ごとに 見る。「と こたえた。」と いっしょに 「 の 1字の札が
    //   出ることが あるので、ぜんぶ 小さくすると かぎが 見えなくなる。
    const b = el("button", "token" + ([...t].length > 4 ? " is-long" : ""), t);
    b.type = "button";
    b.addEventListener("click", () => {
      if (box.dataset.locked) return;
      if (b.classList.contains("is-used")) return;
      b.classList.add("is-used");
      picked.push(i);
      const slot = slots.children[picked.length - 1];
      slot.textContent = t;
      slot.classList.add("is-filled");
      sfx.tap();
      if (picked.length === need) {
        box.dataset.locked = "1";
        const correct = picked.every((v, k) => v === item.answer[k]);
        done(correct, picked.join(","));
      }
    });
    tokens.appendChild(b);
  });
  box.appendChild(tokens);
  const undo = el("button", "btn", "もどす");
  undo.type = "button";
  undo.addEventListener("click", () => {
    if (box.dataset.locked) return;
    const last = picked.pop();
    if (last == null) return;
    tokens.children[last].classList.remove("is-used");
    const slot = slots.children[picked.length];
    slot.textContent = "";
    slot.classList.remove("is-filled");
  });
  undo.style.marginTop = "10px";
  box.appendChild(undo);
}

/**
 * なぞり書き（ひらがなを 指で なぞる）。
 * ★まちがいが ない形にしてある。筆順どおりに なぞれたら できあがり。
 *   手書きを 読みとって ○×を つけると、正しく書いたのに ×に なる事故が 起きるため。
 */
function renderTrace(item, box, done) {
  const pad = el("div", "");
  box.appendChild(pad);
  const again = el("button", "btn", "もういちど");
  again.type = "button";
  again.style.marginTop = "8px";
  box.appendChild(again);

  let cleanup = () => {};
  const start = () => {
    cleanup();
    cleanup = runTrace(pad, item.char || item.answer || "あ", () => {
      if (box.dataset.locked) return;
      box.dataset.locked = "1";
      cleanup();
      done(true, item.char || "");
    });
  };
  again.addEventListener("click", start);
  start();
  box._cleanupTrace = () => cleanup();
}

/**
 * 1問出して、こたえが返るまで待つ。
 * @returns {Promise<{correct:boolean, ms:number, value:string}>}
 */
export function ask(item) {
  const qtext = $("#qtext");
  const qfig = $("#qfigure");
  const qans = $("#qanswer");
  const qhint = $("#qhint");
  const speak = $("#btn-speak");

  clear(qtext);
  item.prompt.forEach((lineText, i) => {
    if (i > 0) qtext.appendChild(document.createElement("br"));
    qtext.appendChild(document.createTextNode(lineText));
  });
  const figureHtml = renderFigure(item.figure);
  qfig.innerHTML = figureHtml;
  $("#qcard").classList.toggle("no-figure", !figureHtml);
  clear(qans);
  qans.removeAttribute("data-locked");
  qhint.hidden = true;
  qhint.textContent = "";

  const canSpeak = speech.available() && speech.isEnabled();
  speak.hidden = !canSpeak;
  if (canSpeak) {
    speak.onclick = () => speech.say(promptText(item));
    // じどうで よむのは、せんせいが オンに したときだけ
    // （30人が いっせいに 鳴ると、しじが とおらなくなるため）
    if (state.settings.autoSpeak) speech.say(promptText(item));
  }

  // 動作確認のときだけ、いまの問題を見られるようにする（localhost のときだけ）
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    window.__kazuItem = item;
  }

  const started = performance.now();
  let hintTimer = 0;

  return new Promise((resolve) => {
    const finish = (correct, value = "", cancelled = false) => {
      clearTimeout(hintTimer);
      if (qans._cleanupTrace) {
        qans._cleanupTrace();
        qans._cleanupTrace = null;
      }
      if (qans._onKey) {
        document.removeEventListener("keydown", qans._onKey);
        qans._onKey = null;
      }
      speak.onclick = null;
      speech.stop();
      activeFinish = null;
      resolve({ correct, ms: performance.now() - started, value, cancelled });
    };
    activeFinish = finish;

    if (item.type === "choice") renderChoices(item, qans, finish);
    else if (item.type === "order") renderOrder(item, qans, finish);
    else if (item.type === "trace") renderTrace(item, qans, finish);
    else renderInput(item, qans, finish);

    if (item.hint) {
      hintTimer = setTimeout(() => {
        if (qans.dataset.locked) return;
        qhint.hidden = false;
        qhint.textContent = `ヒント： ${item.hint}`;
        sfx.hint();
        if (canSpeak) speech.say(item.hint);
      }, HINT_MS);
    }
  });
}

export function showHintNow(item) {
  const qhint = $("#qhint");
  if (!item.hint) return;
  qhint.hidden = false;
  qhint.textContent = `ヒント： ${item.hint}`;
}
