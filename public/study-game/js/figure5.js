// 2年3学期で つかう 絵（テープ図・分数・はこの形・mの ながさ）。figure.js から よばれる。
//
// ★学習指導要領（平成29年告示・第2章第3節 算数・第2学年）で 中身を 確かめた。
//     A(1)ア(カ) 「1/2，1/3など簡単な分数について知ること」      → fraction
//     A(2)イ(ア) 数量の関係に着目し，計算の仕方を考えたり…        → tape（テープ図）
//     B(1)ア(ウ) 「正方形や長方形の面で構成される箱の形をしたもの
//                 について理解し，それらを構成したり分解したりする」→ box
//     C(1)ア(ア) 「長さの単位（ミリメートル（mm），センチメートル
//                 （cm），メートル（m））について知り」            → mlen
//   〔用語・記号〕に 面・辺・頂点 が 入るのも この学年。box で その3つを 見せる。

const ink = "#2B2A28";
const paper = "#FFFDF6";

function wrap(inner, w, h) {
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${inner}</svg>`;
}

function txt(x, y, s, size = 20, color = ink, weight = 700) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif">${s}</text>`;
}

/** ラベルが 数なら その数、そうでなければ null */
function num(label) {
  const n = Number(String(label).replace(/[^0-9]/g, ""));
  return /^[0-9]+$/.test(String(label)) && !Number.isNaN(n) ? n : null;
}

/* ───────────────────────── テープ図 ───────────────────────── */

/**
 * テープ図。たし算・ひき算の ばめんを 1本（または 2本）の テープで 見せる。
 *   1本：{ kind:"tape", parts:[{label:"15"},{label:"8"}], total:"？" }
 *   2本：{ kind:"tape", rows:[
 *            { name:"あか", parts:[{label:"12"}] },
 *            { name:"あお", parts:[{label:"12"},{label:"？"}], total:"？" } ] }
 * ★「ぜんぶで」の かっこは、その total を 書いた 行の 上に 出る。
 *   2本の ときに いちばん上に まとめて 出すと、どの テープの ことか
 *   わからなく なるので、かならず 行に つける。
 * ★数の ラベルは その数の 長さに する（8より 15が 長く 見える）。
 *   数で ない ラベル（？や □）は、となりの 数の 半分くらいの 長さに する。
 */
