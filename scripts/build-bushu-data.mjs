// 部首マスターの「形のデータ」と「学年のデータ」を作り直すスクリプト。
//   node scripts/build-bushu-data.mjs <KanjiVG の kanji フォルダ>
// 入力: public/tools/bushu-master/bushu-data.js（部首のデータ）
//       public/tools/kanji-test-maker.html（学年別の漢字。書きかえない）
//       KanjiVG の SVG（CC BY-SA 3.0。https://kanjivg.tagaini.net/）
// 出力: public/tools/bushu-master/kanji-strokes.js / kanji-grade.js
// 部首の判定に KanjiVG の部首属性は使わない。bushu-data.js の所属を正とし、
// KanjiVG は「どの画が部首か」を探すためだけに使う。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const kvgDir = process.argv[2];
if (!kvgDir) { console.error('KanjiVG の kanji フォルダを指定してください（2つ目に、全部の字が入ったフォルダを足すと「漢字を作るパズル」のはずれ札の安全チェックができます）'); process.exit(1); }
const kvgAllDir = process.argv[3] || kvgDir;
const dir = 'public/tools/bushu-master';

// ---- 学年別の漢字（漢字テスト作成から読む） ----
function loadGradeKanji() {
  const t = fs.readFileSync('public/tools/kanji-test-maker.html', 'utf8');
  const s = t.indexOf('const GRADE_KANJI = [');
  let i = t.indexOf('[', s), d = 0, j = i, inS = false, q = '';
  for (; j < t.length; j++) {
    const c = t[j];
    if (inS) { if (c === '\\') { j++; continue; } if (c === q) inS = false; continue; }
    if (c === '"' || c === "'" || c === '`') { inS = true; q = c; continue; }
    if (c === '[') d++;
    if (c === ']') { d--; if (d === 0) break; }
  }
  return vm.runInNewContext('(' + t.slice(i, j + 1) + ')');
}
const GK = loadGradeKanji();
const grade = {};
for (const g of GK) for (const r of g.kanji) grade[r[0]] = [g.grade, r[1], r[2]];
if (Object.keys(grade).length !== 1026) throw new Error('学年別の漢字が1026字ではありません: ' + Object.keys(grade).length);

// ---- 部首のデータ ----
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'bushu-data.js'), 'utf8'), ctx);
const BUSHU = ctx.window.BUSHU_DATA;

// 部首ごとの、KanjiVG での部品の字（element / original）
const FORMS = {
  ninben: ['亻', '人'], sanzui: ['氵', '水'], tehen: ['扌', '手'], kihen: ['木'], gonben: ['言', '訁'],
  itohen: ['糸'], hihen: ['日'], tsuchihen: ['土'], onnahen: ['女'], gyouninben: ['彳'],
  kozatohen: ['阝', '阜'], kanehen: ['金', '釒'], nogihen: ['禾'], oogai: ['頁'], rittou: ['刂', '刀'],
  oozato: ['阝', '邑'], nobun: ['攵', '攴'], kusakanmuri: ['艹', '艸'], ukanmuri: ['宀'],
  takekanmuri: ['竹', '⺮'], amekanmuri: ['雨', '⻗'], kokoro: ['心'], renga: ['灬', '火'], kai: ['貝'],
  madare: ['广'], shikabane: ['尸'], yamaidare: ['疒'], shinnyou: ['辶', '辵', '⻌'], ennyou: ['廴'],
  kunigamae: ['囗', '口'], mongamae: ['門'], gyougamae: ['行'],
};
// 「ほかの部首の形もふくむ字」を探すときに見る形（その部首らしい形だけ）
const FLAG = {
  ninben: ['亻'], sanzui: ['氵'], tehen: ['扌'], kihen: ['木'], gonben: ['言', '訁'], itohen: ['糸'],
  hihen: ['日'], tsuchihen: ['土'], onnahen: ['女'], gyouninben: ['彳'], kozatohen: ['阝'], kanehen: ['金', '釒'],
  nogihen: ['禾'], oogai: ['頁'], rittou: ['刂'], oozato: ['阝'], nobun: ['攵', '攴'], kusakanmuri: ['艹'],
  ukanmuri: ['宀'], takekanmuri: ['竹', '⺮'], amekanmuri: ['雨', '⻗'], kokoro: ['心'], renga: ['灬'],
  kai: ['貝'], madare: ['广'], shikabane: ['尸'], yamaidare: ['疒'], shinnyou: ['辶', '⻌'], ennyou: ['廴'],
  kunigamae: ['囗'], mongamae: ['門'], gyougamae: ['行'],
};

