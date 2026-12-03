// 3年で つかう 絵（円と球・はかり・ぼうグラフ・そろばん・三角形と角・小数の数直線）。
// figure.js から よばれる。
//
// ★学習指導要領（平成29年告示・第2章第3節 算数・第3学年）で 中身を 確かめた。
//     B(1)ア(ウ) 「円について，中心，半径，直径を知ること。また，円に関連して，
//                 球についても直径などを知ること」            → circle3
//     C(1)ア(ア) 「重さの単位（グラム（g），キログラム（kg））」 → scale
//     D(1)ア(イ) 「棒グラフの特徴やその用い方を理解すること」   → bargraph
//     内容の取扱い(8)「最小目盛りが2，5又は20，50などの棒グラフ」→ bargraph の step
//     A(8)ア(ア) 「そろばんによる数の表し方について知ること」    → soroban
//     B(1)ア(ア)(イ)「二等辺三角形，正三角形」「角について知る」 → tri3
//     A(5)ア(ア) 「小数の表し方及び1/10の位について知ること」    → dnumline
//
// ★わくから はみ出さないように、はばと 高さは **中みから 決める**。
//   （決定103。目で 見ただけでは 切れて いる ことに 気づけない）

const ink = "#2B2A28";
const line = "#D9CDB6";
const paper = "#FFFDF6";

function wrap(inner, w, h) {
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${inner}</svg>`;
}

function txt(x, y, s, size = 20, color = ink, anchor = "middle") {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="700" text-anchor="${anchor}" dominant-baseline="middle" font-family="sans-serif">${s}</text>`;
}

/* ───────────────────── 円と 球 ───────────────────── */

/**
 * 円。中心・半径・直径を 見せる。
 *   { kind:"circle3", show:"hankei" }      … 半径に 線と 字
 *   { kind:"circle3", show:"chokkei" }     … 直径に 線と 字
 *   { kind:"circle3", show:"both" }        … りょうほう
 *   { kind:"circle3", r:3, unit:"cm", show:"hankei" } … 長さを 書く
 *   { kind:"circle3", ball:true }          … 球（まん中で 切った ところ）
 * ★B(1)ア(ウ)。中心の 点は **かならず 見せる**（半径・直径は 中心が 決まって
 *   はじめて いえる ことなので、点が ないと 何の 線か わからない）。
 */
function circle3(f) {
  const R = 86;
  const pad = 30;
  const w = (R + pad) * 2;
  const h = (R + pad) * 2;
  const cx = w / 2;
  const cy = h / 2;
  const show = f.show || "hankei";
  const u = f.unit || "cm";
  let inner = "";
  if (f.ball) {
    // 球は まるい かげを つけて 立体に 見せる
    inner += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#CDE7F2" stroke="${ink}" stroke-width="3.5"/>`;
    inner += `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.3}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5" opacity="0.6"/>`;
    inner += `<circle cx="${cx - R * 0.35}" cy="${cy - R * 0.4}" r="${R * 0.22}" fill="#FFFFFF" opacity="0.55"/>`;
  } else {
    inner += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${paper}" stroke="${ink}" stroke-width="3.5"/>`;
  }
  if (show === "chokkei" || show === "both") {
    inner += `<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#E4564B" stroke-width="4"/>`;
    inner += txt(cx, cy - 18, `ちょっけい${f.d != null ? ` ${f.d}${u}` : ""}`, 19, "#E4564B");
  }
  if (show === "hankei" || show === "both") {
    const y2 = show === "both" ? cy + R * 0.86 : cy;
    const x2 = show === "both" ? cx + R * 0.5 : cx + R;
    inner += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#3C8FD4" stroke-width="4"/>`;
    // 字は まるの 中に 置く（そとに 出すと わくから はみ出す）
    const lx = show === "both" ? cx + R * 0.24 : cx + R * 0.5;
    const ly = show === "both" ? cy + R * 0.52 : cy - 24;
    inner += txt(lx, ly, `はんけい${f.r != null ? ` ${f.r}${u}` : ""}`, 19, "#3C8FD4");
  }
  // 中心の 点（ばんの さいご。線に かくれない ように）
  inner += `<circle cx="${cx}" cy="${cy}" r="6" fill="${ink}"/>`;
  // 「中心」は まん中の 点の **左下**に。上に 置くと 直径の 字と 重なる
  inner += txt(cx - 40, cy + 24, "中心", 18);
  return wrap(inner, w, h);
}

