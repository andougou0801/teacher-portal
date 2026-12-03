// 5年で つかう 絵（面積・体積・帯グラフ・円グラフ・正多角形・角柱と円柱・合同・比例）。
// figure.js から よばれる。
//
// ★学習指導要領（平成29年告示・第2章第3節 算数・第5学年）で 中身を 確かめた。
//     B(3)ア(ア)「三角形，平行四辺形，ひし形，台形の面積の計算による求め方」
//                                                                → tri5
//     B(4)ア(ア)(イ)「体積の単位（cm³，m³）」「立方体及び直方体の体積」
//                                                                → vol5
//     D(1)ア(ア)「円グラフや帯グラフの特徴やそれらの用い方を理解する」
//                                                                → obigraph / engraph
//     B(1)ア(ウ)「円と関連させて，正多角形の基本的な性質を知ること」
//                                                                → seitakaku
//     B(2)ア(ア)「基本的な角柱や円柱について知ること」〔用語〕底面・側面
//                                                                → kakuchuu
//     B(1)ア(ア)「図形の合同について理解すること」                 → goudou
//     C(1)ア(ア)「簡単な場合について，比例の関係があることを知ること」
//                                                                → hirei
//   内容の取扱い(3)「円周率としては3.14を用いる」
//     → 円柱の 展開図の よこの 長さ（ENSHU）
//
// ★守って いる こと
//   ・SVGの コードだけ。画像ファイルは 持たない。
//   ・<g>・transform・filter・gradient は つかわない（既存の 図に あわせる）。
//   ・色は 形の 種類では なく **ならんだ ばしょ（スロット）**で 決める。
//     種類ごとに 色を かえると、しるしを 見なくても 色で 答えが わかって しまう
//     （figure6.js の tri3 で じっさいに 起きた）。
//   ・わくの はば・高さは **中みから 計算する**。長い 数や たんいが 入ると 広げる
//     （figure5.js で 16件、bargraph で たんいが はみ出した 前例が ある）。

const ink = "#2B2A28";
const line = "#D9CDB6";
const paper = "#FFFDF6";
const red = "#E4564B";
const blue = "#3C8FD4";

/** ならんだ ばしょで かえる 色（形の 種類では 決めない） */
const SLOT_FILL = ["#7FD4E8", "#F2B23C", "#5BBF6A", "#A8A0E8"];
/** グラフの 区切りの 色（ならんだ 順） */
// ★8ばんめを #FFF0C9（ごく うすい クリーム）に して いたが、
//   紙の 色と 見分けが つかず「区切りが ない」ように 見えた（目で 見つけた）。
const BAND_FILL = ["#7FD4E8", "#F2B23C", "#5BBF6A", "#E4564B", "#A8508F", "#3C8FD4", "#CDE7F2", "#C9A227"];
/** 立体の 面の 色（まえ・うえ・みぎ） */
const SOLID_FRONT = "#CDE7F2";
const SOLID_TOP = "#E8F3F7";
const SOLID_SIDE = "#FFF0C9";
/** 底面と 側面（角柱・円柱） */
const TEIMEN = "#CDE7F2";
const SOKUMEN = "#FFF0C9";
const HILIGHT = "#F2B23C";

/** 円周率。内容の取扱い(3)で 3.14 と 決まって いる */
const ENSHU = 3.14;

function wrap(inner, w, h) {
  return `<svg viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" aria-hidden="true">${inner}</svg>`;
}

function txt(x, y, s, size = 20, color = ink, anchor = "middle") {
  return `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-size="${size}" fill="${color}" font-weight="700" text-anchor="${anchor}" dominant-baseline="middle" font-family="sans-serif">${s}</text>`;
}

/** 数を はんいの 中に おさめる（数で なければ 決めた 数） */
function nm(v, lo, hi, def) {
  const n = Number(v);
  if (!Number.isFinite(n)) return def;
  return Math.max(lo, Math.min(hi, n));
}
/** 整数ばん */
function ni(v, lo, hi, def) {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return def;
  return Math.max(lo, Math.min(hi, n));
}
/** 小数点の ごみを けす（4.50 → 4.5） */
function fmt(n) {
  return String(Math.round(Number(n) * 100) / 100);
}

/**
 * 字の はばの 見つもり。
 * ★わくの はばを 中みから 決める ために つかう。
 *   はじめは 半角を ぜんぶ 0.56em で かぞえて いたが、**太字では 足りなかった**。
 *   「4cm」は 18pxで じっさい 37.5px（2.08em）あるのに 30pxと 見つもって しまい、
 *   高さの 字が 左へ はみ出した（21件）。m・w は 広く、i・l は せまい ので 分ける。
 */
