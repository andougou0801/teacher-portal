// 6年で つかう 絵（線対称・点対称／拡大図と縮図／円の面積／柱状グラフ／
//   ドットプロット／樹形図／反比例／比）。
// figure.js から よばれる。
//
// ★学習指導要領（平成29年告示・第2章第3節 算数・第6学年）で 中身を 確かめた。
//     B 図形「対称な図形」（線対称・点対称、対応する点・辺・角）   → taishou
//     B 図形「縮図や拡大図」                                      → kakudai
//     B 図形「円の面積」（半径・直径から 求める）                  → enmen
//     D データの活用「度数分布を表す表やグラフ」（柱状グラフ）      → histogram
//     D データの活用「代表値」（ちらばりを 点で 見る）              → dotplot
//     D データの活用「起こり得る場合」（順序よく 整理する 図）       → jukeizu
//     C 変化と関係「反比例の関係について知ること」                 → hanhirei
//     C 変化と関係「比」（比の値・等しい比）                       → hi
//
// ★守って いる こと（figure8.js と 同じ）
//   ・SVGの コードだけ。画像ファイルは 持たない。
//   ・<g>・transform・filter・gradient・mask・use は つかわない。
//   ・色は 形の 種類では なく **ならんだ ばしょ（スロット）**で 決める。
//     種類ごとに 色を かえると、しるしを 見なくても 色で 答えが わかって しまう。
//   ・わくの はば・高さは **中みから 計算する**。長い 数や たんいが 入ると 広げる。
//   ・答えに なる 数は 書かない（面積・倍率・通り数・もとの量）。

const ink = "#2B2A28";
const line = "#D9CDB6";
const paper = "#FFFDF6";
const red = "#E4564B";

/** ならんだ ばしょで かえる 色（形の 種類では 決めない） */
const SLOT_FILL = ["#7FD4E8", "#F2B23C", "#5BBF6A", "#A8A0E8"];
/** 表の 見出しの うすい クリーム（figure8.js と 同じ 色） */
const CREAM = "#FFF0C9";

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

/** 字の はばの 見つもり（figure8.js と 同じ 見つもり方） */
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

/** 字の たての ひろがり（em ボックス。まん中に そろって いない） */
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

/** めもりの きざみ（figure8.js と 同じ） */
function niceStep(maxV, want) {
  const rawV = maxV / Math.max(1, want);
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(rawV, 1e-6))));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (m * pow >= rawV) return m * pow;
  }
  return 10 * pow;
}

/**
 * やじるしの ついた 線（長さを 書き入れる ため）。
 * ★<marker> は つかえない（figure8.js の 決まり）ので 三角を <path> で 書く。
 *   やじりの 先は ちょうど (x2,y2) に なる ので、わくの 計算は 線の はしで よい。
 */
function arrowLine(x1, y1, x2, y2, color, both) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hl = 12;
  const hw = 6;
  const head = (hx, hy, dir) => {
    const ax = hx - hl * Math.cos(dir);
    const ay = hy - hl * Math.sin(dir);
    const px = -Math.sin(dir) * hw;
    const py = Math.cos(dir) * hw;
    return `<path d="M${hx.toFixed(1)} ${hy.toFixed(1)} L${(ax + px).toFixed(1)} ${(ay + py).toFixed(1)} L${(ax - px).toFixed(1)} ${(ay - py).toFixed(1)} Z" fill="${color}" stroke="none"/>`;
  };
  let s = `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="2.6"/>`;
  s += head(x2, y2, a);
  if (both) s += head(x1, y1, a + Math.PI);
  return s;
}

/* ═════════════════ 線対称・点対称（taishou） ═════════════════ */

/** 正多角形（まうえに 頂点が 来る ように） */
function regularPts(n) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    pts.push([50 + 50 * Math.cos(a), 50 + 50 * Math.sin(a)]);
  }
  return pts;
}
/** 五ぼう星 */
function starPts() {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 21 : 50;
    const a = ((-90 + 36 * i) * Math.PI) / 180;
    pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]);
  }
  return pts;
}

const TAISHOU_SHAPES = {
  tri: [[50, 0], [100, 86], [0, 86]],
  quad: [[50, 0], [100, 44], [50, 88], [0, 44]],
  penta: regularPts(5),
  hexa: regularPts(6),
  arrow: [[0, 24], [56, 24], [56, 0], [100, 38], [56, 76], [56, 52], [0, 52]],
  house: [[50, 0], [100, 38], [100, 100], [0, 100], [0, 38]],
  star: starPts(),
  // ★「対称か どうか」を きく 問題に つかう **対称で ない 形**。
  //   上の 7つは ぜんぶ どこかに 対称が ある ので、これが ないと
  //   「いいえ」が 答えの 問題が 作れない。
  nonsym: [[0, 10], [86, 0], [100, 62], [30, 100]],
  zigzag: [[0, 20], [40, 0], [70, 30], [100, 10], [100, 100], [0, 80]],
};

/**
 * どの 対称を もって いるか（v＝たての 軸・h＝よこの 軸・p＝点対称）。
 * ★mark（対応する 頂点の しるし）を つけて よいかを ここで 決める。
 *   対称で ない 形に「対応する 頂点」は ない ので しるしは つけない。
 */
const TAISHOU_INFO = {
  tri: { v: true, h: false, p: false },
  quad: { v: true, h: true, p: true },
  penta: { v: true, h: false, p: false },
  hexa: { v: true, h: true, p: true },
  arrow: { v: false, h: true, p: false },
  house: { v: true, h: false, p: false },
  star: { v: true, h: false, p: false },
  nonsym: { v: false, h: false, p: false },
  zigzag: { v: false, h: false, p: false },
};