// ---- KanjiVG の読み取り ----
function parseKvg(ch, dirOf = kvgDir) {
  const hex = ch.codePointAt(0).toString(16).padStart(5, '0');
  const f = path.join(dirOf, hex + '.svg');
  if (!fs.existsSync(f)) return null;
  const t = fs.readFileSync(f, 'utf8');
  const a = t.indexOf('<g id="kvg:StrokePaths'), b = t.indexOf('<g id="kvg:StrokeNumbers');
  const body = t.slice(a, b);
  const re = /<g\b([^>]*)>|<\/g>|<path\b([^>]*)\/>/g;
  const strokes = [], types = [], groups = [], stack = [];
  let m;
  const attr = (s, n) => { const r = new RegExp(n + '="([^"]*)"').exec(s); return r ? r[1] : ''; };
  while ((m = re.exec(body))) {
    if (m[0] === '</g>') { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const g = { element: attr(m[1], 'kvg:element'), original: attr(m[1], 'kvg:original'), position: attr(m[1], 'kvg:position'), part: attr(m[1], 'kvg:part'), strokes: [], depth: stack.length };
      groups.push(g); stack.push(g); continue;
    }
    const d = attr(m[2], ' d');
    const idx = strokes.length; strokes.push(d); types.push(attr(m[2], 'kvg:type').replace(/[a-z]+$/, ''));
    for (const g of stack) g.strokes.push(idx);
  }
  return { strokes, types, groups };
}
// パスのおおよその外わく（制御点もふくめた近似）
function bbox(d) {
  const toks = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let x = 0, y = 0, cmd = '', i = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const put = (px, py) => { x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); };
  const N = { M: 2, L: 2, C: 6, S: 4, Q: 4, T: 2, H: 1, V: 1, Z: 0, A: 7 };
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) { cmd = toks[i++]; if (cmd === 'z' || cmd === 'Z') continue; }
    const up = cmd.toUpperCase(), rel = cmd !== up, n = N[up];
    const v = toks.slice(i, i + n).map(Number); i += n;
    if (up === 'H') { x = rel ? x + v[0] : v[0]; put(x, y); continue; }
    if (up === 'V') { y = rel ? y + v[0] : v[0]; put(x, y); continue; }
    for (let k = 0; k + 1 < v.length; k += 2) put(rel ? x + v[k] : v[k], rel ? y + v[k + 1] : v[k + 1]);
    const ex = v[n - 2], ey = v[n - 1];
    x = rel ? x + ex : ex; y = rel ? y + ey : ey; put(x, y);
    if (up === 'M') cmd = rel ? 'l' : 'L';
  }
  return [x0, y0, x1, y1];
}
function union(boxes) { return [Math.min(...boxes.map(b => b[0])), Math.min(...boxes.map(b => b[1])), Math.max(...boxes.map(b => b[2])), Math.max(...boxes.map(b => b[3]))]; }