function tw(s, size) {
  let n = 0;
  for (const ch of String(s)) {
    if (/[mwMW]/.test(ch)) n += 0.95;
    else if (/[ijlI.,:;'|!()[\]\- ]/.test(ch)) n += 0.36;
    else if (/[!-~]/.test(ch)) n += 0.64;
    else n += 1.04;
  }
  return n * size;
}

/**
 * 字の たての ひろがり。
 * ★dominant-baseline="middle" でも、getBBox は **フォントの em ボックス**を 返す。
 *   em ボックスは 上に 0.88em・下に 0.57em（ぜんたいで 1.45em）で、
 *   まん中に そろって いない。わくの あきは この 数で とる。
 */
const EM_UP = 0.88;
const EM_DOWN = 0.57;

/** ラベルの ならびから、わくに 足す あきを 出す */
function padsFrom(labels, shapeW, shapeH, base) {
  let l = base.l;
  let r = base.r;
  let t = base.t;
  let b = base.b;
  for (const g of labels) {
    const gw = tw(g.s, g.size);
    const x0 = g.anchor === "start" ? g.x : g.anchor === "end" ? g.x - gw : g.x - gw / 2;
    const x1 = x0 + gw;
    const y0 = g.y - g.size * EM_UP;
    const y1 = g.y + g.size * EM_DOWN;
    l = Math.max(l, -x0 + 4);
    r = Math.max(r, x1 - shapeW + 4);
    t = Math.max(t, -y0 + 4);
    b = Math.max(b, y1 - shapeH + 4);
  }
  return { l, r, t, b };
}

/** 点の ならびを path に する */
function poly(pts) {
  return pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z";
}

/* ───────────────── 見出しの ならび（帯・円グラフで つかう） ───────────────── */

function legendLayout(texts, maxW, size) {
  const itemGap = 20;
  const rows = [];
  let cur = [];
  let x = 0;
  texts.forEach((s, i) => {
    const iw = 26 + tw(s, size);
    if (cur.length && x + iw > maxW) {
      rows.push({ items: cur, w: x - itemGap });
      cur = [];
      x = 0;
    }
    cur.push({ s, i, x });
    x += iw + itemGap;
  });
  if (cur.length) rows.push({ items: cur, w: x - itemGap });
  return { rows, w: Math.max(...rows.map((r) => r.w)), h: rows.length * 26 };
}

function legendDraw(rows, x0, y0, size) {
  let s = "";
  rows.forEach((row, ri) => {
    const y = y0 + ri * 26 + 13;
    for (const g of row.items) {
      s += `<rect x="${(x0 + g.x).toFixed(1)}" y="${(y - 9).toFixed(1)}" width="18" height="18" fill="${BAND_FILL[g.i % BAND_FILL.length]}" stroke="${ink}" stroke-width="2"/>`;
      s += txt(x0 + g.x + 26, y, g.s, size, ink, "start");
    }
  });
  return s;
}

/** わりあいを ぜんぶ 足して 100％に なおす */
function toPercent(items) {
  const vs = items.map((it) => Math.max(0, Number(it.v) || 0));
  const sum = vs.reduce((a, b) => a + b, 0);
  if (sum <= 0) return vs.map(() => 100 / Math.max(1, vs.length));
  return vs.map((v) => (v / sum) * 100);
}

/* ═════════════════ 三角形などの 面積（tri5） ═════════════════ */

const TRI5_TYPES = { sankaku: 1, heikou: 1, daikei: 1, hishi: 1 };
const TRI5_NAME = {
  sankaku: "三角形",
  heikou: "平行四辺形",
  daikei: "台形",
  hishi: "ひし形",
};

/**
 * 1つぶんの 形を 組み立てる。
 * ★底辺は **太い 実線**、高さは **点線**（5年の 面積は 底辺と 高さを
 *   見つける ところが いのち。どちらの 線が どれか 見分けられないと いけない）。
 */
function tri5Build(it, f, slot) {
  const type = TRI5_TYPES[it.type] ? it.type : "sankaku";
  const u = it.unit || f.unit || "cm";
  const b = nm(it.base, 1, 30, 8);
  const hg = nm(it.height, 1, 20, 5);
  const tp = nm(it.top, 0.5, 30, Math.max(1, Math.round(b * 0.5)));
  const d1 = nm(it.d1, 1, 30, 8);
  const d2 = nm(it.d2, 1, 24, 6);
  const apex = nm(it.apex, -0.8, 1.8, 0.34);

  let pts;
  let baseSeg;
  let hiSeg;
  let extSeg = null;
  let topSeg = null;
  if (type === "hishi") {
    pts = [[d1 / 2, 0], [d1, d2 / 2], [d1 / 2, d2], [0, d2 / 2]];
    baseSeg = [[0, d2 / 2], [d1, d2 / 2]];
    hiSeg = [[d1 / 2, 0], [d1 / 2, d2]];
  } else if (type === "heikou") {
    const sh = Math.min(b * 0.42, Math.max(0.6, hg * 0.6));
    pts = [[0, 0], [b, 0], [b + sh, hg], [sh, hg]];
    baseSeg = [[0, 0], [b, 0]];
    hiSeg = [[sh, 0], [sh, hg]];
  } else if (type === "daikei") {
    const sh = Math.max(0, (b - tp) / 2) + Math.min(b, tp) * 0.16;
    pts = [[0, 0], [b, 0], [sh + tp, hg], [sh, hg]];
    baseSeg = [[0, 0], [b, 0]];
    topSeg = [[sh, hg], [sh + tp, hg]];
    const lo = Math.max(0, sh);
    const hiX = Math.min(b, sh + tp);
    const hx = (lo + hiX) / 2;
    hiSeg = [[hx, 0], [hx, hg]];
  } else {
    const ax = apex * b;
    pts = [[0, 0], [b, 0], [ax, hg]];
    baseSeg = [[0, 0], [b, 0]];
    hiSeg = [[ax, 0], [ax, hg]];
    if (ax < 0) extSeg = [[ax, 0], [0, 0]];
    else if (ax > b) extSeg = [[b, 0], [ax, 0]];
  }

  const all = pts.concat(extSeg || [], [hiSeg[0], hiSeg[1]]);
  const minX = Math.min(...all.map((p) => p[0]));
  const maxX = Math.max(...all.map((p) => p[0]));
  const minY = Math.min(...all.map((p) => p[1]));
  const maxY = Math.max(...all.map((p) => p[1]));
  const extX = Math.max(0.5, maxX - minX);
  const extY = Math.max(0.5, maxY - minY);
  const k = Math.max(13, Math.min(34, 290 / extX, 170 / extY));
  const shapeW = extX * k;
  const shapeH = extY * k;
  const sx = (x) => (x - minX) * k;
  const sy = (y) => (maxY - y) * k;

  // ─ ラベル（形の ひだりうえを 0,0 と した ばしょ）
  const labels = [];
  const name = it.name === true || f.name === true ? TRI5_NAME[type] : "";
  if (type === "hishi") {
    labels.push({ x: sx(d1 * 0.72), y: sy(d2 / 2) + 17, s: `${fmt(d1)}${u}`, size: 18, anchor: "middle", kind: "base" });
    labels.push({ x: sx(d1 / 2) + 9, y: sy(d2 * 0.70), s: `${fmt(d2)}${u}`, size: 18, anchor: "start", kind: "hi" });
  } else {
    labels.push({ x: sx((baseSeg[0][0] + baseSeg[1][0]) / 2), y: sy(0) + 21, s: `${fmt(b)}${u}`, size: 19, anchor: "middle", kind: "base" });
    const hx = hiSeg[0][0];
    const inRight = hx < (minX + maxX) / 2;
    labels.push({
      x: sx(hx) + (inRight ? 9 : -9),
      y: sy(hg * 0.5),
      s: `${fmt(hg)}${u}`,
      size: 18,
      anchor: inRight ? "start" : "end",
      kind: "hi",
    });
    if (topSeg) {
      labels.push({ x: sx((topSeg[0][0] + topSeg[1][0]) / 2), y: sy(hg) - 18, s: `${fmt(tp)}${u}`, size: 18, anchor: "middle", kind: "top" });
    }
  }
  if (name) labels.push({ x: shapeW / 2, y: shapeH + 46, s: name, size: 18, anchor: "middle", kind: "name" });

  const pad = padsFrom(labels, shapeW, shapeH, { l: 10, r: 10, t: 8, b: 8 });
  const w = pad.l + shapeW + pad.r;
  const h = pad.t + shapeH + pad.b;

  const draw = (ox, oy) => {
    const X = (x) => ox + pad.l + sx(x);
    const Y = (y) => oy + pad.t + sy(y);
    let s = `<path d="${poly(pts.map((p) => [X(p[0]), Y(p[1])]))}" fill="${SLOT_FILL[slot % SLOT_FILL.length]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
    if (extSeg) {
      s += `<line x1="${X(extSeg[0][0]).toFixed(1)}" y1="${Y(extSeg[0][1]).toFixed(1)}" x2="${X(extSeg[1][0]).toFixed(1)}" y2="${Y(extSeg[1][1]).toFixed(1)}" stroke="${ink}" stroke-width="2" stroke-dasharray="6 5"/>`;
    }
    // 底辺（太い 実線）
    s += `<line x1="${X(baseSeg[0][0]).toFixed(1)}" y1="${Y(baseSeg[0][1]).toFixed(1)}" x2="${X(baseSeg[1][0]).toFixed(1)}" y2="${Y(baseSeg[1][1]).toFixed(1)}" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`;
    // 高さ（点線）
    s += `<line x1="${X(hiSeg[0][0]).toFixed(1)}" y1="${Y(hiSeg[0][1]).toFixed(1)}" x2="${X(hiSeg[1][0]).toFixed(1)}" y2="${Y(hiSeg[1][1]).toFixed(1)}" stroke="${blue}" stroke-width="3.5" stroke-dasharray="8 5"/>`;
    // 直角の しるし（高さの 足もと）
    const fx = X(hiSeg[0][0]);
    const fy = Y(hiSeg[0][1]);
    const dirX = hiSeg[0][0] < (minX + maxX) / 2 ? 1 : -1;
    s += `<path d="M${(fx + dirX * 10).toFixed(1)} ${fy.toFixed(1)} L${(fx + dirX * 10).toFixed(1)} ${(fy - 10).toFixed(1)} L${fx.toFixed(1)} ${(fy - 10).toFixed(1)}" fill="none" stroke="${blue}" stroke-width="2.2"/>`;
    for (const g of labels) {
      s += txt(ox + pad.l + g.x, oy + pad.t + g.y, g.s, g.size, g.kind === "hi" ? blue : ink, g.anchor);
    }
    return s;
  };
  return { w, h, draw };
}

/**
 * 三角形・平行四辺形・台形・ひし形。底辺（太線）と 高さ（点線）つき。
 *   { kind:"tri5", type:"sankaku", base:8, height:5, unit:"cm" }
 *   { kind:"tri5", type:"sankaku", base:8, height:5, apex:1.4 } … 高さが 外に 出る 形
 *   { kind:"tri5", type:"heikou", base:7, height:4 }
 *   { kind:"tri5", type:"daikei", base:9, top:5, height:4 }
 *   { kind:"tri5", type:"hishi", d1:8, d2:6 }          … 対角線で
 *   { kind:"tri5", items:[{...},{...}], mark:1 }       … ならべて くらべる
 *   { kind:"tri5", type:"heikou", base:7, height:4, name:true } … 形の 名まえも 出す
 */
function tri5(f) {
  const items = Array.isArray(f.items) && f.items.length ? f.items.slice(0, 3) : [f];
  const built = items.map((it, i) => tri5Build(it, f, i));
  const gap = 20;
  const h = Math.max(...built.map((bd) => bd.h)) + 10;
  let x = 10;
  let inner = "";
  built.forEach((bd, i) => {
    if (i === f.mark) {
      inner += `<rect x="${(x - 6).toFixed(1)}" y="2" width="${(bd.w + 12).toFixed(1)}" height="${(h - 4).toFixed(1)}" rx="12" fill="#FFF0C9" stroke="${red}" stroke-width="4"/>`;
    }
    inner += bd.draw(x, 5);
    x += bd.w + gap;
  });
  return wrap(inner, x - gap + 10, h);
}

/* ═════════════════ 体積（vol5） ═════════════════ */

function vol5Mitori(f) {
  const u = f.unit || "cm";
  let a = nm(f.a, 1, 40, 4);
  let b = nm(f.b, 1, 40, 3);
  let c = nm(f.c, 1, 40, 2);
  if (f.cube) {
    const s = nm(f.a != null ? f.a : f.s, 1, 40, 3);
    a = s;
    b = s;
    c = s;
  }
  const k = Math.max(9, Math.min(38, 280 / (a + b * 0.5), 165 / (c + b * 0.34)));
  const W = a * k;
  const H = c * k;
  const dpx = b * k * 0.5;
  const dpy = -b * k * 0.34;
  const show = f.hide !== true;
  const aTxt = `${fmt(a)}${u}`;
  const bTxt = `${fmt(b)}${u}`;
  const cTxt = `${fmt(c)}${u}`;
  // ★「たて」の 字は、おくゆきの へんの まん中の よこに 置いて いたが、
  //   **はこの 右おくの かどの 上を 線が 通って** 読みにくかった（目で 見つけた）。
  //   figure5.js の はこと 同じく、**上の 面より さらに 上**に 出す。
  //   そこなら 線は 1本も 通らない。
  const padL = show ? Math.max(14, tw(cTxt, 18) + 16, tw(bTxt, 18) + 12 - W - dpx) : 14;
  const padR = 14;
  const X0 = padL;
  const Y0 = show ? 38 - dpy : 12 - dpy;
  const w = X0 + W + dpx + padR;
  const h = Y0 + H + (show ? 38 : 14);
  // 「たて」の 字は 右おくの かどの まうえ（右づめ）。左へ はみ出さない ぶんを 足す
  const bx = X0 + W + dpx - 4;
  const by = Y0 + dpy - 20;
  let inner = "";
  // うえの 面・みぎの 面・まえの 面
  inner += `<path d="${poly([[X0 + W, Y0], [X0 + W + dpx, Y0 + dpy], [X0 + W + dpx, Y0 + dpy + H], [X0 + W, Y0 + H]])}" fill="${SOLID_SIDE}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  inner += `<path d="${poly([[X0, Y0], [X0 + dpx, Y0 + dpy], [X0 + W + dpx, Y0 + dpy], [X0 + W, Y0]])}" fill="${SOLID_TOP}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  inner += `<rect x="${X0.toFixed(1)}" y="${Y0.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="${SOLID_FRONT}" stroke="${ink}" stroke-width="3"/>`;
  // かくれた へん 3本（面の あとに 引く。さきに 引くと 見えなく なる）
  const hx = X0 + dpx;
  const hy = Y0 + dpy + H;
  inner += `<path d="M${hx.toFixed(1)} ${hy.toFixed(1)} L${X0.toFixed(1)} ${(Y0 + H).toFixed(1)} M${hx.toFixed(1)} ${hy.toFixed(1)} L${(X0 + W + dpx).toFixed(1)} ${hy.toFixed(1)} M${hx.toFixed(1)} ${hy.toFixed(1)} L${hx.toFixed(1)} ${(Y0 + dpy).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5" opacity="0.65"/>`;
  if (show) {
    inner += txt(X0 + W / 2, Y0 + H + 22, aTxt, 18);
    inner += txt(X0 - 11, Y0 + H / 2, cTxt, 18, ink, "end");
    inner += txt(bx, by, bTxt, 18, ink, "end");
  }
  return wrap(inner, w, h);
}

function vol5Blocks(f) {
  const u = f.unit || "cm";
  const a = ni(f.a, 1, 6, 3);
  const b = ni(f.b, 1, 5, 2);
  const c = ni(f.c, 1, 5, 2);
  const total = a * b * c;
  const filled = ni(f.filled, 1, total, total);
  const uu = Math.max(13, Math.min(34, 270 / (a + b * 0.52), 150 / (c + b * 0.34)));
  const dpx = uu * 0.52;
  const dpy = -uu * 0.34;
  const note = f.note !== false;
  const X0 = 12;
  const Y0 = 12 + b * -dpy;
  const noteTxt = `つみ木 1こは 1${u}³`;
  // ★つみ木が すくない ときは **絵より 字の ほうが 長い**。はばは 字からも 決める
  //   （1こ・たんい「m」で 字が 左右へ はみ出して いた）。
  const w = Math.max(X0 + a * uu + b * dpx + 14, note ? tw(noteTxt, 17) + 28 : 0);
  const h = Y0 + c * uu + (note ? 36 : 12);
  const has = (i, j, kk) => kk * (a * b) + j * a + i < filled;
  let inner = "";
  // おくから まえへ・下から 上へ・左から 右へ ぬる（まえの ものが 上に 来る）
  for (let j = b - 1; j >= 0; j--) {
    for (let kk = 0; kk < c; kk++) {
      for (let i = 0; i < a; i++) {
        if (!has(i, j, kk)) continue;
        const X = X0 + i * uu + j * dpx;
        const Y = Y0 + (c - 1 - kk) * uu + j * dpy;
        inner += `<path d="${poly([[X, Y], [X + dpx, Y + dpy], [X + dpx + uu, Y + dpy], [X + uu, Y]])}" fill="${SOLID_TOP}" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
        inner += `<path d="${poly([[X + uu, Y], [X + uu + dpx, Y + dpy], [X + uu + dpx, Y + dpy + uu], [X + uu, Y + uu]])}" fill="${SOLID_SIDE}" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
        inner += `<rect x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${uu.toFixed(1)}" height="${uu.toFixed(1)}" fill="${SOLID_FRONT}" stroke="${ink}" stroke-width="1.6"/>`;
      }
    }
  }
  if (note) inner += txt(w / 2, h - 18, noteTxt, 17);
  return wrap(inner, w, h);
}

/**
 * 直方体・立方体。
 *   { kind:"vol5", a:5, b:3, c:4, unit:"cm" }   … 見取図（よこ・たて・高さつき）
 *   { kind:"vol5", cube:true, a:4 }             … 立方体
 *   { kind:"vol5", a:5, b:3, c:4, hide:true }   … 寸法を 出さない
 *   { kind:"vol5", a:4, b:3, c:2, blocks:true } … 1cm³の つみ木で うめた 形
 *   { kind:"vol5", a:4, b:3, c:2, blocks:true, filled:14 } … とちゅうまで つんだ 形
 * ★a=よこ・b=たて（おくゆき）・c=高さ。
 */
function vol5(f) {
  return f.blocks ? vol5Blocks(f) : vol5Mitori(f);
}

/* ═════════════════ 帯グラフ（obigraph） ═════════════════ */

/**
 * 帯グラフ。
 *   { kind:"obigraph", title:"すきな くだもの",
 *     items:[{name:"りんご",v:35},{name:"みかん",v:25},{name:"いちご",v:20},{name:"その他",v:20}] }
 *   { kind:"obigraph", items:[...], showValue:true } … ％も 字で 出す
 * ★v は ％でも 人数でも よい（ぜんぶ 足して 100％に なおす）。
 * ★ふだんは ％を 字で 出さない。めもりから 読みとるのが この単元の ねらいで、
 *   字で 書くと 答えが そのまま 見えて しまう。
 */
function obigraph(f) {
  const items = (f.items || []).slice(0, 8);
  if (!items.length) return "";
  const ps = toPercent(items);
  const W = 480;
  const barH = 46;
  // ★題や「(%)」の 字は em ボックスの 上が 0.88em ある。
  //   y=17 に おくと 20pxの 字で 上が -0.6 に なって わくから 出て いた。
  const titleH = f.title ? 34 : 0;
  const unitY = titleH + 16;
  const numY = titleH + 44;
  const barTop = titleH + 70;
  const barBottom = barTop + barH;
  const texts = items.map((it, i) => (f.showValue ? `${it.name || ""} ${Math.round(ps[i])}%` : String(it.name || "")));
  // 中に 入る 字だけ 中に 書く。入らない ものが あれば ぜんぶ 下の 見出しに する
  const segW = ps.map((p) => (p / 100) * W);
  const fitsAll = texts.every((s, i) => segW[i] >= tw(s, 16) + 12);
  const leg = fitsAll ? null : legendLayout(texts, W, 16);
  const x0 = 18;
  let w = x0 + W + 18;
  if (leg) w = Math.max(w, x0 + leg.w + 18);
  if (f.title) w = Math.max(w, tw(f.title, 20) + 36);
  const h = (leg ? barBottom + 14 + leg.h : barBottom) + 14;
  let inner = "";
  if (f.title) inner += txt(w / 2, 20, f.title, 20);
  inner += txt(x0 + W, unitY, "(%)", 15, ink, "end");
  // めもり（2％ごとに 小さく・10％ごとに 大きく）
  for (let t = 0; t <= 100; t += 2) {
    const x = x0 + (t / 100) * W;
    const big = t % 10 === 0;
    inner += `<line x1="${x.toFixed(1)}" y1="${(barTop - (big ? 13 : 6)).toFixed(1)}" x2="${x.toFixed(1)}" y2="${barTop}" stroke="${ink}" stroke-width="${big ? 2.4 : 1.2}"/>`;
    if (big) inner += txt(x, numY, String(t), 14);
  }
  // 区切り
  let acc = 0;
  items.forEach((it, i) => {
    const sx = x0 + (acc / 100) * W;
    acc += ps[i];
    const ex = x0 + (acc / 100) * W;
    inner += `<rect x="${sx.toFixed(1)}" y="${barTop}" width="${Math.max(0, ex - sx).toFixed(1)}" height="${barH}" fill="${BAND_FILL[i % BAND_FILL.length]}" stroke="${ink}" stroke-width="2.4"/>`;
    if (fitsAll && texts[i]) inner += txt((sx + ex) / 2, barTop + barH / 2, texts[i], 16);
  });
  inner += `<rect x="${x0}" y="${barTop}" width="${W}" height="${barH}" fill="none" stroke="${ink}" stroke-width="3.2"/>`;
  if (leg) inner += legendDraw(leg.rows, x0, barBottom + 14, 16);
  return wrap(inner, w, h);
}

/* ═════════════════ 円グラフ（engraph） ═════════════════ */

/**
 * 円グラフ。
 *   { kind:"engraph", title:"すきな きょうか",
 *     items:[{name:"さんすう",v:40},{name:"こくご",v:25},{name:"たいいく",v:20},{name:"その他",v:15}] }
 *   { kind:"engraph", items:[...], showValue:true }
 * ★0％を まうえに して 右まわり。まわりの めもりで ％を 読む。
 */
function engraph(f) {
  const items = (f.items || []).slice(0, 8);
  if (!items.length) return "";
  const ps = toPercent(items);
  const R = 108;
  const ringPad = 46; // めもりと その 数字の ぶん
  const titleH = f.title ? 34 : 0;
  const cy = titleH + 20 + R + ringPad;
  const texts = items.map((it, i) => (f.showValue ? `${it.name || ""} ${Math.round(ps[i])}%` : String(it.name || "")));
  // ★おうぎ形の 中に 字を 書けるかは、**そのおうぎの ひろさ**で 決める。
  //   「11％より 大きければ 中に」と して いたので、20％と 17％が となりあう と
  //   「こうじょう」と「田や はたけ」が かさなって いた。
  //   半径 0.6R の ところの ひろさ（弦の 長さ）に 字が 入るかを 見て、
  //   そのうえで **字どうしの 総当たり**も して、1つでも ぶつかるなら
  //   ぜんぶ 下の 見出しに まわす。
  const midP = [];
  let accM = 0;
  ps.forEach((p) => {
    midP.push(accM + p / 2);
    accM += p;
  });
  let allInside = ps.every((p, i) => {
    const span = Math.min((p / 100) * 2 * Math.PI, (170 * Math.PI) / 180);
    return p >= 8 && tw(texts[i], 15) + 10 <= 2 * R * 0.6 * Math.sin(span / 2);
  });
  if (allInside) {
    const box = midP.map((m, i) => {
      const a = ((-90 + 3.6 * m) * Math.PI) / 180;
      const hx = tw(texts[i], 15) / 2;
      return {
        x0: R * 0.6 * Math.cos(a) - hx, x1: R * 0.6 * Math.cos(a) + hx,
        y0: R * 0.6 * Math.sin(a) - 9, y1: R * 0.6 * Math.sin(a) + 9,
      };
    });
    for (let i = 0; i < box.length; i++) {
      for (let j = i + 1; j < box.length; j++) {
        if (box[i].x0 < box[j].x1 && box[j].x0 < box[i].x1 && box[i].y0 < box[j].y1 && box[j].y0 < box[i].y1) allInside = false;
      }
    }
  }
  const leg = allInside ? null : legendLayout(texts, 2 * (R + ringPad), 16);
  let w = 2 * (R + ringPad);
  if (leg) w = Math.max(w, leg.w + 36);
  if (f.title) w = Math.max(w, tw(f.title, 20) + 36);
  const cx = w / 2;
  const circleBottom = cy + R + ringPad;
  const h = (leg ? circleBottom + leg.h : circleBottom) + 12;
  const ang = (p) => ((-90 + 3.6 * p) * Math.PI) / 180;
  let inner = "";
  if (f.title) inner += txt(w / 2, 20, f.title, 20);
  inner += txt(w - 14, titleH + 16, "(%)", 15, ink, "end");
  inner += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R}" fill="${paper}" stroke="${ink}" stroke-width="3"/>`;
  // おうぎ形
  let acc = 0;
  items.forEach((it, i) => {
    const a0 = ang(acc);
    acc += ps[i];
    const a1 = ang(acc);
    const p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)];
    const p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
    const big = ps[i] > 50 ? 1 : 0;
    const fill = BAND_FILL[i % BAND_FILL.length];
    if (ps[i] >= 99.9) {
      inner += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R}" fill="${fill}" stroke="${ink}" stroke-width="3"/>`;
    } else {
      inner += `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} L${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${R} ${R} 0 ${big} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z" fill="${fill}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
  });
  // まわりの めもり
  for (let t = 0; t < 100; t += 2) {
    const a = ang(t);
    const big = t % 10 === 0;
    const r1 = R;
    const r2 = R + (big ? 11 : 6);
    inner += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy + r1 * Math.sin(a)).toFixed(1)}" x2="${(cx + r2 * Math.cos(a)).toFixed(1)}" y2="${(cy + r2 * Math.sin(a)).toFixed(1)}" stroke="${ink}" stroke-width="${big ? 2.4 : 1.2}"/>`;
    if (big) {
      const r3 = R + 26;
      inner += txt(cx + r3 * Math.cos(a), cy + r3 * Math.sin(a), String(t), 14);
    }
  }
  // 中の 字（ぜんぶ 入る ときだけ）
  if (allInside) {
    midP.forEach((m, i) => {
      if (!texts[i]) return;
      const a = ang(m);
      inner += txt(cx + R * 0.6 * Math.cos(a), cy + R * 0.6 * Math.sin(a), texts[i], 15);
    });
  }
  if (leg) inner += legendDraw(leg.rows, (w - leg.w) / 2, circleBottom, 16);
  return wrap(inner, w, h);
}

/* ═════════════════ 正多角形（seitakaku） ═════════════════ */

const KANJI = ["", "", "", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

/**
 * 正多角形と その そとの 円。中心から 頂点への 線つき。
 *   { kind:"seitakaku", n:6 }
 *   { kind:"seitakaku", n:5, deg:true }        … 中心の 角（360÷n）も 出す
 *   { kind:"seitakaku", n:8, circle:false }    … そとの 円を 出さない
 *   { kind:"seitakaku", n:7, name:true }       … 「正七角形」と 書く
 *   { kind:"seitakaku", items:[3,5,8], mark:1 } … ならべて くらべる
 * ★B(1)ア(ウ)。円の まん中の 角を n等分すると 正n角形に なる ことが ねらい。
 * ★deg は 360÷n が 整数の とき（n=3,4,5,6,8,9,10,12）だけ 数を 出す。
 *   わり切れない ときは 角の 弧だけを 出す。
 * ★name は ふだん false。「何角形？」と きく ときに 名まえを 書くと 答えが ばれる。
 */
function seitakaku(f) {
  const raw = Array.isArray(f.items) && f.items.length ? f.items.slice(0, 3) : [f];
  const list = raw.map((it) => (typeof it === "number" ? { n: it } : it || {}));
  const R = list.length >= 3 ? 62 : list.length === 2 ? 72 : 84;
  const showName = f.name === true;
  const nameH = showName ? 28 : 0;
  const slotW = 2 * R + 34;
  const h = 2 * R + 28 + nameH;
  const cy = 14 + R;
  let inner = "";
  list.forEach((it, idx) => {
    const n = ni(it.n != null ? it.n : f.n, 3, 12, 6);
    const cx = 10 + idx * slotW + slotW / 2;
    if (idx === f.mark) {
      inner += `<rect x="${(cx - slotW / 2 + 4).toFixed(1)}" y="3" width="${(slotW - 8).toFixed(1)}" height="${(h - 6).toFixed(1)}" rx="12" fill="#FFF0C9" stroke="${red}" stroke-width="4"/>`;
    }
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = ((-90 + (i * 360) / n) * Math.PI) / 180;
      pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
    if (f.circle !== false) {
      inner += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R}" fill="none" stroke="${line}" stroke-width="2.4" stroke-dasharray="7 5"/>`;
    }
    inner += `<path d="${poly(pts)}" fill="${SLOT_FILL[idx % SLOT_FILL.length]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
    for (const p of pts) {
      inner += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${ink}" stroke-width="1.8" stroke-dasharray="6 4" opacity="0.8"/>`;
    }
    if (it.dots || f.dots) {
      for (const p of pts) inner += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="${ink}"/>`;
    }
    if (it.deg || f.deg) {
      const ar = R * 0.42;
      const a0 = (-90 * Math.PI) / 180;
      const a1 = ((-90 + 360 / n) * Math.PI) / 180;
      inner += `<path d="M${(cx + ar * Math.cos(a0)).toFixed(1)} ${(cy + ar * Math.sin(a0)).toFixed(1)} A${ar.toFixed(1)} ${ar.toFixed(1)} 0 0 1 ${(cx + ar * Math.cos(a1)).toFixed(1)} ${(cy + ar * Math.sin(a1)).toFixed(1)}" fill="none" stroke="${red}" stroke-width="3"/>`;
      if (360 % n === 0) {
        const am = ((-90 + 180 / n) * Math.PI) / 180;
        inner += txt(cx + R * 0.66 * Math.cos(am), cy + R * 0.66 * Math.sin(am), `${360 / n}°`, 17, red);
      }
    }
    inner += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="${ink}"/>`;
    // ★4は「正四角形」では なく **正方形**。教科書も 正多角形の 単元で そう よぶ。
    if (showName) inner += txt(cx, cy + R + 20, n === 4 ? "正方形" : `正${KANJI[n]}角形`, 18);
  });
  return wrap(inner, 10 + list.length * slotW + 10, h);
}

/* ═════════════════ 角柱・円柱（kakuchuu） ═════════════════ */

const KAKU_N = {
  sankakuchuu: 3,
  shikakuchuu: 4,
  gokakuchuu: 5,
  rokkakuchuu: 6,
  entou: 0,
};

/** 1つの へんを 下（または 上）に した 正n角形 */
function ngonOnEdge(cx, edgeY, s, n, below) {
  const ap = s / (2 * Math.tan(Math.PI / n));
  const R = s / (2 * Math.sin(Math.PI / n));
  const cy = below ? edgeY + ap : edgeY - ap;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const deg = below ? 90 - 180 / n - (i * 360) / n : -90 + 180 / n + (i * 360) / n;
    const a = (deg * Math.PI) / 180;
    pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  }
  return { pts, cy, ap, R };
}

