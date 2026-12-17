// 部首マスターのデータの整合チェック。  node scripts/check-bushu-master.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const dir = 'public/tools/bushu-master/';
const ctx = { window: {} };
for (const f of ['bushu-data.js', 'kanji-strokes.js', 'kanji-grade.js']) vm.runInNewContext(fs.readFileSync(dir + f, 'utf8'), ctx);
const { BUSHU_DATA: B, KANJI_STROKES: S, KANJI_GRADE: G } = ctx.window;
const errs = [];
const POS = ['hen', 'tsukuri', 'kanmuri', 'ashi', 'tare', 'nyou', 'kamae'];
const seen = {}, ids = new Set();
for (const b of B) {
  if (ids.has(b.id)) errs.push('id が重なっている: ' + b.id); ids.add(b.id);
  if (!POS.includes(b.pos)) errs.push(b.name + ': pos がおかしい');
  if (!b.name || !b.meaning) errs.push(b.id + ': 名前か意味がない');
  for (let g = 1; g <= 6; g++) for (const c of b.kanji[g] || '') {
    if (!G[c]) { errs.push(`${b.name} ${c}: 1026字にない`); continue; }
    if (G[c][0] !== g) errs.push(`${b.name} ${c}: 学年がちがう（データ${g}年／正しくは${G[c][0]}年）`);
    if (seen[c]) errs.push(`${c}: ${seen[c]} と ${b.name} の両方に入っている`); seen[c] = b.name;
    const s = S[c];
    if (!s) { errs.push(`${b.name} ${c}: 形のデータがない（build を回す）`); continue; }
    if (s.b !== b.id) errs.push(`${b.name} ${c}: 形のデータの部首がちがう`);
    if (!s.r.length || s.r.length >= s.p.length) errs.push(`${b.name} ${c}: 部首の画の範囲がおかしい`);
    // 線の形の書式：命令のあとに数字が「,」区切りで決まった数だけ並んでいること
    for (const d of s.p) if (!/^M-?\d+(\.\d)?,-?\d+(\.\d)?([cCsSlLqQ](-?\d+(\.\d)?,)*-?\d+(\.\d)?)+$/.test(d)) { errs.push(`${b.name} ${c}: 線の形の書式がおかしい ${d.slice(0, 40)}`); break; }
    if (s.r.some(i => i < 0 || i >= s.p.length)) errs.push(`${b.name} ${c}: 画の番号が範囲の外`);
  }
  const all = Object.values(b.kanji).join('');
  for (const c of b.noQuiz) if (!all.includes(c)) errs.push(`${b.name}: noQuiz の ${c} が所属漢字にない`);
  for (const c of b.good) { if (!all.includes(c)) errs.push(`${b.name}: good の ${c} が所属漢字にない`); if (b.noQuiz.includes(c)) errs.push(`${b.name}: good の ${c} が noQuiz にも入っている`); }
  for (const c of b.others) if (!G[c] && c !== '阜') errs.push(`${b.name}: others の ${c} が1026字にない`);
}
for (const c of Object.keys(S)) if (!seen[c]) errs.push(`${c}: 形のデータにあるが、どの部首にも入っていない`);
// 学年ごとの出せる数
console.log('学年（その学年までの字）ごとの数：全部／クイズに出せる／ほかの部首の形をふくまない');
for (const b of B) {
  const row = [3, 4, 5, 6].map(g => {
    let a = 0, q = 0, c = 0;
    for (let k = 1; k <= g; k++) for (const ch of b.kanji[k]) { a++; if (!b.noQuiz.includes(ch)) { q++; if (!S[ch].x) c++; } }
    return `${g}年 ${a}/${q}/${c}`;
  });
  console.log(' ' + b.name.padEnd(8, '　') + row.join('  '));
}

