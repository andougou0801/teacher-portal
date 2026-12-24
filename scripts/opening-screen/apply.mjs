// 児童向けツールの HTML に「さいしょの画面」を 入れる（もう 入っていれば さしかえる）。
//
//   node scripts/opening-screen/apply.mjs            … 全部の ツールに 入れる
//   node scripts/opening-screen/apply.mjs tokei      … えらんだ ツールだけ（themes.mjs の id）
//   node scripts/opening-screen/apply.mjs --check    … 入っているか・古くないかを 調べるだけ（ちがえば 終了コード 1）
//
// 入れる 場所は <body> の すぐ あと。START と END の 目じるしの 間だけを 書きかえ、ツール本体には さわらない。
// ツールを 作り直して 目じるしごと 消えた ときは、もう一度 これを 走らせれば 元に もどる。

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CSS, JS } from "./kit.mjs";
import { THEMES } from "./themes.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const TOOLS = join(HERE, "..", "..", "public", "tools");
const START = "<!-- OPENING-SCREEN:START";
const END = "OPENING-SCREEN:END -->";
const INK = "#1b2a5c";
const W = 640;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const n1 = (v) => Math.round(v * 10) / 10;
const count = (s) => Array.from(s).reduce((a, ch) => a + (ch === " " ? 0.5 : 1), 0);

