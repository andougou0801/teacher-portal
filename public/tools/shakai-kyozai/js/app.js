/* 社会科 教材準備ツール 本体。外部との通信は行いません（外部サイトはリンクを開くだけ）。 */
(function () {
  'use strict';
  const D = window.SHAKAI_DATA || {};
  D.units = D.units || []; D.resources = D.resources || []; D.drafts = D.drafts || {}; D.figures = D.figures || []; D.photoIndex = D.photoIndex || {};

  const TYPES = ['統計・グラフ', '地図', '写真・映像', '動画番組', '見学・体験', '解説・読み物', '指導案・実践例', '子ども向けサイト'];
  const USES = ['導入', '調べる', 'まとめる'];
  const LEVELS = ['児童も使える', '教材研究向け'];
  const STAGES = ['つかむ', '調べる', 'まとめる', 'まとめる・いかす', 'いかす'];
  const KEY = 'shakai-kyozai-v1';
  const STALE_DAYS = 365;
  const AI_NOTE = 'AIが作成したたたき台です。学校の年間指導計画や教科書に合わせて見直してください。';

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const safeUrl = u => /^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '';
  const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

  /* ---------- 保存データ ---------- */
  const blank = () => ({ v: 1, fav: {}, used: {}, memo: {}, broken: {}, checked: {}, hidden: {}, overrides: {}, custom: [], drafts: {}, unitEdits: {}, ui: {} });
  let store = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) store = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* 保存データなし */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (e) { toast('このブラウザには保存できませんでした。書き出しで保存してください'); }
  }

  const state = {
    grade: store.ui.grade || 5,
    unitId: store.ui.unitId || null,
    tab: 'res',
    f: { types: new Set(), use: '', level: '', fav: false, q: '' },
    allQ: '',
    memoOpen: null,
    draftEdit: false
  };

  /* ---------- 共通の部品 ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  async function copyRich(html, text) {
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([text], { type: 'text/plain' })
        })]);
        return toast('コピーしました');
      }
    } catch (e) { /* 下の方法で再試行 */ }
    const div = document.createElement('div');
    div.contentEditable = 'true'; div.innerHTML = html;
    div.style.cssText = 'position:fixed;left:-9999px;top:0;background:#fff;color:#000';
    document.body.appendChild(div);
    const r = document.createRange(); r.selectNodeContents(div);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    s.removeAllRanges(); div.remove();
    toast(ok ? 'コピーしました' : 'コピーできませんでした');
  }
  function copyText(text) { return copyRich('<span>' + esc(text).replace(/\n/g, '<br>') + '</span>', text); }

  function printHTML(html, pageCss) {
    $('#print-root').innerHTML = html;
    $('#page-style').textContent = '@page{' + pageCss + '}';
    window.print();
  }

  function openDialog(html) { $('#dlg-body').innerHTML = html; const d = $('#dlg'); if (!d.open) d.showModal(); }
  function closeDialog() { const d = $('#dlg'); if (d.open) d.close(); }

  /* ---------- データの取り出し ---------- */
  const eu = u => u && Object.assign({}, u, store.unitEdits[u.id] || {});
  const unitOf = id => eu(D.units.find(u => u.id === id));
  const unitsOf = g => D.units.filter(u => u.grade === g).map(eu).sort((a, b) => a.order - b.order);
  const isReady = u => !!(D.drafts[u.id] || D.photoIndex[u.id] || D.resources.some(r => r.unit === u.id));
  const figsOf = id => D.figures.filter(f => f.unit === id);

  function resourcesOf(unitId) {
    const built = D.resources.filter(r => r.unit === unitId && !store.hidden[r.id])
      .map(r => Object.assign({}, r, store.overrides[r.id] || {}, { builtin: true }));
    const mine = store.custom.filter(r => r.unit === unitId).map(r => Object.assign({}, r, { builtin: false }));
    return built.concat(mine).map(r => {
      const checked = store.checked[r.id] || r.checked || '';
      return Object.assign(r, { checked: checked });
    });
  }
  const findRes = id => resourcesOf(state.unitId).find(r => r.id === id);
  function isStale(r) {
    if (!r.checked) return true;
    return (Date.now() - new Date(r.checked).getTime()) / 86400000 > STALE_DAYS;
  }
  const searchUrl = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);

  /* ---------- 画面：学年・単元 ---------- */
  function renderGrades() {
    $('#grades').innerHTML = '<span class="lbl">学年</span>' + [3, 4, 5, 6].map(g =>
      `<button type="button" class="grade-btn" data-act="grade" data-g="${g}" aria-pressed="${state.grade === g}">${g}年</button>`).join('');
  }
  function renderUnits() {
    $('#units').innerHTML = `<h2>${state.grade}年の単元</h2>` + unitsOf(state.grade).map(u =>
      `<button type="button" class="unit-btn ${isReady(u) ? '' : 'off'}" data-act="unit" data-id="${u.id}" aria-current="${state.unitId === u.id}">
        ${esc(u.name)}<small>${u.hours}時間${isReady(u) ? '' : '・準備中'}</small></button>`).join('') +
      `<p style="margin:10px 4px 2px"><button type="button" class="btn small ghost" data-act="units-edit">単元名・順番・時数を編集</button></p>`;
  }

  function renderMain() {
    const u = unitOf(state.unitId);
    const m = $('#main');
    if (state.allQ.trim()) return renderAllSearch(m);
    if (!u || u.grade !== state.grade) {
      m.innerHTML = `<div class="unit-head"><h2>単元を選んでください</h2>
        <p class="meta">左の一覧から単元を選ぶと、授業に使える資料・サイトと、ねらい・評価規準・授業構想のたたき台が表示されます。</p>
        <p class="notice info" style="margin-top:12px">「準備中」の単元は、資料とたたき台を順に追加していきます。自分で資料を登録することはできます。</p></div>`;
      return;
    }
    const tabs = [['res', '資料・サイト'], ['fig', '図・グラフ・写真' + (figsOf(u.id).length + (D.photoIndex[u.id] || 0) ? '（' + (figsOf(u.id).length + (D.photoIndex[u.id] || 0)) + '）' : '')], ['draft', 'ねらい・評価・授業構想'], ['board', '印刷ボード']];
    m.innerHTML = `<div class="unit-head">
        <h2>${esc(u.name)}</h2>
        <div class="meta">${u.grade}年　／　学習指導要領：${esc(u.course)}　／　標準 ${u.hours}時間</div>
        ${u.courseNote ? `<div class="meta">${esc(u.courseNote)}</div>` : ''}
        ${u.keywords && u.keywords.length ? `<div class="kw">${u.keywords.map(k => `<span class="chip">${esc(k)}</span>`).join('')}</div>` : ''}
      </div>
      <div class="tabs" role="tablist">${tabs.map(t =>
        `<button type="button" class="tab" role="tab" data-act="tab" data-tab="${t[0]}" aria-selected="${state.tab === t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="panel" id="panel"></div>`;
    renderPanel();
  }
  function renderPanel() {
    const p = $('#panel'); if (!p) return;
    if (state.tab === 'res') renderRes(p);
    else if (state.tab === 'fig') renderFigs(p);
    else if (state.tab === 'draft') renderDraft(p);
    else if (window.SKBoard) window.SKBoard.render(p);
  }

  /* ---------- 画面：全単元を通した検索 ---------- */
  function renderAllSearch(m) {
    const words = state.allQ.trim().toLowerCase().split(/\s+/), hits = [];
    D.units.map(eu).sort((a, b) => a.grade - b.grade || a.order - b.order).forEach(u => resourcesOf(u.id).forEach(r => {
      const hay = [r.title, r.provider, r.desc, r.type, (r.keywords || []).join(' '), u.name, store.memo[r.id] || ''].join(' ').toLowerCase();
      if (words.every(w => hay.includes(w))) hits.push({ r: r, u: u });
    }));
    const max = 200;
    m.innerHTML = `<div class="unit-head"><h2>「${esc(state.allQ.trim())}」の検索結果</h2>
        <div class="meta">全単元の資料から ${hits.length}件${hits.length > max ? '（はじめの' + max + '件を表示）' : ''}　<button type="button" class="btn small ghost" data-act="all-clear">検索をやめる</button></div></div>
      <div class="panel" style="border-top:1px solid var(--line);border-radius:var(--radius);margin-top:14px">
      ${hits.length ? `<div class="cards">${hits.slice(0, max).map(h => { const url = safeUrl(h.r.url); return `<article class="card">
          <div class="badges"><span class="chip">${esc(h.r.type)}</span>${h.r.level ? `<span class="chip ${h.r.level === '教材研究向け' ? 'warm' : 'plain'}">${esc(h.r.level)}</span>` : ''}</div>
          <h3>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(h.r.title)}</a>` : esc(h.r.title)}</h3>
          <div class="prov">${esc(h.r.provider)}</div><p class="desc">${esc(h.r.desc)}</p>
          <div class="acts"><button type="button" class="btn small ghost" data-act="unit" data-id="${h.u.id}" data-g="${h.u.grade}">${h.u.grade}年「${esc(h.u.name)}」を開く</button></div>
        </article>`; }).join('')}</div>` : '<div class="empty">見つかりませんでした。言葉を短くするか、別の言葉で試してください。</div>'}</div>`;
  }

  /* ---------- 単元名・順番・時数の編集 ---------- */
  function unitRow(u) {
    return `<tr data-id="${u.id}"><td><input type="text" name="name" value="${esc(u.name)}" required></td>
      <td><input type="text" name="hours" inputmode="numeric" value="${u.hours}" style="width:4em"> 時間</td>
      <td style="white-space:nowrap"><button type="button" class="btn small ghost" data-act="urow-up">↑</button> <button type="button" class="btn small ghost" data-act="urow-down">↓</button></td></tr>`;
  }
  function unitsDialog() {
    openDialog(`<h2>${state.grade}年の単元を編集</h2>
      <p class="count">お使いの教科書や年間指導計画に合わせて、単元名・順番・時数を変えられます。資料やたたき台はそのまま引き継がれます。</p>
      <form class="form" id="units-form"><table class="tbl"><thead><tr><th>単元名</th><th>時数</th><th>順番</th></tr></thead>
        <tbody id="unit-rows">${unitsOf(state.grade).map(unitRow).join('')}</tbody></table>
        <p class="count" id="unit-total"></p>
        <div class="dlg-acts"><button type="button" class="btn danger" data-act="units-reset">初めの内容に戻す</button><span style="flex:1"></span>
          <button type="button" class="btn ghost" data-act="dlg-close">やめる</button><button type="submit" class="btn">保存する</button></div></form>`);
    unitTotal();
  }
  function unitTotal() {
    const t = $('#unit-total'); if (!t) return;
    const sum = Array.from(document.querySelectorAll('#unit-rows [name=hours]')).reduce((a, i) => a + (parseInt(i.value, 10) || 0), 0);
    t.textContent = '合計 ' + sum + '時間（標準授業時数：3年70・4年90・5年100・6年105）';
  }
  function saveUnitsForm() {
    Array.from(document.querySelectorAll('#unit-rows tr')).forEach((tr, i) => {
      const name = $('[name=name]', tr).value.trim(), hours = parseInt($('[name=hours]', tr).value, 10);
      const base = D.units.find(u => u.id === tr.dataset.id);
      store.unitEdits[tr.dataset.id] = { name: name || base.name, hours: hours > 0 ? hours : base.hours, order: i + 1 };
    });
    save(); closeDialog(); renderUnits(); renderMain(); toast('保存しました');
  }

  /* ---------- 画面：資料 ---------- */
  function filtered(u) {
    const f = state.f, q = f.q.trim().toLowerCase();
    return resourcesOf(u.id).filter(r => {
      if (f.types.size && !f.types.has(r.type)) return false;
      if (f.use && !(r.use || []).includes(f.use)) return false;
      if (f.level && r.level !== f.level) return false;
      if (f.fav && !store.fav[r.id]) return false;
      if (q) {
        const hay = [r.title, r.provider, r.desc, r.type, (r.keywords || []).join(' '), store.memo[r.id] || ''].join(' ').toLowerCase();
        if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
      }
      return true;
    });
  }

  function renderRes(p) {
    const u = unitOf(state.unitId), f = state.f;
    const chip = (act, val, label, on) => `<button type="button" class="fchip" data-act="${act}" data-v="${esc(val)}" aria-pressed="${on}">${esc(label)}</button>`;
    p.innerHTML = `
      <p class="notice">資料を使う前に、提供元の利用規約を確認してください。画像や文章を印刷・配付するときは、出典の表示や学校での利用条件に注意が必要です。</p>
      <div class="toolbar">
        <input type="search" class="search" id="res-q" placeholder="この単元の資料をキーワードでさがす" value="${esc(f.q)}" aria-label="単元内の資料を検索">
        <button type="button" class="btn" data-act="res-add">＋ 資料を追加</button>
        <button type="button" class="btn ghost" data-act="list-copy">一覧表をコピー</button>
        <button type="button" class="btn ghost" data-act="list-print">一覧表を印刷</button>
      </div>
      <div class="filters">
        <div class="frow"><span class="lbl">種類</span>${TYPES.map(t => chip('f-type', t, t, f.types.has(t))).join('')}</div>
        <div class="frow"><span class="lbl">使いどころ</span>${USES.map(t => chip('f-use', t, t, f.use === t)).join('')}</div>
        <div class="frow"><span class="lbl">対象</span>${LEVELS.map(t => chip('f-level', t, t, f.level === t)).join('')}
          ${chip('f-fav', '1', '★ お気に入りだけ', f.fav)}
          <button type="button" class="btn small ghost" data-act="f-clear">絞り込みを解除</button></div>
      </div>
      <div id="res-list"></div>
      ${u.searches && u.searches.length ? `<h3 class="section-title">このキーワードで検索する</h3>
        <p class="count">収録していない資料は、検索でさがせます（検索サイトが新しいタブで開きます）。</p>
        <div class="searches">${u.searches.map(s => `<a class="btn ghost" href="${esc(searchUrl(s.q))}" target="_blank" rel="noopener noreferrer">🔍 ${esc(s.label)}</a>`).join('')}</div>` : ''}`;
    renderResList();
  }

  function renderResList() {
    const box = $('#res-list'); if (!box) return;
    const u = unitOf(state.unitId), list = filtered(u), all = resourcesOf(u.id).length;
    if (!all) { box.innerHTML = '<div class="empty">この単元の資料はまだ収録していません。「＋ 資料を追加」で自分の資料を登録できます。</div>'; return; }
    box.innerHTML = `<p class="count">${all}件のうち ${list.length}件を表示</p>` +
      (list.length ? `<div class="cards">${list.map(card).join('')}</div>` : '<div class="empty">条件に合う資料がありません。絞り込みを解除するか、下の検索ボタンを使ってください。</div>');
  }

  function card(r) {
    const url = safeUrl(r.url), fav = !!store.fav[r.id], used = !!store.used[r.id], broken = !!store.broken[r.id], memo = store.memo[r.id] || '';
    return `<article class="card ${broken ? 'broken' : ''}" data-id="${esc(r.id)}">
      <div class="badges">
        <span class="chip">${esc(r.type)}</span>
        ${r.level ? `<span class="chip ${r.level === '教材研究向け' ? 'warm' : 'plain'}">${esc(r.level)}</span>` : ''}
        ${r.builtin ? '' : '<span class="chip plain">自分で追加</span>'}
        ${broken ? '<span class="chip danger">リンク切れの印あり</span>' : ''}
        ${!broken && isStale(r) ? '<span class="chip danger">要確認</span>' : ''}
      </div>
      <h3>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>` : esc(r.title)}</h3>
      <div class="prov">${esc(r.provider)}</div>
      <p class="desc">${esc(r.desc)}</p>
      <dl>
        <dt>使いどころ</dt><dd>${(r.use || []).map(esc).join('・') || '—'}</dd>
        <dt>利用条件</dt><dd>${esc(r.terms || '提供元の利用規約を確認してください')}</dd>
        <dt>最終確認日</dt><dd>${esc(r.checked || '未確認')}</dd>
      </dl>
      <div class="url">${esc(r.url)}</div>
      ${state.memoOpen === r.id
        ? `<textarea id="memo-input" placeholder="授業で使った感想や注意点など（児童の個人情報は書かないでください）">${esc(memo)}</textarea>
           <div><button type="button" class="btn small" data-act="memo-save">メモを保存</button>
           <button type="button" class="btn small ghost" data-act="memo-cancel">やめる</button></div>`
        : (memo ? `<div class="memo">${esc(memo)}</div>` : '')}
      <div class="acts">
        ${url ? `<a class="btn small" href="${esc(url)}" target="_blank" rel="noopener noreferrer">開く</a>` : ''}
        <button type="button" class="btn small ghost" data-act="copy-full">コピー（貼り付け用）</button>
        <button type="button" class="btn small ghost" data-act="copy-url">URLだけコピー</button>
        <button type="button" class="btn small ghost ${fav ? 'on' : ''}" data-act="fav" aria-pressed="${fav}">${fav ? '★ お気に入り' : '☆ お気に入り'}</button>
        <button type="button" class="btn small ghost ${used ? 'on' : ''}" data-act="used" aria-pressed="${used}">${used ? '✓ 使った' : '使った'}</button>
        <button type="button" class="btn small ghost" data-act="memo">メモ</button>
        <button type="button" class="btn small ghost" data-act="checked">今日開けた</button>
        <button type="button" class="btn small ${broken ? 'danger' : 'ghost'}" data-act="broken">${broken ? '印を外す' : 'リンク切れ'}</button>
        <button type="button" class="btn small ghost" data-act="res-edit">修正</button>
        <button type="button" class="btn small danger" data-act="res-del">削除</button>
      </div>
    </article>`;
  }

  function resText(r) { return `「${r.title}」（${r.provider}）\n${r.desc}\n${r.url}`; }
  function resHTML(r) {
    return `<p style="margin:0 0 6pt"><b>「${esc(r.title)}」</b>（${esc(r.provider)}）<br>${esc(r.desc)}<br><a href="${esc(safeUrl(r.url))}">${esc(r.url)}</a></p>`;
  }
  function listTable(u, list, forWord) {
    const b = forWord ? ' style="border:1px solid #000;padding:3pt 5pt;vertical-align:top"' : '';
    const head = ['No.', 'タイトル', '提供元', '種類', '内容', '使いどころ', 'URL'];
    return `<h1 style="font-size:14pt;margin:0 0 4pt">${u.grade}年 社会「${esc(u.name)}」資料一覧</h1>
      <p class="small" style="font-size:9pt;margin:0 0 6pt">${today()} 作成　利用の前に提供元の利用規約を確認してください。</p>
      <table${forWord ? ' border="1" cellspacing="0" style="border-collapse:collapse;font-size:9.5pt;width:100%"' : ''}>
      <thead><tr>${head.map(h => `<th${b}>${h}</th>`).join('')}</tr></thead><tbody>
      ${list.map((r, i) => `<tr><td${b}>${i + 1}</td><td${b}>${esc(r.title)}</td><td${b}>${esc(r.provider)}</td><td${b}>${esc(r.type)}</td><td${b}>${esc(r.desc)}</td><td${b}>${(r.use || []).map(esc).join('・')}</td><td${b} class="url">${esc(r.url)}</td></tr>`).join('')}
      </tbody></table>`;
  }
  function listPlain(u, list) {
    return `${u.grade}年 社会「${u.name}」資料一覧\n` + list.map((r, i) => [i + 1, r.title, r.provider, r.type, r.desc, (r.use || []).join('・'), r.url].join('\t')).join('\n');
  }

  function resForm(r) {
    const v = r || { type: TYPES[5], use: [], level: LEVELS[0] };
    openDialog(`<h2>${r ? '資料を修正' : '資料を追加'}</h2>
      <form class="form" id="res-form" data-id="${esc(r ? r.id : '')}">
        <label>タイトル<input type="text" name="title" required value="${esc(v.title)}"></label>
        <label>URL（https:// から）<input type="url" name="url" required placeholder="https://" value="${esc(v.url)}"></label>
        <label>提供元<input type="text" name="provider" value="${esc(v.provider)}"></label>
        <label>種類<select name="type">${TYPES.map(t => `<option ${v.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label>内容の短い説明<textarea name="desc" rows="3">${esc(v.desc)}</textarea></label>
        <div><span style="font-size:.9rem;color:var(--sub)">授業での使いどころ</span>
          <div class="checks">${USES.map(x => `<label><input type="checkbox" name="use" value="${x}" ${(v.use || []).includes(x) ? 'checked' : ''}>${x}</label>`).join('')}</div></div>
        <label>対象<select name="level">${LEVELS.map(t => `<option ${v.level === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label>利用条件のメモ<input type="text" name="terms" placeholder="例：出典表示が必要、授業での利用可 など" value="${esc(v.terms)}"></label>
        <div class="dlg-acts"><button type="button" class="btn ghost" data-act="dlg-close">やめる</button><button type="submit" class="btn">保存する</button></div>
      </form>`);
  }
  function saveResForm(form) {
    const fd = new FormData(form), id = form.dataset.id;
    const url = safeUrl(fd.get('url'));
    if (!url) { toast('URLは http:// または https:// で始めてください'); return; }
    const data = { title: String(fd.get('title')).trim(), url: url, provider: String(fd.get('provider')).trim(), type: fd.get('type'), desc: String(fd.get('desc')).trim(), use: fd.getAll('use'), level: fd.get('level'), terms: String(fd.get('terms')).trim() };
    if (!id) {
      store.custom.push(Object.assign({ id: 'my-' + Date.now().toString(36), unit: state.unitId, checked: today() }, data));
    } else if (id.startsWith('my-')) {
      const t = store.custom.find(r => r.id === id); if (t) Object.assign(t, data);
    } else {
      store.overrides[id] = data;
    }
    if (id) { delete store.broken[id]; store.checked[id] = today(); }
    save(); closeDialog(); renderResList(); toast('保存しました');
  }

  /* ---------- 画面：図・グラフ ---------- */
  function renderFigs(p) {
    const u = unitOf(state.unitId), list = figsOf(u.id);
    const nPhoto = D.photoIndex[u.id] || 0;
    if (!list.length && !nPhoto) { p.innerHTML = '<div class="empty">この単元の図・グラフ・写真はまだ収録していません。</div>'; return; }
    p.innerHTML = (nPhoto ? `<h3 class="section-title" style="margin-top:0">写真（${nPhoto}）</h3>
      <p class="notice info">省庁などの公的機関が、出典を示せば複製・加工できると定めている写真です。印刷や配付のときは、写真ごとの「出典」をそのまま示してください（印刷ボードに入れると自動で付きます）。</p>
      <div class="figs" id="photos"><div class="empty">写真を読み込んでいます…</div></div>
      <h3 class="section-title">図・グラフ（${list.length}）</h3>` : '') + (!list.length ? '' : `<p class="notice info">公的な統計などの数値をもとに、このツールの中で描いたグラフ・図です。そのまま印刷ボードに入れたり、画像としてコピーしたりできます。数値は「いつの数値か」を確かめ、新しい数値は出典で確認してください。</p>
      <div class="figs">${list.map(f => { const t = SKCharts.dataTable(f), url = safeUrl(f.sourceUrl); return `<article class="card fig" data-fid="${esc(f.id)}">
        <div class="fig-svg">${SKCharts.svg(f)}</div>
        <div class="acts" style="border-top:0;padding-top:0">
          <button type="button" class="btn small" data-act="fig-board">印刷ボードに入れる</button>
          <button type="button" class="btn small ghost" data-act="fig-copy">画像をコピー</button>
          <button type="button" class="btn small ghost" data-act="fig-save">画像を保存</button>
          <button type="button" class="btn small ghost" data-act="fig-table">数値の表をコピー</button>
          ${url ? `<a class="btn small ghost" href="${esc(url)}" target="_blank" rel="noopener noreferrer">出典を開く</a>` : ''}
        </div>
        ${f.hint ? `<p class="desc"><b>読み取りのヒント：</b>${esc(f.hint)}</p>` : ''}
        <dl><dt>出典</dt><dd>${esc(f.source)}</dd><dt>いつの数値</dt><dd>${esc(f.asOf || '—')}</dd>
          ${f.note ? `<dt>注</dt><dd>${esc(f.note)}</dd>` : ''}<dt>利用条件</dt><dd>${esc(f.terms || '出典を示して利用してください')}</dd><dt>数値の確認日</dt><dd>${esc(f.checked || '')}</dd></dl>
        <details><summary>数値の表を見る</summary><div style="overflow:auto"><table class="tbl"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
      </article>`; }).join('')}</div>`);
    if (nPhoto) loadPhotos(u.id).then(renderPhotos, () => { const b = $('#photos'); if (b) b.innerHTML = '<div class="empty">写真を読み込めませんでした。photos フォルダが index.html と同じ場所にあるか確かめてください。</div>'; });
  }

  /* 写真は単元ごとのファイル（photos/単元ID.js）に入っていて、開いたときだけ読み込む */
  const photoLoads = {};
  function loadPhotos(id) {
    window.SHAKAI_PHOTOS = window.SHAKAI_PHOTOS || {};
    return photoLoads[id] || (photoLoads[id] = new Promise((res, rej) => {
      if (window.SHAKAI_PHOTOS[id]) return res(id);
      const sc = document.createElement('script'); sc.src = 'photos/' + id + '.js';
      sc.onload = () => res(id); sc.onerror = () => { delete photoLoads[id]; rej(); };
      document.head.appendChild(sc);
    }));
  }
  function renderPhotos(id) {
    const box = $('#photos'); if (!box || state.unitId !== id || state.tab !== 'fig') return;
    box.innerHTML = (window.SHAKAI_PHOTOS[id] || []).map(ph => { const url = safeUrl(ph.pageUrl); return `<article class="card fig photo" data-pid="${esc(ph.id)}">
        <div class="fig-svg"><img src="${ph.src}" alt="${esc(ph.title)}" loading="lazy"></div>
        <h3>${esc(ph.title)}</h3>
        <p class="desc">${esc(ph.desc)}</p>
        <div class="acts" style="border-top:0;padding-top:0">
          <button type="button" class="btn small" data-act="ph-board">印刷ボードに入れる</button>
          <button type="button" class="btn small ghost" data-act="ph-copy">画像をコピー</button>
          <button type="button" class="btn small ghost" data-act="ph-save">画像を保存</button>
          <button type="button" class="btn small ghost" data-act="ph-credit">出典をコピー</button>
          ${url ? `<a class="btn small ghost" href="${esc(url)}" target="_blank" rel="noopener noreferrer">掲載ページを開く</a>` : ''}
        </div>
        ${ph.hint ? `<p class="desc"><b>使いどころ：</b>${esc(ph.hint)}</p>` : ''}
        <dl><dt>出典</dt><dd>${esc(ph.credit)}</dd><dt>利用条件</dt><dd>${esc(ph.license)}${safeUrl(ph.termsUrl) ? `（<a href="${esc(safeUrl(ph.termsUrl))}" target="_blank" rel="noopener noreferrer">利用規約</a>）` : ''}</dd><dt>確認日</dt><dd>${esc(ph.checked || '')}</dd></dl>
      </article>`; }).join('');
  }
  async function photoAction(act, ph) {
    try {
      if (act === 'ph-credit') return copyText(ph.credit);
      if (act === 'ph-board') { await window.SKBoard.addImage({ src: ph.src, w: ph.w, h: ph.h, title: ph.title, source: String(ph.credit).replace(/^出典[：:]\s*/, '') }); return toast('印刷ボードに入れました'); }
      const blob = await (await fetch(ph.src)).blob();
      if (act === 'ph-copy') {
        try {
          const img = await createImageBitmap(blob), c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
          const png = await new Promise(r => c.toBlob(r, 'image/png'));
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]); return toast('画像をコピーしました。出典も忘れずに示してください');
        } catch (e) { toast('コピーできないため、画像を保存します'); }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ph.title + '.jpg';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (e) { toast('画像を扱えませんでした'); }
  }
  function figTableHTML(f) {
    const t = SKCharts.dataTable(f), b = ' style="border:1px solid #000;padding:3pt 5pt"';
    return { html: `<p style="margin:0 0 4pt"><b>${esc(f.title)}</b></p><table border="1" cellspacing="0" style="border-collapse:collapse;font-size:10pt"><thead><tr>${t.head.map(h => `<th${b}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td${b}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table><p style="font-size:9pt;margin:4pt 0 0">出典：${esc(f.source)}${f.asOf ? '（' + esc(f.asOf) + '）' : ''}</p>`,
      text: f.title + '\n' + [t.head].concat(t.rows).map(r => r.join('\t')).join('\n') + '\n出典：' + f.source + (f.asOf ? '（' + f.asOf + '）' : '') };
  }
  async function figAction(act, f) {
    try {
      if (act === 'fig-table') { const x = figTableHTML(f); return copyRich(x.html, x.text); }
      const png = await SKCharts.toPng(SKCharts.svg(f));
      if (act === 'fig-board') { await window.SKBoard.addImage({ src: png.src, w: png.w, h: png.h }); return toast('印刷ボードに入れました'); }
      const blob = await new Promise(r => png.canvas.toBlob(r, 'image/png'));
      if (act === 'fig-copy') {
        try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); return toast('画像をコピーしました'); }
        catch (e) { toast('コピーできないため、画像を保存します'); }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.title + '.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (e) { toast('画像にできませんでした'); }
  }

  /* ---------- 画面：たたき台 ---------- */
  const draftOf = id => store.drafts[id] || D.drafts[id] || null;
  const CRIT = [['chi', '知識・技能'], ['shi', '思考・判断・表現'], ['shu', '主体的に学習に取り組む態度']];

  function draftBody(u, d, forWord) {
    const b = forWord ? ' style="border:1px solid #000;padding:3pt 5pt;vertical-align:top"' : '';
    const tb = forWord ? ' border="1" cellspacing="0" style="border-collapse:collapse;width:100%"' : ' class="tbl"';
    const h = t => forWord ? `<h2 style="font-size:12pt;margin:12pt 0 4pt">${t}</h2>` : `<h3>${t}</h3>`;
    return `${h('1　単元の目標')}<p>${esc(d.goal)}</p>
      ${h('2　評価規準')}
      <table${tb}><thead><tr>${CRIT.map(c => `<th${b}>${c[1]}</th>`).join('')}</tr></thead>
      <tbody><tr>${CRIT.map(c => `<td${b}>${(d.criteria[c[0]] || []).map((x, i) => `${'①②③④⑤⑥'[i] || '・'}${esc(x)}`).join('<br>')}</td>`).join('')}</tr></tbody></table>
      ${h('3　単元の学習問題（例）')}${d.questions.map(q => `<p>・${esc(q)}</p>`).join('')}
      ${h(`4　単元計画（全${d.plan.length}時間）`)}
      <table${tb}><thead><tr><th${b}>過程</th><th${b}>時</th><th${b}>学習内容</th><th${b}>主な資料</th></tr></thead>
      <tbody>${d.plan.map(r => `<tr><td${b}>${esc(r.stage)}</td><td${b}>${esc(r.hour)}</td><td${b}>${esc(r.content)}</td><td${b}>${esc(r.materials)}</td></tr>`).join('')}</tbody></table>
      ${h('5　社会的な見方・考え方を働かせる発問（例）')}${d.hatsumon.map(q => `<p>・${esc(q)}</p>`).join('')}`;
  }
  function draftPlain(u, d) {
    return [`${u.grade}年 社会「${u.name}」ねらい・評価規準・授業構想（たたき台）`, AI_NOTE, '',
      '1　単元の目標', d.goal, '', '2　評価規準',
      ...CRIT.map(c => `【${c[1]}】\n` + (d.criteria[c[0]] || []).map((x, i) => ('①②③④⑤⑥'[i] || '・') + x).join('\n')), '',
      '3　単元の学習問題（例）', ...d.questions.map(q => '・' + q), '',
      `4　単元計画（全${d.plan.length}時間）`, '過程\t時\t学習内容\t主な資料', ...d.plan.map(r => [r.stage, r.hour, r.content, r.materials].join('\t')), '',
      '5　社会的な見方・考え方を働かせる発問（例）', ...d.hatsumon.map(q => '・' + q)].join('\n');
  }
  function draftDoc(u, d, forWord) {
    return `<h1 style="font-size:14pt;margin:0 0 4pt">${u.grade}年 社会「${esc(u.name)}」ねらい・評価規準・授業構想</h1>
      <p style="font-size:9pt;margin:0 0 6pt">${AI_NOTE}</p>` + draftBody(u, d, forWord);
  }

  function renderDraft(p) {
    const u = unitOf(state.unitId), d = draftOf(u.id), mine = !!store.drafts[u.id];
    if (!d) { p.innerHTML = '<div class="empty">この単元のたたき台はまだ収録していません。</div>'; return; }
    if (state.draftEdit) return renderDraftEdit(p, u, d);
    p.innerHTML = `<p class="notice">${AI_NOTE}<br>学習指導要領（平成29年告示）と、国立教育政策研究所の学習評価に関する参考資料の考え方をもとに作成しています。</p>
      <div class="toolbar">
        <button type="button" class="btn" data-act="draft-edit">編集する</button>
        <button type="button" class="btn ghost" data-act="draft-copy">Word用にコピー</button>
        <button type="button" class="btn ghost" data-act="draft-print">印刷</button>
        <span class="grow"></span>
        ${mine ? '<span class="chip warm">自分用に編集済み</span><button type="button" class="btn small danger" data-act="draft-reset">初めの内容に戻す</button>' : ''}
      </div>
      <div class="draft">${draftBody(u, d, false)}</div>`;
  }

  function planRow(r) {
    return `<tr><td><select name="stage">${STAGES.map(s => `<option ${r.stage === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
      <td><input type="text" name="hour" value="${esc(r.hour)}" style="width:3.5em"></td>
      <td><textarea name="content" rows="2" style="min-height:3.4em">${esc(r.content)}</textarea></td>
      <td><textarea name="materials" rows="2" style="min-height:3.4em">${esc(r.materials)}</textarea></td>
      <td><button type="button" class="btn small danger" data-act="plan-del">削除</button></td></tr>`;
  }
  function renderDraftEdit(p, u, d) {
    p.innerHTML = `<form class="draft" id="draft-form">
      <p class="notice info">編集した内容は、このブラウザに自分用として保存されます。児童の氏名などの個人情報は書かないでください。</p>
      <h3>1　単元の目標</h3><textarea name="goal" rows="7">${esc(d.goal)}</textarea>
      <h3>2　評価規準</h3><p class="hint">1行に1つずつ書きます。</p>
      ${CRIT.map(c => `<label>${c[1]}<textarea name="c-${c[0]}" rows="5">${esc((d.criteria[c[0]] || []).join('\n'))}</textarea></label>`).join('')}
      <h3>3　単元の学習問題（例）</h3><p class="hint">1行に1つずつ書きます。</p><textarea name="questions" rows="4">${esc(d.questions.join('\n'))}</textarea>
      <h3>4　単元計画</h3>
      <table class="tbl"><thead><tr><th>過程</th><th>時</th><th>学習内容</th><th>主な資料</th><th></th></tr></thead>
        <tbody id="plan-rows">${d.plan.map(planRow).join('')}</tbody></table>
      <p><button type="button" class="btn small ghost" data-act="plan-add">＋ 時間を追加</button></p>
      <h3>5　発問（例）</h3><p class="hint">1行に1つずつ書きます。</p><textarea name="hatsumon" rows="9">${esc(d.hatsumon.join('\n'))}</textarea>
      <div class="dlg-acts"><button type="button" class="btn ghost" data-act="draft-cancel">やめる</button><button type="submit" class="btn">自分用として保存</button></div>
    </form>`;
  }
  function saveDraftForm(form) {
    const g = n => form.elements[n].value;
    const d = {
      goal: g('goal').trim(),
      criteria: { chi: lines(g('c-chi')), shi: lines(g('c-shi')), shu: lines(g('c-shu')) },
      questions: lines(g('questions')),
      plan: Array.from(form.querySelectorAll('#plan-rows tr')).map(tr => ({
        stage: $('[name=stage]', tr).value, hour: $('[name=hour]', tr).value.trim(),
        content: $('[name=content]', tr).value.trim(), materials: $('[name=materials]', tr).value.trim()
      })),
      hatsumon: lines(g('hatsumon'))
    };
    store.drafts[state.unitId] = d; save();
    state.draftEdit = false; renderPanel(); toast('自分用として保存しました');
  }

  /* ---------- 保存データ・ヘルプ ---------- */
  function dataDialog() {
    openDialog(`<h2>保存データ</h2>
      <p>お気に入り・メモ・追加した資料・編集したたたき台は、このブラウザの中だけに保存されています。別のパソコンで使うときや、念のための控えとして、ファイルに書き出せます。</p>
      <div class="dlg-acts" style="justify-content:flex-start">
        <button type="button" class="btn" data-act="export">ファイルに書き出す</button>
        <button type="button" class="btn ghost" data-act="import">ファイルから読み込む</button>
      </div>
      <p class="count">読み込むと、今の保存データは読み込んだ内容に置きかわります。印刷ボードの画像は、印刷ボードの画面から別に書き出します。</p>
      <div class="dlg-acts"><button type="button" class="btn ghost" data-act="dlg-close">閉じる</button></div>`);
  }
  function download(name, obj) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function helpDialog() {
    openDialog(`<h2>使い方</h2>
      <h3>資料をさがす</h3>
      <ul><li>上の「学年」を選び、左の一覧から単元を選ぶと、資料・サイトがカードで表示されます。</li>
        <li>「種類」「使いどころ」で絞り込めます。「教材研究向け」は、教員が背景を深く調べるための専門的な資料です。</li>
        <li>収録していない資料は、下の「このキーワードで検索する」からさがせます。</li></ul>
      <h3>コピーと印刷</h3>
      <ul><li>「コピー（貼り付け用）」は、タイトル・提供元・説明・URLをまとめてコピーします。指導案や学年だよりに貼れます。</li>
        <li>「一覧表をコピー／印刷」は、表示中の資料を表にします。</li>
        <li>「図・グラフ・写真」の写真は、省庁などが出典を示せば複製・加工できると定めているものだけを収録しています。使うときは写真ごとの出典を示してください。</li>
        <li>「図・グラフ」には、公的な統計の数値からこのツールが描いたグラフや図があります。「印刷ボードに入れる」でそのまま印刷でき、「画像をコピー」でスライドや文書に貼れます。</li>
        <li>「印刷ボード」では、自分で用意した画像や文章を、用紙サイズや1枚に載せる数を選んで印刷できます。1つの資料を複数枚に分けて大きく印刷することもできます。</li></ul>
      <h3>リンクについて</h3>
      <ul><li>収録したリンクは、最終確認日の時点で開けることを確かめています。1年以上たったものには「要確認」と表示します。</li>
        <li>開けなかったときは「リンク切れ」で印を付け、「修正」で新しいURLに直すか「削除」してください。</li></ul>
      <h3>資料を使うときの注意</h3>
      <ul><li>このツールは外部サイトの画像や文章を取り込みません。使う前に、提供元の利用規約を確認してください。</li>
        <li>授業で複製・配付するときは出典を示し、必要な範囲にとどめてください。学校だよりやWebへの掲載は、授業での利用とは条件が異なります。</li>
        <li>教科書や市販の資料集の文章・図版は収録していません。</li>
        <li>メモ欄などに、児童の氏名や個人が分かる情報を書かないでください。</li></ul>
      <h3>たたき台について</h3>
      <ul><li>${AI_NOTE}</li></ul>
      <div class="dlg-acts"><button type="button" class="btn" data-act="dlg-close">閉じる</button></div>`);
  }

  /* ---------- 操作 ---------- */
  function setUI() { store.ui = { grade: state.grade, unitId: state.unitId }; save(); }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act, cardEl = el.closest('.card'), rid = cardEl && cardEl.dataset.id;
    const u = unitOf(state.unitId);
    switch (act) {
      case 'grade':
        state.grade = +el.dataset.g; state.allQ = ''; $('#all-q').value = '';
        if (!u || u.grade !== state.grade) state.unitId = null;
        setUI(); renderGrades(); renderUnits(); renderMain(); break;
      case 'unit':
        if (el.dataset.g) state.grade = +el.dataset.g;
        state.allQ = ''; { const q = $('#all-q'); if (q) q.value = ''; }
        state.unitId = el.dataset.id; state.tab = 'res'; state.draftEdit = false; state.memoOpen = null;
        state.f = { types: new Set(), use: '', level: '', fav: false, q: '' };
        setUI(); renderGrades(); renderUnits(); renderMain(); window.scrollTo(0, 0); break;
      case 'all-clear': state.allQ = ''; $('#all-q').value = ''; renderMain(); break;
      case 'units-edit': unitsDialog(); break;
      case 'units-reset': if (confirm(state.grade + '年の単元名・順番・時数を、初めの内容に戻しますか？')) { unitsOf(state.grade).forEach(x => delete store.unitEdits[x.id]); save(); closeDialog(); renderUnits(); renderMain(); } break;
      case 'urow-up': { const tr = el.closest('tr'); if (tr.previousElementSibling) tr.parentNode.insertBefore(tr, tr.previousElementSibling); break; }
      case 'urow-down': { const tr = el.closest('tr'); if (tr.nextElementSibling) tr.parentNode.insertBefore(tr.nextElementSibling, tr); break; }
      case 'tab': state.tab = el.dataset.tab; state.draftEdit = false; renderMain(); break;
      case 'f-type': { const v = el.dataset.v; state.f.types.has(v) ? state.f.types.delete(v) : state.f.types.add(v); renderPanel(); break; }
      case 'f-use': state.f.use = state.f.use === el.dataset.v ? '' : el.dataset.v; renderPanel(); break;
      case 'f-level': state.f.level = state.f.level === el.dataset.v ? '' : el.dataset.v; renderPanel(); break;
      case 'f-fav': state.f.fav = !state.f.fav; renderPanel(); break;
      case 'f-clear': state.f = { types: new Set(), use: '', level: '', fav: false, q: '' }; renderPanel(); break;

      case 'copy-full': { const r = findRes(rid); copyRich(resHTML(r), resText(r)); break; }
      case 'copy-url': copyText(findRes(rid).url); break;
      case 'fav': store.fav[rid] ? delete store.fav[rid] : store.fav[rid] = true; save(); renderResList(); break;
      case 'used': store.used[rid] ? delete store.used[rid] : store.used[rid] = today(); save(); renderResList(); break;
      case 'memo': state.memoOpen = rid; renderResList(); { const t = $('#memo-input'); if (t) t.focus(); } break;
      case 'memo-save': { const v = $('#memo-input').value.trim(); v ? store.memo[rid] = v : delete store.memo[rid]; state.memoOpen = null; save(); renderResList(); break; }
      case 'memo-cancel': state.memoOpen = null; renderResList(); break;
      case 'checked': store.checked[rid] = today(); delete store.broken[rid]; save(); renderResList(); toast('最終確認日を今日にしました'); break;
      case 'broken': store.broken[rid] ? delete store.broken[rid] : store.broken[rid] = today(); save(); renderResList(); break;
      case 'res-add': resForm(null); break;
      case 'res-edit': resForm(findRes(rid)); break;
      case 'res-del': {
        const r = findRes(rid);
        if (!confirm(`「${r.title}」を一覧から削除しますか？`)) break;
        if (r.builtin) store.hidden[rid] = true; else store.custom = store.custom.filter(x => x.id !== rid);
        save(); renderResList(); break;
      }
      case 'list-copy': { const l = filtered(u); copyRich(listTable(u, l, true), listPlain(u, l)); break; }
      case 'list-print': printHTML('<div class="doc">' + listTable(u, filtered(u), false) + '</div>', 'size:A4 landscape;margin:12mm'); break;

      case 'fig-board': case 'fig-copy': case 'fig-save': case 'fig-table': { const f = D.figures.find(x => x.id === el.closest('.fig').dataset.fid); if (f) figAction(act, f); break; }
      case 'ph-board': case 'ph-copy': case 'ph-save': case 'ph-credit': { const ph = ((window.SHAKAI_PHOTOS || {})[state.unitId] || []).find(x => x.id === el.closest('.photo').dataset.pid); if (ph) photoAction(act, ph); break; }
      case 'draft-edit': state.draftEdit = true; renderPanel(); break;
      case 'draft-cancel': state.draftEdit = false; renderPanel(); break;
      case 'draft-copy': { const d = draftOf(u.id); copyRich(draftDoc(u, d, true), draftPlain(u, d)); break; }
      case 'draft-print': printHTML('<div class="doc">' + draftDoc(u, draftOf(u.id), false).replace(/class="tbl"/g, '') + '</div>', 'size:A4 portrait;margin:15mm'); break;
      case 'draft-reset': if (confirm('自分用に編集した内容を消して、初めの内容に戻しますか？')) { delete store.drafts[u.id]; save(); renderPanel(); } break;
      case 'plan-add': $('#plan-rows').insertAdjacentHTML('beforeend', planRow({ stage: '調べる', hour: String($('#plan-rows').children.length + 1), content: '', materials: '' })); break;
      case 'plan-del': el.closest('tr').remove(); break;

      case 'open-help': helpDialog(); break;
      case 'open-data': dataDialog(); break;
      case 'dlg-close': closeDialog(); break;
      case 'export': download('shakai-kyozai-' + today() + '.json', { app: 'shakai-kyozai', version: 1, exportedAt: today(), store: store }); break;
      case 'import': $('#import-file').click(); break;
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'res-q') { state.f.q = e.target.value; renderResList(); }
    if (e.target.id === 'all-q') { state.allQ = e.target.value; renderMain(); }
    if (e.target.name === 'hours' && e.target.closest('#unit-rows')) unitTotal();
  });
  document.addEventListener('submit', e => {
    if (e.target.id === 'res-form') { e.preventDefault(); saveResForm(e.target); }
    if (e.target.id === 'units-form') { e.preventDefault(); saveUnitsForm(); }
    if (e.target.id === 'draft-form') { e.preventDefault(); saveDraftForm(e.target); }
  });
  $('#import-file').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const obj = JSON.parse(fr.result);
        if (obj.app !== 'shakai-kyozai' || !obj.store) throw new Error('形式がちがいます');
        if (!confirm('今の保存データを、読み込んだ内容に置きかえます。よろしいですか？')) return;
        store = Object.assign(blank(), obj.store);
        store.custom = (store.custom || []).filter(r => r && safeUrl(r.url));
        save(); closeDialog(); renderGrades(); renderUnits(); renderMain(); toast('読み込みました');
      } catch (err) { toast('このファイルは読み込めませんでした'); }
    };
    fr.readAsText(file); e.target.value = '';
  });
  $('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') closeDialog(); });

  /* 印刷ボードなど、ほかのファイルから使う部品 */
  window.SK = { esc: esc, toast: toast, download: download, today: today, $: $, state: state };

  renderGrades(); renderUnits(); renderMain();
})();