/* ───────────────────── はかり ───────────────────── */

/**
 * はかり（上ざら ばかり）。
 *   { kind:"scale", g:650, max:1000 }      … 1kgまでの はかり
 *   { kind:"scale", g:1400, max:2000, step:100 }
 * ★C(1)ア(イ)「およその見当を付け，計器を適切に選んで測定」。
 *   いちばんの めもりが いくつかで 読み方が かわるので、
 *   **max と step を かえられる**ように する。
 */
function scale(f) {
  const max = Math.max(100, f.max | 0 || 1000);
  const g = Math.max(0, Math.min(max, f.g | 0));
  const step = f.step | 0 || (max <= 1000 ? 50 : 100);
  const R = 96;
  const pad = 26;
  const w = (R + pad) * 2;
  const h = R * 2 + pad + 58;
  const cx = w / 2;
  const cy = R + pad;
  let inner = "";
  // さら と 台
  inner += `<rect x="${cx - R * 0.8}" y="${cy + R * 0.86}" width="${R * 1.6}" height="16" rx="5" fill="#D9CDB6" stroke="${ink}" stroke-width="2.5"/>`;
  inner += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${paper}" stroke="${ink}" stroke-width="3.5"/>`;
  // めもり（上を 0 に して 時計まわり。1しゅうで max）
  // ★数字は **はりより あとに** 描く。さきに 描くと、
  //   はりが さして いる ところの 数字が はりに かくれて 読めなく なる
  //   （2026-12-03、問題係が 1400g で 気づいた。その数字こそ 答えなのに）。
  let labels = "";
  const ticks = Math.max(1, Math.round(max / step));
  const maxLabels = String(max).length >= 4 ? 7 : 10;
  const every = [1, 2, 4, 5, 10, 20, 25, 50, 100].find((e) => ticks / e <= maxLabels) || ticks;
  for (let v = 0; v <= max; v += step) {
    const a = (v / max) * Math.PI * 2 - Math.PI / 2;
    // ★字を 出す あいだを、めもりの 数から 決める。
    //   step×2 ごとに 決めうちして いたので、めもりが 多いと
    //   **字どうしが かさなって まったく 読めなく なって いた**
    //   （max4000/step100 で 20個の 字が 21か所 かさなる。3年の 問題係が 実測）。
    //   字が 何けたかでも 変わる（4けたは はばを とるので すくなく する）。
    //   あいだは 1・2・4・5・10… の きりの よい 数に そろえる
    //   （3ごと だと「0・300・600」と ふだん 見ない めもりに なる）。
    const big = v % (step * every) === 0;
    const r1 = R - (big ? 20 : 12);
    inner += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy + r1 * Math.sin(a)).toFixed(1)}" x2="${(cx + (R - 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (R - 4) * Math.sin(a)).toFixed(1)}" stroke="${ink}" stroke-width="${big ? 3 : 1.6}"/>`;
    if (big && v < max) {
      const r2 = R - 34;
      // 字が はりに かくれない ように、白い ふちを つけて いちばん 上に 出す
      const lx = cx + r2 * Math.cos(a);
      const ly = cy + r2 * Math.sin(a);
      labels += `<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="15" fill="${paper}" opacity="0.9"/>`;
      labels += txt(lx, ly, String(v), 15);
    }
  }
  // はり
  const a = (g / max) * Math.PI * 2 - Math.PI / 2;
  inner += `<line x1="${cx}" y1="${cy}" x2="${(cx + (R - 26) * Math.cos(a)).toFixed(1)}" y2="${(cy + (R - 26) * Math.sin(a)).toFixed(1)}" stroke="#E4564B" stroke-width="5" stroke-linecap="round"/>`;
  inner += `<circle cx="${cx}" cy="${cy}" r="7" fill="${ink}"/>`;
  inner += labels;
  inner += txt(cx, cy + R * 0.86 + 40, `いちばん 上まで ${max}g`, 18);
  return wrap(inner, w, h);
}

