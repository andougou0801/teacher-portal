// 児童向けツールの「さいしょの画面」（ひらいた しゅんかんに わくわく する タイトル）の共通部品。
// 見た目（CSS）と、ボタンで とじる だけの 小さな スクリプト。絵と題字は themes.mjs に ある。
// どの名前も opn- で はじめて、ツール本体の 名前と ぶつからない ように している。

export const CSS = `
html.opn-lock, html.opn-lock body { overflow: hidden !important; }
#opn { position: fixed; left: 0; top: 0; right: 0; bottom: 0; z-index: 2147483000; margin: 0; padding: 0; border: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; box-sizing: border-box; color: #fff; font-weight: bold; line-height: 1.4; text-align: center; cursor: pointer; -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent; touch-action: manipulation; transition: opacity 0.36s ease, transform 0.36s ease; }
#opn *, #opn *::before, #opn *::after { box-sizing: border-box; }
#opn.opn-out { opacity: 0; transform: scale(1.14); cursor: default; }
#opn svg { display: block; max-width: none; max-height: none; margin: 0; overflow: visible; }
#opn svg text { font-family: inherit; }
#opn .opn-rays { position: absolute; left: 50%; top: 40%; width: 240vmax; height: 240vmax; margin: -120vmax 0 0 -120vmax; background: repeating-conic-gradient(var(--opn-ray, rgba(255,255,255,0.17)) 0 7deg, rgba(255,255,255,0) 7deg 14deg); animation: opn-turn 80s linear infinite; pointer-events: none; }
@keyframes opn-turn { to { transform: rotate(360deg); } }
#opn .opn-sp { position: absolute; display: block; pointer-events: none; }
#opn .opn-sp.star { width: calc(11px * var(--o, 1)); height: calc(11px * var(--o, 1)); background: var(--c, #fff8c0); clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%); animation: opn-kira 2.4s ease-in-out infinite; }
@keyframes opn-kira { 0%, 100% { opacity: 0.25; transform: scale(0.6); } 50% { opacity: 1; transform: scale(1.2) rotate(20deg); } }
#opn .opn-sp.bubble { top: 100%; width: calc(16px * var(--o, 1)); height: calc(16px * var(--o, 1)); border-radius: 50%; border: 2px solid rgba(255,255,255,0.85); background: rgba(255,255,255,0.2); animation: opn-rise 9s linear infinite; }
@keyframes opn-rise { from { transform: translate(0, 0); } 50% { transform: translate(14px, -60vh); } to { transform: translate(-6px, -120vh); } }
#opn .opn-sp.fall { top: -8%; width: calc(18px * var(--o, 1)); height: calc(18px * var(--o, 1)); background: var(--c, #ff7043); clip-path: polygon(50% 0, 62% 26%, 88% 14%, 78% 42%, 100% 52%, 76% 64%, 84% 90%, 56% 78%, 50% 100%, 44% 78%, 16% 90%, 24% 64%, 0 52%, 22% 42%, 12% 14%, 38% 26%); animation: opn-fall 11s linear infinite; }
@keyframes opn-fall { from { transform: translate(0, 0) rotate(0deg); } 50% { transform: translate(5vw, 60vh) rotate(200deg); } to { transform: translate(-3vw, 120vh) rotate(420deg); } }
#opn .opn-tile { position: absolute; width: clamp(44px, 9vmin, 92px); aspect-ratio: 1; border-radius: 26%; display: flex; align-items: center; justify-content: center; font-size: clamp(30px, 6.5vmin, 66px); font-weight: 900; line-height: 1; color: #fff; border: 4px solid #fff; box-shadow: 0 6px 0 rgba(0, 0, 0, 0.25); animation: opn-fuwa 3.2s ease-in-out infinite; pointer-events: none; white-space: nowrap; }
#opn .opn-tile.s2 { font-size: clamp(22px, 4.6vmin, 46px); }
#opn .opn-tile.s3 { font-size: clamp(16px, 3.4vmin, 34px); letter-spacing: -0.04em; }
#opn .opn-tile.a { left: 2.5%; top: 9%; rotate: -12deg; }
#opn .opn-tile.b { right: 2.5%; top: 6%; rotate: 10deg; animation-delay: -0.8s; }
#opn .opn-tile.c { left: 1.5%; top: 49%; rotate: 8deg; animation-delay: -1.6s; }
#opn .opn-tile.d { right: 1.5%; top: 46%; rotate: -9deg; animation-delay: -2.4s; }
@keyframes opn-fuwa { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
#opn .opn-ground { position: absolute; left: 0; bottom: 0; width: 100%; height: 20vh; pointer-events: none; }
#opn .opn-left { position: absolute; left: 1.5%; bottom: 3.5vh; height: 23vh; pointer-events: none; animation: opn-yura 4.2s ease-in-out infinite; transform-origin: 50% 100%; }
#opn .opn-left svg { height: 100%; width: auto; }
#opn .opn-right { position: absolute; right: 1.5%; bottom: 2.5vh; display: flex; align-items: flex-end; flex-direction: row-reverse; pointer-events: none; }
#opn .opn-right svg { width: clamp(60px, 15vmin, 170px); height: auto; animation: opn-pyon 1.6s ease-in-out infinite; }
#opn .opn-right svg:nth-child(n+2) { width: clamp(46px, 11vmin, 124px); margin-right: 0.6vmin; }
#opn .opn-right svg:nth-child(2) { animation-delay: -0.4s; }
#opn .opn-right svg:nth-child(3) { animation-delay: -0.8s; }
@keyframes opn-pyon { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7%); } }
@keyframes opn-yura { 0%, 100% { transform: rotate(-1.5deg); } 50% { transform: rotate(1.5deg); } }
#opn .opn-mid { position: relative; z-index: 3; display: flex; flex-direction: column; align-items: center; gap: clamp(4px, 1.6vh, 16px); padding: 8px; margin: 0; max-width: 100%; }
#opn .opn-logo { width: min(86vw, calc(var(--opn-k, 1.5) * 60vh)); height: auto; filter: drop-shadow(0 10px 0 rgba(20, 20, 70, 0.35)); animation: opn-deru 0.8s cubic-bezier(0.2, 1.6, 0.4, 1) both, opn-logo 3.6s ease-in-out 0.8s infinite; }
@keyframes opn-deru { from { transform: scale(0.3) rotate(-8deg); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@keyframes opn-logo { 0%, 100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-6px) rotate(1deg); } }
#opn .opn-emb { transform-box: fill-box; transform-origin: 50% 100%; animation: opn-emb 1.8s ease-in-out infinite; }
@keyframes opn-emb { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(6deg) translateY(-6px); } }
#opn .opn-tag { display: block; margin: 0; padding: 0 8px; text-wrap: balance; word-break: keep-all; font-size: clamp(15px, 2.6vmin, 26px); font-weight: bold; color: #fff; text-align: center; background: none; border: 0; text-shadow: 0 2px 0 var(--opn-ink, #1b2a5c), 0 0 8px var(--opn-ink, #1b2a5c), 0 0 8px var(--opn-ink, #1b2a5c); }
#opn .opn-btn { display: inline-block; width: auto; min-width: 0; min-height: 0; height: auto; margin: 0; font: inherit; font-weight: 900; font-size: clamp(28px, 5.4vmin, 52px); line-height: 1.4; letter-spacing: 0.12em; color: #fff; background: linear-gradient(var(--opn-b1, #ffa63a), var(--opn-b2, #ff4d6d)); border: 5px solid #fff; border-radius: 999px; padding: 0.3em 1.5em 0.36em; box-shadow: 0 8px 0 var(--opn-b3, #b3243a), 0 14px 24px rgba(0, 0, 0, 0.35); text-shadow: 0 3px 0 rgba(60, 20, 40, 0.5); cursor: pointer; animation: opn-don 1.1s ease-in-out infinite; }
#opn .opn-btn:active { transform: translateY(6px); box-shadow: 0 2px 0 var(--opn-b3, #b3243a); animation: none; }
#opn .opn-btn:focus-visible { outline: 4px solid #fff36b; outline-offset: 4px; }
@keyframes opn-don { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.07); } }
@media (max-height: 430px) { #opn .opn-tag { display: none; } #opn .opn-logo { width: min(76vw, calc(var(--opn-k, 1.5) * 52vh)); } }
@media (max-width: 1150px) { #opn .opn-right svg:nth-child(n+3) { display: none; } }
@media (max-aspect-ratio: 1/1) { #opn .opn-left { height: 16vh; left: 1%; } #opn .opn-tile.c { top: 71%; } #opn .opn-tile.d { top: 69%; } }
@media (max-width: 500px) { #opn .opn-right svg:nth-child(n+2) { display: none; } }
@media (max-width: 365px) { #opn .opn-tile.c, #opn .opn-tile.d { display: none; } }
@media (prefers-reduced-motion: reduce) { #opn, #opn * { animation: none !important; transition: none !important; } }
body.calm #opn, body.calm #opn * { animation: none !important; }
@media print { #opn { display: none !important; } html.opn-lock, html.opn-lock body { overflow: visible !important; } }
`.trim();