// 場所らしさの点数（大きいほどその場所らしい）
function posScore(pos, bb, restBB) {
  const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, w = bb[2] - bb[0], h = bb[3] - bb[1];
  const rcx = restBB ? (restBB[0] + restBB[2]) / 2 : 54.5, rcy = restBB ? (restBB[1] + restBB[3]) / 2 : 54.5;
  switch (pos) {
    case 'hen': return rcx - cx;
    case 'tsukuri': return cx - rcx;
    case 'kanmuri': return rcy - cy;
    case 'ashi': return cy - rcy;
    case 'tare': return (rcx - bb[0]) + (rcy - bb[1]);      // 左上からおおう
    case 'nyou': return (rcx - bb[0]) + (bb[3] - rcy);      // 左下からささえる
    case 'kamae': return w + h - 100;                        // 大きくかこむ
  }
  return 0;
}

const out = {};          // 漢字 → { p:[パス], r:[部首の画の番号], b:部首id, x:[ほかにふくむ部首id] }
const problems = [];
// 座標を小数第1位に丸める。数字どうしがくっつかないよう、命令と数字に分けてから「,」でつなぎ直す
const r1 = s => {
  const toks = s.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let o = "", prevNum = false;
  for (const k of toks) {
    if (/[a-zA-Z]/.test(k)) { o += k; prevNum = false; continue; }
    let v = Math.round(parseFloat(k) * 10) / 10; if (Object.is(v, -0)) v = 0;
    o += (prevNum ? "," : "") + String(v); prevNum = true;
  }
  return o;
};
// 形データの部品情報では拾えない「ほかの部首に見える形」を手で足す（チェック担当の指摘）
const EXTRA_X = { 捨: ["tsuchihen"], 借: ["kusakanmuri"], 散: ["kusakanmuri"], 横: ["kusakanmuri"], 供: ["kusakanmuri"], 港: ["kusakanmuri"], 選: ["kusakanmuri"] };

for (const B of BUSHU) {
  const members = Object.values(B.kanji).join('');
  for (const ch of members) {
    if (!grade[ch]) { problems.push(`${B.name} ${ch}: 1026字にない`); continue; }
    if (out[ch]) { problems.push(`${ch}: 2つの部首に入っている（${out[ch].b} と ${B.id}）`); continue; }
    const k = parseKvg(ch);
    if (!k) { problems.push(`${B.name} ${ch}: 形のデータがない`); continue; }
    const boxes = k.strokes.map(bbox);
    const forms = FORMS[B.id];
    // 候補：部品の字が合うグループ。part があるものは同じ字の part をまとめる
    const cands = [];
    const seen = new Set();
    k.groups.forEach((g) => {
      if (!(forms.includes(g.element) || forms.includes(g.original))) return;
      if (g.strokes.length === k.strokes.length) return; // 字ぜんたい
      let st = g.strokes;
      if (g.part) {
        const key = g.element + '|' + g.depth;
        if (seen.has(key)) return; seen.add(key);
        st = [...new Set(k.groups.filter(h => h.part && h.element === g.element).flatMap(h => h.strokes))].sort((a, b) => a - b);
      }
      cands.push(st);
    });
    if (!cands.length) { problems.push(`${B.name} ${ch}: 部首の部品が見つからない`); out[ch] = { p: k.strokes.map(r1), r: [], b: B.id, x: [] }; continue; }
    let best = null, bestS = -1e9;
    for (const st of cands) {
      const rest = boxes.filter((_, i) => !st.includes(i));
      const sc = posScore(B.pos, union(st.map(i => boxes[i])), rest.length ? union(rest) : null);
      if (sc > bestS) { bestS = sc; best = st; }
    }
    if (bestS < 8) problems.push(`${B.name} ${ch}: 場所があやしい（点数 ${bestS.toFixed(1)}）`);
    // ほかの部首の形もふくむか
    const x = [];
    for (const O of BUSHU) {
      if (O.id === B.id) continue;
      if (B.id === 'kozatohen' && O.id === 'oozato') continue;
      if (B.id === 'oozato' && O.id === 'kozatohen') continue;
      const hit = k.groups.some(g => FLAG[O.id].includes(g.element) && g.strokes.some(i => !best.includes(i)) && g.strokes.length < k.strokes.length);
      if (hit && !(O.id === 'oozato' && x.includes('kozatohen'))) x.push(O.id);
    }
    // 行（ぎょうがまえ）の中の彳は、同じ部首の一部なので数えない
    const xx = x.filter(id => !(B.id === 'gyougamae' && id === 'gyouninben'));
    for (const e of EXTRA_X[ch] || []) if (!xx.includes(e) && e !== B.id) xx.push(e);
    out[ch] = { p: k.strokes.map(r1), r: best, b: B.id, x: xx };
  }
}

