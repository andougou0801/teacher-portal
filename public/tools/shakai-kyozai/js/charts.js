/* グラフ・図の描画。収録した数値から、このツールの中でSVGを組み立てます（外部の画像は使いません）。
   白黒印刷でも読み取れるよう、色だけに頼らず、項目名と数値をグラフに直接書き入れます。 */
(function () {
  'use strict';
  const W = 960, H = 600;
  const COLORS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
  const OTHER = '#b9b9b9';
  const INK = '#191919', SUB = '#555555', GRID = '#d9d9d9';
  const FONT = '"BIZ UDPGothic","Yu Gothic","Hiragino Sans","Meiryo",sans-serif';
  const DASH = ['', '', '10 5', '3 4', '12 4 3 4', '', '10 5', '3 4'];

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => v == null ? '' : Number(v).toLocaleString('ja-JP', { maximumFractionDigits: Math.abs(v) < 1 ? 3 : Math.abs(v) < 10 ? 2 : 1 });
  const color = (i, name) => /^その他/.test(name || '') ? OTHER : COLORS[i % COLORS.length];
  const T = (x, y, s, o) => {
    o = o || {};
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${o.size || 16}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'start'}"${o.bold ? ' font-weight="700"' : ''}${o.halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"' : ''}>${esc(s)}</text>`;
  };
  function wrap(s, n) { s = String(s); const out = []; for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n)); return out; }
  const cw = ch => ch.charCodeAt(0) < 128 ? 0.58 : 1;                    // 半角は幅をせまく数える
  const tw = s => Array.from(String(s)).reduce((a, c) => a + cw(c), 0);
  function wrapW(s, units) {
    const out = []; let cur = '', w = 0;
    for (const c of Array.from(String(s))) { if (w + cw(c) > units && cur) { out.push(cur); cur = ''; w = 0; } cur += c; w += cw(c); }
    if (cur) out.push(cur); return out;
  }
  function lines(x, y, arr, o) { return arr.map((l, i) => T(x, y + i * ((o && o.size || 16) * 1.25), l, o)).join(''); }

  function scale(vals) {
    const v = vals.filter(x => x != null), max = Math.max(0, ...v), min = Math.min(0, ...v);
    const raw = (max - min) / 5 || 1, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    const step = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
    const top = Math.ceil(max / step - 1e-9) * step, bottom = Math.floor(min / step + 1e-9) * step, ticks = [];
    for (let t = bottom; t <= top + step / 2; t += step) ticks.push(Math.round(t / step) * step);
    return { top: top, bottom: bottom, ticks: ticks };
  }

  function frame(f, body) {
    const foot = '出典：' + (f.source || '') + (f.asOf ? '　／　' + f.asOf : '');
    const fs = foot.length > 62 ? 12 : 14;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family='${FONT}' role="img" aria-label="${esc(f.title)}">
<rect width="${W}" height="${H}" fill="#ffffff"/>
${T(W / 2, 40, f.title, { size: f.title.length > 30 ? 21 : 26, bold: true, anchor: 'middle' })}
${body}
${T(W - 20, H - 14, foot.length > 78 ? foot.slice(0, 77) + '…' : foot, { size: fs, fill: SUB, anchor: 'end' })}
</svg>`;
  }

  function yAxis(sc, x0, x1, y0, y1, unit) {
    const Y = v => y1 - (v - sc.bottom) / (sc.top - sc.bottom) * (y1 - y0);
    let s = unit ? T(x0 - 8, y0 - 14, '（' + unit + '）', { size: 15, fill: SUB, anchor: 'end' }) : '';
    sc.ticks.forEach(t => {
      s += `<line x1="${x0}" x2="${x1}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" stroke="${t === 0 ? INK : GRID}" stroke-width="${t === 0 ? 1.5 : 1}"/>` +
        T(x0 - 8, Y(t) + 5, fmt(t), { size: 15, fill: SUB, anchor: 'end' });
    });
    return { svg: s, Y: Y };
  }
  function legendRows(series, x) {
    let cx = x, rows = 1;
    series.forEach(se => { const w = 22 + String(se.name).length * 17 + 24; if (cx + w > W - 20 && cx > x) { cx = x; rows++; } cx += w; });
    return rows;
  }
  function legend(series, x, y) {
    let s = '', cx = x, cy = y;
    series.forEach((se, i) => {
      const w = 22 + String(se.name).length * 17 + 24;
      if (cx + w > W - 20 && cx > x) { cx = x; cy += 26; }
      s += `<rect x="${cx}" y="${cy - 13}" width="16" height="16" rx="2" fill="${color(i, se.name)}"/>` + T(cx + 22, cy, se.name, { size: 16 });
      cx += w;
    });
    return s;
  }

  function bar(f) {
    const n = f.labels.length, S = f.series, single = S.length === 1;
    const longest = Math.max(...f.labels.map(l => String(l).length));
    const sc = scale([].concat(...S.map(s => s.values)));
    if (single && (n > 10 || longest > 6)) {            // 横向きの棒グラフ
      const x0 = Math.min(300, 40 + longest * 18), x1 = W - 90, y0 = 80, y1 = H - 60, bh = (y1 - y0) / n;
      const X = v => x0 + (v - sc.bottom) / (sc.top - sc.bottom) * (x1 - x0);
      let s = f.unitLabel ? T(x1, y0 - 12, '（' + f.unitLabel + '）', { size: 15, fill: SUB, anchor: 'end' }) : '';
      sc.ticks.forEach(t => { s += `<line x1="${X(t)}" x2="${X(t)}" y1="${y0}" y2="${y1}" stroke="${t === 0 ? INK : GRID}"/>` + T(X(t), y1 + 20, fmt(t), { size: 14, fill: SUB, anchor: 'middle' }); });
      f.labels.forEach((l, i) => {
        const v = S[0].values[i], y = y0 + i * bh + bh * 0.18, h = Math.min(44, bh * 0.64);
        s += T(x0 - 10, y + h / 2 + 6, l, { size: Math.min(18, bh * 0.5), anchor: 'end' });
        if (v != null) s += `<rect x="${Math.min(X(0), X(v))}" y="${y}" width="${Math.abs(X(v) - X(0))}" height="${h}" rx="3" fill="${COLORS[0]}"/>` + T(X(v) + 8, y + h / 2 + 6, fmt(v), { size: 16, bold: true });
      });
      return frame(f, s);
    }
    const x0 = 90, x1 = W - 30, y0 = single ? 90 : 94 + legendRows(S, 90) * 26, y1 = H - 100, band = (x1 - x0) / n;
    const ax = yAxis(sc, x0, x1, y0, y1, f.unitLabel);
    const bw = Math.min(64, band * 0.74 / S.length);
    let s = ax.svg + (single ? '' : legend(S, x0, 78));
    f.labels.forEach((l, i) => {
      const cx = x0 + band * (i + 0.5);
      S.forEach((se, k) => {
        const v = se.values[i]; if (v == null) return;
        const x = cx - bw * S.length / 2 + k * bw, y = Math.min(ax.Y(v), ax.Y(0)), h = Math.abs(ax.Y(v) - ax.Y(0));
        s += `<rect x="${(x + 1).toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color(k, se.name)}"/>`;
        if (n * S.length <= 16) s += T(x + bw / 2, (v >= 0 ? y - 6 : y + h + 18), fmt(v), { size: bw < 34 ? 12 : 15, bold: true, anchor: 'middle' });
      });
      s += lines(cx, y1 + 24, wrapW(l, Math.max(2, (band - 4) / 16)).slice(0, 3), { size: 16, anchor: 'middle' });
    });
    return frame(f, s);
  }

  function line(f) {
    const n = f.labels.length, S = f.series;
    const nums = f.labels.map(l => parseFloat(String(l).replace(/[^\d.\-]/g, '')));
    const prop = nums.every((v, i) => !isNaN(v) && (i === 0 || v > nums[i - 1])) && /\d{4}/.test(String(f.labels[0]));
    const nameLen = Math.max(...S.map(s => String(s.name).length));
    const top = S.length > 1 && nameLen > 9;
    const x0 = 90, x1 = W - (S.length > 1 && !top ? 40 + nameLen * 17 : 60), y0 = top ? 94 + legendRows(S, 90) * 26 : 90, y1 = H - 90;
    const sc = scale([].concat(...S.map(s => s.values)));
    const ax = yAxis(sc, x0, x1, y0, y1, f.unitLabel);
    const X = i => n === 1 ? (x0 + x1) / 2 : prop ? x0 + 20 + (nums[i] - nums[0]) / (nums[n - 1] - nums[0]) * (x1 - x0 - 40) : x0 + 20 + i / (n - 1) * (x1 - x0 - 40);
    let s = ax.svg;
    const every = Math.ceil(n / 12); let lastX = -99;
    f.labels.forEach((l, i) => {
      const gap = String(l).length * 15 + 12; if (i !== n - 1 && (i % every || X(i) - lastX < gap || X(n - 1) - X(i) < gap)) return;
      lastX = X(i);
      s += `<line x1="${X(i)}" x2="${X(i)}" y1="${y1}" y2="${y1 + 6}" stroke="${INK}"/>` + T(X(i), y1 + 26, l, { size: 15, anchor: 'middle' });
    });
    const ends = [];
    S.forEach((se, k) => {
      const c = color(k, se.name); let d = '', pen = false, last = null;
      se.values.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + ax.Y(v).toFixed(1) + ' '; pen = true; last = i; });
      s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"${DASH[k] ? ` stroke-dasharray="${DASH[k]}"` : ''}/>`;
      se.values.forEach((v, i) => {
        if (v == null) return; const x = X(i), y = ax.Y(v), m = k % 4;
        s += m === 0 ? `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="#fff" stroke-width="1.5"/>`
          : m === 1 ? `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${c}" stroke="#fff" stroke-width="1.5"/>`
            : m === 2 ? `<path d="M${x} ${y - 7}L${x + 6.5} ${y + 5}L${x - 6.5} ${y + 5}Z" fill="${c}" stroke="#fff" stroke-width="1.5"/>`
              : `<path d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}Z" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
      });
      if (S.length === 1 && n <= 16) se.values.forEach((v, i) => { if (v != null && (i === 0 || i === n - 1 || n <= 9)) s += T(X(i), ax.Y(v) - 12, fmt(v), { size: 14, bold: true, anchor: 'middle', halo: true }); });
      if (last != null) ends.push({ y: ax.Y(se.values[last]), name: se.name, v: se.values[last], x: X(last) });
    });
    if (top) s += legend(S, x0, 78);
    else if (S.length > 1) {
      ends.sort((a, b) => a.y - b.y);
      for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 21) ends[i].y = ends[i - 1].y + 21;
      for (let i = ends.length - 1; i >= 0; i--) { const lim = y1 - (ends.length - 1 - i) * 21; if (ends[i].y > lim) ends[i].y = lim; }
      ends.forEach(e => { s += T(x1 + 2, e.y + 6, e.name, { size: 16, bold: true }); });
    }
    return frame(f, s);
  }

  function band(f) {
    const S = f.series, x0 = S.length > 1 ? 150 : 60, x1 = W - 60, bh = S.length > 1 ? Math.min(90, 300 / S.length) : 120;
    let y = 100, s = '';
    [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].forEach(t => { const x = x0 + (x1 - x0) * t / 100; s += T(x, y - 8, t, { size: 14, fill: SUB, anchor: 'middle' }); });
    s += T(x1 + 8, y - 8, '％', { size: 14, fill: SUB });
    S.forEach(se => {
      const total = se.values.reduce((a, v) => a + (v || 0), 0) || 100; let acc = 0;
      if (S.length > 1) s += lines(x0 - 10, y + bh / 2 + 6, wrap(se.name, 7), { size: 16, anchor: 'end', bold: true });
      se.values.forEach((v, i) => {
        if (!v) return; const xa = x0 + (x1 - x0) * acc / total, w = (x1 - x0) * v / total; acc += v;
        s += `<rect x="${(xa + 1).toFixed(1)}" y="${y}" width="${Math.max(0.5, w - 2).toFixed(1)}" height="${bh}" fill="${color(i, f.labels[i])}"/>`;
        const name = String(f.labels[i]);
        if (w > 44) {
          const per = Math.max(1, Math.floor((w - 8) / 18)), ls = wrap(name, per).slice(0, 3), top = y + bh / 2 - (ls.length * 21) / 2 + 6;
          if (w > 62 || name.length <= 2) s += lines(xa + w / 2, top, ls, { size: 17, bold: true, anchor: 'middle', halo: true });
          s += T(xa + w / 2, (w > 62 || name.length <= 2 ? top + ls.length * 21 + 2 : y + bh / 2 + 6), fmt(v) + (w > 62 ? '％' : ''), { size: 15, anchor: 'middle', halo: true });
        }
      });
      for (let t = 0; t <= 100; t += 10) { const x = x0 + (x1 - x0) * t / 100; s += `<line x1="${x}" x2="${x}" y1="${y - 4}" y2="${y}" stroke="${INK}"/>`; }
      y += bh + 26;
    });
    // 凡例（すべての項目と数値）
    let lx = 60, ly = y + 26;
    f.labels.forEach((l, i) => {
      const txt = l + '　' + S.map(se => fmt(se.values[i]) + '％').join('／'), w = 30 + txt.length * 17 + 20;
      if (lx + w > W - 30) { lx = 60; ly += 32; }
      s += `<rect x="${lx}" y="${ly - 14}" width="18" height="18" rx="2" fill="${color(i, l)}"/>` + T(lx + 26, ly + 1, txt, { size: 17 });
      lx += w;
    });
    if (S.length > 1) s += T(60, ly + 34, '※ 数値は ' + S.map(se => se.name).join('／') + ' の順', { size: 14, fill: SUB });
    return frame(f, s);
  }

  function pie(f) {
    const vals = f.series[0].values, total = vals.reduce((a, v) => a + (v || 0), 0) || 100, cx = 300, cy = 310, r = 200;
    let a = -Math.PI / 2, s = '';
    vals.forEach((v, i) => {
      if (!v) return; const b = a + Math.PI * 2 * v / total, big = b - a > Math.PI ? 1 : 0;
      const p = (ang, rad) => (cx + Math.cos(ang) * rad).toFixed(1) + ' ' + (cy + Math.sin(ang) * rad).toFixed(1);
      s += vals.filter(Boolean).length === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color(i, f.labels[i])}"/>`
        : `<path d="M${cx} ${cy}L${p(a, r)}A${r} ${r} 0 ${big} 1 ${p(b, r)}Z" fill="${color(i, f.labels[i])}" stroke="#fff" stroke-width="2"/>`;
      if (v / total >= 0.06) { const m = (a + b) / 2; s += T(cx + Math.cos(m) * r * 0.66, cy + Math.sin(m) * r * 0.66 + 6, fmt(v) + '％', { size: 17, bold: true, anchor: 'middle', halo: true }); }
      a = b;
    });
    const lh = Math.min(40, 380 / f.labels.length);
    f.labels.forEach((l, i) => {
      const y = 130 + i * lh;
      s += `<rect x="560" y="${y - 15}" width="20" height="20" rx="2" fill="${color(i, l)}"/>` + T(590, y + 2, l + '　' + fmt(vals[i]) + '％', { size: Math.min(19, lh * 0.55) });
    });
    return frame(f, s);
  }

  function table(f) {
    const rows = f.rows || [], all = [f.labels].concat(rows), cols = f.labels.length, x0 = 40, wAll = W - 80, y0 = 66, maxH = H - 106;
    const weight = f.labels.map((_, c) => Math.min(34, Math.max(4, ...all.map(r => tw(r[c] == null ? '' : r[c])))));
    const sum = weight.reduce((p, q) => p + q, 0), colW = weight.map(w => wAll * w / sum);
    let size = 21, cells, heights;
    for (; size >= 9; size--) {
      cells = all.map(r => f.labels.map((_, c) => wrapW(r[c] == null ? '' : r[c], Math.max(2, (colW[c] - 18) / size))));
      heights = cells.map(r => Math.max(...r.map(l => l.length)) * size * 1.3 + size * 0.9);
      if (heights.reduce((p, q) => p + q, 0) <= maxH) break;
    }
    let s = '', y = y0;
    cells.forEach((r, ri) => {
      let x = x0; const h = heights[ri];
      if (ri === 0) s += `<rect x="${x0}" y="${y}" width="${wAll}" height="${h}" fill="#e8eef2"/>`;
      r.forEach((ls, c) => {
        const num = ri > 0 && c > 0 && ls.length === 1 && /^[\d,.\-−]+$/.test(ls[0]);
        s += lines(num ? x + colW[c] - 9 : x + 9, y + (h - ls.length * size * 1.3) / 2 + size * 1.02, ls, { size: size, bold: ri === 0, anchor: num ? 'end' : 'start' });
        x += colW[c];
      });
      y += h;
      s += `<line x1="${x0}" x2="${x0 + wAll}" y1="${y}" y2="${y}" stroke="${ri === 0 ? INK : GRID}"/>`;
    });
    s += `<line x1="${x0}" x2="${x0 + wAll}" y1="${y0}" y2="${y0}" stroke="${INK}"/>`;
    return frame(f, s);
  }

  function flow(f) {
    const n = f.labels.length, perRow = n <= 4 ? n : Math.ceil(n / 2), rowsN = Math.ceil(n / perRow);
    const gap = 44, bw = Math.min(210, (W - 80 - gap * (perRow - 1)) / perRow), bh = 150;
    const totalW = perRow * bw + (perRow - 1) * gap, x0 = (W - totalW) / 2, yStart = rowsN === 1 ? 200 : 110;
    let s = '';
    f.labels.forEach((l, i) => {
      const r = Math.floor(i / perRow), c = i % perRow, x = x0 + c * (bw + gap), y = yStart + r * (bh + 60);
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="#eef4fb" stroke="${COLORS[0]}" stroke-width="2"/>` +
        `<circle cx="${x + 20}" cy="${y + 20}" r="14" fill="${COLORS[0]}"/>` + T(x + 20, y + 26, i + 1, { size: 16, bold: true, anchor: 'middle', fill: '#fff' });
      const per = Math.max(4, Math.floor((bw - 20) / 21)), ls = wrap(l, per).slice(0, 2);
      s += lines(x + bw / 2, y + 58, ls, { size: 20, bold: true, anchor: 'middle' });
      const sub = (f.subs || [])[i];
      if (sub) s += lines(x + bw / 2, y + 62 + ls.length * 25 + 6, wrap(sub, Math.max(5, Math.floor((bw - 16) / 16))).slice(0, 3), { size: 15, fill: SUB, anchor: 'middle' });
      if (i < n - 1) {
        if (c < perRow - 1) { const ax = x + bw + 6, ay = y + bh / 2; s += `<path d="M${ax} ${ay - 8}h18v-9l14 17l-14 17v-9h-18z" fill="${INK}"/>`; }
        else { const ax = x0 + totalW / 2, ay = y + bh + 12; s += `<path d="M${ax - 8} ${ay}v18h-9l17 14l17 -14h-9v-18z" fill="${INK}"/>`; }
      }
    });
    return frame(f, s);
  }

  function svg(f) {
    try {
      return ({ bar: bar, line: line, band: band, pie: pie, table: table, flow: flow }[f.kind] || table)(f);
    } catch (e) { return frame(f, T(W / 2, H / 2, 'この図は表示できませんでした', { anchor: 'middle', fill: SUB })); }
  }

  /* 数値の表（画面表示・コピー用） */
  function dataTable(f) {
    if (f.kind === 'flow') return { head: ['順', '手順', '説明'], rows: f.labels.map((l, i) => [i + 1, l, (f.subs || [])[i] || '']) };
    if (f.kind === 'table') return { head: f.labels, rows: f.rows || [] };
    const u = f.unitLabel ? '（' + f.unitLabel + '）' : '';
    return { head: [''].concat(f.series.map(s => s.name + u)), rows: f.labels.map((l, i) => [l].concat(f.series.map(s => s.values[i] == null ? '' : s.values[i]))) };
  }

  /* SVGを画像（PNG）にする。印刷ボードやコピーで使う。 */
  function toPng(svgText, k) {
    k = k || 2.5;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = W * k; c.height = H * k;
        const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
        try { resolve({ src: c.toDataURL('image/png'), w: c.width, h: c.height, canvas: c }); } catch (e) { reject(e); }
      };
      img.onerror = reject;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
    });
  }

  window.SKCharts = { svg: svg, toPng: toPng, dataTable: dataTable };
})();