function kakuMitori(f, n) {
  const u = f.unit || "cm";
  const R = 58;
  const sq = 0.36;
  const H = 104;
  const dim = f.dim === true;
  const hTxt = `${fmt(nm(f.h, 1, 40, 5))}${u}`;
  const padL = dim ? Math.max(16, tw(hTxt, 18) + 16) : 16;
  const padR = 16;
  const w = padL + 2 * R + padR;
  const cx = padL + R;
  const cyB = 14 + H + R * sq;
  const h = cyB + R * sq + 14;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = ((90 + 180 / n + (i * 360) / n) * Math.PI) / 180;
    pts.push([cx + R * Math.cos(a), cyB + R * sq * Math.sin(a)]);
  }
  const top = pts.map((p) => [p[0], p[1] - H]);
  const sok = f.mark === "sokumen" ? HILIGHT : SOKUMEN;
  const tei = f.mark === "teimen" ? HILIGHT : TEIMEN;
  let inner = "";
  // まえがわの 側面
  let front = -1;
  let frontY = -Infinity;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const my = (pts[i][1] + pts[j][1]) / 2;
    if (my <= cyB + 0.01) continue;
    inner += `<path d="${poly([pts[i], pts[j], top[j], top[i]])}" fill="${sok}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
    if (my > frontY) {
      frontY = my;
      front = i;
    }
  }
  // うえの 底面
  inner += `<path d="${poly(top)}" fill="${tei}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  // 下の 底面（まえは 実線・うしろは 点線）
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const my = (pts[i][1] + pts[j][1]) / 2;
    const near = my > cyB + 0.01;
    inner += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="${ink}" stroke-width="${near ? 3 : 2}"${near ? "" : ' stroke-dasharray="7 5" opacity="0.65"'}/>`;
  }
  // たての へん
  for (let i = 0; i < n; i++) {
    const near = pts[i][1] >= cyB - 0.5;
    inner += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${top[i][0].toFixed(1)}" y2="${top[i][1].toFixed(1)}" stroke="${ink}" stroke-width="${near ? 3 : 2}"${near ? "" : ' stroke-dasharray="7 5" opacity="0.65"'}/>`;
  }
  if (f.label !== false) {
    inner += txt(cx, cyB - H, "底面", 17);
    if (front >= 0) {
      const j = (front + 1) % n;
      inner += txt((pts[front][0] + pts[j][0]) / 2, (pts[front][1] + pts[j][1]) / 2 - H / 2, "側面", 17);
    }
  }
  if (dim) inner += txt(cx - R - 10, cyB - H / 2, hTxt, 18, ink, "end");
  return wrap(inner, w, h);
}

