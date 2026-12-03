// 4年で つかう 絵（分どき・面積・折れ線グラフ・四角形と すい直/平行・ものの位置）。
// figure.js から よばれる。
//
// ★学習指導要領（平成29年告示・第2章第3節 算数・第4学年）で 中身を 確かめた。
//     B(5)ア(ア)(イ)「角の大きさを回転の大きさとして捉える」「角の大きさの単位
//                   （度（°））について知り，角の大きさを測定する」   → protractor
//     B(4)ア(ア)(イ)「面積の単位（cm²，m²，km²）」「正方形及び長方形の
//                   面積の計算による求め方」                         → area4
//     C(1)ア(ア)「変化の様子を表や式，**折れ線グラフ**を用いて表したり，
//                   変化の特徴を読み取ったりする」                   → linegraph
//     B(1)ア(ア)(イ)「直線の**平行や垂直**の関係」「**平行四辺形，ひし形，台形**」 → quad4
//     B(3)ア(ア)「ものの位置の表し方について理解する」               → grid4
//
// ★わくから はみ出さない／字が かさならない ことを かならず 機械で 見る
//   （決定103・134）。

const ink = "#2B2A28";
const line = "#D9CDB6";
const paper = "#FFFDF6";

function wrap(inner, w, h) {
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${inner}</svg>`;
}
function txt(x, y, s, size = 20, color = ink, anchor = "middle") {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="700" text-anchor="${anchor}" dominant-baseline="middle" font-family="sans-serif">${s}</text>`;
}

/* ─────────────── 分どきと 角 ─────────────── */

/**
 * 分どきに あてた 角。
 *   { kind:"protractor", deg:60 }            … 分どきつき
 *   { kind:"protractor", deg:120, bare:true } … 角だけ（分どきなし）
 * ★B(5)。**角の 大きさは へんの 長さに 関係ない**ことが いちばんの つまずき。
 *   へんの 長さを かえられる ように して、同じ 角でも 見た目が ちがう ことを 見せる。
 */
function protractor(f) {
  const deg = Math.max(0, Math.min(180, f.deg | 0));
  const R = 118;
  const pad = 22;
  const w = (R + pad) * 2;
  const h = R + pad * 2 + 34;
  const cx = w / 2;
  const cy = R + pad;
  const L = Math.max(60, Math.min(R + 10, f.len | 0 || R - 4));
  const rad = (d) => (-d * Math.PI) / 180;
  let inner = "";
  if (!f.bare) {
    inner += `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="#E8F3F7" stroke="${ink}" stroke-width="3"/>`;
    for (let d = 0; d <= 180; d += 10) {
      const big = d % 30 === 0;
      const r1 = R - (big ? 20 : 11);
      inner += `<line x1="${(cx + r1 * Math.cos(rad(d))).toFixed(1)}" y1="${(cy + r1 * Math.sin(rad(d))).toFixed(1)}" x2="${(cx + (R - 3) * Math.cos(rad(d))).toFixed(1)}" y2="${(cy + (R - 3) * Math.sin(rad(d))).toFixed(1)}" stroke="${ink}" stroke-width="${big ? 2.6 : 1.4}"/>`;
      if (big) {
        const r2 = R - 36;
        inner += txt(cx + r2 * Math.cos(rad(d)), cy + r2 * Math.sin(rad(d)), String(d), 14);
      }
    }
  }
  // 2本の へん（1本は よこ）
  inner += `<line x1="${cx}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
  inner += `<line x1="${cx}" y1="${cy}" x2="${(cx + L * Math.cos(rad(deg))).toFixed(1)}" y2="${(cy + L * Math.sin(rad(deg))).toFixed(1)}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
  // 角の 弧
  const ar = 34;
  inner += `<path d="M${cx + ar} ${cy} A${ar} ${ar} 0 ${deg > 180 ? 1 : 0} 0 ${(cx + ar * Math.cos(rad(deg))).toFixed(1)} ${(cy + ar * Math.sin(rad(deg))).toFixed(1)}" fill="none" stroke="#E4564B" stroke-width="3.5"/>`;
  if (f.label) {
    // 分どきの 数字は 半径 R-36 に ある。そこまで 行かない ように 内がわへ
    const mr = 44;
    inner += txt(cx + mr * Math.cos(rad(deg / 2)), cy + mr * Math.sin(rad(deg / 2)), f.label, 20, "#E4564B");
  }
  inner += `<circle cx="${cx}" cy="${cy}" r="5" fill="${ink}"/>`;
  return wrap(inner, w, h);
}