/* ───────────────────── ぼうグラフ ───────────────────── */

/**
 * ぼうグラフ。
 *   { kind:"bargraph", title:"すきな くだもの", unit:"人",
 *     step:2, bars:[{name:"りんご",v:8},{name:"みかん",v:6}] }
 * ★D(1)ア(イ)＋内容の取扱い(8)「最小目盛りが2，5又は20，50などの棒グラフ」。
 *   **step（1めもりの 大きさ）を かえられる**ことが この単元の いのち。
 *   めもりが 1では ない グラフを 読めるように する。
 */
function bargraph(f) {
  const bars = (f.bars || []).slice(0, 6);
  const step = Math.max(1, f.step | 0 || 1);
  const maxV = Math.max(step, ...bars.map((b) => Math.max(0, b.v | 0)));
  const ticks = Math.ceil(maxV / step);
  const top = Math.max(1, ticks) * step;
  const bw = 46;
  const gap = 22;
  // ★左の あきは「たんい」の 字数で 決める。56に 決めうちして いたので、
  //   たんいが「ページ」のように 3字あると 左に はみ出して いた（問題係が 見つけた）。
  const unitLen = String(f.unit || "").length;
  const left = Math.max(56, unitLen * 17 + 24);
  const plotH = 230;
  const w = left + bars.length * (bw + gap) + 26;
  const h = plotH + 96;
  const base = plotH + 34;
  let inner = "";
  if (f.title) inner += txt(w / 2, 18, f.title, 20);
  // よこ線と めもり
  for (let i = 0; i <= ticks; i++) {
    const v = i * step;
    const y = base - (v / top) * plotH;
    inner += `<line x1="${left}" y1="${y.toFixed(1)}" x2="${w - 14}" y2="${y.toFixed(1)}" stroke="${line}" stroke-width="${i === 0 ? 3 : 1.5}"/>`;
    inner += txt(left - 10, y, String(v), 16, ink, "end");
  }
  inner += `<line x1="${left}" y1="${base - plotH}" x2="${left}" y2="${base}" stroke="${ink}" stroke-width="3"/>`;
  // ★たんいは **たてじくの 下**に。いちばん上の めもりの すぐ上に 置いて いたので、
  //   「8」と「人」が かさなって いた（33枚で 起きて いた）。
  inner += txt(left - 10, base + 22, f.unit || "", 16, ink, "end");
  const colors = ["#7FD4E8", "#F2B23C", "#5BBF6A", "#E4564B", "#A8508F", "#3C8FD4"];
  bars.forEach((b, i) => {
    const v = Math.max(0, b.v | 0);
    const bh = (v / top) * plotH;
    const x = left + 10 + i * (bw + gap);
    inner += `<rect x="${x}" y="${(base - bh).toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" fill="${colors[i % colors.length]}" stroke="${ink}" stroke-width="2.5"/>`;
    inner += txt(x + bw / 2, base + 22, b.name || "", 17);
  });
  return wrap(inner, w, h);
}

/* ───────────────────── そろばん ───────────────────── */

/**
 * そろばん。
 *   { kind:"soroban", n:352 }        … 3けた（百・十・一）
 *   { kind:"soroban", n:4071, cols:4 }
 * ★A(8)ア(ア)。五玉1つと 一玉4つ。**はりに よせた 玉だけが かぞえに 入る**。
 *   けたの 下に 位の 名まえを 出す（そろばんの 玉だけでは どの位か 読めない）。
 */