function enMitori(f) {
  const u = f.unit || "cm";
  const rx = 62;
  const ry = 22;
  const H = 112;
  const dim = f.dim === true;
  const hTxt = `${fmt(nm(f.h, 1, 40, 6))}${u}`;
  const rTxt = `はんけい ${fmt(nm(f.r, 0.5, 40, 3))}${u}`;
  const padL = dim ? Math.max(16, tw(hTxt, 18) + 16) : 16;
  const cx = padL + rx;
  // ★「はんけい ○cm」は 円の まん中より 右に 出る。はばは **字の ばしょから**
  //   決める（字の 長さだけで 決めて いたので 右へ はみ出して いた）。
  const w = Math.max(padL + 2 * rx + 16, dim ? cx + rx / 2 + tw(rTxt, 17) / 2 + 12 : 0);
  const cyT = 14 + ry + (dim ? 24 : 0);
  const cyB = cyT + H;
  const h = cyB + ry + 14;
  const sok = f.mark === "sokumen" ? HILIGHT : SOKUMEN;
  const tei = f.mark === "teimen" ? HILIGHT : TEIMEN;
  let inner = "";
  // よこの 面（まわり）
  inner += `<path d="M${(cx - rx).toFixed(1)} ${cyT.toFixed(1)} L${(cx - rx).toFixed(1)} ${cyB.toFixed(1)} A${rx} ${ry} 0 0 0 ${(cx + rx).toFixed(1)} ${cyB.toFixed(1)} L${(cx + rx).toFixed(1)} ${cyT.toFixed(1)} A${rx} ${ry} 0 0 1 ${(cx - rx).toFixed(1)} ${cyT.toFixed(1)} Z" fill="${sok}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  // うえの 底面
  inner += `<ellipse cx="${cx.toFixed(1)}" cy="${cyT.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${tei}" stroke="${ink}" stroke-width="3"/>`;
  // 下の 底面の うしろがわ（点線）
  inner += `<path d="M${(cx - rx).toFixed(1)} ${cyB.toFixed(1)} A${rx} ${ry} 0 0 1 ${(cx + rx).toFixed(1)} ${cyB.toFixed(1)}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5" opacity="0.65"/>`;
  if (dim) {
    // ★半径の 線は 中心から 右へ 引く。だから「底面」の 字は **左がわ**に よせる。
    //   まん中に 置いて いたら、点線が 字の 上を 通って 読めなかった（目で 見つけた）。
    inner += `<line x1="${cx.toFixed(1)}" y1="${cyT.toFixed(1)}" x2="${(cx + rx).toFixed(1)}" y2="${cyT.toFixed(1)}" stroke="${blue}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    inner += txt(cx + rx / 2, cyT - ry - 14, rTxt, 17, blue);
    inner += txt(cx - rx - 10, (cyT + cyB) / 2, hTxt, 18, ink, "end");
  }
  if (f.label !== false) {
    inner += txt(dim ? cx - rx * 0.44 : cx, cyT, "底面", 17);
    inner += txt(cx, (cyT + cyB) / 2, "側面", 17);
  }
  return wrap(inner, w, h);
}