// ボタン（または 画面の どこか）を おすと とじる。キーボードは Enter か スペース。
// とじるまでは、うしろの ツールに キーが とどかない ように する（タイピングなどが かってに うごかない ように）。
// おした あとも 0.7秒は 見えない まま 画面を おおって、つづけて おした タップや クリックを 受け止める
// （「はじめる」の 2度おしで、うしろの ボタンが おされて しまわない ように）。
// __SND__ が "sansu" の ツールは、音が オンの ときだけ 短い 音を 鳴らす（算数ツールの 共通の 設定を 読むだけで、書きこまない）。
export const JS = `
(function () {
  var d = document, r = d.documentElement, o = d.getElementById("opn");
  if (!o) { return; }
  var skip = false;
  try { skip = /(^|&)notitle=1(&|$)/.test(String(location.search).slice(1)); } catch (e) { skip = false; }
  if (skip) { if (o.parentNode) { o.parentNode.removeChild(o); } return; }
  var b = d.getElementById("opn-go"), done = false, SND = "__SND__";
  r.classList.add("opn-lock");
  function snd() {
    if (SND !== "sansu") { return; }
    var on = false;
    try { on = JSON.parse(localStorage.getItem("sansu_tools_v1") || "{}").sound === true; } catch (e) { on = false; }
    var A = window.AudioContext || window.webkitAudioContext;
    if (!on || !A) { return; }
    var c = new A(), t = c.currentTime + 0.01;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      var os = c.createOscillator(), g = c.createGain(), s = t + i * 0.07;
      os.type = "triangle"; os.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.12, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.24);
      os.connect(g); g.connect(c.destination); os.start(s); os.stop(s + 0.26);
    });
    setTimeout(function () { try { c.close(); } catch (e) { /* とじられなくても こまらない */ } }, 1200);
  }
  function eat(e) { e.stopPropagation(); }
  function key(e) {
    e.stopPropagation();
    if (done || e.ctrlKey || e.metaKey || e.altKey) { return; }
    var k = e.key;
    if (k === "Enter" || k === " " || k === "Spacebar") { e.preventDefault(); go(); }
    else if (k === "Tab") { e.preventDefault(); foc(); }
  }
  function off() {
    if (o.parentNode) { o.parentNode.removeChild(o); }
    window.removeEventListener("keydown", key, true);
    window.removeEventListener("keyup", eat, true);
    window.removeEventListener("keypress", eat, true);
  }
  function go() {
    if (done) { return; }
    done = true;
    try { snd(); } catch (e) { /* 音が 出なくても すすむ */ }
    o.classList.add("opn-out");
    r.classList.remove("opn-lock");
    setTimeout(off, 700);
  }
  function foc() { if (!done && b) { try { b.focus({ preventScroll: true }); } catch (e) { /* フォーカスできなくても こまらない */ } } }
  o.addEventListener("click", go);
  window.addEventListener("keydown", key, true);
  window.addEventListener("keyup", eat, true);
  window.addEventListener("keypress", eat, true);
  foc();
  window.addEventListener("load", function () {
    if (!done && !d.getElementById("opn") && d.body) { d.body.appendChild(o); }
    foc();
  });
})();
`.trim();