/**
 * 線対称・点対称の 図。
 *   { kind:"taishou", type:"line", shape:"tri" }                … たての 軸（きほん）
 *   { kind:"taishou", type:"line", shape:"arrow", axis:"h" }    … よこの 軸
 *   { kind:"taishou", type:"line", shape:"hexa", mark:true }    … 対応する 頂点も
 *   { kind:"taishou", type:"point", shape:"quad", mark:true }   … 点対称（中心の 点）
 *   { kind:"taishou", type:"line", shape:"nonsym" }             … 対称で ない 形
 *   { kind:"taishou", type:"point", shape:"zigzag" }            … 対称で ない 形
 * ★shape は tri（二等辺三角形）・quad（ひし形）・penta（正五角形）・
 *   hexa（正六角形）・arrow（やじるし）・house（家の 形）・star（星）、
 *   それに **対称で ない** nonsym（でこぼこ四角形）・zigzag（でこぼこ六角形）。
 * ★type:"line" は 対称の 軸を 点線で、type:"point" は 対称の 中心を 点で 出す。
 *   軸・中心は かならず 図の まん中（外わくの まん中）に 引く。
 *   「この 点線は 対称の 軸ですか」と きける ように、対称で ない 形にも 引く。
 * ★mark は 対応する 頂点を **2つだけ**。しるしの 色は 同じ（色で 対おうが
 *   ばれない ように）。形の 名まえは 書かない（何角形かを きく ときに ばれる）。
 */
