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
if (!kvgDir) { console.error('KanjiVG の kanji フォルダを指定してください'); process.exit(1); }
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
function parseKvg(ch) {
  const hex = ch.codePointAt(0).toString(16).padStart(5, '0');
  const f = path.join(kvgDir, hex + '.svg');
  if (!fs.existsSync(f)) return null;
  const t = fs.readFileSync(f, 'utf8');
  const a = t.indexOf('<g id="kvg:StrokePaths'), b = t.indexOf('<g id="kvg:StrokeNumbers');
  const body = t.slice(a, b);
  const re = /<g\b([^>]*)>|<\/g>|<path\b([^>]*)\/>/g;
  const strokes = [], groups = [], stack = [];
  let m;
  const attr = (s, n) => { const r = new RegExp(n + '="([^"]*)"').exec(s); return r ? r[1] : ''; };
  while ((m = re.exec(body))) {
    if (m[0] === '</g>') { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const g = { element: attr(m[1], 'kvg:element'), original: attr(m[1], 'kvg:original'), position: attr(m[1], 'kvg:position'), part: attr(m[1], 'kvg:part'), strokes: [], depth: stack.length };
      groups.push(g); stack.push(g); continue;
    }
    const d = attr(m[2], ' d');
    const idx = strokes.length; strokes.push(d);
    for (const g of stack) g.strokes.push(idx);
  }
  return { strokes, groups };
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

// ---- 書き出し ----
const head = `/* 漢字の形のデータ（部首マスター用）
   もとのデータ：KanjiVG  https://kanjivg.tagaini.net/
   Copyright (C) 2009-2026 Ulrich Apel
   ライセンス：Creative Commons Attribution-Share Alike 3.0  https://creativecommons.org/licenses/by-sa/3.0/
   加工した点：小学校で習う漢字のうち、このツールで使う字だけをぬき出し、線の形（パス）だけを残して
   座標を小数第1位に丸め、1つのファイルにまとめた。「r」（部首の画の番号）と「x」は、このツール用に足した情報。
   このファイルは、もとのデータと同じライセンス（CC BY-SA 3.0）で配布する。
   ※ scripts/build-bushu-data.mjs が自動で作るファイル。手で直さない。 */\n`;
const body = Object.entries(out).map(([c, v]) => `${JSON.stringify(c)}:{p:${JSON.stringify(v.p)},r:${JSON.stringify(v.r)},b:${JSON.stringify(v.b)}${v.x.length ? ',x:' + JSON.stringify(v.x) : ''}}`).join(',\n');
fs.writeFileSync(path.join(dir, 'kanji-strokes.js'), head + 'window.KANJI_STROKES = {\n' + body + '\n};\n');
const gbody = Object.entries(grade).map(([c, v]) => `${JSON.stringify(c)}:[${v[0]},${JSON.stringify(v[1])},${JSON.stringify(v[2])}]`).join(',');
fs.writeFileSync(path.join(dir, 'kanji-grade.js'), `/* 漢字 → [習う学年, ことばの例, その読み]。学年別漢字配当表（平成29年告示）の1026字。
   「漢字テスト作成」のデータから scripts/build-bushu-data.mjs が自動で作るファイル。手で直さない。 */\nwindow.KANJI_GRADE = {${gbody}};\n`);

const flagged = Object.entries(out).filter(([, v]) => v.x.length);
console.log('字の数:', Object.keys(out).length, ' ほかの部首の形もふくむ字:', flagged.length);
console.log(flagged.map(([c, v]) => c + '(' + v.x.join(',') + ')').join(' '));
console.log('気になる点:', problems.length); for (const p of problems) console.log(' -', p);
console.log('大きさ:', (fs.statSync(path.join(dir, 'kanji-strokes.js')).size / 1024).toFixed(0) + 'KB');