function tape(f) {
  const rows = Array.isArray(f.rows) && f.rows.length
    ? f.rows
    : [{ name: f.name || "", parts: f.parts || [], total: f.total, totalLabel: f.totalLabel }];
  const hasName = rows.some((r) => r.name);
  // 名まえの 字数で 左の あきを 決める（「おねえさん」でも はみ出さないように）
  const nameLen = Math.max(0, ...rows.map((r) => String(r.name || "").length));
  const nameW = hasName ? nameLen * 20 + 14 : 0;
  const x0 = 12 + nameW;
  const barW = 400;
  const barH = 46;
  const gapY = 22;
  const capH = 42; // 「ぜんぶで ○」の かっこ1つぶんの 高さ

  // ぜんぶの 行で 1あたりの 長さを そろえる。
  // そうしないと、おなじ「12」が 行に よって ちがう 長さに 見えて しまう。
  const sizes = rows.map((r) => {
    const known = (r.parts || []).map((p) => num(p.label));
    const sum = known.reduce((a, b) => a + (b ?? 0), 0);
    const unknownN = known.filter((v) => v === null).length;
    // その行の ぜんぶの 数が わかって いて わからないのが 1つだけ なら、ひき算で 出す
    const totalNum = num(r.total);
    let share;
    if (unknownN === 1 && totalNum != null && totalNum > sum) share = totalNum - sum;
    else share = unknownN ? Math.max(sum * 0.5, 1) / unknownN : 0;
    return { known, share, total: sum + share * unknownN };
  });
  const maxTotal = Math.max(1, ...sizes.map((s) => s.total));
  const per = barW / maxTotal;
  const widths = sizes.map((s) => s.known.map((v) => (v ?? s.share) * per));

  // かっこの ある 行は その ぶんだけ 下へ ずらす
  const tops = [];
  let cy = 16;
  rows.forEach((r) => {
    if (r.total) cy += capH;
    tops.push(cy);
    cy += barH + gapY;
  });
  const w = x0 + barW + 20;
  const h = cy - gapY + 16;
  let inner = "";

  rows.forEach((r, ri) => {
    const y = tops[ri];
    let x = x0;
    const parts = r.parts || [];
    if (r.name) inner += `<text x="${x0 - 10}" y="${y + barH / 2}" font-size="19" fill="${ink}" font-weight="700" text-anchor="end" dominant-baseline="middle" font-family="sans-serif">${r.name}</text>`;
    parts.forEach((p, pi) => {
      const pw = widths[ri][pi];
      const fill = p.fill || (pi % 2 === 0 ? "#7FD4E8" : "#F2B23C");
      inner += `<rect x="${x.toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="${barH}" fill="${num(p.label) === null ? paper : fill}" stroke="${ink}" stroke-width="2.5"/>`;
      inner += txt(x + pw / 2, y + barH / 2, p.label, pw < 44 ? 17 : 21);
      x += pw;
    });
    // この行の 上に 「ぜんぶで ○」の かっこを 出す
    if (r.total) {
      const end = x;
      const by = y - 10;
      inner += `<path d="M${x0} ${by} v-8 H${end.toFixed(1)} v8" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
      inner += txt((x0 + end) / 2, by - 22, `${r.totalLabel || f.totalLabel || "ぜんぶで"} ${r.total}`, 20);
    }
  });
  return wrap(inner, w, h);
}

/* ───────────────────────── 分数 ───────────────────────── */

/** 1つの かたちを parts等分して、filled個 だけ ぬる */
function fracShape(shape, parts, filled, x, y, size, color) {
  let s = "";
  if (shape === "circle") {
    const r = size / 2;
    const cx = x + r;
    const cy = y + r;
    for (let i = 0; i < parts; i++) {
      const a0 = (i / parts) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / parts) * Math.PI * 2 - Math.PI / 2;
      const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)];
      const p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
      const big = (a1 - a0) > Math.PI ? 1 : 0;
      const d = parts === 1
        ? `M${cx} ${cy} m${-r} 0 a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0`
        : `M${cx} ${cy} L${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${r} ${r} 0 ${big} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z`;
      s += `<path d="${d}" fill="${i < filled ? color : paper}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    return s;
  }
  if (shape === "square") {
    // 正方形を たてよこに 分ける（2→たて2つ、4→たてよこ2つずつ）
    const cols = parts === 4 ? 2 : parts === 9 ? 3 : parts;
    const rows = parts === 4 ? 2 : parts === 9 ? 3 : 1;
    const cw = size / cols;
    const ch = size / rows;
    for (let i = 0; i < parts; i++) {
      const cx = x + (i % cols) * cw;
      const cy = y + Math.floor(i / cols) * ch;
      s += `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${i < filled ? color : paper}" stroke="${ink}" stroke-width="2.5"/>`;
    }
    return s;
  }
  // tape（よこに ながい テープ）
  const cw = (size * 1.6) / parts;
  for (let i = 0; i < parts; i++) {
    s += `<rect x="${(x + i * cw).toFixed(1)}" y="${y + size * 0.25}" width="${cw.toFixed(1)}" height="${(size * 0.5).toFixed(1)}" fill="${i < filled ? color : paper}" stroke="${ink}" stroke-width="2.5"/>`;
  }
  return s;
}

/**
 * 分数の 絵。もとの 大きさを おなじに そろえて 見せる。
 *   1つ ：{ kind:"fraction", shape:"circle", parts:4, filled:1 }
 *   くらべ：{ kind:"fraction", items:[{parts:2,filled:1},{parts:4,filled:1}], labels:["あ","い"] }
 * ★A(1)ア(カ)。2年では 1/2・1/3・1/4 くらいまで。
 *   「もとの 大きさが おなじ」ことが 見えないと くらべられないので、
 *   かたちの 外わくの 大きさは ぜったいに そろえる。
 */
function fraction(f) {
  const items = Array.isArray(f.items) && f.items.length
    ? f.items
    : [{ parts: f.parts, filled: f.filled }];
  const shape = f.shape === "square" ? "square" : f.shape === "tape" ? "tape" : "circle";
  const size = 116;
  const slotW = shape === "tape" ? size * 1.6 + 36 : size + 36;
  const labels = f.labels || [];
  const hasLabel = labels.length > 0;
  const w = Math.max(200, items.length * slotW + 20);
  const h = size + 24 + (hasLabel ? 28 : 0);
  const colors = ["#F2B23C", "#7FD4E8", "#5BBF6A", "#E4564B"];
  let inner = "";
  items.forEach((it, i) => {
    const parts = Math.max(1, Math.min(9, it.parts | 0 || 1));
    const filled = Math.max(0, Math.min(parts, it.filled | 0));
    const x = 10 + i * slotW + 18;
    inner += fracShape(shape, parts, filled, x, 12, size, it.color || colors[i % colors.length]);
    if (hasLabel && labels[i]) {
      inner += txt(x + (shape === "tape" ? size * 0.8 : size / 2), size + 26, labels[i], 21);
    }
  });
  return wrap(inner, w, h);
}

/* ───────────────────────── はこの形 ───────────────────────── */

/**
 * はこの形。
 *   見取図  ：{ kind:"box", mode:"mitori", mark:"face"|"edge"|"vertex", cube:true }
 *   展開図  ：{ kind:"box", mode:"tenkai", cube:true }
 *   ひご作り：{ kind:"box", mode:"sticks", a:8, b:5, c:3 }
 * ★B(1)ア(ウ)。〔用語・記号〕の 面・辺・頂点を そのまま 色分けで 見せる。
 */
function boxMitori(f) {
  const w = 300;
  const h = 220;
  const cube = !!f.cube;
  const bw = cube ? 140 : 190;
  const bh = cube ? 140 : 110;
  // ★さいころの 形は おくゆきを 半分（140→70）に して 描く。
  //   ここを はこと 同じ 52に すると、まえの 面だけが 正方形で
  //   よこの 面が 細長い 長方形に 見えて しまい、
  //   「面は ぜんぶ 正方形」という 答えと 絵が 食いちがう。
  const d = cube ? 70 : 52;
  const x = 40;
  const y = 50;
  const faceFill = f.mark === "face" ? "#F2B23C" : "#FFE9C2";
  const sideFill = f.mark === "face" ? "#FFE9C2" : "#F6EBD4";
  let inner = "";
  // 右の面・上の面・前の面
  inner += `<path d="M${x + bw} ${y} l${d} ${-d * 0.55} v${bh} l${-d} ${d * 0.55} Z" fill="${sideFill}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  inner += `<path d="M${x} ${y} l${d} ${-d * 0.55} h${bw} l${-d} ${d * 0.55} Z" fill="${sideFill}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  inner += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${faceFill}" stroke="${ink}" stroke-width="3"/>`;
  // かくれて 見えない へん 3本（点線）。面の あとに 引かないと かくれて しまう。
  // かくれた ちょうてんは 左おくの 下（はこを ななめ上から 見た とき）。
  const hx = x + d;
  const hy = y + bh - d * 0.55;
  inner += `<path d="M${hx} ${hy} L${x} ${y + bh} M${hx} ${hy} L${x + bw + d} ${hy} M${hx} ${hy} L${hx} ${y - d * 0.55}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5" opacity="0.6"/>`;
  if (f.mark === "edge") {
    inner += `<path d="M${x} ${y + bh} h${bw}" stroke="#E4564B" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  }
  if (f.mark === "vertex") {
    const pts = [
      [x, y], [x + bw, y], [x, y + bh], [x + bw, y + bh],
      [x + d, y - d * 0.55], [x + bw + d, y - d * 0.55], [x + bw + d, y - d * 0.55 + bh],
    ];
    for (const p of pts) inner += `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#E4564B" stroke="${ink}" stroke-width="2.5"/>`;
  }
  if (f.label) inner += txt(w / 2, h - 14, f.label, 20);
  return wrap(inner, w, h);
}

function boxTenkai(f) {
  const cube = !!f.cube;
  const a = cube ? 56 : 76; // よこ
  const b = cube ? 56 : 48; // たて
  const c = cube ? 56 : 44; // おくゆき
  const x0 = 16;
  const y0 = 16;
  const w = x0 * 2 + c + a + c + a;
  const h = y0 * 2 + c + b + c + (f.label ? 24 : 0);
  const col = { front: "#FFE9C2", side: "#F6EBD4", top: "#E8F3DA" };
  const r = (x, y, ww, hh, fill) =>
    `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${fill}" stroke="${ink}" stroke-width="2.5"/>`;
  let inner = "";
  // よこ1れつ：よこ面・前・よこ面・うしろ
  inner += r(x0, y0 + c, c, b, col.side);
  inner += r(x0 + c, y0 + c, a, b, col.front);
  inner += r(x0 + c + a, y0 + c, c, b, col.side);
  inner += r(x0 + c + a + c, y0 + c, a, b, col.front);
  // 上と 下
  inner += r(x0 + c, y0, a, c, col.top);
  inner += r(x0 + c, y0 + c + b, a, c, col.top);
  if (f.mark === "face") {
    inner += r(x0 + c, y0 + c, a, b, "#F2B23C");
  }
  if (f.label) inner += txt(w / 2, h - 14, f.label, 19);
  return wrap(inner, w, h);
}

function boxSticks(f) {
  // ひご（辺）と ねんど玉（頂点）で 作った はこ
  const A = Math.max(2, Math.min(12, f.a | 0 || 8));
  const B = Math.max(2, Math.min(12, f.b | 0 || 5));
  const C = Math.max(2, Math.min(12, f.c | 0 || 3));
  const k = 13;
  const bw = A * k;
  const bh = B * k;
  const d = C * k * 0.8;
  const x = 74; // 左に 「12cm」の 字が 入る ぶんだけ あける
  const y = 54 + d * 0.55;
  const w = x + bw + d + 54;
  const h = y + bh + 40;
  const P = (px, py) => [px, py];
  const p = {
    a: P(x, y), b: P(x + bw, y), c: P(x + bw, y + bh), d: P(x, y + bh),
    e: P(x + d, y - d * 0.55), f: P(x + bw + d, y - d * 0.55),
    g: P(x + bw + d, y + bh - d * 0.55), hh: P(x + d, y + bh - d * 0.55),
  };
  const seg = (p1, p2, color) =>
    `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
  const cA = "#E4564B"; // よこの ひご
  const cB = "#3C8FD4"; // たての ひご
  const cC = "#5BBF6A"; // おくゆきの ひご
  let inner = "";
  inner += seg(p.hh, p.g, cA) + seg(p.d, p.hh, cC) + seg(p.hh, p.e, cB);
  inner += seg(p.a, p.b, cA) + seg(p.e, p.f, cA) + seg(p.d, p.c, cA);
  inner += seg(p.a, p.d, cB) + seg(p.b, p.c, cB) + seg(p.f, p.g, cB);
  inner += seg(p.a, p.e, cC) + seg(p.b, p.f, cC) + seg(p.c, p.g, cC);
  for (const key of Object.keys(p)) {
    inner += `<circle cx="${p[key][0].toFixed(1)}" cy="${p[key][1].toFixed(1)}" r="9" fill="#C9A227" stroke="${ink}" stroke-width="2.5"/>`;
  }
  inner += txt(x + bw / 2, y + bh + 24, `${A}cm`, 19, cA);
  inner += `<text x="${x - 12}" y="${y + bh / 2}" font-size="19" fill="${cB}" font-weight="700" text-anchor="end" dominant-baseline="middle" font-family="sans-serif">${B}cm</text>`;
  // おくゆきは 右おくの ちょうてんの すぐ上に そえる。
  // ★ひごの まんなかに 置くと、おくゆきが 短い とき（3cmなど）
  //   右おくの ねんど玉に 数字が 重なって 読めなく なる。
  //   p.f の 高さは いつも 54（y = 54 + d*0.55 なので）。
  inner += `<text x="${(p.f[0] - 4).toFixed(1)}" y="${(p.f[1] - 20).toFixed(1)}" font-size="19" fill="${cC}" font-weight="700" text-anchor="end" dominant-baseline="middle" font-family="sans-serif">${C}cm</text>`;
  return wrap(inner, w, h);
}

function box(f) {
  if (f.mode === "tenkai") return boxTenkai(f);
  if (f.mode === "sticks") return boxSticks(f);
  return boxMitori(f);
}

/* ───────────────────────── m の ながさ ───────────────────────── */

/**
 * ながい ものの ながさ（m）。1mの ものさしを 下に おいて、
 * くらべる ものを その上に 出す。
 *   { kind:"mlen", cm:150, name:"つくえ" }
 *   { kind:"mlen", items:[{cm:120,name:"あ"},{cm:95,name:"い"}] }
 * ★C(1)ア(ア)(イ)。100cm＝1m が 目で わかるように、
 *   1mの ところに ふとい 線を 入れる。
 */
function mlen(f) {
  const items = Array.isArray(f.items) && f.items.length
    ? f.items
    : [{ cm: f.cm, name: f.name || "" }];
  const maxCm = Math.max(100, ...items.map((it) => Math.max(0, it.cm | 0)));
  const scaleW = 420;
  const px = (cm) => (cm / maxCm) * scaleW;
  const x0 = 98; // 左に 名まえ（4文字まで）が 入る ぶん
  const barH = 30;
  const gapY = 16;
  const w = x0 + scaleW + 76; // 右に「205cm」が 入る ぶん
  const h = 40 + items.length * (barH + gapY) + 56;
  let inner = "";

  items.forEach((it, i) => {
    const cm = Math.max(0, it.cm | 0);
    const y = 34 + i * (barH + gapY);
    inner += `<rect x="${x0}" y="${y}" width="${px(cm).toFixed(1)}" height="${barH}" rx="5" fill="${["#7FD4E8", "#F2B23C", "#5BBF6A"][i % 3]}" stroke="${ink}" stroke-width="2.5"/>`;
    if (it.name) {
      inner += `<text x="${x0 - 10}" y="${y + barH / 2}" font-size="19" fill="${ink}" font-weight="700" text-anchor="end" dominant-baseline="middle" font-family="sans-serif">${it.name}</text>`;
    }
    if (it.show !== false) {
      inner += `<text x="${x0 + px(cm) + 8}" y="${y + barH / 2}" font-size="18" fill="${ink}" font-weight="700" text-anchor="start" dominant-baseline="middle" font-family="sans-serif">${it.label != null ? it.label : `${cm}cm`}</text>`;
    }
  });

  // 下に 1mの ものさし（10cmごとに めもり、100cmで ふとい 線）
  const ry = 34 + items.length * (barH + gapY) + 8;
  inner += `<rect x="${x0}" y="${ry}" width="${scaleW}" height="26" fill="${paper}" stroke="${ink}" stroke-width="2.5"/>`;
  for (let cm = 0; cm <= maxCm; cm += 10) {
    const X = x0 + px(cm);
    const big = cm % 100 === 0;
    inner += `<line x1="${X.toFixed(1)}" y1="${ry}" x2="${X.toFixed(1)}" y2="${(ry + (big ? 26 : 13)).toFixed(1)}" stroke="${ink}" stroke-width="${big ? 3.5 : 1.8}"/>`;
    if (big) inner += txt(X, ry + 42, `${cm / 100}m`, 18);
  }
  inner += `<line x1="${x0}" y1="${ry}" x2="${x0}" y2="${ry + 26}" stroke="${ink}" stroke-width="3.5"/>`;
  inner += `<text x="${x0 - 10}" y="${ry + 13}" font-size="17" fill="${ink}" font-weight="700" text-anchor="end" dominant-baseline="middle" font-family="sans-serif">ものさし</text>`;
  return wrap(inner, w, h + 6);
}

export const KINDS5 = { tape, fraction, box, mlen };