function soroban(f) {
  const n = Math.max(0, f.n | 0);
  const cols = Math.max(1, Math.min(6, f.cols | 0 || String(n).length));
  const digits = String(n).padStart(cols, "0").split("").map(Number);
  const cw = 54;
  const pad = 18;
  const w = pad * 2 + cols * cw;
  const barY = 86;
  const h = 300;
  const beadW = 40;
  const beadH = 22;
  let inner = `<rect x="${pad - 6}" y="20" width="${cols * cw + 12}" height="236" rx="8" fill="#F6EBD4" stroke="${ink}" stroke-width="3"/>`;
  inner += `<rect x="${pad - 6}" y="${barY - 5}" width="${cols * cw + 12}" height="10" fill="${ink}"/>`;
  const names = ["一", "十", "百", "千", "万", "十万"];
  digits.forEach((d, i) => {
    const x = pad + i * cw + cw / 2;
    inner += `<line x1="${x}" y1="30" x2="${x}" y2="246" stroke="${ink}" stroke-width="2.5"/>`;
    // 五玉（上）。5いじょうなら はりに よせる
    const goY = d >= 5 ? barY - 20 : 44;
    inner += `<ellipse cx="${x}" cy="${goY}" rx="${beadW / 2}" ry="${beadH / 2}" fill="${d >= 5 ? "#E4564B" : "#D9CDB6"}" stroke="${ink}" stroke-width="2.5"/>`;
    // 一玉（下）4つ。d%5 こを はりに よせる
    const ones = d % 5;
    for (let k = 0; k < 4; k++) {
      const up = k < ones;
      const y = up ? barY + 22 + k * (beadH + 4) : 246 - 14 - (3 - k) * (beadH + 4);
      inner += `<ellipse cx="${x}" cy="${y}" rx="${beadW / 2}" ry="${beadH / 2}" fill="${up ? "#E4564B" : "#D9CDB6"}" stroke="${ink}" stroke-width="2.5"/>`;
    }
    inner += txt(x, 274, names[cols - 1 - i] || "", 18);
  });
  return wrap(inner, w, h);
}

/* ───────────────────── 三角形と 角 ───────────────────── */

/**
 * 三角形。へんの 長さの しるしで 二等辺・正三角形を 見分けさせる。
 *   { kind:"tri3", type:"nitouhen" }   … 二等辺三角形
 *   { kind:"tri3", type:"seisankaku" } … 正三角形
 *   { kind:"tri3", type:"futsuu" }     … どれでもない
 *   { kind:"tri3", items:["nitouhen","futsuu","seisankaku"], mark:2 }
 *   角を くらべる： { kind:"tri3", type:"kaku", big:true }
 * ★B(1)ア(ア)(イ)。**へんの 長さが おなじ ところに 同じしるし**を 付ける。
 *   見た目だけで 当てさせると「なんとなく」で 答えられて しまう。
 */
/** ならんだ ばしょで 色を かえる（**種類では 決めない**） */
const TRI_FILL = ["#7FD4E8", "#F2B23C", "#5BBF6A", "#A8A0E8"];

function triShape(type, x, y, s, slot = 0) {
  const S = (v) => (v * s).toFixed(1);
  // ★色を 種類で 決めて いた（二等辺＝水色・正三角形＝だいだい）ので、
  //   **しるしを 見なくても 色で 当てられる**ぬけ道に なって いた。
  //   ならんだ ばしょで 色を かえれば、見分けるには
  //   へんの しるしを 見る しか なくなる（3年の 問題係が 見つけた）。
  const fill = TRI_FILL[slot % TRI_FILL.length];
  const st = `fill="${fill}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"`;
  let d;
  let marks = [];
  if (type === "seisankaku") {
    d = `M${S(40)} ${S(6)} L${S(74)} ${S(66)} H${S(6)} Z`;
    marks = [[[40, 6], [74, 66]], [[74, 66], [6, 66]], [[6, 66], [40, 6]]];
  } else if (type === "nitouhen") {
    d = `M${S(40)} ${S(4)} L${S(70)} ${S(70)} H${S(10)} Z`;
    marks = [[[40, 4], [70, 70]], [[10, 70], [40, 4]]];
  } else {
    d = `M${S(22)} ${S(8)} L${S(74)} ${S(48)} L${S(8)} ${S(70)} Z`;
  }
  let s2 = `<path d="${d}" ${st} transform="translate(${x} ${y})"/>`;
  // へんの まん中に「おなじ 長さ」の しるし
  for (const [a, b] of marks) {
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 6;
    const ny = (dx / len) * 6;
    s2 += `<line x1="${S(mx - nx)}" y1="${S(my - ny)}" x2="${S(mx + nx)}" y2="${S(my + ny)}" stroke="${ink}" stroke-width="3" transform="translate(${x} ${y})"/>`;
  }
  return s2;
}

