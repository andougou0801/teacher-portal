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
console.log(errs.length ? '\n問題 ' + errs.length + '件' : '\n問題 0件');
for (const e of errs) console.log(' - ' + e);
process.exit(errs.length ? 1 : 0);