function taishou(f) {
  const shape = TAISHOU_SHAPES[f.shape] ? f.shape : "tri";
  const base = TAISHOU_SHAPES[shape];
  const info = TAISHOU_INFO[shape];
  // ★`type:"none"` で **じくも 中心も 引かない**（決定175）。
  //   前は type を 省くと かならず たての 点線が 引かれた。すると
  //   「この 形は 線対しょう?」の 図に まん中を 通る 点線が 出て、
  //   **「はい」の ほうへ 引っぱる ヒントに なって しまう**。
  //   形だけ 見せたい ときは "none" を つかう。
  const type = f.type === "none" ? "none" : f.type === "point" ? "point" : "line";
  const axis = f.axis === "h" ? "h" : "v";

  const uMinX = Math.min(...base.map((p) => p[0]));
  const uMaxX = Math.max(...base.map((p) => p[0]));
  const uMinY = Math.min(...base.map((p) => p[1]));
  const uMaxY = Math.max(...base.map((p) => p[1]));
  const extX = Math.max(1, uMaxX - uMinX);
  const extY = Math.max(1, uMaxY - uMinY);
  const k = Math.min(210 / extX, 170 / extY);
  const shapeW = extX * k;
  const shapeH = extY * k;
  const pts = base.map((p) => [(p[0] - uMinX) * k, (p[1] - uMinY) * k]);
  const cx = shapeW / 2;
  const cy = shapeH / 2;

  // ─ 対応する 頂点さがし（単位ざひょうの まん中を つかう）
  const ucx = (uMinX + uMaxX) / 2;
  const ucy = (uMinY + uMaxY) / 2;
  let pair = null;
  const canMark =
    f.mark === true && type !== "none" && (type === "point" ? info.p : info[axis]);
  if (canMark) {
    for (let i = 0; i < base.length && !pair; i++) {
      const mx = type === "point" || axis === "v" ? 2 * ucx - base[i][0] : base[i][0];
      const my = type === "point" || axis === "h" ? 2 * ucy - base[i][1] : base[i][1];
      for (let j = 0; j < base.length; j++) {
        if (j === i) continue;
        if (Math.hypot(base[j][0] - mx, base[j][1] - my) < 1.5) {
          pair = [i, j];
          break;
        }
      }
    }
  }

  // 軸は 形より 9px 長く 出す。その ぶん わくを ひろげる
  const over = 9;
  const pad = {
    l: type === "line" && axis === "h" ? 10 + over : 10,
    r: type === "line" && axis === "h" ? 10 + over : 10,
    t: type === "line" && axis === "v" ? 10 + over : 10,
    b: type === "line" && axis === "v" ? 10 + over : 10,
  };
  const w = pad.l + shapeW + pad.r;
  const h = pad.t + shapeH + pad.b;
  const X = (x) => pad.l + x;
  const Y = (y) => pad.t + y;

  let inner = `<path d="${poly(pts.map((p) => [X(p[0]), Y(p[1])]))}" fill="${SLOT_FILL[0]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  if (type === "line") {
    if (axis === "v") {
      inner += `<line x1="${X(cx).toFixed(1)}" y1="${Y(-over).toFixed(1)}" x2="${X(cx).toFixed(1)}" y2="${Y(shapeH + over).toFixed(1)}" stroke="${red}" stroke-width="3" stroke-dasharray="9 6"/>`;
    } else {
      inner += `<line x1="${X(-over).toFixed(1)}" y1="${Y(cy).toFixed(1)}" x2="${X(shapeW + over).toFixed(1)}" y2="${Y(cy).toFixed(1)}" stroke="${red}" stroke-width="3" stroke-dasharray="9 6"/>`;
    }
  } else if (type === "point") {
    // ★`else` の ままに して いたので、`type:"none"` でも 中心の 赤い点が 出て いた。
    //   「この 形は 点対しょう?」の 図に 中心が 出ると 答えの ヒントに なる（決定175）。
    inner += `<circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="6" fill="${red}" stroke="${ink}" stroke-width="2"/>`;
  }
  if (pair) {
    for (const i of pair) {
      inner += `<circle cx="${X(pts[i][0]).toFixed(1)}" cy="${Y(pts[i][1]).toFixed(1)}" r="6.5" fill="${paper}" stroke="${ink}" stroke-width="3"/>`;
    }
  }
  return wrap(inner, w, h);
}

/* ═════════════════ 拡大図と縮図（kakudai） ═════════════════ */

/**
 * もとの 図と、その 拡大図（または 縮図）を 左右に ならべる。
 *   { kind:"kakudai", w:6, h:4, scale:2, label:true }            … 2倍の 拡大図
 *   { kind:"kakudai", w:8, h:6, scale:2, down:true, label:true }  … 1/2の 縮図
 *   { kind:"kakudai", w:5, h:3, scale:3 }                         … 長さを 書かない
 *   { kind:"kakudai", w:6, h:4, scale:1.5, shape:"tri", label:true } … 直角三角形で
 * ★長さ（cm）は **もとの 図に だけ** 書く。拡大図に 書くと 答えが そのまま 見える。
 * ★倍率は 書かない（「何倍ですか」と きける ように）。
 * ★shape は rect（長方形・きほん）と tri（直角三角形）。
 */
function kakudai(f) {
  const u = f.unit || "cm";
  const w0 = nm(f.w, 1, 30, 6);
  const h0 = nm(f.h, 1, 30, 4);
  const sc = nm(f.scale, 1.2, 5, 2);
  const s = f.down === true ? 1 / sc : sc;
  const w1 = w0 * s;
  const h1 = h0 * s;
  const tri = f.shape === "tri";
  const k = Math.max(7, Math.min(34, 350 / (w0 + w1), 160 / Math.max(h0, h1)));
  const pw0 = w0 * k;
  const ph0 = h0 * k;
  const pw1 = w1 * k;
  const ph1 = h1 * k;
  const gap = 34;
  const contentW = pw0 + gap + pw1;
  const contentH = Math.max(ph0, ph1);

  const labels = [];
  if (f.label === true) {
    labels.push({ x: pw0 / 2, y: contentH + 21, s: `${fmt(w0)}${u}`, size: 19, anchor: "middle" });
    labels.push({ x: -9, y: contentH - ph0 / 2, s: `${fmt(h0)}${u}`, size: 19, anchor: "end" });
  }
  const pad = padsFrom(labels, contentW, contentH, { l: 10, r: 10, t: 10, b: 10 });
  const w = pad.l + contentW + pad.r;
  const h = pad.t + contentH + pad.b;
  const X = (x) => pad.l + x;
  const Y = (y) => pad.t + y;

  // ひだりの 形は 左はしから、みぎの 形は gap の あとから。どちらも 下そろえ
  const mk = (x0, pw, ph) => {
    if (tri) return [[x0, contentH], [x0 + pw, contentH], [x0, contentH - ph]];
    return [[x0, contentH - ph], [x0 + pw, contentH - ph], [x0 + pw, contentH], [x0, contentH]];
  };
  const a = mk(0, pw0, ph0);
  const b = mk(pw0 + gap, pw1, ph1);
  let inner = `<path d="${poly(a.map((p) => [X(p[0]), Y(p[1])]))}" fill="${SLOT_FILL[0]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  inner += `<path d="${poly(b.map((p) => [X(p[0]), Y(p[1])]))}" fill="${SLOT_FILL[1]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  for (const g of labels) inner += txt(X(g.x), Y(g.y), g.s, g.size, ink, g.anchor);
  return wrap(inner, w, h);
}

/* ═════════════════ 円の 面積（enmen） ═════════════════ */

/**
 * 円に 半径 または 直径を 書き入れる（面積を 求める 問題の 絵）。
 *   { kind:"enmen", r:5 }                  … 半径 5cm
 *   { kind:"enmen", d:12 }                  … 直径 12cm
 *   { kind:"enmen", r:3, unit:"m" }         … たんいを m に
 *   { kind:"enmen", r:4, half:true }        … 半円（半径）
 *   { kind:"enmen", d:10, half:true }       … 半円（直径）
 * ★面積や 円周の 数は 書かない（それが 答え）。
 * ★r と d は どちらか 一方だけ。両方 来たら r を つかう。
 * ★半円の 寸法線は 下の まっすぐな ところの **外がわ**に 引く
 *   （図の 線と かさなると どこの 長さか 分からなく なる）。
 */
function enmen(f) {
  const u = f.unit === "m" ? "m" : "cm";
  const useR = f.r != null || f.d == null;
  const val = useR ? nm(f.r, 0.5, 200, 5) : nm(f.d, 0.5, 400, 10);
  const half = f.half === true;
  const R = 104;
  const cx = R;
  const cy = R;
  const label = `${fmt(val)}${u}`;

  const labels = [];
  const contentW = 2 * R;
  let contentH = half ? R : 2 * R;
  // ★半円の 寸法線は まっすぐな ところから 18px 下げる。
  //   14px では 図の 線と くっついて 見えた（目で 見つけた）。
  const dimY = cy + 18;
  if (half) contentH = dimY - cy + R;
  if (half) {
    labels.push({ x: useR ? cx + R / 2 : cx, y: dimY + 19, s: label, size: 19, anchor: "middle" });
  } else {
    labels.push({ x: useR ? cx + R / 2 : cx, y: cy - 16, s: label, size: 19, anchor: "middle" });
  }
  const pad = padsFrom(labels, contentW, contentH, { l: 10, r: 10, t: 10, b: 10 });
  const w = pad.l + contentW + pad.r;
  const h = pad.t + contentH + pad.b;
  const X = (x) => pad.l + x;
  const Y = (y) => pad.t + y;

  let inner = "";
  if (half) {
    inner += `<path d="M${X(cx - R).toFixed(1)} ${Y(cy).toFixed(1)} A${R} ${R} 0 0 1 ${X(cx + R).toFixed(1)} ${Y(cy).toFixed(1)} Z" fill="${SLOT_FILL[0]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
    const x1 = useR ? cx : cx - R;
    inner += `<line x1="${X(x1).toFixed(1)}" y1="${Y(cy).toFixed(1)}" x2="${X(x1).toFixed(1)}" y2="${Y(dimY + 4).toFixed(1)}" stroke="${line}" stroke-width="1.6"/>`;
    inner += `<line x1="${X(cx + R).toFixed(1)}" y1="${Y(cy).toFixed(1)}" x2="${X(cx + R).toFixed(1)}" y2="${Y(dimY + 4).toFixed(1)}" stroke="${line}" stroke-width="1.6"/>`;
    inner += arrowLine(X(x1), Y(dimY), X(cx + R), Y(dimY), ink, true);
    if (useR) inner += `<circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="4.5" fill="${ink}"/>`;
  } else {
    inner += `<circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="${R}" fill="${SLOT_FILL[0]}" stroke="${ink}" stroke-width="3"/>`;
    if (useR) {
      inner += arrowLine(X(cx), Y(cy), X(cx + R), Y(cy), ink, false);
    } else {
      inner += arrowLine(X(cx - R), Y(cy), X(cx + R), Y(cy), ink, true);
    }
    inner += `<circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="4.5" fill="${ink}"/>`;
  }
  for (const g of labels) inner += txt(X(g.x), Y(g.y), g.s, g.size, ink, g.anchor);
  return wrap(inner, w, h);
}

/* ═════════════════ 柱状グラフ（histogram） ═════════════════ */

/**
 * 柱状グラフ（ヒストグラム）。棒の あいだは あけない。
 *   { kind:"histogram", labels:["0〜10","10〜20","20〜30"], values:[3,7,5], unit:"人" }
 *   { kind:"histogram", labels:[...], values:[...], title:"ソフトボール投げ", unit:"人" }
 *   { kind:"histogram", labels:["1組","2組"], values:[12,9] }
 * ★たてじくに めもり、よこじくに labels。数は 棒の 上に 書かない
 *   （めもりから 読みとるのが この単元の ねらい）。
 * ★よこの 字が 棒の はばに 入らない ときは 字を 小さく し、
 *   それでも 入らない ときは 棒を ひろげる（字が かさならない ように）。
 */
function histogram(f) {
  const labs = (Array.isArray(f.labels) ? f.labels : []).slice(0, 10).map(String);
  const vals = (Array.isArray(f.values) ? f.values : []).slice(0, 10).map((v) => Math.max(0, Number(v) || 0));
  const n = Math.min(labs.length, vals.length);
  if (!n) return "";
  const maxV = Math.max(...vals.slice(0, n), 1);
  const step = niceStep(maxV, 5);
  const ticks = Math.max(1, Math.ceil(maxV / step));
  const top = ticks * step;
  const plotH = 190;

  // ★よこの 字の 大きさと 棒の はばを いっしょに 決める。
  //   棒の はばに 字が 入らないと **となりの 字と かさなる**。
  let labSize = 15;
  let barW = 46;
  for (const sz of [15, 14, 13, 12, 11]) {
    const need = Math.max(38, Math.max(...labs.slice(0, n).map((s) => tw(s, sz))) + 8);
    labSize = sz;
    barW = need;
    if (need * n <= 440) break;
  }
  barW = Math.min(barW, Math.max(34, 440 / n));

  const yLabels = Array.from({ length: ticks + 1 }, (_, i) => fmt(i * step));
  const left = Math.max(30, ...yLabels.map((s) => tw(s, 16))) + 14;
  const titleH = f.title ? 32 : 0;
  const unitTxt = f.unit ? `(${f.unit})` : "";
  // ★たんい「(人)」は たてじくの **いちばん 上の めもりの 数**と 同じ
  //   よこの ばしょに 来る。24に して いたら 1.7pxだけ かさなって いた（機械で 見つけた）。
  const unitH = unitTxt ? 32 : 0;
  const x0 = 12;
  const topY = 10 + titleH + unitH;
  const baseY = topY + plotH;
  const labY = baseY + 10 + labSize * EM_UP;
  const plotW = n * barW;
  let w = x0 + left + plotW + 16;
  if (f.title) w = Math.max(w, tw(f.title, 20) + 36);
  const h = labY + labSize * EM_DOWN + 10;
  const gl = x0 + left;

  let inner = "";
  if (f.title) inner += txt(w / 2, 10 + 16, f.title, 20);
  if (unitTxt) inner += txt(x0, 10 + titleH + 12, unitTxt, 15, ink, "start");
  for (let i = 0; i <= ticks; i++) {
    const y = baseY - (i / ticks) * plotH;
    inner += `<line x1="${gl.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(gl + plotW).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${i === 0 ? ink : line}" stroke-width="${i === 0 ? 3 : 1.4}"/>`;
    inner += `<line x1="${(gl - 7).toFixed(1)}" y1="${y.toFixed(1)}" x2="${gl.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${ink}" stroke-width="2"/>`;
    inner += txt(gl - 11, y, yLabels[i], 16, ink, "end");
  }
  for (let i = 0; i < n; i++) {
    const bh = (vals[i] / top) * plotH;
    const bx = gl + i * barW;
    inner += `<rect x="${bx.toFixed(1)}" y="${(baseY - bh).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, bh).toFixed(1)}" fill="${SLOT_FILL[0]}" stroke="${ink}" stroke-width="2.4"/>`;
    inner += txt(bx + barW / 2, labY, labs[i], labSize);
  }
  inner += `<line x1="${gl.toFixed(1)}" y1="${(baseY - plotH).toFixed(1)}" x2="${gl.toFixed(1)}" y2="${baseY.toFixed(1)}" stroke="${ink}" stroke-width="3"/>`;
  inner += `<line x1="${gl.toFixed(1)}" y1="${baseY.toFixed(1)}" x2="${(gl + plotW).toFixed(1)}" y2="${baseY.toFixed(1)}" stroke="${ink}" stroke-width="3"/>`;
  return wrap(inner, w, h);
}

/* ═════════════════ ドットプロット（dotplot） ═════════════════ */

/**
 * ドットプロット。数直線の 上に 同じ 数の ぶんだけ 丸を たてに つむ。
 *   { kind:"dotplot", values:[3,5,5,6,7,7,7,8], min:3, max:8 }
 *   { kind:"dotplot", values:[10,20,20,30,40], min:0, max:50, step:10 }
 *   { kind:"dotplot", values:[1,2,2,3,3,3,4,4,5,6], min:0, max:10 }
 * ★平均・中央値・最頻値は 書かない（それが 答え）。
 * ★数字は 入る ところだけ 出す（かさなる ときは とばす。0の ところは かならず 出す）。
 */
function dotplot(f) {
  const step = nm(f.step, 0.01, 1000, 1);
  const min = nm(f.min, -10000, 10000, 0);
  const max = nm(f.max, min + step, min + step * 40, min + step * 10);
  const slots = Math.max(1, Math.min(40, Math.round((max - min) / step)));
  const vals = (Array.isArray(f.values) ? f.values : []).slice(0, 80).map(Number).filter((v) => Number.isFinite(v));
  const count = new Array(slots + 1).fill(0);
  for (const v of vals) {
    const i = Math.max(0, Math.min(slots, Math.round((v - min) / step)));
    count[i] += 1;
  }
  const dx = Math.max(16, Math.min(38, 420 / slots));
  const r = Math.min(7, dx / 2 - 1.6);
  const dy = 2 * r + 3;
  const stackMax = Math.max(1, Math.min(14, Math.max(...count)));

  const nums = Array.from({ length: slots + 1 }, (_, i) => fmt(min + i * step));
  const numSize = 16;
  const maxNumW = Math.max(...nums.map((s) => tw(s, numSize)));
  const every = Math.max(1, Math.ceil((maxNumW + 8) / dx));
  const show = nums.map((_, i) => i % every === 0);
  // いちばん 右は、ひとつ 前の 字と はなれて いれば 出す
  let lastShown = 0;
  for (let i = 0; i <= slots; i++) if (show[i]) lastShown = i;
  if (!show[slots] && (slots - lastShown) * dx >= maxNumW + 8) show[slots] = true;

  const contentH = stackMax * dy + 8;
  const axisY = contentH;
  const numY = axisY + 13 + numSize * EM_UP;
  const labels = [];
  nums.forEach((s, i) => {
    if (show[i]) labels.push({ x: i * dx, y: numY, s, size: numSize, anchor: "middle" });
  });
  const pad = padsFrom(labels, slots * dx, contentH, { l: 12, r: 12, t: 10, b: 12 });
  const w = pad.l + slots * dx + pad.r;
  const h = pad.t + contentH + pad.b;
  const X = (x) => pad.l + x;
  const Y = (y) => pad.t + y;

  let inner = `<line x1="${X(-6).toFixed(1)}" y1="${Y(axisY).toFixed(1)}" x2="${X(slots * dx + 6).toFixed(1)}" y2="${Y(axisY).toFixed(1)}" stroke="${ink}" stroke-width="3"/>`;
  for (let i = 0; i <= slots; i++) {
    const x = i * dx;
    inner += `<line x1="${X(x).toFixed(1)}" y1="${Y(axisY).toFixed(1)}" x2="${X(x).toFixed(1)}" y2="${Y(axisY + (show[i] ? 10 : 6)).toFixed(1)}" stroke="${ink}" stroke-width="${show[i] ? 2.6 : 1.6}"/>`;
    const c = Math.min(count[i], stackMax);
    for (let j = 0; j < c; j++) {
      const cyd = axisY - 4 - r - j * dy;
      inner += `<circle cx="${X(x).toFixed(1)}" cy="${Y(cyd).toFixed(1)}" r="${r.toFixed(1)}" fill="${SLOT_FILL[0]}" stroke="${ink}" stroke-width="2.2"/>`;
    }
  }
  for (const g of labels) inner += txt(X(g.x), Y(g.y), g.s, g.size, ink, g.anchor);
  return wrap(inner, w, h);
}

/* ═════════════════ 樹形図（jukeizu） ═════════════════ */

/**
 * 樹形図。
 *   { kind:"jukeizu", items:["A","B","C"] }            … 3つを ならべる（6通り）
 *   { kind:"jukeizu", items:["A","B","C","D"], pick:2 } … 4つから 2つ えらぶ
 *   { kind:"jukeizu", items:["赤","青","黄"], pick:2 }   … 3つから 2つ えらぶ
 *   { kind:"jukeizu", items:["A","B","C","D"] }         … 4つを ならべる（24通り）
 *   { kind:"jukeizu", items:["A","B","C"], pick:2, order:true } … ならべ方で 2つ
 * ★pick を 省くと **ならべ方**（順番を 考える）。
 *   pick を 書くと **えらび方**（組み合わせ。A-B と B-A は 同じ）。
 *   order:true を つけると pick つきでも ならべ方に なる。
 * ★通り数（何通り）は 書かない。それが 答え。
 */
function jukeizu(f) {
  const items = (Array.isArray(f.items) ? f.items : []).slice(0, 4).map(String).filter((s) => s.length);
  if (items.length < 2) return "";
  const n = items.length;
  const pickGiven = f.pick != null;
  const depth = pickGiven ? ni(f.pick, 1, n, 2) : n;
  const order = !pickGiven || f.order === true;

  // ならび（または 組み合わせ）を ぜんぶ 作る
  const rows = [];
  const walk = (cur, from) => {
    if (cur.length === depth) {
      rows.push(cur.slice());
      return;
    }
    for (let i = order ? 0 : from; i < n; i++) {
      if (cur.includes(i)) continue;
      walk(cur.concat([i]), i + 1);
    }
  };
  walk([], 0);
  if (!rows.length) return "";

  const rowH = rows.length <= 8 ? 30 : rows.length <= 14 ? 24 : 16;
  const size = Math.min(17, rowH - 2);
  const itemW = Math.max(...items.map((s) => tw(s, size)));
  const colW = itemW + 30;
  const sep = items.every((s) => s.length === 1) ? "" : "・";
  const combos = rows.map((rw) => rw.map((i) => items[i]).join(sep));
  const comboW = Math.max(...combos.map((s) => tw(s, size)));
  const rootW = 16;
  const contentW = rootW + depth * colW + 16 + comboW;
  const contentH = rows.length * rowH;

  // ふしの ばしょ（深さごとに、同じ はじまりの 行を まとめる）
  const nodes = [];
  for (let d = 0; d < depth; d++) {
    let i = 0;
    while (i < rows.length) {
      let j = i;
      const key = rows[i].slice(0, d + 1).join(",");
      while (j + 1 < rows.length && rows[j + 1].slice(0, d + 1).join(",") === key) j++;
      nodes.push({ d, a: i, b: j, item: rows[i][d], parent: d === 0 ? null : rows[i].slice(0, d).join(",") , key });
      i = j + 1;
    }
  }
  const rowY = (i) => i * rowH + rowH / 2;
  const nodeX = (d) => rootW + d * colW + colW / 2 - 4;
  const nodeY = (nd) => (rowY(nd.a) + rowY(nd.b)) / 2;

  const labels = [];
  for (const nd of nodes) labels.push({ x: nodeX(nd.d), y: nodeY(nd), s: items[nd.item], size, anchor: "middle" });
  combos.forEach((s, i) => labels.push({ x: rootW + depth * colW + 16, y: rowY(i), s, size, anchor: "start" }));
  const pad = padsFrom(labels, contentW, contentH, { l: 10, r: 10, t: 10, b: 10 });
  const w = pad.l + contentW + pad.r;
  const h = pad.t + contentH + pad.b;
  const X = (x) => pad.l + x;
  const Y = (y) => pad.t + y;

  // ─ 枝。おやの 右から ふたまたの たて線を 通って 子の 左へ
  let inner = "";
  const groups = new Map();
  for (const nd of nodes) {
    const key = nd.d === 0 ? "root" : nd.parent;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(nd);
  }
  for (const [key, kids] of groups) {
    const d = kids[0].d;
    const px = key === "root" ? rootW - 6 : nodeX(d - 1) + itemW / 2 + 6;
    const py = key === "root" ? contentH / 2 : (rowY(kids[0].a) + rowY(kids[kids.length - 1].b)) / 2;
    const parentNode = key === "root" ? null : nodes.find((q) => q.key === key);
    const pyy = parentNode ? nodeY(parentNode) : py;
    const mx = px + (nodeX(d) - itemW / 2 - 6 - px) / 2;
    inner += `<line x1="${X(px).toFixed(1)}" y1="${Y(pyy).toFixed(1)}" x2="${X(mx).toFixed(1)}" y2="${Y(pyy).toFixed(1)}" stroke="${ink}" stroke-width="2.2"/>`;
    const ys = kids.map((q) => nodeY(q));
    inner += `<line x1="${X(mx).toFixed(1)}" y1="${Y(Math.min(...ys, pyy)).toFixed(1)}" x2="${X(mx).toFixed(1)}" y2="${Y(Math.max(...ys, pyy)).toFixed(1)}" stroke="${ink}" stroke-width="2.2"/>`;
    for (const q of kids) {
      inner += `<line x1="${X(mx).toFixed(1)}" y1="${Y(nodeY(q)).toFixed(1)}" x2="${X(nodeX(q.d) - itemW / 2 - 6).toFixed(1)}" y2="${Y(nodeY(q)).toFixed(1)}" stroke="${ink}" stroke-width="2.2"/>`;
    }
  }
  // いちばん 右の ふしから 組み合わせの 字へ
  for (let i = 0; i < rows.length; i++) {
    inner += `<line x1="${X(nodeX(depth - 1) + itemW / 2 + 6).toFixed(1)}" y1="${Y(rowY(i)).toFixed(1)}" x2="${X(rootW + depth * colW + 10).toFixed(1)}" y2="${Y(rowY(i)).toFixed(1)}" stroke="${line}" stroke-width="2"/>`;
  }
  inner += `<circle cx="${X(rootW - 6).toFixed(1)}" cy="${Y(contentH / 2).toFixed(1)}" r="5" fill="${ink}"/>`;
  for (const g of labels) inner += txt(X(g.x), Y(g.y), g.s, g.size, ink, g.anchor);
  return wrap(inner, w, h);
}

/* ═════════════════ 反比例（hanhirei） ═════════════════ */

/**
 * 反比例の 表（と グラフ）。
 *   { kind:"hanhirei", pairs:[[1,12],[2,6],[3,4],[4,3]] }
 *   { kind:"hanhirei", pairs:[[1,24],[2,12],[3,8],[4,6]], graph:true }
 *   { kind:"hanhirei", pairs:[[2,9],[3,6],[6,3],[9,2]] }
 * ★graph:true の ときは 表の 右に 曲線の グラフ。
 *   比例の グラフ（原点を 通る 直線）と 見くらべる ところが ねらいなので、
 *   **原点を 通らない 曲線**として 書く。
 * ★きまった 数（x×y）は 書かない。それが 答え。
 */
function hanhirei(f) {
  const raw = Array.isArray(f.pairs) && f.pairs.length ? f.pairs : [[1, 12], [2, 6], [3, 4], [4, 3]];
  const pairs = raw.slice(0, 6).map((p) => (Array.isArray(p) ? [Number(p[0]) || 0, Number(p[1]) || 0] : [0, 0]));
  const graph = f.graph === true;

  // ── 表
  const rowTexts = [pairs.map((p) => fmt(p[0])), pairs.map((p) => fmt(p[1]))];
  const headW = Math.max(tw("x", 21), tw("y", 21)) + 26;
  const cw = Math.max(50, ...rowTexts.flat().map((s) => tw(s, 21) + 20));
  const rh = 44;
  const tableW = headW + pairs.length * cw;
  const tableH = rh * 2;

  // ── グラフ
  const k = Math.abs(pairs[0][0] * pairs[0][1]) || 1;
  const maxX = Math.max(...pairs.map((p) => p[0]), 1);
  const maxY = Math.max(...pairs.map((p) => p[1]), 1);
  // ★たての めもりは **ぜんぶの 点が 線の 上に 乗る**ように 決める（決定178）。
  //   前は `niceStep(maxY, 4)` に まかせて いた。すると たとえば
  //   `[[1,12],[2,6],[3,4],[4,3]]` は きざみが 5に なり、**4点とも
  //   めもりから 外れて 読めない グラフ**に なる。
  //   2人の 係が べつべつに ここで つまずき、どちらも
  //   「読める 数」を さがして **問題の ほうを 作り直した**。
  //   図が 自分で 合わせれば、その 手間は いらない。
  //   やり方：y の 値ぜんぶの 最大公約数を きざみに する。
  //   それだと 線が 多すぎる ときは、公約数の うち 本数が 3〜8本に
  //   おさまる いちばん 大きい ものを えらぶ。
  const gcd2n = (a, b) => (b ? gcd2n(b, a % b) : a);
  const ys = pairs.map((p) => Math.abs(p[1])).filter((v) => Number.isInteger(v) && v > 0);
  let stepY = niceStep(maxY, 4);
  if (ys.length === pairs.length) {
    const g = ys.reduce((a, b) => gcd2n(a, b));
    const divs = [];
    for (let d = 1; d <= g; d++) if (g % d === 0) divs.push(d);
    // 本数が 3〜8本に なる いちばん 大きい 約数。なければ いちばん 大きい 約数
    const fit = divs.filter((d) => maxY / d >= 3 && maxY / d <= 8);
    stepY = fit.length ? Math.max(...fit) : g;
  }
  const ticksY = Math.max(1, Math.ceil(maxY / stepY));
  const topY = ticksY * stepY;
  const xt = Math.max(1, Math.ceil(maxX));
  const colW = Math.max(20, Math.min(40, 190 / xt));
  const plotH = 180;
  const plotW = xt * colW;
  const yLabels = Array.from({ length: ticksY + 1 }, (_, i) => fmt(i * stepY));
  const gLeft = Math.max(26, ...yLabels.map((s) => tw(s, 15))) + 12;
  const graphW = gLeft + plotW + 22;
  const graphH = plotH + 56;

  const contentW = graph ? tableW + 22 + graphW : tableW;
  const contentH = graph ? Math.max(tableH, graphH) : tableH;
  const pad = { l: 12, r: 12, t: 10, b: 10 };
  const w = pad.l + contentW + pad.r;
  const h = pad.t + contentH + pad.b;

  const tx = pad.l;
  const ty = pad.t + (contentH - tableH) / 2;
  let inner = `<rect x="${tx}" y="${ty.toFixed(1)}" width="${tableW.toFixed(1)}" height="${tableH}" fill="${paper}" stroke="${ink}" stroke-width="3"/>`;
  inner += `<rect x="${tx}" y="${ty.toFixed(1)}" width="${headW.toFixed(1)}" height="${tableH}" fill="${CREAM}" stroke="none"/>`;
  inner += `<line x1="${tx}" y1="${(ty + rh).toFixed(1)}" x2="${(tx + tableW).toFixed(1)}" y2="${(ty + rh).toFixed(1)}" stroke="${ink}" stroke-width="2.4"/>`;
  inner += `<line x1="${(tx + headW).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(tx + headW).toFixed(1)}" y2="${(ty + tableH).toFixed(1)}" stroke="${ink}" stroke-width="2.4"/>`;
  for (let i = 1; i < pairs.length; i++) {
    const x = tx + headW + i * cw;
    inner += `<line x1="${x.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(ty + tableH).toFixed(1)}" stroke="${ink}" stroke-width="1.6"/>`;
  }
  inner += txt(tx + headW / 2, ty + rh / 2, "x", 21);
  inner += txt(tx + headW / 2, ty + rh + rh / 2, "y", 21);
  rowTexts.forEach((rw, ri) => {
    rw.forEach((s, ci) => {
      inner += txt(tx + headW + ci * cw + cw / 2, ty + ri * rh + rh / 2, s, 21);
    });
  });
  inner += `<rect x="${tx}" y="${ty.toFixed(1)}" width="${tableW.toFixed(1)}" height="${tableH}" fill="none" stroke="${ink}" stroke-width="3"/>`;

  if (graph) {
    const gx = pad.l + tableW + 22;
    const gy = pad.t + (contentH - graphH) / 2;
    const gl = gx + gLeft;
    const base = gy + plotH + 14;
    // ★めもりの 線は ぜんぶ 引くが、**数字は 間引く**（決定178）。
    //   点が ぜんぶ 線に 乗るように きざみを 細かく した ぶん、
    //   数字を 全部 書くと 15pxの 字が 13pxおきに ならんで かさなる。
    //   線は 1.4px なので 細かくても うるさく ない。
    const yEvery = Math.max(1, Math.ceil(19 / (plotH / ticksY)));
    for (let i = 0; i <= ticksY; i++) {
      const y = base - (i / ticksY) * plotH;
      inner += `<line x1="${gl.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(gl + plotW).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${i === 0 ? ink : line}" stroke-width="${i === 0 ? 3 : 1.4}"/>`;
      if (i % yEvery === 0 || i === ticksY) inner += txt(gl - 9, y, yLabels[i], 15, ink, "end");
    }
    // ★よこじくの 数。入れ わすれて いて、グラフから x が 読めなかった
    //   （目で 見つけた）。字が ぶつかる ときは とばす。
    const xEvery = Math.max(1, Math.ceil((tw(String(xt), 15) + 7) / colW));
    for (let i = 1; i <= xt; i++) {
      const x = gl + i * colW;
      inner += `<line x1="${x.toFixed(1)}" y1="${(base - plotH).toFixed(1)}" x2="${x.toFixed(1)}" y2="${base.toFixed(1)}" stroke="${line}" stroke-width="1.4"/>`;
      if (i % xEvery === 0) inner += txt(x, base + 20, String(i), 15);
    }
    inner += `<line x1="${gl.toFixed(1)}" y1="${(base - plotH).toFixed(1)}" x2="${gl.toFixed(1)}" y2="${base.toFixed(1)}" stroke="${ink}" stroke-width="3"/>`;
    const px = (v) => gl + (v / xt) * plotW;
    const py = (v) => base - (Math.max(0, Math.min(topY, v)) / topY) * plotH;
    // 曲線（y = きまった数 ÷ x）。上の はしから 右の はしまで
    const xStart = Math.max(k / topY, xt / 60);
    const pts2 = [];
    for (let i = 0; i <= 60; i++) {
      const x = xStart + ((xt - xStart) * i) / 60;
      if (x <= 0) continue;
      pts2.push(`${i ? "L" : "M"}${px(x).toFixed(1)} ${py(k / x).toFixed(1)}`);
    }
    inner += `<path d="${pts2.join(" ")}" fill="none" stroke="${red}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (const p of pairs) {
      if (p[0] <= 0 || p[0] > xt || p[1] > topY) continue;
      inner += `<circle cx="${px(p[0]).toFixed(1)}" cy="${py(p[1]).toFixed(1)}" r="5.5" fill="${paper}" stroke="${red}" stroke-width="3.2"/>`;
    }
    inner += `<circle cx="${gl.toFixed(1)}" cy="${base.toFixed(1)}" r="4.5" fill="${ink}"/>`;
    inner += txt(gl + plotW + 12, base + 2, "x", 15, ink, "middle");
    inner += txt(gl, base - plotH - 12, "y", 15, ink, "middle");
  }
  return wrap(inner, w, h);
}