function kakuTenkai(f, n) {
  const u = f.unit || "cm";
  const s = nm(f.s, 1, 20, 3);
  const hh = nm(f.h, 1, 30, 5);
  const dim = f.dim === true;
  const apU = 1 / (2 * Math.tan(Math.PI / n));
  const RU = 1 / (2 * Math.sin(Math.PI / n));
  const polyHU = (apU + RU) * s; // 底面の たての 長さ（たんい）
  const k = Math.max(9, Math.min(30, 400 / (n * s), 230 / (hh + 2 * polyHU)));
  const sp = s * k;
  const hp = hh * k;
  const rectW = n * sp;
  // ★底面の 正n角形は、くっつけた へんより **左右に 出る**（正五角形は 0.31辺ぶん）。
  //   いちばん 広い ところを 2×外がわの 円の 半径で 見つもって いたので、
  //   五角柱で 左へ 1px はみ出して いた。じっさいの 頂点から 出す。
  const upper = ngonOnEdge(sp / 2, 0, sp, n, false);
  const lower = ngonOnEdge(sp / 2, 0, sp, n, true);
  const pxs = upper.pts.concat(lower.pts).map((p) => p[0]);
  const left0 = Math.min(0, ...pxs);
  const right0 = Math.max(rectW, ...pxs);
  const upH = -Math.min(...upper.pts.map((p) => p[1]));
  const loH = Math.max(...lower.pts.map((p) => p[1]));
  const sTxt = `${fmt(s)}${u}`;
  const hTxt = `${fmt(hh)}${u}`;
  const padL = dim ? Math.max(14, tw(hTxt, 18) + 16) : 14;
  const x0 = padL - left0;
  const w = padL + (right0 - left0) + 14;
  const rectTop = 12 + upH;
  const rectBottom = rectTop + hp;
  const h = rectBottom + loH + (dim ? 26 : 0) + 12;
  const sok = f.mark === "sokumen" ? HILIGHT : SOKUMEN;
  const tei = f.mark === "teimen" ? HILIGHT : TEIMEN;
  const cxFace = x0 + sp / 2;
  let inner = "";
  // 側面（ぜんたい）と 面の 区切り
  inner += `<rect x="${x0.toFixed(1)}" y="${rectTop.toFixed(1)}" width="${rectW.toFixed(1)}" height="${hp.toFixed(1)}" fill="${sok}" stroke="${ink}" stroke-width="3"/>`;
  for (let i = 1; i < n; i++) {
    const x = x0 + i * sp;
    inner += `<line x1="${x.toFixed(1)}" y1="${rectTop.toFixed(1)}" x2="${x.toFixed(1)}" y2="${rectBottom.toFixed(1)}" stroke="${ink}" stroke-width="1.8"/>`;
  }
  // 底面 2つ
  const up = ngonOnEdge(cxFace, rectTop, sp, n, false);
  const lo = ngonOnEdge(cxFace, rectBottom, sp, n, true);
  inner += `<path d="${poly(up.pts)}" fill="${tei}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  inner += `<path d="${poly(lo.pts)}" fill="${tei}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  if (f.label !== false) {
    // ★「側面」は **まん中の 面の まん中**に。はば ぜんたいの まん中に 置くと、
    //   面が ぐうすう（四角柱・六角柱）の ときに **面の 区切りの 線が 字の 上を 通る**。
    //   面が せまい ときは 字を 出さない（面から はみ出して 読めなく なる）。
    if (hp >= 24 && sp >= tw("側面", 17) + 4) {
      inner += txt(x0 + (Math.floor(n / 2) + 0.5) * sp, (rectTop + rectBottom) / 2, "側面", 17);
    }
    if (sp >= tw("底面", 15) + 8 && up.ap * 2 >= 24) {
      inner += txt(cxFace, up.cy, "底面", 15);
      inner += txt(cxFace, lo.cy, "底面", 15);
    }
  }
  if (dim) {
    inner += txt(x0 - 10, (rectTop + rectBottom) / 2, hTxt, 18, ink, "end");
    inner += txt(x0 + rectW - sp / 2, rectBottom + 18, sTxt, 17);
  }
  return wrap(inner, w, h);
}