/* ─────────────── 面積 ─────────────── */

/**
 * 方がんの 上の 長方形・正方形。1ますが 1cm²。
 *   { kind:"area4", w:5, h:3 }                 … 5cm × 3cm
 *   { kind:"area4", w:6, h:4, hole:{w:2,h:2} } … かどを 切った 形
 *   { kind:"area4", w:4, h:4, nogrid:true }    … ますめを 見せない（たてよこの 字だけ）
 * ★B(4)。**ますを 数えても 出せる／かけ算でも 出せる**ことを 見せる。
 */
function area4(f) {
  const cols = Math.max(1, Math.min(12, f.w | 0 || 4));
  const rows = Math.max(1, Math.min(10, f.h | 0 || 3));
  const cell = 32;
  // 左の 字（「10cm」など）の はばから あきを 決める。
  // 58に 決めうちして いたので、4文字に なると 左へ はみ出して いた。
  const unitTxt = f.unit || "cm";
  const pad = Math.max(46, (String(rows).length + unitTxt.length) * 11 + 24);
  const w = pad + cols * cell + 30;
  const h = pad + rows * cell + 44;
  const x0 = pad;
  const y0 = 22;
  const hole = f.hole && { w: Math.max(1, Math.min(cols - 1, f.hole.w | 0)), h: Math.max(1, Math.min(rows - 1, f.hole.h | 0)) };
  let inner = "";
  const inHole = (c, r) => hole && c >= cols - hole.w && r < hole.h;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (inHole(c, r)) continue;
      inner += `<rect x="${x0 + c * cell}" y="${y0 + r * cell}" width="${cell}" height="${cell}" fill="#CDE7F2" stroke="${f.nogrid ? "none" : line}" stroke-width="1.4"/>`;
    }
  }
  // そとわく
  if (hole) {
    const W = cols * cell;
    const H = rows * cell;
    const hw = hole.w * cell;
    const hh = hole.h * cell;
    inner += `<path d="M${x0} ${y0} h${W - hw} v${hh} h${hw} v${H - hh} h${-W} Z" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  } else {
    inner += `<rect x="${x0}" y="${y0}" width="${cols * cell}" height="${rows * cell}" fill="none" stroke="${ink}" stroke-width="3.5"/>`;
  }
  inner += txt(x0 + (cols * cell) / 2, y0 + rows * cell + 24, `${cols}${unitTxt}`, 19);
  inner += txt(x0 - 10, y0 + (rows * cell) / 2, `${rows}${unitTxt}`, 19, ink, "end");
  return wrap(inner, w, h);
}

/* ─────────────── 折れ線グラフ ─────────────── */

/**
 * 折れ線グラフ。
 *   { kind:"linegraph", title:"気おん", unitY:"度", unitX:"月",
 *     step:5, points:[{x:"4",y:15},{x:"5",y:20},…] }
 * ★C(1)ア(ア)・D(1)ア(イ)。**かたむきで 変わり方を 読む**のが ねらいなので、
 *   点と 点を かならず 直線で つなぎ、点も はっきり 出す。
 */
function linegraph(f) {
  const pts = (f.points || []).slice(0, 8);
  const step = Math.max(1, f.step | 0 || 1);
  const maxV = Math.max(step, ...pts.map((p) => Math.max(0, p.y | 0)));
  const ticks = Math.ceil(maxV / step);
  const top = Math.max(1, ticks) * step;
  const plotH = 220;
  const colW = 56;
  const unitYLen = String(f.unitY || "").length;
  const left = Math.max(52, unitYLen * 16 + 26);
  const w = left + Math.max(1, pts.length) * colW + 34;
  const h = plotH + 104;
  const base = plotH + 34;
  let inner = "";
  if (f.title) inner += txt(w / 2, 18, f.title, 20);
  for (let i = 0; i <= ticks; i++) {
    const v = i * step;
    const y = base - (v / top) * plotH;
    inner += `<line x1="${left}" y1="${y.toFixed(1)}" x2="${w - 16}" y2="${y.toFixed(1)}" stroke="${line}" stroke-width="${i === 0 ? 3 : 1.4}"/>`;
    inner += txt(left - 10, y, String(v), 16, ink, "end");
  }
  inner += `<line x1="${left}" y1="${base - plotH}" x2="${left}" y2="${base}" stroke="${ink}" stroke-width="3"/>`;
  const px = (i) => left + 28 + i * colW;
  const py = (v) => base - (Math.max(0, v | 0) / top) * plotH;
  let d = "";
  pts.forEach((p, i) => {
    d += `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(p.y).toFixed(1)}`;
    inner += txt(px(i), base + 22, String(p.x ?? ""), 17);
  });
  if (pts.length > 1) inner += `<path d="${d}" fill="none" stroke="#E4564B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  pts.forEach((p, i) => {
    inner += `<circle cx="${px(i).toFixed(1)}" cy="${py(p.y).toFixed(1)}" r="6" fill="${paper}" stroke="#E4564B" stroke-width="3.5"/>`;
  });
  // たんいは じくの そとに（字が かさならない ように。決定134）
  inner += txt(left - 10, base + 22, f.unitY || "", 16, ink, "end");
  inner += txt(w - 16, base + 46, f.unitX || "", 16, ink, "end");
  return wrap(inner, w, h);
}

