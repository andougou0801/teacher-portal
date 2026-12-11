// 1学年ぶんの 問題を 機械で 読み、人の目で 見るべき ところを しぼって 出す。
//   使い方： node scripts/audit-study-game-grade.mjs 1
//   直さない（出すだけ）。文法の 検査は check-study-game-questions.mjs が する。
//   ここは「中身の つじつま」だけ 見る：
//     ・絵の 数と 答えが あって いるか（dots / two-groups / rows）
//     ・「3 + 4」の ような 式の 答えが 計算と あうか
//     ・選択肢の かぶり、答えの 番号が 範囲の 外、ならべかえの 答えが 順列か
//     ・ヒントが 答えを そのまま 言って いないか（選択肢 2文字以上）
//     ・同じ 単元の 中で 問題文も 選択肢も 絵も まるごと 同じ
import fs from "node:fs";
import path from "node:path";

const grade = Number(process.argv[2] || 1);
const dir = path.resolve("docs/study-game/questions/units");
const files = fs.readdirSync(dir).filter((f) => f.startsWith(`g${grade}-`)).sort();
if (!files.length) {
  console.error(`g${grade}- の ファイルが ありません`);
  process.exit(1);
}

const out = [];
let total = 0;
const say = (unit, q, kind, msg) => out.push({ unit, id: q.id, kind, msg });

const num = (s) => (typeof s === "string" && /^-?\d+$/.test(s.trim()) ? Number(s) : null);
const text = (q) => (q.prompt || []).join(" ");

function figureTotal(fig) {
  if (!fig) return null;
  switch (fig.kind) {
    case "dots":
      return typeof fig.count === "number" ? fig.count : null;
    case "two-groups":
      return typeof fig.a === "number" && typeof fig.b === "number" ? { a: fig.a, b: fig.b } : null;
    case "rows":
    case "two-rows":
      if (Array.isArray(fig.rows)) return fig.rows.reduce((s, r) => s + (r.count ?? r.n ?? 0), 0);
      return null;
    default:
      return null;
  }
}