function enTenkai(f) {
  const u = f.unit || "cm";
  const r = nm(f.r, 0.5, 20, 3);
  const hh = nm(f.h, 1, 30, 6);
  const dim = f.dim !== false;
  // ★よこの 長さは 底面の 円の まわりの 長さ。円周率は 3.14（内容の取扱い(3)）。
  const widthU = 2 * ENSHU * r;
  const k = Math.max(5, Math.min(26, 420 / widthU, 150 / hh, 120 / (2 * r)));
  const W = widthU * k;
  const rp = r * k;
  const hp = hh * k;
  const rTxt = `はんけい ${fmt(r)}${u}`;
  const hTxt = `${fmt(hh)}${u}`;
  const padL = dim ? Math.max(14, tw(hTxt, 18) + 16) : 14;
  const x0 = padL;
  const w = Math.max(x0 + W + 14, x0 + W / 2 + rp / 2 + tw(rTxt, 17) / 2 + 14);
  const topLabelH = dim ? 24 : 0;
  const circTop = 12 + topLabelH;
  const rectTop = circTop + 2 * rp;
  const rectBottom = rectTop + hp;
  const h = rectBottom + 2 * rp + 14;
  const ccx = x0 + W / 2;
  const sok = f.mark === "sokumen" ? HILIGHT : SOKUMEN;
  const tei = f.mark === "teimen" ? HILIGHT : TEIMEN;
  let inner = "";
  inner += `<rect x="${x0.toFixed(1)}" y="${rectTop.toFixed(1)}" width="${W.toFixed(1)}" height="${hp.toFixed(1)}" fill="${sok}" stroke="${ink}" stroke-width="3"/>`;
  inner += `<circle cx="${ccx.toFixed(1)}" cy="${(circTop + rp).toFixed(1)}" r="${rp.toFixed(1)}" fill="${tei}" stroke="${ink}" stroke-width="3"/>`;
  inner += `<circle cx="${ccx.toFixed(1)}" cy="${(rectBottom + rp).toFixed(1)}" r="${rp.toFixed(1)}" fill="${tei}" stroke="${ink}" stroke-width="3"/>`;
  // ★ひらたい 円柱（はんけいが 大きくて 高さが ひくい）では 側面が 細い おびに なる。
  //   そこに 字を 入れると 上下の 円に かかって 読めない ので、ひだりの あいた
  //   ところ（円の そと）に 出す。底面も 円が 小さい ときは 字を 出さない。
  const lowRect = hp < 26;
  const canTei = 2 * rp >= 26 && 2 * rp >= tw("底面", 15) + 8;
  if (f.label !== false) {
    if (lowRect) inner += txt(x0 + (W / 2 - rp) / 2, rectTop - 15, "側面", 17);
    else inner += txt(x0 + W / 2, (rectTop + rectBottom) / 2, "側面", 17);
    if (canTei) inner += txt(ccx, rectBottom + rp, "底面", 15);
  }
  if (dim) {
    inner += `<line x1="${ccx.toFixed(1)}" y1="${(circTop + rp).toFixed(1)}" x2="${(ccx + rp).toFixed(1)}" y2="${(circTop + rp).toFixed(1)}" stroke="${blue}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    inner += `<circle cx="${ccx.toFixed(1)}" cy="${(circTop + rp).toFixed(1)}" r="4" fill="${ink}"/>`;
    inner += txt(ccx + rp / 2, circTop - 12, rTxt, 17, blue);
    inner += txt(x0 - 10, (rectTop + rectBottom) / 2, hTxt, 18, ink, "end");
  } else if (f.label !== false && canTei) {
    inner += txt(ccx, circTop + rp, "底面", 15);
  }
  return wrap(inner, w, h);
}

/**
 * 角柱・円柱の 見取図と 展開図。
 *   { kind:"kakuchuu", type:"sankakuchuu", mode:"mitori" }
 *   { kind:"kakuchuu", type:"shikakuchuu", mode:"mitori", mark:"teimen" }
 *   { kind:"kakuchuu", type:"entou", mode:"mitori", dim:true, r:3, h:6 }
 *   { kind:"kakuchuu", type:"gokakuchuu", mode:"tenkai", s:3, h:5, dim:true }
 *   { kind:"kakuchuu", type:"entou", mode:"tenkai", r:2, h:5 }
 *   { kind:"kakuchuu", type:"rokkakuchuu", mode:"mitori", label:false } … 字を 出さない
 * ★〔用語〕底面・側面を 色と 字で 分けて 見せる。
 *   mark:"teimen" / "sokumen" で その面を だいだい色に する。
 * ★円柱の 展開図の よこは 底面の まわりの 長さ。円周率は 3.14。
 */
function kakuchuu(f) {
  const n = KAKU_N[f.type] != null ? KAKU_N[f.type] : 3;
  if (f.mode === "tenkai") return n === 0 ? enTenkai(f) : kakuTenkai(f, n);
  return n === 0 ? enMitori(f) : kakuMitori(f, n);
}

/* ═════════════════ 合同（goudou） ═════════════════ */

const GOUDOU_SHAPES = {
  sankaku: [[0, 0], [98, 12], [34, 72]],
  shikaku: [[0, 10], [94, 0], [106, 60], [16, 74]],
  gokaku: [[50, 0], [102, 36], [82, 90], [18, 84], [0, 32]],
  el: [[0, 0], [74, 0], [74, 36], [40, 36], [40, 80], [0, 80]],
};
const GOUDOU_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R"];

function goudouBuild(it, f, slot, letterFrom) {
  const base = GOUDOU_SHAPES[it.shape || f.shape] || GOUDOU_SHAPES.sankaku;
  const sc = nm(it.scale, 0.4, 2.2, 1);
  const rot = nm(it.rot, -360, 360, 0);
  const flip = it.flip === true;
  const cx0 = base.reduce((a, p) => a + p[0], 0) / base.length;
  const cy0 = base.reduce((a, p) => a + p[1], 0) / base.length;
  const a = (rot * Math.PI) / 180;
  const pts = base.map((p) => {
    const dx = ((flip ? -1 : 1) * (p[0] - cx0)) * sc;
    const dy = (p[1] - cy0) * sc;
    return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)];
  });
  const minX = Math.min(...pts.map((p) => p[0]));
  const maxX = Math.max(...pts.map((p) => p[0]));
  const minY = Math.min(...pts.map((p) => p[1]));
  const maxY = Math.max(...pts.map((p) => p[1]));
  const shapeW = maxX - minX;
  const shapeH = maxY - minY;
  const local = pts.map((p) => [p[0] - minX, p[1] - minY]);
  const ccx = shapeW / 2;
  const ccy = shapeH / 2;
  const labels = local.map((p, i) => {
    const dx = p[0] - ccx;
    const dy = p[1] - ccy;
    const len = Math.hypot(dx, dy) || 1;
    return {
      x: p[0] + (dx / len) * 20,
      y: p[1] + (dy / len) * 20,
      s: GOUDOU_LETTERS[(letterFrom + i) % GOUDOU_LETTERS.length],
      size: 18,
      anchor: "middle",
    };
  });
  const pad = padsFrom(labels, shapeW, shapeH, { l: 8, r: 8, t: 8, b: 8 });
  const draw = (ox, oy) => {
    let s = `<path d="${poly(local.map((p) => [ox + pad.l + p[0], oy + pad.t + p[1]]))}" fill="${SLOT_FILL[slot % SLOT_FILL.length]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
    for (const p of local) {
      s += `<circle cx="${(ox + pad.l + p[0]).toFixed(1)}" cy="${(oy + pad.t + p[1]).toFixed(1)}" r="5" fill="${ink}"/>`;
    }
    for (const g of labels) s += txt(ox + pad.l + g.x, oy + pad.t + g.y, g.s, g.size, ink, g.anchor);
    return s;
  };
  return { w: pad.l + shapeW + pad.r, h: pad.t + shapeH + pad.b, n: local.length, draw };
}