/* ═════════════════ 比（hi） ═════════════════ */

/**
 * 比を テープ2本で 見せる。上が a こぶん、下が b こぶん。
 *   { kind:"hi", a:3, b:2 }
 *   { kind:"hi", a:2, b:5, labels:["ジュース","水"] }
 *   { kind:"hi", a:4, b:6, unit:"L" }      … 1こぶんが 1L の しるしを 足す
 *   { kind:"hi", a:3, b:3 }
 * ★区切り線だけ 入れて、こ数は 書かない（数えるのが ねらい）。
 * ★ぜんたいの 量や 比の 値は 書かない。それが 答え。
 * ★unit を 書くと「1こぶん＝1〜」の ものさしだけを 下に 出す
 *   （ぜんたいの 量は 出さない）。
 */
function hi(f) {
  const a = ni(f.a, 1, 12, 3);
  const b = ni(f.b, 1, 12, 2);
  const names = Array.isArray(f.labels) && f.labels.length >= 2
    ? [String(f.labels[0]), String(f.labels[1])]
    : ["ア", "イ"];
  const unit = f.unit ? String(f.unit) : "";
  const cell = Math.max(24, Math.min(46, 400 / Math.max(a, b)));
  const tapeH = 38;
  const gapY = 18;
  const nameSize = 19;
  const nameW = Math.max(...names.map((s) => tw(s, nameSize))) + 12;
  const tapeX = nameW;
  const contentW = tapeX + Math.max(a, b) * cell;
  let contentH = tapeH * 2 + gapY;

  const labels = names.map((s, i) => ({
    x: tapeX - 10,
    y: i * (tapeH + gapY) + tapeH / 2,
    s,
    size: nameSize,
    anchor: "end",
  }));
  const scaleY = contentH + 16;
  if (unit) {
    contentH = scaleY + 6;
    labels.push({ x: tapeX + cell / 2, y: scaleY + 20, s: `1${unit}`, size: 17, anchor: "middle" });
  }
  const pad = padsFrom(labels, contentW, contentH, { l: 10, r: 12, t: 10, b: 10 });
  const w = pad.l + contentW + pad.r;
  const h = pad.t + contentH + pad.b;
  const X = (x) => pad.l + x;
  const Y = (y) => pad.t + y;

  let inner = "";
  [a, b].forEach((cnt, i) => {
    const y = i * (tapeH + gapY);
    inner += `<rect x="${X(tapeX).toFixed(1)}" y="${Y(y).toFixed(1)}" width="${(cnt * cell).toFixed(1)}" height="${tapeH}" fill="${SLOT_FILL[i]}" stroke="${ink}" stroke-width="3"/>`;
    for (let j = 1; j < cnt; j++) {
      const x = tapeX + j * cell;
      inner += `<line x1="${X(x).toFixed(1)}" y1="${Y(y).toFixed(1)}" x2="${X(x).toFixed(1)}" y2="${Y(y + tapeH).toFixed(1)}" stroke="${ink}" stroke-width="1.8"/>`;
    }
  });
  if (unit) {
    inner += `<line x1="${X(tapeX).toFixed(1)}" y1="${Y(tapeH * 2 + gapY).toFixed(1)}" x2="${X(tapeX).toFixed(1)}" y2="${Y(scaleY + 4).toFixed(1)}" stroke="${line}" stroke-width="1.6"/>`;
    inner += `<line x1="${X(tapeX + cell).toFixed(1)}" y1="${Y(tapeH + gapY + tapeH).toFixed(1)}" x2="${X(tapeX + cell).toFixed(1)}" y2="${Y(scaleY + 4).toFixed(1)}" stroke="${line}" stroke-width="1.6"/>`;
    inner += arrowLine(X(tapeX), Y(scaleY), X(tapeX + cell), Y(scaleY), ink, true);
  }
  for (const g of labels) inner += txt(X(g.x), Y(g.y), g.s, g.size, ink, g.anchor);
  return wrap(inner, w, h);
}

export const KINDS9 = { taishou, kakudai, enmen, histogram, dotplot, jukeizu, hanhirei, hi };