function tri3(f) {
  if (f.type === "kaku") {
    // 角の 大きさくらべ（へんの 長さでは なく ひらきで くらべる）
    const defs = (f.angles || [30, 70]).slice(0, 3);
    const lens = defs.map((_, i) => (f.lens && f.lens[i] ? f.lens[i] : 100));
    const gapX = 150;
    const w = 80 + (defs.length - 1) * gapX + Math.max(...lens) + 30;
    const h = 190;
    let inner = "";
    defs.forEach((deg, i) => {
      const cx = 80 + i * gapX;
      const cy = 140;
      const L = lens[i];
      const a = (-deg * Math.PI) / 180;
      inner += `<line x1="${cx}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="${ink}" stroke-width="4"/>`;
      inner += `<line x1="${cx}" y1="${cy}" x2="${(cx + L * Math.cos(a)).toFixed(1)}" y2="${(cy + L * Math.sin(a)).toFixed(1)}" stroke="${ink}" stroke-width="4"/>`;
      inner += `<path d="M${cx + 28} ${cy} A28 28 0 0 0 ${(cx + 28 * Math.cos(a)).toFixed(1)} ${(cy + 28 * Math.sin(a)).toFixed(1)}" fill="none" stroke="#E4564B" stroke-width="3.5"/>`;
      inner += txt(cx + 46, cy - 18, ["あ", "い", "う"][i], 20, "#E4564B");
    });
    return wrap(inner, w, h);
  }
  const items = Array.isArray(f.items) && f.items.length ? f.items.slice(0, 3) : [f.type || "nitouhen"];
  const s = 1.25;
  const slot = 118;
  const w = Math.max(220, items.length * slot + 24);
  const h = 124;
  let inner = "";
  items.forEach((t, i) => {
    const x = 12 + i * slot;
    if (i === f.mark) {
      inner += `<rect x="${x - 4}" y="4" width="${slot - 10}" height="${h - 12}" rx="12" fill="#FFF0C9" stroke="#E4564B" stroke-width="4"/>`;
    }
    inner += triShape(t, x, 10, s, i);
  });
  return wrap(inner, w, h);
}

/* ───────────────────── 小数の 数直線 ───────────────────── */

/**
 * 小数の 数直線。1を 10こに 分けた ところを 見せる。
 *   { kind:"dnumline", from:0, to:2, mark:1.3 }
 * ★A(5)ア(ア)「1/10の位について知ること」。
 *   **1が 10こに 分かれて いる**ことが 目で 見えないと、
 *   0.1が なにか わからない。だから 小さい めもりは かならず 10こ。
 */
function dnumline(f) {
  const from = Number(f.from ?? 0);
  const to = Number(f.to ?? 1);
  const span = Math.max(0.1, to - from);
  const whole = Math.round(span);
  const small = whole * 10; // 0.1 きざみ
  const stepPx = 38;
  const pad = 34;
  const w = pad * 2 + small * stepPx;
  const h = 120;
  const y = 58;
  let inner = `<line x1="${pad}" y1="${y}" x2="${w - pad}" y2="${y}" stroke="${ink}" stroke-width="4"/>`;
  for (let i = 0; i <= small; i++) {
    const v = from + i / 10;
    const x = pad + i * stepPx;
    const big = i % 10 === 0;
    inner += `<line x1="${x}" y1="${y - (big ? 14 : 8)}" x2="${x}" y2="${y + (big ? 14 : 8)}" stroke="${ink}" stroke-width="${big ? 3.5 : 1.8}"/>`;
    if (big) inner += txt(x, y + 34, String(Math.round(v)), 20);
  }
  if (f.mark != null) {
    const i = Math.round((Number(f.mark) - from) * 10);
    const x = pad + i * stepPx;
    inner += `<circle cx="${x}" cy="${y}" r="11" fill="#F2B23C" stroke="${ink}" stroke-width="3"/>`;
    inner += txt(x, y - 32, "▼", 20);
  }
  return wrap(inner, w, h);
}

export const KINDS6 = { circle3, scale, bargraph, soroban, tri3, dnumline };
