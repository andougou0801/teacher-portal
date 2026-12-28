/* 印刷ボード：教員が自分で用意した画像・文章を並べて印刷する。
   外部サイトから自動で取り込むことはしません。内容はこのブラウザ内（IndexedDB）に保存します。 */
(function () {
  'use strict';
  const { esc, toast, download, today, $ } = window.SK;
  const PAPER = { A4: [210, 297], B4: [257, 364], A3: [297, 420] };
  const MARGIN = 10;            // 用紙の余白（mm）
  const MM = 96 / 25.4;         // 1mm あたりの画面上のpx
  const MAX_SIDE = 3200;        // 読み込む画像の長辺の上限（px）

  let b = { items: [], paper: 'A4', orient: 'p', per: 1, style: 'haifu', mode: 'grid', posterId: null, pPaper: 'A4', pOrient: 'p', cols: 2, rows: 2 };
  let root = null, loaded = false;

  /* ---------- 保存（IndexedDB） ---------- */
  function db() {
    return new Promise((res, rej) => {
      const rq = indexedDB.open('shakai-kyozai', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
      rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error);
    });
  }
  let loading = null;
  function load() { return loading || (loading = loadOnce()); }
  async function loadOnce() {
    try {
      const d = await db();
      const v = await new Promise((res, rej) => { const r = d.transaction('kv').objectStore('kv').get('board'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      if (v) b = Object.assign(b, v);
    } catch (e) { /* 保存できない環境では、開いている間だけ保持 */ }
    loaded = true;
  }
  let saveTimer;
  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try { const d = await db(); d.transaction('kv', 'readwrite').objectStore('kv').put(b, 'board'); } catch (e) { /* 同上 */ }
    }, 400);
  }

  const dims = (paper, orient) => { const [w, h] = PAPER[paper]; return orient === 'p' ? [w, h] : [h, w]; };
  const item = id => b.items.find(x => x.id === id);

  /* ---------- 資料の追加 ---------- */
  function addImageFile(file) {
    return new Promise(resolve => {
      const fr = new FileReader();
      fr.onload = () => {
        const img = new Image();
        img.onload = () => {
          let src = fr.result, w = img.naturalWidth, h = img.naturalHeight;
          const k = Math.min(1, MAX_SIDE / Math.max(w, h));
          if (k < 1) {
            const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
            const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
            src = c.toDataURL('image/jpeg', 0.92); w = c.width; h = c.height;
          }
          b.items.push({ id: 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), kind: 'img', src: src, w: w, h: h, title: '', source: '' });
          resolve(true);
        };
        img.onerror = () => { toast('この画像は読み込めませんでした'); resolve(false); };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  function addText(text) {
    b.items.push({ id: 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), kind: 'text', text: text || '', title: '', source: '' });
  }
  async function addFiles(files) {
    for (const f of files) if (/^image\//.test(f.type)) await addImageFile(f);
    persist(); renderItems(); renderPreview();
  }

  /* ---------- 画面 ---------- */
  const pick = (act, val, label, on) => `<button type="button" class="fchip" data-bact="${act}" data-v="${val}" aria-pressed="${on}">${label}</button>`;

  function render(container) {
    root = container;
    if (!loaded) { root.innerHTML = '<p>読み込み中…</p>'; load().then(() => { if (root && root.isConnected) render(root); }); return; }
    root.innerHTML = `
      <p class="notice">自分で用意した画像・グラフ・文章を配置して印刷します。外部サイトの画像や文章を使うときは、提供元の利用規約を確認し、出典欄に出典を書いてください。教科書や市販の資料集の図版は、利用条件を確かめてから使ってください。</p>
      <div class="board">
        <div>
          <fieldset><legend>1　資料を入れる</legend>
            <div class="opt">
              <button type="button" class="btn" data-bact="pick-file">画像を読み込む</button>
              <button type="button" class="btn ghost" data-bact="paste">貼り付ける</button>
              <button type="button" class="btn ghost" data-bact="add-text">文章を追加</button>
            </div>
            <p class="count" style="margin:6px 0 0">画像をコピーしてから、この画面で Ctrl+V でも貼り付けられます。</p>
            <input type="file" id="b-file" accept="image/*" multiple hidden>
          </fieldset>
          <fieldset><legend>2　印刷のしかた</legend><div id="b-opts"></div></fieldset>
          <fieldset><legend>3　資料（${'出典を書くと、印刷物に小さく表示されます'}）</legend><div id="b-items"></div></fieldset>
          <div class="opt">
            <button type="button" class="btn ghost small" data-bact="export">ボードを書き出す</button>
            <button type="button" class="btn ghost small" data-bact="import">ボードを読み込む</button>
            <button type="button" class="btn danger small" data-bact="clear">すべて消す</button>
            <input type="file" id="b-import" accept="application/json,.json" hidden>
          </div>
        </div>
        <div>
          <div class="toolbar"><button type="button" class="btn" data-bact="print">この内容で印刷する</button>
            <span class="count" style="margin:0">印刷の画面で、用紙サイズを下の表示と同じにし、倍率は「100%（実際のサイズ）」、余白は「なし」にしてください。</span></div>
          <div class="preview" id="b-preview"></div>
        </div>
      </div>`;
    renderOpts(); renderItems(); renderPreview();
  }

  function renderOpts() {
    const el = $('#b-opts', root); if (!el) return;
    const grid = b.mode === 'grid';
    el.innerHTML = `
      <div class="opt"><span class="lbl">方法</span>${pick('mode', 'grid', '並べて印刷', grid)}${pick('mode', 'poster', '拡大掲示（分割して印刷）', !grid)}</div>
      ${grid ? `
        <div class="opt"><span class="lbl">用紙</span>${Object.keys(PAPER).map(p => pick('paper', p, p, b.paper === p)).join('')}</div>
        <div class="opt"><span class="lbl">向き</span>${pick('orient', 'p', '縦', b.orient === 'p')}${pick('orient', 'l', '横', b.orient === 'l')}</div>
        <div class="opt"><span class="lbl">1枚に</span>${[1, 2, 4, 6].map(n => pick('per', n, n + 'つ', b.per === n)).join('')}</div>
        <div class="opt"><span class="lbl">用途</span>${pick('style', 'haifu', '児童配付用（書き込み欄つき）', b.style === 'haifu')}${pick('style', 'keiji', '黒板掲示用（大きく）', b.style === 'keiji')}</div>`
      : `
        <div class="opt"><span class="lbl">用紙</span>${['A4', 'A3'].map(p => pick('pPaper', p, p, b.pPaper === p)).join('')}</div>
        <div class="opt"><span class="lbl">向き</span>${pick('pOrient', 'p', '縦', b.pOrient === 'p')}${pick('pOrient', 'l', '横', b.pOrient === 'l')}</div>
        <div class="opt"><span class="lbl">横に</span>${[1, 2, 3, 4].map(n => pick('cols', n, n + '枚', b.cols === n)).join('')}</div>
        <div class="opt"><span class="lbl">縦に</span>${[1, 2, 3, 4].map(n => pick('rows', n, n + '枚', b.rows === n)).join('')}</div>
        <p class="count" style="margin:6px 0 0">下の資料から「これを拡大する」を選びます。印刷後、点線で余白を切り落とし、となり同士を突き合わせて貼ります。</p>`}`;
  }

  function renderItems() {
    const el = $('#b-items', root); if (!el) return;
    if (!b.items.length) { el.innerHTML = '<div class="empty">まだ資料がありません。上のボタンから画像や文章を入れてください。</div>'; return; }
    if (!item(b.posterId)) b.posterId = b.items[0].id;
    el.innerHTML = b.items.map((it, i) => `
      <div class="b-item ${b.mode === 'poster' && b.posterId === it.id ? 'sel' : ''}" data-id="${it.id}">
        <div class="thumb">${it.kind === 'img' ? `<img src="${it.src}" alt="">` : '文章'}</div>
        <div>
          <input type="text" data-f="title" placeholder="タイトル（なくてもよい）" value="${esc(it.title)}" aria-label="タイトル">
          ${it.kind === 'text' ? `<textarea data-f="text" placeholder="ここに文章を書く" aria-label="文章">${esc(it.text)}</textarea>` : ''}
          <input type="text" data-f="source" placeholder="出典（例：○○省「△△統計」2024年）" value="${esc(it.source)}" aria-label="出典">
          <div class="row">
            ${b.mode === 'poster' ? `<button type="button" class="btn small ${b.posterId === it.id ? 'on' : 'ghost'}" data-bact="poster-pick">${b.posterId === it.id ? '✓ 拡大する資料' : 'これを拡大する'}</button>` : ''}
            <button type="button" class="btn small ghost" data-bact="up" ${i === 0 ? 'disabled' : ''}>↑ 前へ</button>
            <button type="button" class="btn small ghost" data-bact="down" ${i === b.items.length - 1 ? 'disabled' : ''}>↓ 後ろへ</button>
            <button type="button" class="btn small danger" data-bact="del">消す</button>
          </div>
        </div>
      </div>`).join('');
  }

  /* ---------- 用紙の組み立て ---------- */
  const LINES = { 1: 6, 2: 4, 4: 3, 6: 2 };
  const TITLE_PT = { haifu: { 1: 14, 2: 12, 4: 11, 6: 10 }, keiji: { 1: 40, 2: 30, 4: 22, 6: 17 } };
  const TEXT_MAX = { haifu: { 1: 16, 2: 13, 4: 11.5, 6: 10.5 }, keiji: { 1: 220, 2: 160, 4: 110, 6: 80 } };

  function gridLayout() {
    if (b.per === 1) return [1, 1];
    if (b.per === 2) return b.orient === 'p' ? [1, 2] : [2, 1];
    if (b.per === 4) return [2, 2];
    return b.orient === 'p' ? [2, 3] : [3, 2];
  }
  function gridSheets() {
    const [w, h] = dims(b.paper, b.orient), [cols, rows] = gridLayout(), out = [];
    for (let i = 0; i < b.items.length; i += b.per) {
      const cells = b.items.slice(i, i + b.per).map(it => `
        <div class="cell">
          ${it.title ? `<div class="c-title" style="font-size:${TITLE_PT[b.style][b.per]}pt">${esc(it.title)}</div>` : ''}
          <div class="c-body">${it.kind === 'img' ? `<img src="${it.src}" alt="">` : `<div class="c-text" data-fit="${TEXT_MAX[b.style][b.per]}">${esc(it.text)}</div>`}</div>
          ${b.style === 'haifu' ? `<div class="c-notes"><div class="cap">気づいたこと・考えたこと</div>${'<div class="ln"></div>'.repeat(LINES[b.per])}</div>` : ''}
          ${it.source ? `<div class="c-src">出典：${esc(it.source)}</div>` : ''}
        </div>`).join('');
      out.push(`<div class="sheet s-${b.style}" style="width:${w}mm;height:${h}mm;--ph:${h - 0.4}mm;--cols:${cols};--rows:${rows}"><div class="sheet-grid">${cells}</div></div>`);
    }
    return { w: w, h: h, sheets: out };
  }

  function fitFont(el, max) {
    const fits = () => el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1;
    el.style.fontSize = max + 'pt'; if (fits()) return max;
    let lo = 5, hi = max;
    for (let i = 0; i < 10; i++) { const mid = (lo + hi) / 2; el.style.fontSize = mid + 'pt'; if (fits()) lo = mid; else hi = mid; }
    el.style.fontSize = lo + 'pt'; return lo;
  }
  function measureTextFont(text, wmm, hmm) {
    const d = document.createElement('div');
    d.className = 'p-text'; d.textContent = text;
    d.style.cssText = `position:fixed;left:-99999px;top:0;visibility:hidden;display:block;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4;font-weight:700;text-align:center;overflow:hidden;width:${wmm}mm;height:${hmm}mm;padding:${Math.min(wmm, hmm) * 0.04}mm;box-sizing:border-box;font-family:"BIZ UDPGothic","Yu Gothic","Hiragino Sans","Meiryo",sans-serif`;
    document.body.appendChild(d); const pt = fitFont(d, 900); d.remove(); return pt;
  }

  function posterSheets() {
    const it = item(b.posterId); const [w, h] = dims(b.pPaper, b.pOrient);
    const pw = w - MARGIN * 2, ph = h - MARGIN * 2, Tw = pw * b.cols, Th = ph * b.rows, out = [];
    if (!it) return { w: w, h: h, sheets: out, Tw: Tw, Th: Th };
    let iw = Tw, ih = Th, ox = 0, oy = 0, font = 0;
    if (it.kind === 'img') {
      const a = it.w / it.h;
      if (Tw / Th > a) { ih = Th; iw = Th * a; } else { iw = Tw; ih = Tw / a; }
      ox = (Tw - iw) / 2; oy = (Th - ih) / 2;
    } else { font = measureTextFont(it.text, Tw, Th); }
    for (let r = 0; r < b.rows; r++) for (let c = 0; c < b.cols; c++) {
      const st = `left:${(ox - c * pw).toFixed(2)}mm;top:${(oy - r * ph).toFixed(2)}mm;width:${iw.toFixed(2)}mm;height:${ih.toFixed(2)}mm;`;
      const inner = it.kind === 'img' ? `<img src="${it.src}" alt="" style="${st}">`
        : `<div class="p-text" style="${st}font-size:${font}pt;padding:${(Math.min(Tw, Th) * 0.04).toFixed(2)}mm;box-sizing:border-box">${esc(it.text)}</div>`;
      out.push(`<div class="sheet tile" style="width:${w}mm;height:${h}mm;--ph:${h - 0.4}mm">
        <div class="tile-label">上から${r + 1}段目・左から${c + 1}枚目（全${b.cols * b.rows}枚）${it.title ? '　' + esc(it.title) : ''}　※点線で切って貼り合わせる</div>
        <div class="tile-view" style="left:${MARGIN}mm;top:${MARGIN}mm;width:${pw}mm;height:${ph}mm">${inner}</div>
        ${it.source ? `<div class="tile-src">出典：${esc(it.source)}</div>` : ''}
      </div>`);
    }
    return { w: w, h: h, sheets: out, Tw: Tw, Th: Th, iw: iw, ih: ih };
  }

  const paperLabel = (p, o) => `${p} ${o === 'p' ? '縦' : '横'}`;

  function renderPreview() {
    const el = $('#b-preview', root); if (!el) return;
    if (!b.items.length) { el.innerHTML = '<div class="pv-info">資料を入れると、ここに印刷イメージが表示されます。</div>'; return; }
    const poster = b.mode === 'poster', g = poster ? posterSheets() : gridSheets();
    const avail = Math.max(280, el.clientWidth - 40);
    const s = poster ? Math.min(0.6, (avail - (b.cols - 1) * 6) / (b.cols * g.w * MM)) : Math.min(0.7, Math.min(avail, 460) / (g.w * MM));
    const wrap = html => `<div class="pv" style="width:${g.w * s}mm;height:${g.h * s}mm"><div class="pv-in" style="transform:scale(${s})">${html}</div></div>`;
    const info = poster
      ? `用紙：${paperLabel(b.pPaper, b.pOrient)}　${g.sheets.length}枚　／　貼り合わせた大きさ：約 ${Math.round(g.Tw / 10)}cm × ${Math.round(g.Th / 10)}cm`
      : `用紙：${paperLabel(b.paper, b.orient)}　${g.sheets.length}枚`;
    el.innerHTML = `<div class="pv-info">${info}</div>
      <div class="pv-pages ${poster ? 'poster' : ''}" ${poster ? `style="grid-template-columns:repeat(${b.cols},max-content)"` : ''}>${g.sheets.map(wrap).join('')}</div>`;
    el.querySelectorAll('[data-fit]').forEach(t => fitFont(t, +t.dataset.fit));
  }

  function print() {
    if (!b.items.length) return toast('先に資料を入れてください');
    renderPreview();
    const poster = b.mode === 'poster', [w, h] = poster ? dims(b.pPaper, b.pOrient) : dims(b.paper, b.orient);
    const sheets = Array.from(root.querySelectorAll('#b-preview .sheet')).map(x => x.outerHTML).join('');
    document.getElementById('print-root').innerHTML = sheets;
    document.getElementById('page-style').textContent = `@page{size:${w}mm ${h}mm;margin:0}`;
    window.print();
  }

  /* ---------- 操作 ---------- */
  document.addEventListener('click', async e => {
    const el = e.target.closest('[data-bact]'); if (!el || !root || !root.contains(el)) return;
    const act = el.dataset.bact, v = el.dataset.v, row = el.closest('.b-item'), id = row && row.dataset.id;
    const idx = b.items.findIndex(x => x.id === id);
    switch (act) {
      case 'pick-file': $('#b-file', root).click(); return;
      case 'add-text': addText(''); break;
      case 'paste':
        try {
          const items = await navigator.clipboard.read(); let got = false;
          for (const ci of items) {
            const t = ci.types.find(x => x.startsWith('image/'));
            if (t) { await addImageFile(new File([await ci.getType(t)], 'paste', { type: t })); got = true; }
            else if (ci.types.includes('text/plain')) { addText(await (await ci.getType('text/plain')).text()); got = true; }
          }
          if (!got) toast('貼り付けられるものがありません');
        } catch (err) { toast('この画面で Ctrl+V を押して貼り付けてください'); return; }
        break;
      case 'mode': b.mode = v; break;
      case 'paper': b.paper = v; break;
      case 'orient': b.orient = v; break;
      case 'per': b.per = +v; break;
      case 'style': b.style = v; break;
      case 'pPaper': b.pPaper = v; break;
      case 'pOrient': b.pOrient = v; break;
      case 'cols': b.cols = +v; break;
      case 'rows': b.rows = +v; break;
      case 'poster-pick': b.posterId = id; break;
      case 'up': if (idx > 0) b.items.splice(idx - 1, 0, b.items.splice(idx, 1)[0]); break;
      case 'down': if (idx < b.items.length - 1) b.items.splice(idx + 1, 0, b.items.splice(idx, 1)[0]); break;
      case 'del': b.items.splice(idx, 1); break;
      case 'clear': if (!confirm('印刷ボードの資料をすべて消しますか？')) return; b.items = []; break;
      case 'print': print(); return;
      case 'export': download('insatsu-board-' + today() + '.json', { app: 'shakai-kyozai-board', version: 1, board: b }); return;
      case 'import': $('#b-import', root).click(); return;
    }
    persist(); renderOpts(); renderItems(); renderPreview();
  });

  document.addEventListener('input', e => {
    if (!root || !root.contains(e.target)) return;
    const row = e.target.closest('.b-item'), f = e.target.dataset.f;
    if (row && f) { item(row.dataset.id)[f] = e.target.value; persist(); renderPreview(); }
  });
  document.addEventListener('change', e => {
    if (!root || !root.contains(e.target)) return;
    if (e.target.id === 'b-file') { addFiles(Array.from(e.target.files)); e.target.value = ''; }
    if (e.target.id === 'b-import') {
      const file = e.target.files[0]; if (!file) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const o = JSON.parse(fr.result);
          if (o.app !== 'shakai-kyozai-board' || !o.board || !Array.isArray(o.board.items)) throw new Error();
          o.board.items = o.board.items.filter(x => x && (x.kind === 'text' || (x.kind === 'img' && /^data:image\//.test(x.src))));
          b = Object.assign(b, o.board); persist(); render(root); toast('読み込みました');
        } catch (err) { toast('このファイルは読み込めませんでした'); }
      };
      fr.readAsText(file); e.target.value = '';
    }
  });
  document.addEventListener('paste', e => {
    if (!root || !root.isConnected || window.SK.state.tab !== 'board') return;
    if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const cd = e.clipboardData; if (!cd) return;
    const files = Array.from(cd.files || []).filter(f => /^image\//.test(f.type));
    if (files.length) { e.preventDefault(); addFiles(files); return; }
    const text = cd.getData('text/plain');
    if (text) { e.preventDefault(); addText(text); persist(); renderItems(); renderPreview(); }
  });
  window.addEventListener('resize', () => { if (root && root.isConnected && window.SK.state.tab === 'board') renderPreview(); });

  async function addImage(o) {
    if (!loaded) await load();
    b.items.push({ id: 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), kind: 'img', src: o.src, w: o.w, h: o.h, title: o.title || '', source: o.source || '' });
    persist();
  }
  window.SKBoard = { render: render, addImage: addImage };
})();