/* ─────────────── 四角形・すい直と 平行 ─────────────── */

const QUADS = {
  heikou: { d: "M26 76 L58 18 H126 L94 76 Z", name: "平行四辺形" },
  hishi: { d: "M70 12 L122 48 L70 84 L18 48 Z", name: "ひし形" },
  daikei: { d: "M28 78 L52 16 H108 L132 78 Z", name: "台形" },
  chouhou: { d: "M20 20 H126 V76 H20 Z", name: "長方形" },
  seihou: { d: "M34 14 H110 V90 H34 Z", name: "正方形" },
  futsuu: { d: "M20 28 L120 14 L132 80 L34 70 Z", name: "ただの 四角形" },
};

/**
 * 四角形。すい直と 平行の しるしつき。
 *   { kind:"quad4", type:"heikou" }
 *   { kind:"quad4", items:["heikou","daikei","hishi"], mark:1 }
 *   { kind:"quad4", type:"chouhou", show:"suichoku" } … 直角の しるし
 *   { kind:"quad4", type:"heikou", show:"heikou" }    … 平行の 矢じるし
 * ★B(1)ア(ア)(イ)。**色は ならんだ ばしょで 決める。形で 決めない**（決定131）。
 */
const QUAD_FILL = ["#7FD4E8", "#F2B23C", "#5BBF6A", "#A8A0E8"];