/** id から 決まる 乱数（走らせる たびに 見た目が 変わらない ように） */
function rng(seedText) {
  let h = 2166136261;
  for (const ch of seedText) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h |= 0; h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const svgOf = (a, cls) => `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 ${a.vb[0]} ${a.vb[1]}" aria-hidden="true">${a.b}</svg>`;

/** 題字（白い 行と 金色の 行）を 1まいの SVG に する */
function buildLogo(th) {
  // しるしが 題字より 上に 出る ときは、その分だけ 題字を 下げて、画面の 上に はみ出さない ように する
  let top = 10 + (th.emb && th.emb.y < 0 ? -th.emb.y : 0);
  const shift = top - 10;
  const rows = [];
  for (const L of th.lines) {
    let ruby = null;
    if (L.r) {
      const rs = 30;
      ruby = { y: top + rs * 0.9, rs, t: typeof L.r === "string" ? L.r : L.r.t, x: typeof L.r === "string" ? null : L.r.x };
      top += rs + 8;
    }
    const base = top + L.s * 0.88;
    const natural = count(L.t) * L.s;
    const tl = L.w || (natural > 590 ? 590 : 0);
    rows.push({ L, base, ruby, tl, width: tl || natural });
    top = base + L.s * 0.14 + (L.k === "g" ? 18 : 12);
  }
  const H = Math.ceil(top + 4);
  const tlAttr = (r) => (r.tl ? ` textLength="${r.tl}" lengthAdjust="spacingAndGlyphs"` : "");
  const rot = (r) => (r.L.rot ? ` transform="rotate(${r.L.rot} ${W / 2} ${n1(r.base)})"` : "");
  const common = (r) => `x="${W / 2}" font-size="${r.L.s}" font-weight="900" text-anchor="middle"${tlAttr(r)}${rot(r)}`;
  let a = "", b = "", c = "";
  for (const r of rows) {
    const s = r.L.s, t = esc(r.L.t);
    if (r.L.k === "g") {
      a += `<text ${common(r)} y="${n1(r.base + s * 0.04)}" fill="${INK}" stroke="${INK}" stroke-width="${n1(Math.max(14, s * 0.2))}" stroke-linejoin="round">${t}</text>`;
      b += `<text ${common(r)} y="${n1(r.base)}" fill="#fff" stroke="#fff" stroke-width="${n1(s * 0.1)}" stroke-linejoin="round">${t}</text>`;
      c += `<text ${common(r)} y="${n1(r.base)}" fill="url(#opn-kin)" stroke="#a85a00" stroke-width="3" stroke-linejoin="round">${t}</text>`;
    } else {
      a += `<text ${common(r)} y="${n1(r.base)}" fill="${INK}" stroke="${INK}" stroke-width="${n1(Math.max(9, s * 0.24))}" stroke-linejoin="round">${t}</text>`;
      c += `<text ${common(r)} y="${n1(r.base)}" fill="#fff">${t}</text>`;
    }
    if (r.ruby) {
      const nr = count(r.ruby.t), rs = r.ruby.rs;
      const target = r.ruby.x ? nr * rs * 1.12 : Math.min(r.width * 0.86, nr * rs * 2);
      const ls = Math.max(0, (target - nr * rs) / nr);
      const x = (r.ruby.x || W / 2) + ls / 2;
      const at = `x="${n1(x)}" y="${n1(r.ruby.y)}" font-size="${rs}" font-weight="900" text-anchor="middle" letter-spacing="${n1(ls)}"`;
      a += `<text ${at} fill="${INK}" stroke="${INK}" stroke-width="9" stroke-linejoin="round">${esc(r.ruby.t)}</text>`;
      c += `<text ${at} fill="#fff">${esc(r.ruby.t)}</text>`;
    }
  }
  let emb = "";
  if (th.emb) {
    const k = th.emb.h / th.emb.a.vb[1];
    emb = `<g transform="translate(${th.emb.x} ${th.emb.y + shift}) rotate(${th.emb.rot ?? 10})"><g class="opn-emb"><g transform="scale(${n1(k * 100) / 100})">${th.emb.a.b}</g></g></g>`;
  }
  const svg =
    `<svg class="opn-logo" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(th.label)}">` +
    `<defs><linearGradient id="opn-kin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbd0"/><stop offset="0.42" stop-color="#ffd83b"/><stop offset="0.58" stop-color="#ffb000"/><stop offset="1" stop-color="#ff7a00"/></linearGradient></defs>` +
    a + b + c + emb + `</svg>`;
  return { svg, k: n1((W / H) * 100) / 100 };
}

function buildSparks(th) {
  const rnd = rng(th.id);
  const ri = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
  let h = "";
  for (const [kind, num, colors] of th.sp) {
    for (let i = 0; i < num; i++) {
      const col = colors.length ? `--c:${colors[i % colors.length]};` : "";
      const o = `--o:${ri(8, 18) / 10};`;
      if (kind === "star") {
        h += `<span class="opn-sp star" style="left:${ri(2, 96)}%;top:${ri(2, 60)}%;animation-delay:-${ri(0, 24) / 10}s;${o}${col}"></span>`;
      } else if (kind === "bubble") {
        h += `<span class="opn-sp bubble" style="left:${ri(2, 96)}%;animation-delay:-${ri(0, 90) / 10}s;animation-duration:${ri(70, 130) / 10}s;${o}"></span>`;
      } else {
        h += `<span class="opn-sp fall" style="left:${ri(0, 96)}%;animation-delay:-${ri(0, 110) / 10}s;animation-duration:${ri(90, 150) / 10}s;${o}${col}"></span>`;
      }
    }
  }
  return h;
}

function buildBlock(th) {
  const logo = buildLogo(th);
  const style = [`background:${th.bg}`, `--opn-k:${logo.k}`];
  if (th.ray) style.push(`--opn-ray:${th.ray}`);
  if (th.btn) style.push(`--opn-b1:${th.btn[0]}`, `--opn-b2:${th.btn[1]}`, `--opn-b3:${th.btn[2]}`);
  let h = `<div class="opn-rays" aria-hidden="true"></div><div aria-hidden="true">${buildSparks(th)}</div>`;
  th.tiles.forEach(([t, bg, size], i) => {
    h += `<div class="opn-tile ${"abcd"[i]}${size ? ` s${size}` : ""}" aria-hidden="true" style="background:${bg}">${esc(t)}</div>`;
  });
  h +=
    `<svg class="opn-ground" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">` +
    `<path d="M0 90 Q250 10 500 70 Q750 130 1000 40 V200 H0 Z" fill="${th.ground[0]}"/><path d="M0 140 Q300 70 560 130 Q800 180 1000 110 V200 H0 Z" fill="${th.ground[1]}"/></svg>`;
  h += `<div class="opn-left" aria-hidden="true">${svgOf(th.left)}</div>`;
  h += `<div class="opn-right" aria-hidden="true">${th.right.map((a) => svgOf(a)).join("")}</div>`;
  h +=
    `<div class="opn-mid">${logo.svg}<p class="opn-tag">${esc(th.tag)}</p>` +
    `<button type="button" class="opn-btn" id="opn-go"><span aria-hidden="true">▶ </span>はじめる</button></div>`;
  return (
    `${START} さいしょの画面（ひらいた ときの タイトル）。scripts/opening-screen/apply.mjs が 入れている。ここは 手で 直さず、scripts/opening-screen の もとを 直して 入れ直す -->\n` +
    `<style id="opn-style">\n${CSS}\n</style>\n` +
    `<opn-screen id="opn" role="dialog" aria-modal="true" aria-label="${esc(th.label)}" style="${style.join(";")}">${h}</opn-screen>\n` +
    `<script>\n${JS.replace("__SND__", th.snd || "")}\n</script>\n` +
    `<!-- ${END}\n`
  );
}

function applyTo(th, checkOnly) {
  const path = join(TOOLS, th.file);
  const src = readFileSync(path, "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const block = buildBlock(th).replace(/\n/g, eol);

  const s0 = src.indexOf(START);
  let body;
  if (s0 >= 0) {
    const e0 = src.indexOf(END, s0);
    if (e0 < 0) throw new Error(`${th.file}: START は あるのに END が 無い`);
    let e1 = e0 + END.length;
    if (src.startsWith(eol, e1)) e1 += eol.length;
    body = src.slice(0, s0) + src.slice(e1);
  } else {
    body = src;
  }
  if (body.includes(START) || body.includes(END)) throw new Error(`${th.file}: 目じるしが 2組 ある`);
  if (/opn-/.test(body)) throw new Error(`${th.file}: ツール本体に "opn-" で はじまる 名前が ある（ぶつかる）`);
  const m = body.match(/<body\b[^>]*>/gi) || [];
  if (m.length !== 1) throw new Error(`${th.file}: <body> が ${m.length} こ ある（1こ の はず）`);
  const at = body.indexOf(m[0]) + m[0].length;
  const tail = body.startsWith(eol, at) ? at + eol.length : at;
  const out = body.slice(0, at) + eol + block + body.slice(tail);

  const same = out === src;
  if (!checkOnly && !same) writeFileSync(path, out);
  return { file: th.file, same, added: Buffer.byteLength(block), total: Buffer.byteLength(out) };
}

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const ids = args.filter((a) => !a.startsWith("--"));
const list = ids.length ? THEMES.filter((t) => ids.includes(t.id)) : THEMES;
if (ids.length && list.length !== ids.length) {
  console.error("知らない id が あります。使える id: " + THEMES.map((t) => t.id).join(", "));
  process.exit(2);
}
let stale = 0;
for (const th of list) {
  const r = applyTo(th, checkOnly);
  if (!r.same) stale++;
  const state = r.same ? "そのまま" : checkOnly ? "古い・または 入っていない" : "入れた";
  console.log(`${state}  ${r.file}  （さいしょの画面 ${r.added} バイト／全体 ${r.total} バイト）`);
}
if (checkOnly && stale) process.exit(1);