// ---- 「漢字を作るパズル」用：出してよい字と、はずれ札にしてはいけない部首 ----
// 出してよい字：ほかの部首の形をふくまない／部首を外した残りが3画以上／部首が「字のすぐ下の部品」ひとつ分にぴったり当たる。
// はずれにしてはいけない部首（a）：「残りの部分が同じで、部首だけちがう」本物の漢字（持→時・詩、板→阪・坂 など）が
// KanjiVG（kvgAllDir の中の、一般的な漢字すべて）にあるときの、その部首。a があるのは、出してよい字だけ。
// 見つけ方は、ゆるく、3通りを全部足す（余分に避けるのは安全側なので、かまわない）：
//  (1) 残りの部品の名前の並びが、まったく同じ
//  (2) 相手の字の中に、残りの部品の名前がぜんぶ入っていて、部首の形があり、画数が「残りの画数＋部首の画数」に等しい
//  (3) 相手の字から部首の画をのぞいた残りの「画の種類（㇐㇑㇒…）の並び」が、こちらの残りと同じ（部品の分け方がちがっても拾える）
//  (4) (3) とほぼ同じ（画の種類が1つだけ多い・少ない。字体によって部品の画が1画ちがう字を拾う。残りが4画以上のときだけ）
// 部首の形は、KanjiVG の書き方のゆれ（element と original、⻖⻏ や 艸 など）をふくめて、下の PZF に書く。
// 機械で拾えない分は MANUAL_A（手書き）に足す。
const PZF = {
  ninben: ['亻'], sanzui: ['氵', '氺'], tehen: ['扌'], kihen: ['木'], gonben: ['言', '訁'], itohen: ['糸', '糹'], hihen: ['日'],
  tsuchihen: ['土'], onnahen: ['女'], gyouninben: ['彳'], kozatohen: ['阝', '⻖', '阜'], kanehen: ['金', '釒'], nogihen: ['禾'],
  oogai: ['頁'], rittou: ['刂'], oozato: ['阝', '⻏', '邑'], nobun: ['攵', '攴'], kusakanmuri: ['艹', '艸'], ukanmuri: ['宀'],
  takekanmuri: ['竹', '⺮'], amekanmuri: ['雨', '⻗'], kokoro: ['心', '忄', '⺗'], renga: ['灬'], kai: ['貝'], madare: ['广'],
  shikabane: ['尸'], yamaidare: ['疒'], shinnyou: ['辶', '⻌', '辵'], ennyou: ['廴'], kunigamae: ['囗'], mongamae: ['門'], gyougamae: ['行'],
};
// 手書きの足し（見直しで見つけた分）：字 → 避ける部首の id
const MANUAL_A = {
  // 見直しで見つけた分。KanjiVG にない字（人名用・少しめずらしい字）で、残りの部分＋この部首が本物の漢字になるもの
  何: ['tsuchihen', 'yamaidare'], 河: ['tsuchihen', 'yamaidare'],   // 坷 疴
  作: ['shinnyou'], 他: ['kihen', 'shinnyou', 'itohen', 'gonben'], 池: ['kihen', 'shinnyou', 'itohen', 'gonben'],   // 迮 杝 迤 紽 詑
  代: ['kihen', 'kokoro'], 波: ['kusakanmuri', 'kihen'], 減: ['gonben', 'kihen'], 洗: ['gonben', 'ninben'], 痛: ['tehen'], 通: ['tehen', 'tsuchihen'], 完: ['sanzui'],   // 杙 忒 菠 柀 諴 椷 詵 侁
  拾: ['oozato', 'gonben'], 批: ['kusakanmuri', 'yamaidare'], 松: ['kanehen'], 検: ['kokoro'],   // 郃 詥 芘 疪 鈆 憸
};
const REV = {};   // 部首の形の字 → 部首id
for (const [id, fs2] of Object.entries(PZF)) for (const f of fs2) (REV[f] = REV[f] || []).push(id);
function topChildren(k) {
  const rootIdx = k.groups.findIndex(g => g.element);
  if (rootIdx < 0) return [];
  const rd = k.groups[rootIdx].depth;
  return k.groups.filter(g => g.depth === rd + 1);
}
const restKeyOf = (kids, skip) => {
  const rest = kids.filter(g => g !== skip);
  if (!rest.length || rest.some(g => !g.element)) return null;
  return rest.map(g => g.element).sort().join('|');
};
// 相手の字の情報：どの部首の形が何画ぶんあるか
const ALLK = [];
for (const f of fs.readdirSync(kvgAllDir)) {
  const m = /^([0-9a-f]{5})\.svg$/.exec(f); if (!m) continue;
  const cp = parseInt(m[1], 16); if (cp < 0x4e00 || cp > 0x9fff) continue;
  const ch = String.fromCodePoint(cp); const k = parseKvg(ch, kvgAllDir); if (!k) continue;
  const kids = topChildren(k), total = k.strokes.length;
  const els = new Set(k.groups.map(g => g.element).filter(Boolean));
  const bs = {};   // 部首id → その形の画の番号（part 分けをふくめてまとめる）
  for (const g of k.groups) {
    if (g.strokes.length >= total) continue;
    for (const id of new Set([...(REV[g.element] || []), ...(REV[g.original] || [])])) { bs[id] = bs[id] || new Set(); g.strokes.forEach(i => bs[id].add(i)); }
  }
  const exact = [];
  for (const g of kids) {
    const ids = [...new Set([...(REV[g.element] || []), ...(REV[g.original] || [])])];
    if (!ids.length) continue;
    const key = restKeyOf(kids, g); if (key) exact.push({ key, ids });
  }
  ALLK.push({ ch, total, els, bs, exact, types: k.types });
}
const nAll = ALLK.length;
// a が b にすっぽり入る（b のほうが1画だけ多い）か
function nearSub(a, b) {
  if (b.length !== a.length + 1) return false;
  const c = {}; for (const t of b) c[t] = (c[t] || 0) + 1;
  for (const t of a) { if (!c[t]) return false; c[t]--; }
  return true;
}
const pzOut = { ok: 0, no: {}, how: {} };
for (const [ch, v] of Object.entries(out)) {
  const why = (t) => { pzOut.no[ch] = t; };
  if (!v.r.length) { why('部首の画がない'); continue; }
  if (v.x.length) { why('ほかの部首の形もふくむ'); continue; }
  if (v.p.length - v.r.length < 3) { why('残りが2画以下'); continue; }
  const k = parseKvg(ch); const kids = topChildren(k);
  const hit = kids.filter(g => g.strokes.length === v.r.length && g.strokes.every(i => v.r.includes(i)));
  if (hit.length !== 1) { why('部首が部品ひとつ分にぴったり当たらない'); continue; }
  const key = restKeyOf(kids, hit[0]); if (!key) { why('残りの部品の名前が足りない'); continue; }
  const restNames = kids.filter(g => g !== hit[0]).map(g => g.element);
  const restCount = v.p.length - v.r.length;
  const restTypeArr = k.types.filter((_, i) => !v.r.includes(i));
  const restTypes = restTypeArr.slice().sort().join(',');
  const avoid = new Set(), how = {};
  const add = (id, h) => { if (id !== v.b) { avoid.add(id); (how[id] = how[id] || new Set()).add(h + ''); } };
  for (const o of ALLK) {
    if (o.ch === ch) continue;
    for (const e of o.exact) if (e.key === key) for (const id of e.ids) add(id, 1);
    for (const [id, set] of Object.entries(o.bs)) {
      const oc = o.total - set.size;
      if (oc === restCount) {
        if (restNames.every(n => o.els.has(n))) add(id, 2);
        const ot = o.types.filter((_, i) => !set.has(i)).sort().join(',');
        if (ot === restTypes) add(id, 3);
      }
      if (Math.abs(oc - restCount) === 1 && Math.min(oc, restCount) >= 4) {
        const ot = o.types.filter((_, i) => !set.has(i));
        if (nearSub(ot, restTypeArr) || nearSub(restTypeArr, ot)) add(id, 4);
      }
    }
  }
  for (const id of MANUAL_A[ch] || []) add(id, 'm');
  v.a = [...avoid].sort(); pzOut.ok++; pzOut.how[ch] = Object.fromEntries(Object.entries(how).map(([id, h]) => [id, [...h].join('')]));
}