/**
 * 合同な 2つの 図形。かたむきや 向きを かえて おく。
 *   { kind:"goudou", shape:"sankaku", rot:40 }
 *   { kind:"goudou", shape:"shikaku", rot:-55, flip:true }
 *   { kind:"goudou", shape:"gokaku", items:[{rot:0},{rot:120}] }
 *   { kind:"goudou", shape:"el", items:[{rot:0},{rot:30},{rot:0,scale:0.72}], mark:2 }
 * ★対おうする 頂点に 印（●）と 字（A…／つづきの 字）を つける。
 *   印の 色は ぜんぶ 同じ。色を 分けると 対おうが 色で ばれて しまう。
 *   1つめが A・B・C…、2つめは そのつづき（三角形なら D・E・F）。
 *   **おなじ 番ごうの 頂点どうしが 対おうして いる**（flip でも 同じ）。
 * ★3つめに scale を 入れると 合同で ない 形に なる（「どれが 合同？」に つかう）。
 */
function goudou(f) {
  const items = Array.isArray(f.items) && f.items.length
    ? f.items.slice(0, 3)
    : [{ rot: nm(f.rot1, -360, 360, 0) }, { rot: nm(f.rot, -360, 360, 35), flip: f.flip === true }];
  let letter = 0;
  const built = items.map((it, i) => {
    const bd = goudouBuild(it, f, i, letter);
    letter += bd.n;
    return bd;
  });
  const gap = 24;
  const h = Math.max(...built.map((bd) => bd.h)) + 10;
  let x = 10;
  let inner = "";
  built.forEach((bd, i) => {
    if (i === f.mark) {
      inner += `<rect x="${(x - 6).toFixed(1)}" y="2" width="${(bd.w + 12).toFixed(1)}" height="${(h - 4).toFixed(1)}" rx="12" fill="#FFF0C9" stroke="${red}" stroke-width="4"/>`;
    }
    inner += bd.draw(x, 5 + (h - 10 - bd.h) / 2);
    x += bd.w + gap;
  });
  return wrap(inner, x - gap + 10, h);
}

