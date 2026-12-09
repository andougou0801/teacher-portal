// 絵に ひもづいた ふだの ならびを、絵の ならびに そろえる。
//
//   使い方： node scripts/order-figure-choices.mjs        （しらべるだけ）
//            node scripts/order-figure-choices.mjs --fix  （なおす）
//   なおしたら かならず： node scripts/sync-study-game-questions.mjs
//
// ★なんのため（決定200）
//   ふだが 絵の ばしょを さして いる 問題（「うえ／した」「ア／イ／ウ」）と、
//   ふだが 絵そのものの 問題（{icon:…}）では、**ふだの ならびは 絵で きまる**。
//   ばらして よい ものでは ない。
//   ところが `balance-answer-positions.mjs` の まもりは `String(c)` で
//   ふだを 読んで いて、{label:…} も {icon:…} も "[object Object]" に なって
//   いた。だから **まもりが きいて いなかった**。
//   その けっか、ふだの ならびが 絵と ちがう 問題が 2026-12-09 の 時点で
//   20問（ばしょふだ 6問・絵ふだ 14問）あった。
//   「うえ」「した」の ボタンが 下・上の 順に ならび、絵は 上・下の 順。
//   1年生には しんどい。
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const fix = process.argv.includes("--fix");

const CR = String.fromCharCode(13);
const LF = String.fromCharCode(10);

/** ばしょを さす ふだの「ほんらいの ならび」 */
const LABEL_ORDER = [
  "うえ", "上",
  "ひだり", "左",
  "まん中", "まんなか",
  "みぎ", "右",
  "した", "下",
  "ア", "イ", "ウ", "エ",
];

/** 絵の 中の 絵の ならび（この 順に ふだを ならべる） */
function figureIconOrder(fig) {
  if (!fig) return null;
  if (fig.kind === "two-rows") return [fig.iconA, fig.iconB].filter(Boolean);
  if (Array.isArray(fig.rows) && fig.rows.every((r) => r && r.icon)) {
    return fig.rows.map((r) => r.icon);
  }
  if (Array.isArray(fig.icons)) return fig.icons;
  return null;
}

/** ならべ直しかた（0,1,2… の ならび）。直す 必要が なければ null */
function wantedOrder(item) {
  const ch = item.choices || [];
  if (!item.figure || ch.length < 2) return null;

  const rankOf = () => {
    // ① ばしょを さす ふだ
    if (ch.every((c) => c && typeof c === "object" && typeof c.label === "string")) {
      const labels = ch.map((c) => c.label.trim());
      if (!labels.every((l) => LABEL_ORDER.includes(l))) return null;
      return labels.map((l) => LABEL_ORDER.indexOf(l));
    }
    // ② 絵そのものの ふだ
    if (ch.every((c) => c && typeof c === "object" && typeof c.icon === "string")) {
      const order = figureIconOrder(item.figure);
      if (!order) return null;
      const r = ch.map((c) => order.indexOf(c.icon));
      return r.some((x) => x < 0) ? null : r;
    }
    return null;
  };

  const rank = rankOf();
  if (!rank) return null;
  if (new Set(rank).size !== rank.length) return null; // 同じ ふだが 2つ
  return rank
    .map((r, i) => [r, i])
    .sort((a, b) => a[0] - b[0])
    .map(([, i]) => i);
}

let looked = 0;
let changed = 0;
const report = [];

for (const name of readdirSync(unitDir).sort()) {
  if (!name.endsWith(".json")) continue;
  const path = join(unitDir, name);
  const raw = readFileSync(path, "utf8");
  const unit = JSON.parse(raw);
  let touched = false;
  for (const item of unit.items || []) {
    const order = wantedOrder(item);
    if (!order) continue;
    looked += 1;
    if (order.every((v, i) => v === i)) continue; // もう そろって いる
    changed += 1;
    report.push(`${unit.unitId} ${item.id}: ${(item.prompt || []).join("")}`);
    if (!fix) continue;
    const before = item.choices;
    item.choices = order.map((i) => before[i]);
    if (typeof item.answer === "number") {
      const at = order.indexOf(item.answer);
      if (at >= 0) item.answer = at;
    }
    touched = true;
  }
  if (touched) {
    // ★原本の 書き方を くずさない（2字さげ・改行の 形・さいごの 改行）。
    //   くずすと 1問 直しただけで 4000行の さが 出て、何を 直したか 読めない。
    const eol = raw.includes(CR + LF) ? CR + LF : LF;
    writeFileSync(path, JSON.stringify(unit, null, 2).split(LF).join(eol) + eol);
  }
}

console.log(`絵に ひもづいた ふだの 問題：${looked}`);
console.log(`絵と ならびが ちがう：${changed}${fix ? "（なおした）" : "（--fix で なおす）"}`);
for (const r of report) console.log(`  ・${r}`);