// ---- 書き出し ----
const head = `/* 漢字の形のデータ（部首マスター用）
   もとのデータ：KanjiVG  https://kanjivg.tagaini.net/
   Copyright (C) 2009-2026 Ulrich Apel
   ライセンス：Creative Commons Attribution-Share Alike 3.0  https://creativecommons.org/licenses/by-sa/3.0/
   加工した点：小学校で習う漢字のうち、このツールで使う字だけをぬき出し、線の形（パス）だけを残して
   座標を小数第1位に丸め、1つのファイルにまとめた。「r」（部首の画の番号）・「x」・「a」（漢字を作るパズルで、はずれ札にしてはいけない部首）は、このツール用に足した情報。
   このファイルは、もとのデータと同じライセンス（CC BY-SA 3.0）で配布する。
   ※ scripts/build-bushu-data.mjs が自動で作るファイル。手で直さない。 */\n`;
const body = Object.entries(out).map(([c, v]) => `${JSON.stringify(c)}:{p:${JSON.stringify(v.p)},r:${JSON.stringify(v.r)},b:${JSON.stringify(v.b)}${v.x.length ? ',x:' + JSON.stringify(v.x) : ''}${v.a ? ',a:' + JSON.stringify(v.a) : ''}}`).join(',\n');
fs.writeFileSync(path.join(dir, 'kanji-strokes.js'), head + 'window.KANJI_STROKES = {\n' + body + '\n};\n');
const gbody = Object.entries(grade).map(([c, v]) => `${JSON.stringify(c)}:[${v[0]},${JSON.stringify(v[1])},${JSON.stringify(v[2])}]`).join(',');
fs.writeFileSync(path.join(dir, 'kanji-grade.js'), `/* 漢字 → [習う学年, ことばの例, その読み]。学年別漢字配当表（平成29年告示）の1026字。
   「漢字テスト作成」のデータから scripts/build-bushu-data.mjs が自動で作るファイル。手で直さない。 */\nwindow.KANJI_GRADE = {${gbody}};\n`);

const flagged = Object.entries(out).filter(([, v]) => v.x.length);
console.log('字の数:', Object.keys(out).length, ' ほかの部首の形もふくむ字:', flagged.length);
console.log(flagged.map(([c, v]) => c + '(' + v.x.join(',') + ')').join(' '));
console.log('気になる点:', problems.length); for (const p of problems) console.log(' -', p);
console.log('パズルに出せる字:', pzOut.ok, ' 外した字:', Object.keys(pzOut.no).length, '（調べた漢字', nAll, '字）');
if (process.env.BUSHU_PZ_REPORT) fs.writeFileSync(process.env.BUSHU_PZ_REPORT, JSON.stringify(pzOut));
console.log('大きさ:', (fs.statSync(path.join(dir, 'kanji-strokes.js')).size / 1024).toFixed(0) + 'KB');