// ---- 新しいクイズ形式（意味から考える／漢字を つくろう）の出題チェック ----
{
  const html = fs.readFileSync(dir + 'index.html', 'utf8');
  const ctx2 = { window: {} };
  for (const f of ['bushu-data.js', 'kanji-strokes.js', 'kanji-grade.js']) vm.runInNewContext(fs.readFileSync(dir + f, 'utf8'), ctx2);
  vm.runInNewContext(html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1], ctx2);
  const BM = ctx2.window.BM, BY = BM.BY, SS = BM.S, GG = BM.G;
  // 問いの文に、学年より上の漢字がないか（3年生が読める漢字だけ）
  for (const b of B) if (b.imiQ) for (const ch of b.imiQ) if (/[\u4e00-\u9fff]/.test(ch) && (!G[ch] || G[ch][0] > 3)) errs.push(b.name + ': imiQ に3年生で読めない漢字 ' + ch);
  for (const b of B) if (!!b.imiQ !== !!b.imiG) errs.push(b.name + ': imiQ と imiG は両方いる');
  // 「漢字を作るパズル」：a がある字の条件
  const ids = new Set(B.map(b => b.id));
  let nPz = 0, nOK = 0;
  for (const [c, v] of Object.entries(S)) if (v.a) {
    nPz++; if (BM.pzOK(c)) nOK++;
    if (v.x) errs.push(c + ': パズルに出せる字なのに x がある');
    if (v.p.length - v.r.length < 3) errs.push(c + ': パズルに出せる字なのに残りが2画以下');
    for (const id of v.a) if (!ids.has(id)) errs.push(c + ': a に知らない部首 ' + id);
    if (v.a.includes(v.b)) errs.push(c + ': a に自分の部首');
  }
  // 固定テスト：チェック担当が見つけた「はずれ札で別の本物の漢字ができる」例は、ぜんぶ a に入っていること
  const MUST = [['板','kozatohen'],['坂','kozatohen'],['仮','kozatohen'],['返','kozatohen'],['根','kozatohen'],['銀','kozatohen'],['退','kozatohen'],
    ['検','kozatohen'],['訪','kozatohen'],['放','kozatohen'],['察','kozatohen'],['倍','kozatohen'],['倍','oozato'],['宝','kunigamae'],['苦','kunigamae'],
    ['故','kunigamae'],['林','kunigamae'],['村','kunigamae'],['付','kunigamae'],['守','kunigamae'],['討','kunigamae'],['追','ukanmuri'],['種','gyougamae'],
    ['海','kihen'],['海','ninben'],['何','tsuchihen'],['何','yamaidare'],['他','shinnyou'],['池','kihen']];
  for (const [c, id] of MUST) if (!S[c] || !S[c].a) errs.push('固定テスト：' + c + ' はパズルに出せる字のはず'); else if (!S[c].a.includes(id)) errs.push('固定テスト：' + c + ' の a に ' + id + ' がない');
  // ヒントのことばに、学年より上の字が出ないこと
  let nHint = 0;
  for (const c of Object.keys(S)) if (S[c].a) for (const g of [3, 4, 5, 6]) {
    if (!GG[c] || GG[c][0] > g) continue; nHint++;
    const h = BM.pzHint(c, g).replace(/<[^>]*>/g, '').replace(/（[^）]*）/g, '');
    for (const ch of h) if (/[\u4e00-\u9fff]/.test(ch) && (!GG[ch] || GG[ch][0] > g)) errs.push('ヒントに学年より上の字：' + c + ' ' + g + '年 ' + h);
    if (h.includes(c)) errs.push('ヒントに答えの字が出ている：' + c);
  }
  console.log('ヒントの確認：' + nHint + '通り');
  // 出題を、学年・むずかしさ・多数回でまわす
  const seed = (n) => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const stat = {}; let rounds = 0, sameFmt = 0, newQ = 0;
  for (const g of [3, 4, 5, 6]) for (const lv of [1, 2, 3]) for (let n = 0; n < 150; n++) {
    const D = BM.defaults(); D.grade = g; D.lv = lv;
    if (n % 3 === 1) for (const b of B) D.st[b.id] = { s: 1, d1: 0, f1: 'hit' };   // 星がついた状態でも
    const rd = BM.buildRound(D, seed(g * 100000 + lv * 10000 + n)); if (!rd) { errs.push(g + '年 むずかしさ' + lv + ': ラウンドが作れない'); continue; }
    rounds++;
    for (let k = 1; k < 5; k++) if (rd.qs[k].fmt === rd.qs[k - 1].fmt) sameFmt++;
    for (const q of rd.qs) {
      const tag = g + '年/' + q.fmt; stat[tag] = (stat[tag] || 0) + 1;
      if (!BM.validQ(q)) errs.push(tag + ': validQ が通らない ' + JSON.stringify(q).slice(0, 80));
      if (q.fmt !== 'imi' && q.fmt !== 'puzzle') continue;
      newQ++;
      const b = BY[q.b];
      if (!GG[q.c] || GG[q.c][0] > g) errs.push(tag + ': 学年より上の字 ' + q.c);
      if ((b.noQuiz || '').includes(q.c)) errs.push(tag + ': noQuiz の字 ' + q.c);
      if (q.o.length !== (lv === 1 ? 3 : 4)) errs.push(tag + ': 選択肢の数 ' + q.o.length + '（むずかしさ' + lv + '）');
      if (new Set(q.o).size !== q.o.length) errs.push(tag + ': 選択肢が重なっている');
      if (q.fmt === 'imi') {
        if (!b.imiQ) errs.push(tag + ': imiQ がない部首 ' + b.name);
        for (const id of q.o) if (id !== q.b && BM.imiNear(b, BY[id])) errs.push(tag + ': 意味が重なる選択肢 ' + b.name + ' と ' + BY[id].name);
        for (let i = 0; i < q.o.length; i++) for (let j = i + 1; j < q.o.length; j++) if (BY[q.o[i]].imiG === BY[q.o[j]].imiG) errs.push(tag + ': 同じ意味のなかまが2つ ' + BY[q.o[i]].name + '/' + BY[q.o[j]].name);
      } else {
        const v = SS[q.c];
        if (v.x || !v.a) errs.push(tag + ': パズルに出してはいけない字 ' + q.c);
        for (const id of q.o) if (id !== q.b && v.a.includes(id)) errs.push(tag + ': はずれ札で別の漢字ができる ' + q.c + '+' + BY[id].name);
        if (v.b !== q.b) errs.push(tag + ': 正解の部首がちがう ' + q.c);
        if (lv === 1) { const ps = q.o.filter(id => id !== q.b).map(id => BY[id].pos); if (ps.includes(b.pos)) errs.push(tag + ': やさしいのに同じ場所のはずれ札 ' + q.c); }
      }
    }
  }
  console.log('\n新しい形式の出題チェック：' + rounds + 'ラウンド、新形式の問題 ' + newQ + '問、パズルに出せる字 ' + nPz + '字（はずれ札が足りて、実際に出せる字 ' + nOK + '字）、形式が続いた回数 ' + sameFmt);
  console.log(' ' + Object.keys(stat).sort().map(k => k + ' ' + stat[k]).join('  '));
  // 古い保存データがそのまま読めること（形式名が足されても、4形式だけの復習・星が消えない）
  const old = { v: 1, grade: 4, avatar: 2, ruby: true, sound: false, lv: 2, all: false, seenPos: { hen: 1 }, st: { ninben: { s: 2, d1: 1, d2: 3, f1: 'hit', f2: 'name' } }, kj: { 休: 5 }, rv: { 'name|ninben|何': { due: 9, n: 0, l: 8 }, 'nakama|ninben|': { due: 9, n: 1, l: 8 } }, round: null };
  const cl = BM.clean(JSON.parse(JSON.stringify(old)));
  if (JSON.stringify(cl.st) !== JSON.stringify(old.st) || Object.keys(cl.rv).length !== 2 || cl.kj['休'] !== 5) errs.push('古い保存データが clean で変わった');
  const nw = BM.clean({ v: 1, grade: 4, rv: { 'imi|sanzui|海': { due: 3, n: 0, l: 1 }, 'puzzle|sanzui|池': { due: 3, n: 0, l: 1 } }, st: { sanzui: { s: 1, d1: 0, f1: 'imi' } } });
  if (Object.keys(nw.rv).length !== 2 || nw.st.sanzui.f1 !== 'imi') errs.push('新形式の復習・星が clean で消える');
}
console.log(errs.length ? '\n問題 ' + errs.length + '件' : '\n問題 0件');
for (const e of errs) console.log(' - ' + e);
process.exit(errs.length ? 1 : 0);
