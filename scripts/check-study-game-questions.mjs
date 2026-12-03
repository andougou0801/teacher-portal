// 問題データの「中身」を機械で検査する。
//   形（漢字・行の長さ・答えの型）だけでなく、**計算が合っているか**も見る。
//
//   使い方： node scripts/check-study-game-questions.mjs [検査するJSON...]
//   引数なしのときは docs/study-game/questions/units/*.json を全部見る。
//   引数に { "u01": [ …items… ] } の形のファイルを渡すと、その中身だけ見る（追加分の下検査用）。
//
// ※ 人の目の代わりではありません。機械で確かめられるものだけを見ます。
//   確かめられなかった問題は「みのこし」として一覧に出すので、そこは人が読んでください。
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");

const KANJI = /[一-鿿]/;
const TYPES = new Set(["choice", "input", "order", "trace"]);
// なぞり書きで つかえる字（筆順データに ある字だけ）
// ひらがな46字と カタカナ46字。あわせて 92字 なぞれる
const TRACEABLE = new Set(
  ["hiragana-strokes.js", "katakana-strokes.js"].flatMap((f) =>
    readFileSync(join(root, "public", "study-game", "js", f), "utf8")
      .split("\n")
      .map((line) => /^ {2}(\S): \{$/.exec(line))
      .filter(Boolean)
      .map((mm) => mm[1]),
  ),
);
const FIGS = new Set([
  "dots",
  "row",
  "tenframe",
  "two-groups",
  "take-away",
  "two-rows",
  "sticks",
  "clips",
  "graph",
  "numline",
  "clock",
  "cups",
  "vessels",
  "area",
  "solids",
  "place",
  "blocks10",
  "tiles",
  "vcalc",
  "table",
  "ruler",
  "liters",
  "times",
  "shapes2d",
  "grid",
  // 2年3学期（figure5.js）
  "tape",
  "fraction",
  "box",
  "mlen",
  // 3年（figure6.js）
  "circle3",
  "scale",
  "bargraph",
  "soroban",
  "tri3",
  "dnumline",
  // 4年（figure7.js）
  "protractor",
  "area4",
  "linegraph",
  "quad4",
  "grid4",
  // 5年（figure8.js の KINDS8）
  "tri5", // 三角形・平行四辺形・台形・ひし形（底辺と 高さつき）
  "vol5", // 直方体・立方体（体積）
  "obigraph", // 帯グラフ
  "engraph", // 円グラフ
  "seitakaku", // 正多角形
  "kakuchuu", // 角柱・円柱
  "goudou", // 合同な 図形
  "hirei", // 比例の 表と グラフ
]);
const ICONS = new Set([
  "apple",
  "candy",
  "balloon",
  "star",
  "flower",
  "cat",
  "dog",
  "rabbit",
  "fish",
  "car",
  "clip",
]);
const ICON_NAME = {
  apple: "りんご",
  candy: "あめ",
  balloon: "ふうせん",
  star: "ほし",
  flower: "はな",
  cat: "ねこ",
  dog: "いぬ",
  rabbit: "うさぎ",
  fish: "さかな",
  car: "くるま",
};

const errors = [];
const warns = [];
const unchecked = [];

/** 問題文から「正しい答え」を計算できるか試す。できなければ null */
function expectedAnswer(item) {
  const text = item.prompt.join(" ");
  const f = item.figure || {};

  // 「9 + 1 + 3 は いくつ？」「10 - 9 + 3 は いくつ？」
  // 数が3つ以上ならんだ式は、左から順に計算する。
  // くりあがり・くりさがりの「まず10をつくる／10からひく」の2段の形がこれ。
  // ※ = のある式は、いちばん後ろの = より後ろだけを答えとして見る。
  const expr = text.includes("=") ? text.slice(text.lastIndexOf("=") + 1) : text;
  // ★たしひきと かけわりが まざった 式（5年の 四則混合「3 ＋ 4 × 5」）は
  //   左から 順に 計算すると ちがう 答えに なる（ほんとうは 23、左からなら 35）。
  //   読み取りを まちがえると **正しい問題が エラーに なる**ので、ここでは 見ない。
  if (/\d\s*[+＋\-−ー]\s*\d/.test(expr) && /\d\s*[×÷]\s*\d/.test(expr)) return null;
  const chain = expr.match(/\d+(?:\s*[+\-−ー]\s*\d+){2,}/);
  if (chain) {
    const parts = chain[0].match(/\d+|[+\-−ー]/g);
    let v = Number(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
      v = parts[i] === "+" ? v + Number(parts[i + 1]) : v - Number(parts[i + 1]);
    }
    return v;
  }

  // ★「36 + 27 = 63。63 − 27 は いくつ？」のように、
  //   さきに 式を 見せてから きく 問題が ある（2年の「こたえの たしかめ」）。
  //   さいしょの + を ひろうと 63 が 答えだと かんちがいする。
  //   = が あるときは、いちばん うしろの = より あとだけを 見る。
  const ask = text.includes("=") ? text.slice(text.lastIndexOf("=") + 1) : text;

  // ★ここから さきは「式を 計算した 答え」を もとめる しくみ。
  //   つぎの 2つは 計算の 答えを きいていないので、機械では 見ない。
  //   （どちらも 2年の「かけ算の きまり」で ほんとうに 出る 形。
  //     見ないように しないと、**正しい問題が エラーに なる**）
  //   ・□ が ある … 答えは □ の ほうで、式の 答えでは ない
  //     「6 × 7 = 6 × 6 + □」→ □は 6（式の 答えは 42）
  //   ・「いくつ おおい／ふえる／すくない」… きいているのは ちがい
  //     「7 × 9 は 7 × 8より いくつ おおい？」→ 7（式の 答えは 63）
  if (/□/.test(text)) return null;
  //   ★3年から 漢字が つかえるので、「いくつ **多い**？」でも ふるいに かける。
  //     ひらがなだけ 見て いたら すり抜けて、
  //     「7 × 9 は 7 × 8より いくつ 多い？」の 答えを 63 だと まちがえる。
  if (/(いくつ|なん[こつ本人台]|何[こつ本人台]?)\s*(おおい|多い|すくない|少ない|ふえる|増え|へる|減)/.test(text)) {
    return null;
  }
  //   ・たんいが まざって いる …「1m20cm ＋ 30cm」の + を ひろうと
  //     20+30=50 だと おもって しまう（ほんとうは 150cm）。
  //     2年3学期の m と cm、2年1学期の L と dL が これに あたる。
  if (/\d+\s*(?:m|cm|L|dL)\s*\d+\s*(?:cm|mm|dL|mL)/.test(text)) return null;
  //   ・分数が ある …「5分の4 − 5分の1」の − を ひろうと「4 − 5」で
  //     マイナスだと おこられる。分数の ひき算は **ぜんぶ** これに なる
  //     （3年の 問題係が 全角の ＋－に 書きかえて よけて いた）。
  if (/分の/.test(text)) return null;
  //   ・小数が ある … 整数どうしの 計算だと おもって まちがえる
  if (/\d+\.\d/.test(text)) return null;

  // ★かけ算（2年から × が つかえる）。
  //   「2 × 4 = 8。2 × 5 は いくつ？」のように さきに 式を 見せる 問題が あるので、
  //   ここでも = より あとだけを 見る。これが ないと 九九が ぜんぶ 手づめに なる。
  // ★わり算（3年から ÷ が つかえる）も いっしょに 見る。
  //   **わり切れる ときだけ** 見る。あまりの ある わり算は 答えが
  //   「3あまり2」と 2つの 数に なるので、機械では 見ない。
  // ★5年には × や ÷ が 2つ以上 ならぶ 式が ある
  //   （体積「2 × 3 × 4」・三角形の 面積「6 × 4 ÷ 2」）。
  //   さいしょの 2つだけ 見ると 24や 6に なって **正しい問題が エラーに なる**ので、
  //   ならんで いる ぶんを **左から 順に** ぜんぶ 計算する。
  const mul = ask.match(/\d+(?:\s*[×÷]\s*\d+)+/);
  if (mul) {
    const ps = mul[0].match(/\d+|[×÷]/g);
    let v = Number(ps[0]);
    for (let i = 1; i < ps.length; i += 2) {
      const b = Number(ps[i + 1]);
      if (ps[i] === "×") {
        v *= b;
      } else {
        if (!(b > 0) || v % b !== 0 || /あまり/.test(text)) return null;
        v /= b;
      }
    }
    return v;
  }

  // 「3 + 4 は いくつ？」
  let m = ask.match(/(\d+)\s*\+\s*(\d+)/);
  if (m) return Number(m[1]) + Number(m[2]);

  // 「8 - 3 は いくつ？」（全角マイナス・ハイフンの両方）
  m = ask.match(/(\d+)\s*[-−ー]\s*(\d+)/);
  if (m) return Number(m[1]) - Number(m[2]);

  // 「10は 6と いくつ？」
  m = text.match(/(\d+)は\s*(\d+)と\s*いくつ/);
  if (m) return Number(m[1]) - Number(m[2]);

  // くらべる問題（「7と 4では どっちが おおい？」）は たし算ではない
  const isCompare = /どっち|どれ|おおい|すくない|ながい|みじかい|ちがい|より/.test(text);

  // 「3と 4で いくつ？」「3と 4を あわせると いくつ」
  if (!isCompare) {
    m = text.match(/(\d+)と\s*(\d+)(?:で\s*いくつ|で\s*なん|を\s*あわせ)/);
    if (m) return Number(m[1]) + Number(m[2]);
  }

  // 絵から数える（ものを数えるだけの問題）
  if (f.kind === "dots" && /いくつ|なんこ|なんびき|なんぼん|なんだい|なんまい/.test(text)) {
    return f.count;
  }
  if (f.kind === "tenframe" && /いくつ/.test(text) && /は/.test(text)) {
    return f.total - f.filled;
  }
  if (f.kind === "take-away" && /のこり/.test(text)) {
    return f.total - f.gone;
  }
  if (f.kind === "two-groups" && /あわせ|ぜんぶ|いくつ/.test(text)) {
    return f.a + f.b;
  }
  if (f.kind === "two-rows" && /ちがい/.test(text)) {
    return Math.abs(f.a - f.b);
  }
  // かさ（コップ なんばいぶん）と ひろさ（ます なんこぶん）。
  // どちらも 左が a（あか）、右が b（あお）。
  if ((f.kind === "cups" || f.kind === "area") && typeof f.a === "number" && typeof f.b === "number") {
    // 「あかは あおより ます なんこぶん ひろい？」のように、
    // 「より」と きいていたら どちらの ばあいも ちがいを きいている。
    if (/ちがい|より/.test(text)) return Math.abs(f.a - f.b);
    if (/あわせ|ぜんぶ/.test(text)) return f.a + f.b;
    // 「あかは なんばいぶん？」のように、どちらを きいているかが はっきりしているとき
    const asksA = /あかは|ひだりは/.test(text);
    const asksB = /あおは|みぎは/.test(text);
    if (asksA && !asksB) return f.a;
    if (asksB && !asksA) return f.b;
  }

  if (f.kind === "clips" && /なんこぶん|いくつぶん/.test(text)) {
    return f.count;
  }
  // えグラフは「○は いくつ」だけ検算できる。
  // 「ちがい」「○より いくつ おおい」は 2つの行を くらべるので ここでは見ない
  if (f.kind === "graph" && Array.isArray(f.rows) && !isCompare) {
    for (const r of f.rows) {
      const name = ICON_NAME[r.icon];
      if (name && text.includes(name) && /いくつ|なんびき|なんこ|なんぼん/.test(text)) {
        return r.count;
      }
    }
  }
  return null;
}

/**
 * その単元が 何学期か。
 * ★学期で 出してよい 数の 大きさが ちがう。
 *   1学期：和は10まで・数は20まで
 *   2学期：くりあがり/くりさがり（和は18まで）・数は100まで
 *   ここを 学期で 分けないと、2学期の 正しい問題まで エラーに なる。
 */
/**
 * 単元ごとに「出してよい 漢字」。
 * ★国語は 2学期から 漢字が 入る（指導要領〔知識及び技能〕(1)エ
 *   「第1学年に配当されている漢字を読み，漸次書き，文や文章の中で使うこと」）。
 *   漢字を ぜんぶ だめに すると、その単元が そもそも 作れない。
 *   単元ファイルの allowedKanji に 書いた字だけ とおす。
 */
const KANJI_BY_UNIT = new Map();
/** 単元ごとの 学年（単元ファイルの grade） */
const GRADE_BY_UNIT = new Map();
/** 単元ごとの 教科（単元ファイルの subject） */
const SUBJECT_BY_UNIT = new Map();

// 単元ファイルに 書いてある term を つかう（番号から あてずっぽうで 決めない）
const TERM_BY_UNIT = (() => {
  const map = new Map();
  try {
    for (const name of readdirSync(unitDir).filter((n) => n.endsWith(".json"))) {
      const d = JSON.parse(readFileSync(join(unitDir, name), "utf8"));
      if (d.unitId && d.term) map.set(d.unitId, d.term);
      if (d.unitId) KANJI_BY_UNIT.set(d.unitId, new Set([...(d.allowedKanji || "")]));
      if (d.unitId && d.grade) GRADE_BY_UNIT.set(d.unitId, d.grade);
      if (d.unitId && d.subject) SUBJECT_BY_UNIT.set(d.unitId, d.subject);
    }
  } catch {
    /* よめなくても 下のあてずっぽうで つづける */
  }
  return map;
})();

function termOf(unitId) {
  if (TERM_BY_UNIT.has(unitId)) return TERM_BY_UNIT.get(unitId);
  const n = Number(String(unitId).replace(/\D/g, "")) || 1;
  return n <= 8 ? 1 : n <= 16 ? 2 : 3;
}

/** その学期で 出してよい 数の 大きさ（指導要領で 確かめた 範囲） */
function gradeOf(unitId) {
  return GRADE_BY_UNIT.get(unitId) || 1;
}

function limitsOf(term) {
  // 1学期：和は10まで・数は20まで
  // 2学期：くりあがり/くりさがり（和は18まで）・数は100まで
  // 3学期：2けたの たしひき（くりあがりなし。和は100まで）・数は120まで
  //        A(1)ア(カ)「簡単な場合について，３位数の表し方を知ること」
  if (term === 1) return { maxNum: 20, maxSum: 10 };
  if (term === 2) return { maxNum: 100, maxSum: 18 };
  return { maxNum: 120, maxSum: 100 };
}

function checkItem(unitId, item, skillIds, seenIds) {
  const where = `${unitId} ${item.id || "(idなし)"}`;
  const add = (msg) => errors.push(`${where}: ${msg}`);

  if (!item.id) add("id がない");
  else if (seenIds.has(item.id)) add(`id が重複している（${item.id}）`);
  else seenIds.add(item.id);

  if (!TYPES.has(item.type)) add(`しらない type「${item.type}」`);
  if (!(item.level >= 1 && item.level <= 5)) add(`level が 1〜5 でない（${item.level}）`);
  if (skillIds && item.skill && !skillIds.has(item.skill)) add(`しらない skill「${item.skill}」`);
  if (!item.skill) add("skill がない");

  if (!Array.isArray(item.prompt) || !item.prompt.length) {
    add("prompt が配列でない");
    return;
  }
  if (item.prompt.length > 2) add(`prompt が ${item.prompt.length}行（2行まで）`);
  const okKanji = KANJI_BY_UNIT.get(unitId) || new Set();
  const badKanji = (text) => [...String(text)].filter((ch) => KANJI.test(ch) && !okKanji.has(ch));
  for (const line of item.prompt) {
    const bad = badKanji(line);
    if (bad.length) add(`ならっていない漢字が入っている「${bad.join("")}」`);
    if ([...line].length > 24) warns.push(`${where}: 1行が長い(${[...line].length}字)「${line}」`);
  }
  for (const t of [...(item.choices || []).map((c) => (typeof c === "string" ? c : c?.label || "")), ...(item.tokens || []), item.hint || ""]) {
    const bad = badKanji(t);
    if (bad.length) add(`ならっていない漢字が入っている「${bad.join("")}」`);
  }
  // ★つかえる記号は 学年で ちがう。
  //   2年の〔用語・記号〕に「**× ＞ ＜**」が 入り、
  //   内容の取扱い(2)で「（ ）や□ などを用いることができる」と なる。
  //   1年の きまりのまま だと、2年の かけ算が そもそも 書けない。
  //   3年の〔用語・記号〕に「等号　不等号　小数点　1/10の位　数直線　分母　分子　**÷**」。
  //   ここを 直さないと **3年の わり算が 1問も 書けない**。
  const g = gradeOf(unitId);
  const badMark = g >= 3 ? null : g === 2 ? /[÷]/ : /[×÷＜＞<>()（）]/;
  if (badMark && badMark.test(item.prompt.join(""))) add("つかえない記号が入っている");

  // 絵の形
  if (item.figure) {
    if (!FIGS.has(item.figure.kind)) add(`しらない figure.kind「${item.figure.kind}」`);
    const icons = [item.figure.icon, item.figure.iconA, item.figure.iconB]
      // ★ますめ（grid）の rows は「ますの だんの かず」で、えグラフの rows（ぎょうの はいれつ）とは べつ。
      //   かぞえないと .map で おちる。
      .concat((item.figure.icons || []), (Array.isArray(item.figure.rows) ? item.figure.rows : []).map((r) => r.icon))
      .filter(Boolean);
    for (const ic of icons) if (!ICONS.has(ic)) add(`しらない icon「${ic}」`);
    if (item.figure.kind === "dots" && !(item.figure.count >= 0 && item.figure.count <= 20)) {
      add("dots の count が 0〜20 でない");
    }
    // ★2年3学期の 絵。書きまちがえても 絵が 出ないだけで 気づけないので、
    //   ここで 形を 見る（figure5.js の 中身と そろえる）。
    const fg = item.figure;
    if (fg.kind === "vcalc") {
      // ★figure3.js は しらない 記号を だまって ＋ に する。
      //   op を 書きまちがえると **絵と 問題が ちがう 記号に なる**のに
      //   見た目では 気づけないので、ここで 止める。
      if (fg.op != null && !["+", "-", "−", "×", "x", "*"].includes(fg.op)) {
        add(`vcalc の op「${fg.op}」は 出せない（＋ − × だけ）`);
      }
    }
    if (fg.kind === "bargraph") {
      const bs = Array.isArray(fg.bars) ? fg.bars : [];
      if (!bs.length) add("bargraph に bars がない");
      if (bs.length > 6) add("bargraph の bars が 6本を こえている");
      const st = fg.step | 0 || 1;
      for (const b of bs) {
        if (!(b.v >= 0)) add("bargraph の v が ない");
        else if (b.v % st !== 0) add(`bargraph の v=${b.v} が めもり(${st})の ばいすうでない（読み取れない）`);
      }
    }
    if (fg.kind === "circle3") {
      // ちょっけい＝はんけいの2ばい。りょうほう 書いた ときだけ 見る
      if (fg.r != null && fg.d != null && fg.d !== fg.r * 2) {
        add(`circle3 の はんけい${fg.r}と ちょっけい${fg.d}が 合わない`);
      }
    }
    if (fg.kind === "scale") {
      const mx = fg.max | 0 || 1000;
      const st = fg.step | 0 || (mx <= 1000 ? 50 : 100);
      if (!(fg.g >= 0 && fg.g <= mx)) add("scale の g が 0〜max の 外");
      else if (fg.g % st !== 0) add(`scale の g=${fg.g} が めもり(${st})の ばいすうでない（読み取れない）`);
    }
    if (fg.kind === "fraction") {
      const list = Array.isArray(fg.items) && fg.items.length ? fg.items : [{ parts: fg.parts, filled: fg.filled }];
      for (const it of list) {
        if (!(it.parts >= 1 && it.parts <= 9)) add("fraction の parts が 1〜9 でない");
        else if (!(it.filled >= 0 && it.filled <= it.parts)) add("fraction の filled が parts を こえている");
      }
      if (fg.shape && !["circle", "square", "tape"].includes(fg.shape)) add(`fraction の shape「${fg.shape}」は ない`);
      if (fg.labels && fg.labels.length !== list.length) add("fraction の labels の数が items と合わない");
    }
    if (fg.kind === "tape") {
      const rws = Array.isArray(fg.rows) && fg.rows.length ? fg.rows : [{ parts: fg.parts }];
      for (const r of rws) {
        if (!Array.isArray(r.parts) || !r.parts.length) add("tape に parts がない");
        else if (r.parts.some((p) => p.label == null || p.label === "")) add("tape の parts に label がない");
      }
      // ★「ぜんぶで」の かっこは 行に つける。いちばん上に まとめて 出すと
      //   どの テープの ことか わからなく なる（figure5.js の コメント参照）。
      if (fg.total != null && Array.isArray(fg.rows) && fg.rows.length > 1) {
        add("tape が 2本 あるのに total を ぜんたいに つけている（行の total に する）");
      }
    }
    if (fg.kind === "box") {
      if (fg.mode && !["mitori", "tenkai", "sticks"].includes(fg.mode)) add(`box の mode「${fg.mode}」は ない`);
      if (fg.mark && !["face", "edge", "vertex"].includes(fg.mark)) add(`box の mark「${fg.mark}」は ない`);
      if (fg.mode === "sticks") {
        for (const k of ["a", "b", "c"]) {
          if (!(fg[k] >= 2 && fg[k] <= 12)) add(`box(sticks) の ${k} が 2〜12 でない`);
        }
      }
    }
    if (fg.kind === "mlen") {
      const list = Array.isArray(fg.items) && fg.items.length ? fg.items : [{ cm: fg.cm }];
      for (const it of list) {
        if (!(it.cm >= 1 && it.cm <= 1000)) add("mlen の cm が 1〜1000 でない");
      }
    }
  }

  // 答えの形
  if (item.type === "choice") {
    if (!Array.isArray(item.choices) || item.choices.length < 2) add("choices がない");
    else if (!(item.answer >= 0 && item.answer < item.choices.length)) add("answer が choices の外");
    const vals = item.choices.map((c) => (typeof c === "string" ? c : JSON.stringify(c)));
    if (new Set(vals).size !== vals.length) add("choices に同じものが2つある");
  } else if (item.type === "input") {
    if (!/^\d+$/.test(String(item.answer))) add("input の answer が数字でない");
  } else if (item.type === "trace") {
    // なぞり書きは 答えあわせを しない（筆順どおり なぞれたかだけ）。
    // そのかわり「筆順データの ない字」が 出ていないかを 見る。
    if (!item.char || [...item.char].length !== 1) add("trace の char が 1文字でない");
    else if (!TRACEABLE.has(item.char)) add(`筆順データに ない字「${item.char}」`);
  } else if (item.type === "order") {
    if (!Array.isArray(item.tokens) || !Array.isArray(item.answer)) add("tokens / answer がない");
    else {
      if (item.tokens.length !== item.answer.length) add("tokens と answer の数が合わない");
      const sorted = [...item.answer].sort((a, b) => a - b).join(",");
      if (sorted !== item.tokens.map((_, i) => i).join(",")) add("answer が並べ替えになっていない");
      // 「ちいさい じゅんに」は、ならべた結果が小さい順かを確かめる
      if (/ちいさい\s*じゅん/.test(item.prompt.join(""))) {
        const nums = item.answer.map((i) => Number(item.tokens[i]));
        if (nums.some(Number.isNaN)) add("並べ替えの札が数字でない");
        else if (nums.some((v, i) => i > 0 && v < nums[i - 1])) add("ちいさい じゅんに なっていない");
      }
      if (/おおきい\s*じゅん/.test(item.prompt.join(""))) {
        const nums = item.answer.map((i) => Number(item.tokens[i]));
        if (nums.some((v, i) => i > 0 && v > nums[i - 1])) add("おおきい じゅんに なっていない");
      }
    }
  }

  // ★計算の検算（なぞり書きは 計算ではないので とばす）
  if (item.type === "trace") return;
  // ★国語は そもそも「式の 答え」が ないので、ぜんぶが「検算できなかった」に 出て
  //   しまう。360問ぜんぶが ならぶと **ほんとうに 見るべき 算数の みのこしが
  //   うもれる**ので、国語は 出さない（問題係 2人から 言われた）。
  if (SUBJECT_BY_UNIT.get(unitId) === "japanese") return;
  const want = expectedAnswer(item);
  if (want == null) {
    unchecked.push(`${where}「${item.prompt.join(" ")}」`);
  } else {
    let got = null;
    if (item.type === "input") got = Number(item.answer);
    else if (item.type === "choice") {
      const c = item.choices?.[item.answer];
      const label = typeof c === "string" ? c : c?.label;
      if (label != null && /^\d+$/.test(String(label))) got = Number(label);
    }
    if (got == null) unchecked.push(`${where}（答えが数字でないので検算できず）`);
    else if (got !== want) add(`計算が合わない：答えは ${got} だが ${want} のはず`);
  }

  // 小1の範囲（学期で ちがう）
  const term = termOf(unitId);
  const grade = gradeOf(unitId);
  // ★2年からは 4位数まで・1万まで（A(1)ア(イ)と 内容の取扱い(1)）。
  //   たし算ひき算も 2位数どうし、かんたんな 3位数まで ひろがる。
  // ★3年は A(1)ア(ア)「万の単位」＋内容の取扱い(1)「**1億についても**」。
  //   10000で 止めると 大きい かずの 単元が 書けない。
  const { maxNum, maxSum } =
    grade >= 4
      ? { maxNum: 1e13, maxSum: 1e13 } // 4年 A(1)ア(ア)「億，兆の単位」
      : grade === 3
      ? { maxNum: 100000000, maxSum: 100000000 }
      : grade === 2
        ? { maxNum: 10000, maxSum: 10000 }
        : limitsOf(term);
  const line = item.prompt.join(" ");
  const nums = (line.match(/\d+/g) || []).map(Number);
  if (nums.some((n) => n > maxNum)) warns.push(`${where}: ${maxNum}より大きい数が出ている`);

  // ★「4 + 1 - 2」のような 3つの数の式は、左から じゅんに 計算して 見る。
  //   さいしょの 2つだけを 見ると「1 - 2」で マイナスだと かんちがいする。
  const chain = line.match(/\d+(?:\s*[+\-−ー]\s*\d+){2,}/);
  if (chain) {
    const parts = chain[0].match(/\d+|[+\-−ー]/g);
    let v = Number(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
      v = parts[i] === "+" ? v + Number(parts[i + 1]) : v - Number(parts[i + 1]);
      if (v < 0) {
        add("とちゅうの こたえが マイナスに なる");
        break;
      }
      if (v > maxSum) {
        add(`とちゅうの こたえが ${maxSum}を こえる（${term}学期の範囲外）`);
        break;
      }
    }
  } else {
    const sum = line.match(/(\d+)\s*\+\s*(\d+)/);
    if (sum && Number(sum[1]) + Number(sum[2]) > maxSum) {
      add(`たし算の答えが${maxSum}をこえている（${term}学期の範囲外）`);
    }
    const sub = line.match(/(\d+)\s*[-−ー]\s*(\d+)/);
    if (sub && Number(sub[1]) - Number(sub[2]) < 0) add("ひき算の答えがマイナスになる");
  }
}

/**
 * ★国語でいちばん大事な検査。
 * 単元に allowedChars（その時点までに 習った字）が あるときは、
 * 問題文・選択肢・札・ヒントに **それ以外の字を つかっていないか** を見る。
 * これが ないと「まだ 習っていない字」が 出てきて、子どもが 読めずに 止まる。
 */
function checkAllowedChars(unit, item) {
  const allowed = unit.allowedChars;
  if (!allowed) return;
  const ok = new Set([...allowed, ...(unit.allowedKanji || ""), " ", "　"]);
  const texts = [
    ...(item.prompt || []),
    ...(item.choices || []).map((c) => (typeof c === "string" ? c : c?.label || "")),
    ...(item.tokens || []),
    item.hint || "",
  ];
  const bad = new Set();
  for (const t of texts) {
    for (const ch of String(t)) if (!ok.has(ch)) bad.add(ch);
  }
  if (bad.size) {
    errors.push(`${unit.unitId} ${item.id}: まだ習っていない字をつかっている「${[...bad].join("")}」`);
  }
}

/**
 * 国語の 単元は、**単元の 名まえと スキルの 名まえ**にも
 * その単元までに ならった 漢字しか つかわない。
 * ★名まえは 問題文では ないが、まちや きろくの 画面に **そのまま 出る**。
 *   2026-12-02、w08 の 名まえが「ばめんを 思いうかべて よむ」なのに、
 *   その単元の 問題では 思 が つかえない、という くいちがいが 見つかった。
 *   算数は 名まえに 漢字を つかう 決まりなので（「ひっ算」「三角形」）、国語だけ 見る。
 */
function checkUnitNames(unit) {
  if (unit.subject !== "japanese") return;
  const ok = new Set([...(unit.allowedKanji || "")]);
  const look = [["単元の名まえ", unit.title], ...(unit.skills || []).map((s) => [`スキル「${s.id}」`, s.name])];
  for (const [where, text] of look) {
    const bad = [...new Set([...(text || "")].filter((c) => /[一-鿿]/.test(c) && !ok.has(c)))];
    if (bad.length) {
      errors.push(`${unit.unitId} ${where}「${text}」に ならっていない漢字「${bad.join("")}」`);
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  const seenIds = new Set();
  let total = 0;

  if (args.length) {
    for (const path of args) {
      const data = JSON.parse(readFileSync(path, "utf8"));
      // { "u01": [items] } の形にも、単元ファイルの形にも対応する
      const groups = Array.isArray(data.items) ? { [data.unitId]: data.items } : data;
      for (const [unitId, items] of Object.entries(groups)) {
        if (!Array.isArray(items)) continue;
        // ★下検査でも「まだ習っていない字」を見る。
        //   国語でいちばん多いまちがいなので、ここを飛ばすと意味がない。
        const unitFile = readdirSync(unitDir).find((n) => n.endsWith(`-${unitId}.json`));
        const unit = unitFile ? JSON.parse(readFileSync(join(unitDir, unitFile), "utf8")) : null;
        const skillIds = unit ? new Set((unit.skills || []).map((x) => x.id)) : null;
        for (const it of items) {
          checkItem(unitId, it, skillIds, seenIds);
          if (unit) checkAllowedChars(unit, it);
          total++;
        }
      }
    }
  } else {
    if (!existsSync(unitDir)) {
      console.error("問題のフォルダがありません:", unitDir);
      process.exit(1);
    }
    for (const name of readdirSync(unitDir).filter((n) => n.endsWith(".json"))) {
      const data = JSON.parse(readFileSync(join(unitDir, name), "utf8"));
      const skillIds = new Set((data.skills || []).map((s) => s.id));
      checkUnitNames(data);
      for (const it of data.items || []) {
        checkItem(data.unitId, it, skillIds, seenIds);
        checkAllowedChars(data, it);
        total++;
      }
    }
  }

  console.log(`検査した問題：${total}問`);
  if (unchecked.length) {
    console.log(`\n■ 機械では検算できなかった問題（人が読んでください）：${unchecked.length}件`);
    for (const u of unchecked.slice(0, 40)) console.log("  ・" + u);
    if (unchecked.length > 40) console.log(`  …ほか ${unchecked.length - 40}件`);
  }
  if (warns.length) {
    console.log(`\n■ 注意：${warns.length}件`);
    for (const w of warns.slice(0, 30)) console.log("  ・" + w);
  }
  if (errors.length) {
    console.log(`\n■ エラー：${errors.length}件`);
    for (const e of errors) console.log("  ×" + e);
    process.exit(1);
  }
  console.log("\nエラーなし");
}

main();