for (const f of files) {
  const unit = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  const seenPrompt = new Map();
  for (const q of unit.items || []) {
    total++;
    const t = text(q);
    const ans = q.type === "choice" ? q.choices?.[q.answer] : q.answer;

    // 答えの 番号が 範囲の 外
    if (q.type === "choice") {
      if (!Array.isArray(q.choices) || q.answer < 0 || q.answer >= q.choices.length) {
        say(unit.unitId, q, "範囲", `answer=${q.answer} choices=${q.choices?.length}`);
      }
      const labels = q.choices.map((c) => (typeof c === "string" ? c : c.label ?? c.icon ?? JSON.stringify(c)));
      if (new Set(labels).size !== labels.length) say(unit.unitId, q, "かぶり", `選択肢: ${labels.join("／")}`);
      // 「」で くくって 答えを 言って いる ときだけ（「まるい かたち」の ような 説明は 通す）
      if (typeof ans === "string" && ans.length >= 2 && q.hint && q.hint.includes(`「${ans}」`)) {
        say(unit.unitId, q, "ヒント", `ヒントに 答え「${ans}」が そのまま: ${q.hint}`);
      }
    }
    if (q.type === "order") {
      const n = q.tokens?.length || 0;
      const a = Array.isArray(q.answer) ? [...q.answer].sort((x, y) => x - y) : [];
      const ok = a.length === n && a.every((v, i) => v === i);
      if (!ok) say(unit.unitId, q, "順列", `tokens=${n} answer=${JSON.stringify(q.answer)}`);
    }

    // 絵の 数と 答え
    const fig = figureTotal(q.figure);
    const an = num(typeof ans === "string" ? ans : ans?.label);
    if (fig !== null && an !== null) {
      if (typeof fig === "number") {
        const asksAll = /いくつ|なんこ|なんにん|なんぼん|なんまい|かぞえ/.test(t);
        const asksDiff = /ちがい|おおい|すくない|のこり|へる|へった|とると|たべ/.test(t);
        if (asksAll && !asksDiff && !/ふえ|たす|あわせ|ぜんぶで|みんなで/.test(t) && an !== fig) {
          say(unit.unitId, q, "絵と答え", `絵は ${fig} こ、答えは ${an}：${t}`);
        }
      } else {
        const { a, b } = fig;
        if (/あわせて|ぜんぶで|みんなで|たすと/.test(t) && an !== a + b) {
          say(unit.unitId, q, "絵と答え", `a=${a} b=${b} あわせて→${a + b} だが 答え ${an}：${t}`);
        }
        if (/ちがい|おおい|すくない/.test(t) && an !== Math.abs(a - b)) {
          say(unit.unitId, q, "絵と答え", `a=${a} b=${b} ちがい→${Math.abs(a - b)} だが 答え ${an}：${t}`);
        }
      }
    }

    // 式の 計算（「1 + 2 + 1」の ように 3つ 以上 つづく 式も ぜんぶ 計算する）
    //   ・「？」より 後ろは ヒント（「7 + 3 を さきに たそう」）なので 見ない
    const tn = t.split(/[？?]/)[0].replace(/[＋]/g, "+").replace(/[−－ー]/g, "-").replace(/[×]/g, "*").replace(/[÷]/g, "/");
    //   ・演算子の 前後に 空白が ある 式だけ（「1/10」の ような 分数の 書き方は 式と 見ない）
    //   ・問題文に 式が 2つ ある ときは **最後の 式**が 問い（前の 式は「52 − 18 = 34。」の ような 前おき）
    //   ・分数・「より いくつ」・文字 x・ひっ算の 商 は この 検査の 外（人の 目で）
    const ems = [...tn.matchAll(/(?:^|[^\d.])(\d+(?:\s+[-+*/]\s+\d+)+)\s*(?:=|＝|は)?\s*(?:$|[^\d.])/g)];
    const em = ems.length ? ems[ems.length - 1] : null;
    if (em && an !== null && !/いくつ と いくつ|あと いくつ|は \d+ と|□|☐|＿|__|なに|どの かず|分の|より|\bx\b|ひっ算|商/.test(t)) {
      const expr = em[1];
      const nums = expr.split(/\s*[-+*/]\s*/).map(Number);
      const ops = expr.match(/[-+*/]/g);
      let calc = nums[0];
      for (let i = 0; i < ops.length; i++) {
        const y = nums[i + 1];
        calc = ops[i] === "+" ? calc + y : ops[i] === "-" ? calc - y : ops[i] === "*" ? calc * y : y ? calc / y : NaN;
      }
      if (Number.isFinite(calc) && calc !== an) {
        say(unit.unitId, q, "計算", `${expr} = ${calc} だが 答え ${an}：${t}`);
      }
    }

    // 同じ 単元で 同じ 問題文
    // 問題文だけで なく 選択肢・ならべる ふだ・絵まで 同じ ときだけ「同文」と 言う
    const key = t + "|" + JSON.stringify(q.figure || null) + "|" + JSON.stringify(q.choices || q.tokens || null);
    if (seenPrompt.has(key) && q.type !== "trace") {
      say(unit.unitId, q, "同文", `${seenPrompt.get(key)} と 問題文が 同じ（答え ${JSON.stringify(ans)} / ${JSON.stringify(seenPrompt.get(key + "#a"))}）`);
    } else {
      seenPrompt.set(key, q.id);
      seenPrompt.set(key + "#a", ans);
    }
  }
}

const byKind = {};
for (const o of out) byKind[o.kind] = (byKind[o.kind] || 0) + 1;
console.log(`${grade}年：${files.length}単元・${total}問 を 見ました`);
console.log(`見て ほしい ところ：${out.length}件 ${JSON.stringify(byKind)}`);
for (const o of out) console.log(`  ・${o.unit} ${o.id} [${o.kind}] ${o.msg}`);