function quadOne(type, x, y, slot, show) {
  const q = QUADS[type] || QUADS.futsuu;
  let s = `<path d="${q.d}" fill="${QUAD_FILL[slot % QUAD_FILL.length]}" stroke="${ink}" stroke-width="3" stroke-linejoin="round" transform="translate(${x} ${y})"/>`;
  if (show === "suichoku" && (type === "chouhou" || type === "seihou")) {
    const bx = type === "seihou" ? 34 : 20;
    s += `<path d="M${bx + 4} 34 h14 v-14" fill="none" stroke="#E4564B" stroke-width="3" transform="translate(${x} ${y})"/>`;
  }
  if (show === "heikou") {
    // むかいあう へんに 同じ 矢じるし
    s += `<path d="M56 24 l10 0 M60 20 l6 4 -6 4" fill="none" stroke="#E4564B" stroke-width="3" stroke-linejoin="round" transform="translate(${x} ${y})"/>`;
    s += `<path d="M56 70 l10 0 M60 66 l6 4 -6 4" fill="none" stroke="#E4564B" stroke-width="3" stroke-linejoin="round" transform="translate(${x} ${y})"/>`;
  }
  return s;
}

function quad4(f) {
  const items = Array.isArray(f.items) && f.items.length ? f.items.slice(0, 3) : [f.type || "heikou"];
  const slot = 160;
  const w = Math.max(220, items.length * slot + 20);
  const h = 118;
  let inner = "";
  items.forEach((t, i) => {
    const x = 10 + i * slot;
    if (i === f.mark) {
      inner += `<rect x="${x - 2}" y="4" width="${slot - 12}" height="${h - 12}" rx="12" fill="#FFF0C9" stroke="#E4564B" stroke-width="4"/>`;
    }
    inner += quadOne(t, x, 10, i, f.show);
  });
  return wrap(inner, w, h);
}

/* ─────────────── ものの 位置 ─────────────── */

/**
 * ものの 位置（よこ○・たて○）。
 *   { kind:"grid4", cols:6, rows:5, marks:[{x:3,y:2,label:"あ"}] }
 * ★B(3)ア(ア)。**2つの 数で 1つの 場しょが 決まる**ことが ねらい。
 */
function grid4(f) {
  const cols = Math.max(2, Math.min(10, f.cols | 0 || 6));
  const rows = Math.max(2, Math.min(8, f.rows | 0 || 5));
  const cell = 36;
  const pad = 40;
  const w = pad + cols * cell + 26;
  const h = pad + rows * cell + 30;
  const x0 = pad;
  const y0 = 22;
  let inner = "";
  for (let r = 0; r <= rows; r++) {
    inner += `<line x1="${x0}" y1="${y0 + r * cell}" x2="${x0 + cols * cell}" y2="${y0 + r * cell}" stroke="${line}" stroke-width="1.6"/>`;
  }
  for (let c = 0; c <= cols; c++) {
    inner += `<line x1="${x0 + c * cell}" y1="${y0}" x2="${x0 + c * cell}" y2="${y0 + rows * cell}" stroke="${line}" stroke-width="1.6"/>`;
  }
  for (let c = 0; c <= cols; c++) inner += txt(x0 + c * cell, y0 + rows * cell + 18, String(c), 15);
  for (let r = 0; r <= rows; r++) inner += txt(x0 - 16, y0 + (rows - r) * cell, String(r), 15);
  for (const m of f.marks || []) {
    const cx = x0 + Math.max(0, Math.min(cols, m.x | 0)) * cell;
    const cy = y0 + (rows - Math.max(0, Math.min(rows, m.y | 0))) * cell;
    inner += `<circle cx="${cx}" cy="${cy}" r="11" fill="#F2B23C" stroke="${ink}" stroke-width="3"/>`;
    // 字は 点の **右うえ**に（まうえに 出すと じくの 数字と かさなる）。
    // ただし はしの 点では わくから 出て しまうので、内がわへ 回す。
    if (m.label) {
      const gx = Math.max(0, Math.min(cols, m.x | 0));
      const gy = Math.max(0, Math.min(rows, m.y | 0));
      const lx = cx + (gx === cols ? -19 : 19);
      const ly = cy + (gy === rows ? 19 : -19);
      inner += txt(lx, ly, m.label, 18, "#E4564B");
    }
  }
  return wrap(inner, w, h);
}

export const KINDS7 = { protractor, area4, linegraph, quad4, grid4 };