/* ═════════════════ 比例（hirei） ═════════════════ */

function niceStep(maxV, want) {
  const rawV = maxV / Math.max(1, want);
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(rawV, 1e-6))));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (m * pow >= rawV) return m * pow;
  }
  return 10 * pow;
}

/**
 * 比例の 表と グラフ（原点を 通る 直線）。
 *   { kind:"hirei", a:80, n:5, xName:"こ数", xUnit:"こ", yName:"だい金", yUnit:"円" }
 *   { kind:"hirei", a:3, n:6, mode:"table" }   … 表だけ
 *   { kind:"hirei", a:3, n:6, mode:"graph" }   … グラフだけ
 *   { kind:"hirei", a:50, n:4, hide:[2] }      … 3つめの y を ？に する
 *   { kind:"hirei", pairs:[{x:1,y:4},{x:2,y:8},{x:3,y:12}] } … 数を じかに わたす
 * ★C(1)ア(ア)。グラフは かならず **原点（0,0）を 通る 直線**で つなぐ。
 *   そこが 比例の 見分けどころ。
 */
function hirei(f) {
  const mode = f.mode === "table" ? "table" : f.mode === "graph" ? "graph" : "both";
  const a = nm(f.a, 0.1, 100000, 3);
  const n = ni(f.n, 2, 8, 5);
  const pairs = Array.isArray(f.pairs) && f.pairs.length
    ? f.pairs.slice(0, 8).map((p) => ({ x: Number(p.x) || 0, y: Number(p.y) || 0 }))
    : Array.from({ length: n }, (_, i) => ({ x: i + 1, y: Math.round(a * (i + 1) * 100) / 100 }));
  const hide = Array.isArray(f.hide) ? f.hide : [];
  const xName = f.xName || "こ数";
  const yName = f.yName || "だい金";
  const xUnit = f.xUnit != null ? f.xUnit : "こ";
  const yUnit = f.yUnit != null ? f.yUnit : "円";
  const headX = xUnit ? `${xName}（${xUnit}）` : xName;
  const headY = yUnit ? `${yName}（${yUnit}）` : yName;

  // ── 表
  const cellTexts = [pairs.map((p) => fmt(p.x)), pairs.map((p, i) => (hide.includes(i) ? "？" : fmt(p.y)))];
  const headW = Math.max(tw(headX, 19), tw(headY, 19)) + 22;
  const cw = Math.max(58, ...cellTexts.flat().map((s) => tw(s, 21) + 20));
  const rh = 44;
  const tableW = headW + pairs.length * cw;
  const tableH = rh * 2;

  // ── グラフ
  const maxY = Math.max(...pairs.map((p) => p.y), 1);
  const maxX = Math.max(...pairs.map((p) => p.x), 1);
  const step = niceStep(maxY, 5);
  const ticks = Math.max(1, Math.ceil(maxY / step));
  const top = ticks * step;
  const plotH = 196;
  const colW = Math.max(40, Math.min(58, 300 / maxX));
  const yLabels = Array.from({ length: ticks + 1 }, (_, i) => fmt(i * step));
  const left = Math.max(44, ...yLabels.map((s) => tw(s, 16)), tw(yUnit, 16)) + 14;
  const graphW = left + maxX * colW + 34;
  const graphH = plotH + 100;

  const useTable = mode !== "graph";
  const useGraph = mode !== "table";
  const x0 = 10;
  const w = x0 + Math.max(useTable ? tableW : 0, useGraph ? graphW : 0) + 10;
  const h = 10 + (useTable ? tableH : 0) + (useTable && useGraph ? 16 : 0) + (useGraph ? graphH : 0) + 6;
  let inner = "";
  let y0 = 10;
  if (useTable) {
    inner += `<rect x="${x0}" y="${y0}" width="${tableW.toFixed(1)}" height="${tableH}" fill="${paper}" stroke="${ink}" stroke-width="3"/>`;
    inner += `<rect x="${x0}" y="${y0}" width="${headW.toFixed(1)}" height="${tableH}" fill="#FFF0C9" stroke="none"/>`;
    inner += `<line x1="${x0}" y1="${y0 + rh}" x2="${(x0 + tableW).toFixed(1)}" y2="${y0 + rh}" stroke="${ink}" stroke-width="2.4"/>`;
    inner += `<line x1="${(x0 + headW).toFixed(1)}" y1="${y0}" x2="${(x0 + headW).toFixed(1)}" y2="${y0 + tableH}" stroke="${ink}" stroke-width="2.4"/>`;
    for (let i = 1; i < pairs.length; i++) {
      const x = x0 + headW + i * cw;
      inner += `<line x1="${x.toFixed(1)}" y1="${y0}" x2="${x.toFixed(1)}" y2="${y0 + tableH}" stroke="${ink}" stroke-width="1.6"/>`;
    }
    inner += txt(x0 + headW / 2, y0 + rh / 2, headX, 19);
    inner += txt(x0 + headW / 2, y0 + rh + rh / 2, headY, 19);
    cellTexts.forEach((row, ri) => {
      row.forEach((s, ci) => {
        inner += txt(x0 + headW + ci * cw + cw / 2, y0 + ri * rh + rh / 2, s, 21, hide.includes(ci) && ri === 1 ? red : ink);
      });
    });
    inner += `<rect x="${x0}" y="${y0}" width="${tableW.toFixed(1)}" height="${tableH}" fill="none" stroke="${ink}" stroke-width="3"/>`;
    y0 += tableH + 16;
  }
  if (useGraph) {
    const gl = x0 + left;
    const base = y0 + plotH + 24;
    for (let i = 0; i <= ticks; i++) {
      const v = i * step;
      const y = base - (v / top) * plotH;
      inner += `<line x1="${gl.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(gl + maxX * colW).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${line}" stroke-width="${i === 0 ? 3 : 1.4}"/>`;
      inner += txt(gl - 10, y, yLabels[i], 16, ink, "end");
    }
    for (let i = 1; i <= maxX; i++) {
      const x = gl + i * colW;
      inner += `<line x1="${x.toFixed(1)}" y1="${(base - plotH).toFixed(1)}" x2="${x.toFixed(1)}" y2="${base.toFixed(1)}" stroke="${line}" stroke-width="1.4"/>`;
      inner += txt(x, base + 22, String(i), 16);
    }
    inner += `<line x1="${gl.toFixed(1)}" y1="${(base - plotH).toFixed(1)}" x2="${gl.toFixed(1)}" y2="${base.toFixed(1)}" stroke="${ink}" stroke-width="3"/>`;
    const px = (v) => gl + (v / Math.max(1, maxX)) * (maxX * colW);
    const py = (v) => base - (Math.max(0, v) / top) * plotH;
    const last = pairs[pairs.length - 1];
    inner += `<line x1="${gl.toFixed(1)}" y1="${base.toFixed(1)}" x2="${px(last.x).toFixed(1)}" y2="${py(last.y).toFixed(1)}" stroke="${red}" stroke-width="4" stroke-linecap="round"/>`;
    for (const p of pairs) {
      inner += `<circle cx="${px(p.x).toFixed(1)}" cy="${py(p.y).toFixed(1)}" r="6" fill="${paper}" stroke="${red}" stroke-width="3.5"/>`;
    }
    inner += `<circle cx="${gl.toFixed(1)}" cy="${base.toFixed(1)}" r="5" fill="${ink}"/>`;
    // たんいは じくの そとに（字が かさならない ように）
    if (yUnit) inner += txt(gl - 10, base + 22, yUnit, 16, ink, "end");
    if (xUnit) inner += txt(w - 14, base + 46, xUnit, 16, ink, "end");
  }
  return wrap(inner, w, h);
}

export const KINDS8 = { tri5, vol5, obigraph, engraph, seitakaku, kakuchuu, goudou, hirei };
