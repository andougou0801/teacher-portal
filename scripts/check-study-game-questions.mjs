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
// ★絵の 名前は ゲーム本体（icons.js）から もらう。
//   ここに 同じ 表を 書くと かならず ずれる。じっさい clip が ぬけて いた（決定198）。
import { ICON_NAMES, ICON_LABELS } from "../public/study-game/js/icons.js";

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
  // 6年（figure9.js の KINDS9）
  // ★ここに 足しわすれると「しらない figure.kind」で **その図を つかった 問題が
  //   ぜんぶ エラー**に なる。6年の 係が 1人、`hi` を つかおうとして 止まった。
  //   figure9.js を 作った ときに いっしょに 足すべきだった（決定172）。
  "taishou", // 線対しょう・点対しょう
  "kakudai", // 拡大図と 縮図
  "enmen", // 円（半径・直径の 寸法つき）
  "histogram", // 柱状グラフ
  "dotplot", // ドットプロット
  "jukeizu", // 樹形図
  "hanhirei", // 反比例の 表と グラフ
  "hi", // 比の テープ
]);
const ICONS = new Set(ICON_NAMES);
const ICON_NAME = ICON_LABELS;
// ★名前の ない 絵が できたら ここで 止める。
//   名前が ないと 読み上げの ボタンが「Nばんめ」に にげて、
//   「Nばんめは どれ？」の 答えを ばらして しまう（決定198）。
{
  const missing = ICON_NAMES.filter((n) => !ICON_LABELS[n]);
  if (missing.length) {
    console.error(`icons.js の ICON_LABELS に 名前が ない 絵： ${missing.join("・")}`);
    process.exit(1);
  }
}

const errors = [];
const warns = [];
const unchecked = [];

/**
 * 式を 読む もとに する 文字。
 * ★問題文に 式が **2つ以上** ある ときは、**問いの ある 行**（ふつう 最後の行。
 *   「いくつ」「は?」「どれ」が ある 行）の 式だけを 見る。
 *   「96 ÷ 32 の ひっ算。／ 32 × 3 は いくつ?」で きいて いるのは 32 × 3 で、
 *   96 ÷ 32 は **場面の せつめい**に すぎない。さいしょの 式を ひろうと
 *   答えを 3 だと かんちがいして、**4年の わり算の ひっ算の 山場の 問題が
 *   エラーに なる**（商を 立てて わる数×商で たしかめる 手順そのものを きいて いる）。
 * ★どの 行の ことか 決められない ときは null（＝検算しない）。
 *   まちがえて 止める より、見のこす ほうが ましだから。
 */
function exprSource(item) {
  const hasExpr = /\d\s*[+＋\-−ー×÷]\s*\d/;
  const hasAsk = /いくつ|何|どれ|どっち|どちら|\?|？|もとめ|求め/;
  const lines = (item.prompt || []).map(String);
  const withExpr = lines.filter((l) => hasExpr.test(l));
  if (withExpr.length <= 1) return lines.join(" ");
  const asking = withExpr.filter((l) => hasAsk.test(l));
  if (!asking.length) return null;
  return asking[asking.length - 1];
}

/** 問題文から「正しい答え」を計算できるか試す。できなければ null */
function expectedAnswer(item) {
  const text = item.prompt.join(" ");
  const f = item.figure || {};
  // ★式は「問いの ある 行」から 読む（場面の せつめいの 式に だまされない）
  const src = exprSource(item);
  if (src == null) return null;

  // 「9 + 1 + 3 は いくつ？」「10 - 9 + 3 は いくつ？」
  // 数が3つ以上ならんだ式は、左から順に計算する。
  // くりあがり・くりさがりの「まず10をつくる／10からひく」の2段の形がこれ。
  // ※ = のある式は、いちばん後ろの = より後ろだけを答えとして見る。
  const expr = src.includes("=") ? src.slice(src.lastIndexOf("=") + 1) : src;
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
  const ask = expr;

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

/* ═══════════════════════════════════════════════════════════════════════
 *  ここから 5年の 検算
 *  （指導要領 平成29年告示 第5学年。A(1)偶数奇数・約数倍数／A(3)小数の
 *    かけ算わり算／A(5)異分母の分数／B(1)正多角形と円周／B(3)面積の公式／
 *    B(4)体積／C(2)速さ／C(3)百分率／D(2)平均）
 *
 *  ★守る きまり（ここを くずすと 作り手が こわれる）
 *   1. **読み取れない ときは エラーに しない。「検算できなかった」に 落とす。**
 *      前に「÷ を 2年以上で 禁止」と して 3年の わり算を 全部 エラーに
 *      しかけた 事故が ある。足す ときは **足すだけ**。
 *   2. 1〜4年で きいて いる expectedAnswer には 手を 入れない。
 *      ここは expectedAnswer が「わからない」と 言った ときだけ 走る。
 *   3. 小数は 0.1 + 0.2 !== 0.3 に なる。だから **一度も 小数の まま 計算しない**。
 *      「2.5」を 25/10 の ように **整数2つの 分数**に 直し、整数の かけ算だけで 計算する
 *      （2.5 × 1.4 → 25 × 14 ÷ (10 × 10) = 350/100 = 3.5）。
 *      けた数は 分母（10のべき）が おぼえて いるので、小数点を うち まちがえない。
 * ═════════════════════════════════════════════════════════════════════ */

/** 円周率。内容の取扱い(3)で 3.14 と 決まって いる（小数の まま つかわない） */
const PI314 = { n: 157, d: 50 };
const NUM = "\\d+(?:\\.\\d+)?";
/** 「5分の3」「1と 5分の3」「2.5」の どれか */
const FTERM = `(?:\\d+\\s*と\\s*)?\\d+\\s*分の\\s*\\d+|${NUM}`;
/** たしひきの 記号。全角の ＋－も 見る（3年の 問題係が 全角で 書いて いた） */
const ADDOP = "[+＋\\-−－ー‐―]";
/** 数の うしろに つく たんい（式を 読む ときに またぐ ため） */
const UTAIL = "(?:cm|mm|km|m|L|dL|mL|kg|g|円|点|人|こ|個|本|枚|まい|台|ページ|回|日|度)?";

/**
 * ★この ことばが あったら 式を 読まない。
 *   どれも「式の 答え」を きいて いないので、計算して しまうと
 *   **正しい問題が エラーに なる**。
 */
const SKIP5 =
  /□|あまり|がい数|四捨五入|およそ|小数第|位まで|わり切れ|しかた|やり方|くふう|どこ|まちがい|どれ|どっち|どちら|何倍|何と|なぜ|理由|くらべ|ならべ|どう\s*書く|書くのは|右に\s*書く|書き方|読み方|ふさわしい|正しい/;
/** 「いくつ 多い／少ない」は ちがいを きいて いる（expectedAnswer と 同じ ふるい） */
const ASK_DIFF = /(いくつ|なん[こつ本人台]|何[こつ本人台]?)\s*(おおい|多い|すくない|少ない|ふえる|増え|へる|減)/;

function gcd2(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}
/** 整数2つの 分数を つくる（約分して そろえる）。けたが あふれたら null */
function rat(n, d = 1) {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) return null;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd2(n, d);
  return { n: n / g, d: d / g };
}
const rAdd = (a, b) => (a && b ? rat(a.n * b.d + b.n * a.d, a.d * b.d) : null);
const rSub = (a, b) => (a && b ? rat(a.n * b.d - b.n * a.d, a.d * b.d) : null);
const rMul = (a, b) => (a && b ? rat(a.n * b.n, a.d * b.d) : null);
const rDiv = (a, b) => (a && b && b.n !== 0 ? rat(a.n * b.d, a.d * b.n) : null);
const rEq = (a, b) => !!a && !!b && a.n === b.n && a.d === b.d;
const rCmp = (a, b) => Math.sign(a.n * b.d - b.n * a.d);
/** 答えが ある ときだけ たんいを つけて かえす */
const rOut = (v, unit) => (v && v.n >= 0 ? { v, unit: unit || "" } : null);
/** 小数を「整数2つの 分数」に 直す。2.5 → 25/10 */
function decToRat(s) {
  const m = /^(\d+)(?:\.(\d+))?$/.exec(String(s).trim());
  if (!m) return null;
  const dec = m[2] || "";
  if (dec.length > 6) return null;
  return rat(Number(m[1] + dec), Math.pow(10, dec.length));
}
/** わり切れる（小数で 書ける）か。分母が 2と 5だけで できて いるか */
function terminates(r) {
  let d = r.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  return d === 1;
}
/**
 * 人が 読む 形（**見せる ためだけ**。計算には つかわない）。
 * 分数で きいて いる 問題には 分数で 見せる（「2.4 のはず」では つたわらない）。
 */
function ratShow(r, preferFrac) {
  if (r.d === 1) return String(r.n);
  if (preferFrac || !terminates(r)) return `${r.d}分の${r.n}`;
  return String(Math.round((r.n / r.d) * 1e6) / 1e6);
}
/** 全角の 数字や 記号を 半角に する（読み取りの ためだけ） */
function han(text) {
  return String(text)
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/．/g, ".")
    .replace(/，/g, ",")
    .replace(/％/g, "%")
    .replace(/　/g, " ");
}
/** たんいの 書き方を そろえる（cm³ → cm3・cm² → cm2） */
const unitKey = (u) => String(u).replace(/\s/g, "").replace(/³/g, "3").replace(/²/g, "2");
/** 答えの ふだに ついて いて よい たんい。これ以外は「読み取れない」に する */
const UNIT_OK = new Set([
  "", "cm", "mm", "m", "km", "cm2", "m2", "km2", "cm3", "m3",
  "L", "dL", "mL", "kg", "g", "t", "円", "万円", "点", "人", "こ", "個",
  "本", "枚", "まい", "台", "度", "%", "倍", "ページ", "回", "日", "さつ", "冊",
  "時間", "分", "秒", "ひき", "びき", "ぴき", "わ", "羽", "つ", "はい", "ぱい", "ばい", "才", "歳",
]);
const isPlus = (op) => /[+＋]/.test(op);
/**
 * くらべる ために そろえる たんい。
 * ★ならべかえの 札は たんいが ちがう ことが ある
 *   （「1m³」「3000L」「500000cm³」を 体積の 小さい じゅんに）。
 *   数だけ くらべると **正しい問題が エラーに なる**。
 * ★ここに 書くのは **たしかな 関係だけ**（1m³＝1000L＝1000000cm³、1dL＝100mL）。
 *   わからない たんいは グループに 入れず、くらべるのを やめる。
 */
const SCALE = {
  mm: ["長さ", 1], cm: ["長さ", 10], m: ["長さ", 1000], km: ["長さ", 1000000],
  cm3: ["かさ", 1], mL: ["かさ", 1], dL: ["かさ", 100], L: ["かさ", 1000], m3: ["かさ", 1000000],
  g: ["重さ", 1], kg: ["重さ", 1000], t: ["重さ", 1000000],
  cm2: ["面積", 1], m2: ["面積", 10000],
  秒: ["時間", 1], 分: ["時間", 60], 時間: ["時間", 3600],
};
/**
 * たんいの 書き方（長い ものから ならべる。「何cm³」を「何cm」と 読まない ため）。
 * ★「分」は ここに 入れるが、分数の「5分の3」に ぶつからない ように
 *   かならず 数の **うしろ**でだけ つかう。
 */
const UNIT_ALT = "cm3|cm³|cm2|cm²|m3|m³|m2|m²|mm|cm|km|mL|dL|kg|m|L|g|t|円|点|人|こ|個|本|枚|まい|台|度|%|ページ|回|日|時間|分|秒";
/**
 * 「何cm?」「何分?」と きいて いる たんい。
 * ★これが わかると、こちらが 計算した たんいと ちがう ときに
 *   **エラーに せず 見のこしに できる**（「6日間の 平均は 20分。ぜんぶで 何時間?」
 *   の 答えは 120分 ＝ 2時間。120 と 2 を くらべて エラーに して は いけない）。
 */
const askUnit = (text) => {
  const m = new RegExp(`何\\s*(${UNIT_ALT})`).exec(text);
  return m ? unitKey(m[1]) : "";
};
/** その 数の うしろに ついて いる たんい（なければ ""） */
const unitAfter = (text, pos) => {
  const m = new RegExp(`^\\s*(${UNIT_ALT})`).exec(text.slice(pos));
  return m ? unitKey(m[1]) : "";
};
/**
 * 式の 中で 数の うしろに ついて いた たんい（いちばん うしろの もの）。
 * ★「5分の3」の 分 は たんいでは ないので かぞえない。
 */
const unitInExpr = (s) => {
  const str = String(s);
  let unit = "";
  for (const m of str.matchAll(new RegExp(`\\d\\s*(${UNIT_ALT})`, "g"))) {
    if (m[1] === "分" && str[m.index + m[0].length] === "の") continue;
    unit = unitKey(m[1]);
  }
  return unit;
};
/** 文の 中の 数を かぞえる（cm³ の 3 は 数えない） */
const numsIn = (text) => han(text).replace(/cm3|cm2|m3|m2|³|²/g, "").match(new RegExp(NUM, "g")) || [];

/**
 * 「5分の3」「1と 5分の3」「2.5」を 数に する。
 * ★この中では 分数を 「分母分の分子」で 書く（z12・z13 の 下書きで 確かめた）。
 */
function readTerm(s) {
  const m = /^(?:(\d+)\s*と\s*)?(\d+)\s*分の\s*(\d+)$/.exec(String(s).trim());
  if (m) return rAdd(rat(Number(m[1] || 0), 1), rat(Number(m[3]), Number(m[2])));
  return decToRat(s);
}

/**
 * 答えの ふだ（choice の label／input の answer）を 数に する。
 *   「5分の3」→ 3/5 ・「1と 5分の3」→ 8/5 ・「2.5kg」→ 5/2（たんい kg）
 *   「時速 40km」→ 40（頭に 時速）・「75%」→ 75（たんい %）
 * ★数が 2つ ある ふだ（「3あまり2」）や、知らない ことばが ついて いる ふだは
 *   **null**（＝検算できなかった）に する。数だけ ひろうと
 *   正しい問題を エラーに して しまう。
 */
function parseLabel(raw) {
  if (raw == null) return null;
  let s = han(raw).trim();
  let pre = "";
  const sp = /^(時速|分速|秒速)\s*/.exec(s);
  if (sp) {
    pre = sp[1];
    s = s.slice(sp[0].length);
  }
  let v = null;
  let rest = "";
  let m = /^(?:(\d+)\s*と\s*)?(\d+)\s*分の\s*(\d+)(.*)$/.exec(s);
  if (m) {
    v = rAdd(rat(Number(m[1] || 0), 1), rat(Number(m[3]), Number(m[2])));
    rest = m[4];
  } else {
    m = new RegExp(`^(${NUM})(.*)$`).exec(s);
    if (!m) return null;
    v = decToRat(m[1]);
    rest = m[2];
  }
  if (!v) return null;
  const unit = unitKey(rest.trim());
  // ★数が 2つ ある ふだ（「3あまり2」）は 読まない。
  //   ただし cm³・m² の ³ や ² は **たんいの 一部**で、数では ない。
  if (/\d/.test(unit.replace(/^(cm|mm|m|km)[23]$/, "$1"))) return null;
  if (!UNIT_OK.has(unit)) return null;
  return { v, unit, pre, show: String(raw).trim() };
}

/**
 * 式を 読む 文字（1〜4年と 同じ 道をつかう）。
 *   ・式が 2つ以上 ある ときは 問いの ある 行だけ（exprSource）
 *   ・= が あるときは いちばん 後ろの = より あとだけ
 * 決められない ときは "" を かえす（＝どの 読み取りも 当たらない）。
 */
const askText = (item) => {
  const raw = exprSource(item);
  if (raw == null) return "";
  const t = han(raw);
  const cut = Math.max(t.lastIndexOf("="), t.lastIndexOf("＝"));
  return cut >= 0 ? t.slice(cut + 1) : t;
};

/**
 * たしひきと かけわりが まざった 式（5年の 四則混合）。
 * **かけわりを さきに、たしひきを あとで** 計算する。
 * ★「左から 計算すると」「くふうして」など **計算の 順そのものを きいて いる**
 *   問題は 読まない。かっこの ある 式も 読まない（まだ 自信が ない）。
 */
function read5Mixed(text) {
  // ★分数が 1つでも あったら この 読み手は 手を 引く（決定176）。
  //   NUM は「分の」を 知らないので、「2分の1 ＋ 3分の1 × 6」を
  //   **「1 ＋ 3」と 読んで「4のはず」**と まちがった エラーを 出して いた。
  //   分数は read5Frac（たしひき）と read6Frac（かけわり）だけが 読む。
  if (/分の/.test(text)) return null;
  if (!/\d\s*[+＋\-−ー]\s*\d/.test(text) || !/\d\s*[×÷]\s*\d/.test(text)) return null;
  if (/[()（）]|左から|さきに|先に|くふう|工夫|楽に|じゅん|順/.test(text)) return null;
  const m = new RegExp(`${NUM}(?:\\s*[+＋\\-−ー×÷]\\s*${NUM})+`).exec(text);
  if (!m) return null;
  const toks = m[0].match(new RegExp(`${NUM}|[+＋\\-−ー×÷]`, "g"));
  const t = [];
  for (let i = 0; i < toks.length; i++) {
    if (toks[i] === "×" || toks[i] === "÷") {
      const op = toks[i];
      const a = t.pop();
      t.push(op === "×" ? rMul(a, decToRat(toks[++i])) : rDiv(a, decToRat(toks[++i])));
    } else if (/^[+＋\-−ー]$/.test(toks[i])) {
      t.push(toks[i]);
    } else {
      t.push(decToRat(toks[i]));
    }
  }
  let v = t[0];
  for (let i = 1; i < t.length; i += 2) v = isPlus(t[i]) ? rAdd(v, t[i + 1]) : rSub(v, t[i + 1]);
  if (/÷/.test(m[0]) && (!v || !terminates(v))) return null;
  return rOut(v, unitInExpr(m[0]));
}

/** A(3) 小数の かけ算・わり算。「2.5 × 1.4」「7.2 ÷ 0.8」「3 ÷ 4」 */
function read5Mul(text) {
  // ★分数が 1つでも あったら この 読み手は 手を 引く（決定176）。
  //   NUM は「分の」を 知らないので、「2分の1 ＋ 3分の1 × 6」を
  //   **「1 ＋ 3」と 読んで「4のはず」**と まちがった エラーを 出して いた。
  //   分数は read5Frac（たしひき）と read6Frac（かけわり）だけが 読む。
  if (/分の/.test(text)) return null;
  // ★まざった 式は read5Mixed に まかせる。ここで 一部だけ 拾うと
  //   「3 ＋ 4.5 × 2」の 答えを 9 だと かんちがいする
  if (/\d\s*[+＋\-−ー]\s*\d/.test(text)) return null;
  const m = new RegExp(`${NUM}(?:\\s*[×÷]\\s*${NUM})+`).exec(text);
  if (!m) return null;
  // 小数が ない かけ算は 1〜4年の ほうで もう 見て いる
  if (!/\./.test(m[0]) && !/÷/.test(m[0])) return null;
  const ps = m[0].match(new RegExp(`${NUM}|[×÷]`, "g"));
  let v = decToRat(ps[0]);
  for (let i = 1; i < ps.length; i += 2) {
    v = ps[i] === "×" ? rMul(v, decToRat(ps[i + 1])) : rDiv(v, decToRat(ps[i + 1]));
  }
  // ★わり算は **わり切れる ときだけ**。10 ÷ 3 の ような 問題は
  //   答えが「3.33…」に なって、どこで 止めたかで ちがう。機械では 見ない。
  if (/÷/.test(m[0]) && (!v || !terminates(v))) return null;
  return rOut(v, unitInExpr(m[0]));
}

/** A(3) 小数の たし算・ひき算。「0.23 + 0.14」「2.5 ＋ 1.5」 */
function read5DecAdd(text) {
  // ★分数が 1つでも あったら この 読み手は 手を 引く（決定176）。
  //   NUM は「分の」を 知らないので、「2分の1 ＋ 3分の1 × 6」を
  //   **「1 ＋ 3」と 読んで「4のはず」**と まちがった エラーを 出して いた。
  //   分数は read5Frac（たしひき）と read6Frac（かけわり）だけが 読む。
  if (/分の/.test(text)) return null;
  if (/\d\s*[×÷]\s*\d/.test(text)) return null; // まざった 式は 読まない
  const m = new RegExp(`${NUM}(?:\\s*${ADDOP}\\s*${NUM})+`).exec(text);
  if (!m || !/\./.test(m[0])) return null;
  const ps = m[0].match(new RegExp(`${NUM}|${ADDOP}`, "g"));
  let v = decToRat(ps[0]);
  for (let i = 1; i < ps.length; i += 2) {
    v = isPlus(ps[i]) ? rAdd(v, decToRat(ps[i + 1])) : rSub(v, decToRat(ps[i + 1]));
  }
  return rOut(v, unitInExpr(m[0]));
}

/** A(1) 整数と小数。「2.35を 10倍すると」「4.6を 10で わると」 */
function read5Ten(text) {
  // ★分数が 1つでも あったら この 読み手は 手を 引く（決定176）。
  //   NUM は「分の」を 知らないので、「2分の1 ＋ 3分の1 × 6」を
  //   **「1 ＋ 3」と 読んで「4のはず」**と まちがった エラーを 出して いた。
  //   分数は read5Frac（たしひき）と read6Frac（かけわり）だけが 読む。
  if (/分の/.test(text)) return null;
  let m = new RegExp(`(${NUM})\\s*を\\s*(10|100|1000)\\s*倍`).exec(text);
  if (m) return rOut(rMul(decToRat(m[1]), rat(Number(m[2]), 1)));
  m = new RegExp(`(${NUM})\\s*を\\s*(10|100|1000)\\s*で\\s*わ`).exec(text);
  if (m) {
    const q = rDiv(decToRat(m[1]), rat(Number(m[2]), 1));
    return q && terminates(q) ? rOut(q) : null;
  }
  return null;
}

/**
 * A(5) 異分母の 分数の たし算・ひき算（と 分数と 小数）。
 *   「5分の1 ＋ 5分の3」「1と 5分の3 － 5分の2」「1 － 4分の1」
 *   「6分の5から 6分の2 とると」「8分の3mと 8分の2m。 あわせて」
 * ★ことばの 式（「6分の4Lと 6分の1L のんだ」）は **読まない**。
 *   「のんだ」が たし算の ことも ひき算の ことも あるので、決められない。
 */
/**
 * たしひきと かけわりが **まざった 分数の 式**かどうか。
 * ★まざって いたら 分数の 読み手は どちらも 手を 引く（決定176）。
 *   「2分の1 ＋ 3分の1 × 6」の 正しい 答えは 2と2分の1（かけ算が 先）。
 *   ところが read5Frac は たし算の ところだけを 読んで
 *   「6分の5 の はず」と **まちがった エラーを 出して いた**。
 *   整数の 読み手（expectedAnswer）には 同じ ふるいが 前から 入って いる。
 *   分数の ほうに 入れわすれて いた。
 *   ★**まちがった エラーは 見のこしより 悪い。**作る人が
 *     「正しいのに 通らない」と 思って、書ける はずの 問題を さけて しまう。
 *     じっさい 6年の 係が この ために 四則混合の 分数を 1問も 書かなかった。
 */
const fracMixed = (text) =>
  /分の/.test(text) &&
  new RegExp(`${ADDOP}`).test(text.replace(/分の/g, "")) &&
  /[×÷]/.test(text);

function read5Frac(text) {
  if (!/分の/.test(text)) return null;
  if (fracMixed(text)) return null;
  // ★「1時間の 2分の1と 4分の1。あわせて 何分?」は、きいて いるのが
  //   **1時間の 4分の3 ＝ 45分**で、分数の 和（4分の3）では ない。
  //   もとに する 量（数＋たんい＋の）が ある 問題は 読まない。
  //   ※「8分の3mの テープ」の ような 分数の 中の たんいは かぞえない。
  //     たんいに 「分」を 入れないのも 同じ 理由（「2分の1」が ひっかかる）。
  const base = [...text.matchAll(/(\d+)\s*(?:時間|秒|日|週|m|cm|mm|km|kg|g|L|dL|mL|円|点|人|こ|個|本|枚|まい|台|ページ|回)\s*の/g)];
  if (base.some((b) => !/分の\s*$/.test(text.slice(0, b.index)))) return null;
  const total = (text.match(/分の/g) || []).length;
  // ★見つけた 式の 中に 分数が **ぜんぶ** 入って いないと、どの 2つの ことか
  //   決められない（「1と 5分の2と 2と 5分の1」で 1 と 5分の2 を 足して しまう）
  const whole = (s) => (s.match(/分の/g) || []).length === total;
  // ① 式の 形
  const e = new RegExp(`(${FTERM})\\s*(${ADDOP})\\s*(${FTERM})(?:\\s*(${ADDOP})\\s*(${FTERM}))?`).exec(text);
  if (e && /分の/.test(e[0]) && whole(e[0])) {
    let v = isPlus(e[2]) ? rAdd(readTerm(e[1]), readTerm(e[3])) : rSub(readTerm(e[1]), readTerm(e[3]));
    if (e[4]) v = isPlus(e[4]) ? rAdd(v, readTerm(e[5])) : rSub(v, readTerm(e[5]));
    return rOut(v, unitInExpr(e[0]));
  }
  // ② 「Aから B とる」…「から」が どちらが もとかを 決めて いる
  const k = new RegExp(`(${FTERM})\\s*${UTAIL}\\s*から\\s*(${FTERM})\\s*${UTAIL}`).exec(text);
  if (k && /分の/.test(k[0]) && whole(k[0]) && /とる|とっ|ひく|ひい|のんだ|のみ|飲|つかう|つかっ|使|切る|切っ|のこり|残/.test(text)) {
    return rOut(rSub(readTerm(k[1]), readTerm(k[2])), unitInExpr(k[0]));
  }
  // ③ 「Aと Bを あわせて」
  const a = new RegExp(`(${FTERM})\\s*${UTAIL}\\s*と\\s*(${FTERM})\\s*${UTAIL}`).exec(text);
  if (a && /分の/.test(a[0]) && whole(a[0]) && !/から/.test(text) && /あわせ|合わせ|たすと|たして|ぜんぶで|全部で/.test(text)) {
    return rOut(rAdd(readTerm(a[1]), readTerm(a[2])), unitInExpr(a[0]));
  }
  // ④ 「5分の2を 小数で」
  const d = new RegExp(`(${FTERM})\\s*を\\s*小数`).exec(text);
  if (d && /分の/.test(d[0])) {
    const v = readTerm(d[1]);
    return v && terminates(v) ? rOut(v) : null;
  }
  return null;
}

/**
 * 小数の ことばの 式。**「あわせて 何」「ちがいは 何」と はっきり きいて いる
 * ときだけ** 見る。数は 文の 中に ちょうど 2つ、たんいも 同じ もの だけ。
 *   「ジュース 0.4Lと 牛にゅう 0.25L。合わせて 何L?」→ 0.65L
 */
function read5WordDec(text) {
  // ★分数が 1つでも あったら この 読み手は 手を 引く（決定176）。
  //   NUM は「分の」を 知らないので、「2分の1 ＋ 3分の1 × 6」を
  //   **「1 ＋ 3」と 読んで「4のはず」**と まちがった エラーを 出して いた。
  //   分数は read5Frac（たしひき）と read6Frac（かけわり）だけが 読む。
  if (/分の/.test(text)) return null;
  const ms = [...han(text).matchAll(new RegExp(`(${NUM})\\s*(${UTAIL.slice(0, -1)})`, "g"))];
  if (ms.length !== 2 || numsIn(text).length !== 2) return null;
  if (!/\./.test(ms[0][1] + ms[1][1])) return null; // 小数の 問題だけ
  if (unitKey(ms[0][2] || "") !== unitKey(ms[1][2] || "")) return null;
  const a = decToRat(ms[0][1]);
  const b = decToRat(ms[1][1]);
  const unit = unitKey(ms[0][2] || "");
  if (/(?:あわせ|合わせ)(?:て|ると|た)?\s*(?:で)?\s*(?:何|いくつ|\?|？)/.test(text)) return rOut(rAdd(a, b), unit);
  if (/ちがいは\s*(?:何|いくつ|\?|？)/.test(text)) {
    const d = rCmp(a, b) >= 0 ? rSub(a, b) : rSub(b, a);
    return rOut(d, unit);
  }
  return null;
}

/** C(3) 百分率。「400円の 15%は 何円」「30人は 50人の 何%」 */
function read5Percent(text) {
  if (/引き|びき|増|ふえ|へっ|減|のこり|残|安く|値上|もとに\s*する/.test(text)) return null;
  // 「○の △% は いくつ」
  let m = new RegExp(`(${NUM})\\s*(${UTAIL.slice(0, -1)})?\\s*の\\s*(${NUM})\\s*%`).exec(text);
  if (m && numsIn(text).length === 2 && /何|いくつ/.test(text)) {
    return rOut(rDiv(rMul(decToRat(m[1]), decToRat(m[3])), rat(100, 1)), unitKey(m[2] || ""));
  }
  // 「○は △の 何%」
  m = new RegExp(`(${NUM})\\s*${UTAIL}\\s*は\\s*(${NUM})\\s*${UTAIL}\\s*の\\s*何\\s*%`).exec(text);
  if (m && numsIn(text).length === 2) {
    return rOut(rMul(rDiv(decToRat(m[1]), decToRat(m[2])), rat(100, 1)), "%");
  }
  // 「0.6を 百分率で」「35%を 小数で」
  m = new RegExp(`(${NUM})\\s*を\\s*百分率`).exec(text);
  if (m) return rOut(rMul(decToRat(m[1]), rat(100, 1)), "%");
  m = new RegExp(`(${NUM})\\s*%\\s*を\\s*小数`).exec(text);
  if (m) return rOut(rDiv(decToRat(m[1]), rat(100, 1)), "");
  return null;
}

/** 1つの たんい時間を 秒で／長さを mで */
const SPD_SEC = { 時速: 3600, 分速: 60, 秒速: 1 };
const TIME_SEC = { 時間: 3600, 分: 60, 秒: 1 };
const LEN_M = { km: 1000, m: 1 };

/**
 * C(2) 速さ。道のり ÷ 時間・速さ × 時間・道のり ÷ 速さ。
 * ★「時速」「分速」「秒速」と km・m の 変かんを します。
 *   道のりが 2つ あったり 時間が 2つ あったり（「3時間20分」）したら 読みません。
 */
function read5Speed(text) {
  const sm = new RegExp(`(時速|分速|秒速)\\s*(${NUM})\\s*(km|m)`).exec(text);
  const rest = sm ? text.replace(sm[0], " ") : text;
  const ds = [...rest.matchAll(new RegExp(`(${NUM})\\s*(km|m)(?![a-zA-Z0-9])`, "g"))];
  const ts = [...rest.matchAll(new RegExp(`(${NUM})\\s*(時間|分|秒)`, "g"))];
  const askS = /(時速|分速|秒速)\s*(?:何\s*(km|m)|は|を)/.exec(text);
  const askD = new RegExp(`何\\s*(km|m)(?![a-zA-Z0-9])`).exec(text);
  const askT = /何\s*(時間|分|秒)/.exec(text);
  const dist = ds.length === 1 ? rMul(decToRat(ds[0][1]), rat(LEN_M[ds[0][2]], 1)) : null;
  const time = ts.length === 1 ? rMul(decToRat(ts[0][1]), rat(TIME_SEC[ts[0][2]], 1)) : null;
  const speed = sm ? rDiv(rMul(decToRat(sm[2]), rat(LEN_M[sm[3]], 1)), rat(SPD_SEC[sm[1]], 1)) : null;
  let v = null;
  let unit = "";
  let pre = "";
  if (!sm && askS && dist && time) {
    // 道のり ÷ 時間 ＝ 速さ
    const lu = askS[2] || ds[0][2];
    v = rDiv(rMul(rDiv(dist, time), rat(SPD_SEC[askS[1]], 1)), rat(LEN_M[lu], 1));
    unit = lu;
    pre = askS[1];
  } else if (sm && time && askD) {
    // 速さ × 時間 ＝ 道のり
    v = rDiv(rMul(speed, time), rat(LEN_M[askD[1]], 1));
    unit = askD[1];
  } else if (sm && dist && askT) {
    // 道のり ÷ 速さ ＝ 時間
    v = rDiv(rDiv(dist, speed), rat(TIME_SEC[askT[1]], 1));
    unit = askT[1];
  }
  if (!v || !terminates(v)) return null;
  const out = rOut(v, unit);
  if (out) out.pre = pre;
  return out;
}

/** D(2) 平均。「12点, 15点, 18点の 平均」「5人の 平均が 8点。合計は」 */
function read5Avg(text) {
  if (!/平均/.test(text)) return null;
  const U = UTAIL.slice(0, -1);
  const list = new RegExp(`((?:${NUM}\\s*${U}?\\s*[,、と]\\s*)+${NUM}\\s*${U}?)\\s*の\\s*平均`).exec(text);
  if (list) {
    const ns = list[1].match(new RegExp(NUM, "g")) || [];
    if (ns.length < 2) return null;
    let s = rat(0, 1);
    for (const x of ns) s = rAdd(s, decToRat(x));
    const v = rDiv(s, rat(ns.length, 1));
    // たんいは もとの 数に ついて いた もの（何時間などに 直す 問題を 見のこす ため）
    const u = unitAfter(list[1], list[1].lastIndexOf(ns[ns.length - 1]) + ns[ns.length - 1].length);
    return v && terminates(v) ? rOut(v, u) : null;
  }
  // 平均 × 人数 ＝ 合計
  if (!/合計|ぜんぶで|全部で|みんなで/.test(text)) return null;
  const am = new RegExp(`平均(?:が|は|で)?\\s*(${NUM})`).exec(text);
  if (!am) return null;
  const ms = [...han(text).matchAll(new RegExp(NUM, "g"))];
  if (ms.length !== 2) return null;
  const pos = am.index + am[0].length - am[1].length;
  const cnt = ms.find((x) => x.index !== pos);
  if (!cnt) return null;
  if (!/^\s*(?:人|こ|個|日|回|つ|題|まい|枚|本|さつ|冊|ページ)/.test(text.slice(cnt.index + cnt[0].length))) return null;
  // 合計の たんいは 平均の たんい（「平均は 20分」なら 答えは 分）
  return rOut(rMul(decToRat(am[1]), decToRat(cnt[0])), unitAfter(text, pos + am[1].length));
}

/** B(4) 体積。立方体（1辺×1辺×1辺）・直方体（たて×横×高さ）・たんいの 変かん */
function read5Vol(text) {
  if (new RegExp(`体積(?:が|は)\\s*${NUM}`).test(text)) return null; // 体積が わかって いる＝ぎゃくの 問題
  if (/表面積|まわり/.test(text)) return null;
  // たんいの 変かん（1m³ ＝ 1000000cm³）
  let m = new RegExp(`(${NUM})\\s*m(?:3|³)\\s*は\\s*何\\s*cm(?:3|³)`).exec(text);
  if (m) return rOut(rMul(decToRat(m[1]), rat(1000000, 1)), "cm3");
  m = new RegExp(`(${NUM})\\s*cm(?:3|³)\\s*は\\s*何\\s*m(?:3|³)`).exec(text);
  if (m) return rOut(rDiv(decToRat(m[1]), rat(1000000, 1)), "m3");
  m = new RegExp(`(${NUM})\\s*L\\s*は\\s*何\\s*cm(?:3|³)`).exec(text);
  if (m) return rOut(rMul(decToRat(m[1]), rat(1000, 1)), "cm3");
  if (!/体積/.test(text)) return null;
  const L = `(${NUM})\\s*(cm|m)`;
  const one = new RegExp(`(?:1辺|一辺)(?:が|は)?\\s*${L}`).exec(text);
  if (/立方体/.test(text) && one) {
    const s = decToRat(one[1]);
    return rOut(rMul(rMul(s, s), s), one[2] + "3");
  }
  const g = (w) => {
    const all = [...text.matchAll(new RegExp(`${w}(?:が|は)?\\s*${L}`, "g"))];
    return all.length === 1 ? { v: decToRat(all[0][1]), u: all[0][2] } : null;
  };
  const a = g("たて") || g("縦");
  const b = g("横");
  const c = g("高さ") || g("深さ");
  if (a && b && c && a.u === b.u && b.u === c.u) return rOut(rMul(rMul(a.v, b.v), c.v), a.u + "3");
  return null;
}

/** B(3) 面積の 公式。三角形・平行四辺形・台形・ひし形（と 長方形・正方形） */
function read5Area(text) {
  if (!/面積/.test(text)) return null;
  if (new RegExp(`面積(?:が|は)\\s*${NUM}`).test(text)) return null; // 面積が わかって いる＝ぎゃくの 問題
  if (/(高さ|底辺|上底|下底|対角線|たて|横|1辺)\s*(?:は|を)\s*(?:何|いくつ|もとめ|求め)/.test(text)) return null;
  const L = `(${NUM})\\s*(cm|m)`;
  const g = (w) => {
    const all = [...text.matchAll(new RegExp(`${w}(?:が|は)?\\s*${L}`, "g"))];
    return all.length === 1 ? { v: decToRat(all[0][1]), u: all[0][2] } : null;
  };
  const two = (v1, v2, half, u) => rOut(half ? rDiv(rMul(v1, v2), rat(2, 1)) : rMul(v1, v2), u + "2");
  const base = g("底辺");
  const hi = g("高さ");
  const top = g("上底");
  const bot = g("下底");
  if (/台形/.test(text)) {
    if (top && bot && hi && top.u === bot.u && bot.u === hi.u) {
      return rOut(rDiv(rMul(rAdd(top.v, bot.v), hi.v), rat(2, 1)), hi.u + "2");
    }
    return null;
  }
  if (/ひし形/.test(text)) {
    const d = new RegExp(`対角線(?:が|は)?\\s*${L}\\s*と\\s*${L}`).exec(text);
    if (d && d[2] === d[4]) return two(decToRat(d[1]), decToRat(d[3]), true, d[2]);
    return null;
  }
  if (/三角形/.test(text)) return base && hi && base.u === hi.u ? two(base.v, hi.v, true, base.u) : null;
  if (/平行四辺形/.test(text)) return base && hi && base.u === hi.u ? two(base.v, hi.v, false, base.u) : null;
  if (/正方形/.test(text)) {
    const one = g("1辺") || g("一辺");
    return one ? two(one.v, one.v, false, one.u) : null;
  }
  if (/長方形/.test(text)) {
    const a = g("たて") || g("縦");
    const b = g("横");
    return a && b && a.u === b.u ? two(a.v, b.v, false, a.u) : null;
  }
  return null;
}

const KANJI_N = { 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十二: 12 };

/** B(1) 円周（直径×3.14・半径×2×3.14）と 正多角形 */
function read5Circle(text) {
  if (/面積/.test(text)) return null;
  const round = /円周|まわりの\s*長さ|周りの\s*長さ/.test(text);
  const L = `(${NUM})\\s*(cm|m)`;
  const pm = /正(三|四|五|六|七|八|九|十二|十)角形/.exec(text);
  if (pm) {
    const n = KANJI_N[pm[1]];
    const one = new RegExp(`(?:1辺|一辺)(?:が|は)?\\s*${L}`).exec(text);
    if (round && n && one) return rOut(rMul(decToRat(one[1]), rat(n, 1)), one[2]);
    if (n && /(?:まん中|中心)の\s*角|中心角/.test(text) && /何度|何\s*°/.test(text)) return rOut(rat(360, n), "度");
    return null;
  }
  if (!round) return null;
  const dm = new RegExp(`直径(?:が|は)?\\s*${L}`).exec(text);
  const rm = new RegExp(`半径(?:が|は)?\\s*${L}`).exec(text);
  if (dm && rm) return null;
  if (dm) return rOut(rMul(decToRat(dm[1]), PI314), dm[2]);
  if (rm) return rOut(rMul(rMul(decToRat(rm[1]), rat(2, 1)), PI314), rm[2]);
  // 円周から 直径・半径を もとめる
  const cm = new RegExp(`円周(?:が|は)\\s*${L}`).exec(text);
  if (cm) {
    const c = decToRat(cm[1]);
    const q = /直径/.test(text) ? rDiv(c, PI314) : /半径/.test(text) ? rDiv(c, rMul(PI314, rat(2, 1))) : null;
    if (q && terminates(q)) return rOut(q, cm[2]);
  }
  return null;
}

/** B(2) 図形の 角。三角形は 180度・四角形は 360度 */
function read5Angle(text) {
  if (!/何度|何\s*°/.test(text)) return null;
  const ds = [...text.matchAll(new RegExp(`(${NUM})\\s*(?:度|°)`, "g"))].map((x) => decToRat(x[1]));
  const tri = /三角形/.test(text);
  const quad = /四角形/.test(text) && !/平行四辺形/.test(text);
  if (/角(?:の大きさ)?の\s*和/.test(text) && ds.length === 0) {
    if (tri) return rOut(rat(180, 1), "度");
    if (quad) return rOut(rat(360, 1), "度");
    return null;
  }
  if (tri && ds.length === 2 && numsIn(text).length === 2) {
    return rOut(rSub(rSub(rat(180, 1), ds[0]), ds[1]), "度");
  }
  if (quad && ds.length === 3 && numsIn(text).length === 3) {
    return rOut(rSub(rSub(rSub(rat(360, 1), ds[0]), ds[1]), ds[2]), "度");
  }
  return null;
}

/** A(1) 約数・倍数。最大公約数・最小公倍数・約数の 数・倍数の 数 */
function read5Divisor(text) {
  let m = /(\d+)\s*と\s*(\d+)\s*の\s*最大公約数/.exec(text);
  if (m && numsIn(text).length === 2) return rOut(rat(gcd2(Number(m[1]), Number(m[2])), 1));
  m = /(\d+)\s*と\s*(\d+)\s*の\s*最小公倍数/.exec(text);
  if (m && numsIn(text).length === 2) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    return rOut(rat((a / gcd2(a, b)) * b, 1));
  }
  m = /(\d+)\s*の\s*約数(?:は|を)?\s*(?:ぜんぶで|全部で)?\s*(?:いくつ|何こ|何個)/.exec(text);
  if (m && numsIn(text).length === 1) {
    const n = Number(m[1]);
    let c = 0;
    for (let i = 1; i <= n; i++) if (n % i === 0) c++;
    return rOut(rat(c, 1));
  }
  m = /(\d+)\s*までの\s*(\d+)\s*の\s*倍数(?:は|を)?\s*(?:ぜんぶで|全部で)?\s*(?:いくつ|何こ|何個)/.exec(text);
  if (m && numsIn(text).length === 2) return rOut(rat(Math.floor(Number(m[1]) / Number(m[2])), 1));
  return null;
}

/** ぐう数・き数の いい方（ふだが その 2つ だけの ときに 見る） */
const PARITY = { ぐう数: "even", 偶数: "even", き数: "odd", 奇数: "odd" };
const parityOf = (item) => {
  if (item.type !== "choice") return null;
  const c = item.choices?.[item.answer];
  const label = (typeof c === "string" ? c : c?.label) || "";
  return PARITY[label.replace(/\s|　/g, "")] || null;
};

/**
 * A(1) 偶数と 奇数。
 * ★ふだが「ぐう数」「き数」だけの 問題に かぎる。ほかの ことばが 1つでも
 *   まざって いたら 読まない（「2でわれる」などは 読み取れない）。
 */
function read5Parity(item, text) {
  if (item.type !== "choice") return null;
  if (!/ぐう数|偶数|き数|奇数/.test(text)) return null;
  const m = /(\d+)\s*は/.exec(text);
  if (!m || numsIn(text).length !== 1) return null;
  const labels = (item.choices || []).map((c) => ((typeof c === "string" ? c : c?.label) || "").replace(/\s|　/g, ""));
  if (!labels.length || !labels.every((l) => PARITY[l])) return null;
  return { parity: Number(m[1]) % 2 === 0 ? "even" : "odd" };
}

/**
 * 5年の 読み取り。**できた ものだけ** かえす。できなければ null（＝検算できなかった）。
 * ★ならび順は「きっちり 読める もの」から。読めない ものは 下へ 落ちて null に なる。
 */
/* ====================================================================
   6年の 検算（決定168）
   ★5年で わかった こと：**検査を その学年に 合わせてから 係を 出す。**
     合わせずに 出すと、正しい 問題が ぜんぶ エラーに なるか（4年の わり算で
     じっさいに 起きた）、まちがった 問題が ぜんぶ 通るかの どちらかに なる。
   ★6年で 新しく 検算できる ように した もの
     ・分数の かけ算・わり算（A(1)）…ここが いちばん 大きい。
       いままでは 「分の」が あると **読むのを やめて いた**ので、
       分数の 乗除は 1問も 検算されない ところだった。
     ・逆数（内容の取扱い(1)）
     ・円の 面積（B(3)・円周率は 3.14）
     ・角柱と 円柱の 体積（B(4)）
     ・比の値（C(2)）／反比例（C(1)）／拡大図・縮図（B(1)）
     ・代表値＝平均値・中央値・最頻値（D(1)）
     ・場合の数＝ならべ方・組み合わせ方（D(2)）
   ==================================================================== */

const MULOP = "[×✕✖*]";
const DIVOP = "[÷/]";

/** その 式の 中に 分数が ぜんぶ 入って いるか（read5Frac と 同じ 考え） */
const fracWhole = (text, s) => (s.match(/分の/g) || []).length === (text.match(/分の/g) || []).length;

/**
 * A(1) 分数の かけ算・わり算。
 *   「5分の2 × 3分の4」「4分の3 ÷ 2」「1と 2分の1 × 3分の2」
 * ★「1時間の 3分の2」の ような **もとに する 量**が ある 文は 読まない
 *   （read5Frac と まったく 同じ わけ。きいて いるのが 式の 答えでは ない）。
 */
function read6Frac(text) {
  if (!/分の/.test(text)) return null;
  if (fracMixed(text)) return null;
  const base = [...text.matchAll(/(\d+)\s*(?:時間|秒|分間|日|週|m|cm|mm|km|kg|g|L|dL|mL|円|点|人|こ|個|本|枚|まい|台|ページ|回)\s*の/g)];
  if (base.some((b) => !/分の\s*$/.test(text.slice(0, b.index)))) return null;
  const e = new RegExp(
    `(${FTERM})\\s*(${MULOP}|${DIVOP})\\s*(${FTERM})(?:\\s*(${MULOP}|${DIVOP})\\s*(${FTERM}))?`,
  ).exec(text);
  if (!e || !/分の/.test(e[0]) || !fracWhole(text, e[0])) return null;
  const op = (a, o, b) => (new RegExp(MULOP).test(o) ? rMul(a, b) : rDiv(a, b));
  let v = op(readTerm(e[1]), e[2], readTerm(e[3]));
  if (e[4]) v = op(v, e[4], readTerm(e[5]));
  return rOut(v, unitInExpr(e[0]));
}

/** A(1) 逆数。「5分の3の 逆数」→ 3分の5 ／「4の 逆数」→ 4分の1 */
function read6Recip(text) {
  const m = new RegExp(`(${FTERM})\\s*の\\s*逆数`).exec(text);
  if (!m) return null;
  const v = readTerm(m[1]);
  return v && v.n !== 0 ? rOut(rat(v.d, v.n)) : null;
}

/** B(3) 円の 面積。半径×半径×3.14（円周率は 3.14＝内容の取扱い(3)） */
function read6CircleArea(text) {
  if (!/面積/.test(text) || !/円/.test(text)) return null;
  if (/半円|おうぎ|扇|半分|4分の1|四分の一|円柱|おうぎ形/.test(text)) return null;
  if (new RegExp(`面積(?:が|は)\\s*${NUM}`).test(text)) return null; // 面積から もとめる ぎゃくの 問題
  const L = `(${NUM})\\s*(cm|m)`;
  const rm = new RegExp(`半径(?:が|は)?\\s*${L}`).exec(text);
  const dm = new RegExp(`直径(?:が|は)?\\s*${L}`).exec(text);
  if (rm && dm) return null;
  // ★長さが 1つしか 書いて いない＝たんいを 取りちがえようが ない。
  //   この ときだけ cmp5 に「たんいちがいは エラーに して よい」と 伝える。
  const sure = [...text.matchAll(new RegExp(`${NUM}\\s*(?:cm|mm|km|m)(?![23²³])`, "g"))].length === 1;
  if (rm) {
    const r = decToRat(rm[1]);
    return { ...rOut(rMul(rMul(r, r), PI314), rm[2] + "2"), sure };
  }
  if (dm) {
    const r = rDiv(decToRat(dm[1]), rat(2, 1));
    return { ...rOut(rMul(rMul(r, r), PI314), dm[2] + "2"), sure };
  }
  return null;
}

/**
 * B(4) 角柱・円柱の 体積＝底面積 × 高さ。
 *   ・「底面積が 12cm²、高さが 5cmの 角柱」→ 60cm³
 *   ・「半径 3cm、高さ 10cmの 円柱」→ 3×3×3.14×10
 *   ★底面の 形が 書いて あるだけ（「三角形の 底面」など 辺の 長さだけ）の ときは
 *     読まない。底面積を 出すのは その問題の **きいて いる こと**かも しれない。
 */
function read6Prism(text) {
  if (!/体積/.test(text)) return null;
  if (new RegExp(`体積(?:が|は)\\s*${NUM}`).test(text)) return null;
  if (!/角柱|円柱|三角柱|四角柱|五角柱|六角柱/.test(text)) return null;
  const L = `(${NUM})\\s*(cm|m)`;
  const hm = new RegExp(`高さ(?:が|は)?\\s*${L}`).exec(text);
  if (!hm) return null;
  const h = decToRat(hm[1]);
  const am = new RegExp(`底面積(?:が|は)?\\s*(${NUM})\\s*(cm|m)(?:2|²)`).exec(text);
  if (am) return am[2] === hm[2] ? rOut(rMul(decToRat(am[1]), h), hm[2] + "3") : null;
  if (/円柱/.test(text)) {
    const rm = new RegExp(`半径(?:が|は)?\\s*${L}`).exec(text);
    const dm = new RegExp(`直径(?:が|は)?\\s*${L}`).exec(text);
    if (rm && dm) return null;
    const r = rm ? decToRat(rm[1]) : dm ? rDiv(decToRat(dm[1]), rat(2, 1)) : null;
    const u = rm ? rm[2] : dm ? dm[2] : null;
    if (!r || u !== hm[2]) return null;
    return rOut(rMul(rMul(rMul(r, r), PI314), h), u + "3");
  }
  return null;
}

/**
 * C(2) 比。
 *   ・「3 : 4 の 比の値」→ 4分の3
 *   ・「6 : 8 を かんたんに する」→ 3 : 4（札が 比の 形なので ここでは 読まない）
 *   ★比の値だけを 見る。「かんたんに する」は 答えが「3 : 4」で 数では ないので、
 *     数に して くらべる この しくみでは あつかえない。
 */
function read6Ratio(text) {
  const m = new RegExp(`(\\d+)\\s*[:：]\\s*(\\d+)\\s*の\\s*比の値`).exec(text);
  if (!m) return null;
  const b = Number(m[2]);
  return b === 0 ? null : rOut(rat(Number(m[1]), b));
}

/**
 * C(1) 反比例。「x × y が いつも 24。x が 4の とき y は?」
 * ★比例（5年 p21）は read5 の ほうで 見て いる。ここは かけて 一定の ほう。
 */
function read6Inverse(text) {
  if (!/反比例/.test(text)) return null;
  const k = new RegExp(`(?:きまった数|決まった数|積)(?:が|は)\\s*(${NUM})`).exec(text);
  const x = new RegExp(`[xχ]\\s*(?:が|は)\\s*(${NUM})`).exec(text);
  if (k && x && Number(x[1]) !== 0) return rOut(rDiv(decToRat(k[1]), decToRat(x[1])));
  // 「x が 2の とき y は 12。x が 3の とき y は?」
  // ★さいごが「y は?」で 終わる ことが 多い。「いくつ」「何」を 書かない。
  //   そこを 見おとして いて、2点から もとめる 形が 1問も 読まれなかった。
  const p = new RegExp(`[xχ]\\s*(?:が|は)\\s*(${NUM})\\s*の\\s*とき\\s*[y]\\s*(?:が|は)\\s*(${NUM})`).exec(text);
  const q = new RegExp(
    `[xχ]\\s*(?:が|は)\\s*(${NUM})\\s*の\\s*とき\\s*[y]\\s*(?:は|が)?\\s*(?:いくつ|何|\\?|？|$)`,
  ).exec(text);
  if (p && q && Number(q[1]) !== 0) {
    return rOut(rDiv(rMul(decToRat(p[1]), decToRat(p[2])), decToRat(q[1])));
  }
  return null;
}

/**
 * B(1) 拡大図・縮図。「2倍の 拡大図で、3cmの 辺は 何cm?」
 * ★たんいが 変わる 縮尺（「1000分の1の 縮図で 5cm は 実さい 何m」）は
 *   読まない。たんいの 変かんを まちがえる ほうが こわい。
 */
function read6Scale(text) {
  const L = `(${NUM})\\s*(cm|mm|m)`;
  const up = new RegExp(`(${NUM})\\s*倍の\\s*拡大図`).exec(text);
  const down = new RegExp(`(${NUM})\\s*分の\\s*1\\s*の\\s*縮図`).exec(text);
  if ((up && down) || (!up && !down)) return null;
  const sides = [...text.matchAll(new RegExp(`${L}`, "g"))];
  if (sides.length !== 1) return null;
  const v = decToRat(sides[0][1]);
  const u = sides[0][2];
  if (up) return rOut(rMul(v, decToRat(up[1])), u);
  const d = decToRat(down[1]);
  const got = rDiv(v, d);
  return got && terminates(got) ? rOut(got, u) : null;
}

/**
 * D(1) 代表値。平均値・中央値・最頻値。
 * ★数の ならびが 文の 中に ある ときだけ。3つ いじょう ならんで いる ことを 見る。
 */
function read6Stats(text) {
  const which = /平均値|へいきん値/.test(text) ? "mean" : /中央値/.test(text) ? "median" : /最頻値/.test(text) ? "mode" : null;
  if (!which) return null;
  const list = new RegExp(`(${NUM}(?:\\s*[,、]\\s*${NUM}){2,})`).exec(text);
  if (!list) return null;
  const xs = list[1].split(/[,、]/).map((s) => Number(s.trim()));
  if (xs.some((n) => !Number.isFinite(n))) return null;
  if (which === "mean") {
    let s = rat(0, 1);
    for (const n of xs) s = rAdd(s, decToRat(String(n)));
    const v = rDiv(s, rat(xs.length, 1));
    return v && terminates(v) ? rOut(v, askUnit(text)) : null;
  }
  const sorted = [...xs].sort((a, b) => a - b);
  if (which === "median") {
    const h = sorted.length / 2;
    const v =
      sorted.length % 2
        ? decToRat(String(sorted[(sorted.length - 1) / 2]))
        : rDiv(rAdd(decToRat(String(sorted[h - 1])), decToRat(String(sorted[h]))), rat(2, 1));
    return v && terminates(v) ? rOut(v, askUnit(text)) : null;
  }
  const count = new Map();
  for (const n of sorted) count.set(n, (count.get(n) || 0) + 1);
  const top = Math.max(...count.values());
  const modes = [...count.keys()].filter((n) => count.get(n) === top);
  // ★いちばん 多い 数が 2つ いじょう ある ときは 答えが 1つに きまらない。読まない。
  if (modes.length !== 1 || top < 2) return null;
  return rOut(decToRat(String(modes[0])), askUnit(text));
}

/**
 * D(2) 場合の数。
 *   ・「4人が 1れつに ならぶ ならび方は 何とおり」→ 4×3×2×1 ＝ 24
 *   ・「5人から 2人を えらぶ えらび方は 何とおり」→ 5×4÷(2×1) ＝ 10
 * ★**ならべ方（じゅんばんが ある）と 組み合わせ方（じゅんばんが ない）は
 *   答えが ちがう。**ことばで 見分ける。どちらとも 読めない 文は 読まない。
 */
function read6Cases(text) {
  if (!/何とおり|何通り|なんとおり/.test(text)) return null;
  const order = /ならべ方|並べ方|ならび方|並び方|じゅんばん|順番|1れつ|一れつ|一列/.test(text);
  const combo = /組み合わせ|組合せ|えらび方|選び方|選ぶ|えらぶ/.test(text);
  if (order === combo) return null; // どちらとも 読める／どちらでも ない
  const fromK = new RegExp(`(\\d+)\\s*(?:人|こ|個|枚|まい|種類|つ)\\s*(?:の\\s*中)?から\\s*(\\d+)\\s*(?:人|こ|個|枚|まい|つ)`).exec(text);
  const fact = new RegExp(`(\\d+)\\s*(?:人|こ|個|枚|まい|つ)`).exec(text);
  const P = (n, r) => {
    let v = 1;
    for (let i = 0; i < r; i++) v *= n - i;
    return v;
  };
  const F = (n) => P(n, n);
  if (fromK) {
    const n = Number(fromK[1]);
    const r = Number(fromK[2]);
    if (!(n >= r && r >= 1 && n <= 10)) return null;
    return rOut(rat(order ? P(n, r) : P(n, r) / F(r), 1));
  }
  if (order && fact) {
    const n = Number(fact[1]);
    if (!(n >= 2 && n <= 8)) return null;
    // 「ぜんぶを ならべる」と 読めるのは、数が 1つしか 出て こない とき だけ。
    // ★「1れつ」「1列」の 1 は かぞえない。これを かぞえて いた せいで
    //   「4人が **1れつ**に ならぶ」が いつも 2つと 数えられ、読まれなかった。
    const bare = text.replace(/[1１一]\s*(?:れつ|列)/g, "");
    if (numsIn(bare).length !== 1) return null;
    return rOut(rat(F(n), 1));
  }
  return null;
}

function expected5(item) {
  const text = askText(item);
  const full = han(item.prompt.join(" "));
  const par = read5Parity(item, full);
  if (par) return par;
  // ★場合の数は **SKIP5 の ふるいより 先**に 見る（決定168）。
  //   SKIP5 には「ならべ」と「何と」が 入って いて、
  //   「4人が 1れつに ならぶ **ならべ方**は **何と**おり?」が
  //   その 2つ どちらにも ひっかかる。だから 6年の 場合の数は
  //   **1問も 検算されない**ところだった（わざと まちがえた 5組が
  //   ぜんぶ すりぬけて 気づいた）。
  //   ここだけ 先に 見るのは、「何とおり」＋「ならべ方／えらび方」という
  //   組み合わせが ほかの 学年には 出て こない はっきりした 形だから。
  const cs = read6Cases(full);
  if (cs) return { ...cs, ask: askUnit(full) };
  if (SKIP5.test(full) || ASK_DIFF.test(full)) return null;
  for (const read of [
    // ★6年の 読み手を **先に** する わけ（決定168）
    //   ・read6Stats（平均値・中央値・最頻値）は read5Avg より 先。
    //     「平均値」の 中に「平均」が 入って いるので、あとに すると
    //     read5Avg が 先に 食いついて、中央値の 問題を 平均で 検算して しまう。
    //   ・read6Frac（分数の ×÷）は read5Frac より 先。
    //     read5Frac の「Aと Bを あわせて」が ×÷ の 文に 食いつかない ように。
    read6Stats,
    read6Cases,
    read6Recip,
    read6Frac,
    read6Ratio,
    read6Inverse,
    read6Scale,
    read6CircleArea,
    read6Prism,
    read5Divisor,
    read5Frac,
    read5Percent,
    read5Speed,
    read5Avg,
    read5Vol,
    read5Area,
    read5Circle,
    read5Angle,
    read5Mixed,
    read5Mul,
    read5DecAdd,
    read5Ten,
    read5WordDec,
  ]) {
    const got = read(text);
    if (got) {
      // ★きいて いる たんいを おぼえて おく（cmp5 で つかう）
      got.ask = askUnit(text);
      return got;
    }
  }
  return null;
}

/** item の 答えを 数に する */
function answer5(item) {
  if (item.type === "input") return parseLabel(item.answer);
  if (item.type === "choice") {
    const c = item.choices?.[item.answer];
    return parseLabel(typeof c === "string" ? c : c?.label);
  }
  return null;
}

/**
 * 答えあわせ。"ok" / "ng" / "skip"
 * ★たんいが そろわない ときは **エラーに しない**（"skip"）。
 *   問題が まちがって いる より、こちらの 読み取りが たんいを
 *   取りちがえて いる ほうが ありそうだから。
 */
function cmp5(want, got) {
  if (want.pre && got.pre && want.pre !== got.pre) return "skip";
  // ★きいて いる たんいと こちらが 計算した たんいが ちがう ときは 見のこす。
  //   「6日間の 平均は 20分。ぜんぶで 何時間?」は 120分 ＝ 2時間。
  //   120 と 2 を くらべて エラーに して は いけない。
  if (want.ask && want.unit && unitKey(want.unit) !== want.ask) return "skip";
  if (want.ask && !want.unit && got.unit && unitKey(got.unit) !== want.ask) return "skip";
  if (want.unit && got.unit && unitKey(want.unit) !== unitKey(got.unit)) {
    // ★ふつうは 見のこす。こちらの 読み取りが たんいを 取りちがえた ほうが
    //   ありそうだから。ただし 読み手が **sure** を つけた ときだけは エラーに する。
    //   sure は「問題文に 長さが 1つしか 書いて いない」＝たんいを
    //   取りちがえようが ない ときだけ つく（決定168）。
    //   これが ないと「半径 5mの 円の 面積は? → 78.5cm²」が すりぬける。
    //   6年の 円の 面積・角柱の 体積では いちばん 起きやすい まちがい。
    if (!want.sure) return "skip";
    return "ng";
  }
  return rEq(want.v, got.v) ? "ok" : "ng";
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
    // ★5年の 絵（figure8.js）。figure8.js は **知らない 名まえを だまって
    //   ほかの 形に すりかえる**（type を 書きまちがえると 三角柱に なる）。
    //   見た目では 気づけないので、名まえの 書きまちがいと
    //   「絵の 数が 多すぎて 消えて いる」ところだけを 見る。
    //   （figure8.js は まだ 検証中なので、自信の ある ぶんだけ）
    // ★数が はんいの そとだと、figure8.js は **だまって はんいの ふちに 丸める**。
    //   絵の 字も 丸めた 数で 書かれるので、**問題文の 数と 絵の 数が くいちがう**
    //   （「底辺 40cm」と 書いたのに 絵は 30cmに なる）。見た目では 気づけない。
    const range = (name, v, lo, hi) => {
      if (v != null && !(Number(v) >= lo && Number(v) <= hi)) {
        add(`${fg.kind} の ${name}=${v} が はんい（${lo}〜${hi}）の そと。絵が その数に ならない`);
      }
    };
    if (fg.kind === "tri5") {
      const list = Array.isArray(fg.items) && fg.items.length ? fg.items : [fg];
      if (Array.isArray(fg.items) && fg.items.length > 3) add("tri5 の items が 3つを こえている（4つめは 出ない）");
      for (const it of list) {
        const ty = it.type != null ? it.type : fg.type;
        if (ty != null && !["sankaku", "heikou", "daikei", "hishi"].includes(ty)) {
          add(`tri5 の type「${ty}」は 出せない（sankaku・heikou・daikei・hishi だけ）`);
          continue;
        }
        // つかう 数だけ 見る（ひし形の base の ように つかわない 数は 見ない）
        if (ty === "hishi") {
          range("d1", it.d1, 1, 30);
          range("d2", it.d2, 1, 24);
        } else {
          range("base", it.base, 1, 30);
          range("height", it.height, 1, 20);
          if (ty === "daikei") range("top", it.top, 0.5, 30);
          if (ty == null || ty === "sankaku") range("apex", it.apex, -0.8, 1.8);
        }
      }
    }
    if (fg.kind === "vol5") {
      // つみ木（blocks）は 絵が こまかいので はんいが せまい
      if (fg.blocks) {
        range("a", fg.a, 1, 6);
        range("b", fg.b, 1, 5);
        range("c", fg.c, 1, 5);
        const total = (fg.a | 0 || 3) * (fg.b | 0 || 2) * (fg.c | 0 || 2);
        if (fg.filled != null && !(fg.filled >= 1 && fg.filled <= total)) {
          add(`vol5 の filled=${fg.filled} が つみ木の 数（1〜${total}こ）の そと`);
        }
      } else {
        range("a", fg.a, 1, 40);
        range("b", fg.b, 1, 40);
        range("c", fg.c, 1, 40);
        range("s", fg.s, 1, 40);
      }
    }
    if (fg.kind === "obigraph" || fg.kind === "engraph") {
      const list = Array.isArray(fg.items) ? fg.items : [];
      if (!list.length) add(`${fg.kind} に items がない（絵が 出ない）`);
      else {
        if (list.length > 8) add(`${fg.kind} の items が 8つを こえている（9つめは 出ない）`);
        if (!list.some((it) => Number(it.v) > 0)) add(`${fg.kind} の v が ぜんぶ 0（ひとしく 分けた 絵に なって しまう）`);
        if (list.some((it) => !it.name)) warns.push(`${where}: ${fg.kind} の items に name がない`);
      }
    }
    if (fg.kind === "seitakaku") {
      const list = Array.isArray(fg.items) && fg.items.length ? fg.items : [fg];
      if (Array.isArray(fg.items) && fg.items.length > 3) add("seitakaku の items が 3つを こえている（4つめは 出ない）");
      for (const it of list) {
        const n = typeof it === "number" ? it : it?.n;
        if (n != null && !(n >= 3 && n <= 12)) add(`seitakaku の n=${n} は 出せない（3〜12 だけ）`);
      }
    }
    if (fg.kind === "kakuchuu") {
      const types = ["sankakuchuu", "shikakuchuu", "gokakuchuu", "rokkakuchuu", "entou"];
      if (fg.type != null && !types.includes(fg.type)) add(`kakuchuu の type「${fg.type}」は 出せない（だまって 三角柱に なる）`);
      if (fg.mode != null && !["mitori", "tenkai"].includes(fg.mode)) add(`kakuchuu の mode「${fg.mode}」は ない（mitori・tenkai だけ）`);
      if (fg.mark != null && !["teimen", "sokumen"].includes(fg.mark)) add(`kakuchuu の mark「${fg.mark}」は ない（teimen・sokumen だけ）`);
      // ★見取図と 展開図で はんいが ちがう。どちらでも まちがいな ところだけ 見る
      range("s", fg.s, 1, 20);
      range("h", fg.h, 1, 40);
      range("r", fg.r, 0.5, 40);
    }
    if (fg.kind === "goudou") {
      const shapes = ["sankaku", "shikaku", "gokaku", "el"];
      const list = Array.isArray(fg.items) && fg.items.length ? fg.items : [{}];
      if (Array.isArray(fg.items) && fg.items.length > 3) add("goudou の items が 3つを こえている（4つめは 出ない）");
      if (fg.shape != null && !shapes.includes(fg.shape)) add(`goudou の shape「${fg.shape}」は ない（だまって sankaku に なる）`);
      for (const it of list) {
        if (it?.shape != null && !shapes.includes(it.shape)) add(`goudou の shape「${it.shape}」は ない（だまって sankaku に なる）`);
        range("scale", it?.scale, 0.4, 2.2);
        range("rot", it?.rot, -360, 360);
      }
    }
    if (fg.kind === "hirei") {
      // both は 書いても 書かなくても「表と グラフの りょうほう」に なる
      if (fg.mode != null && !["table", "graph", "both"].includes(fg.mode)) {
        add(`hirei の mode「${fg.mode}」は ない（table・graph だけ。りょうほうの ときは 書かない）`);
      }
      const len = Array.isArray(fg.pairs) && fg.pairs.length ? fg.pairs.length : null;
      if (Array.isArray(fg.pairs) && fg.pairs.length > 8) add("hirei の pairs が 8つを こえている（9つめは 出ない）");
      if (fg.n != null && !(fg.n >= 2 && fg.n <= 8)) add(`hirei の n=${fg.n} は 出せない（2〜8 だけ）`);
      if (Array.isArray(fg.hide)) {
        const max = len || (fg.n >= 2 && fg.n <= 8 ? fg.n : 5);
        for (const h of fg.hide) if (!(h >= 0 && h < max)) add(`hirei の hide=${h} が 表の そとを さしている`);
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
      // ★4年からは 漢字で「小さい じゅんに」と 書く。ひらがなだけ 見て いると
      //   分数や 小数の ならべかえが 1問も 検算されない。
      // ★札は 整数だけでは ない（「5分の3」「1と 5分の3」「2.5」）。
      //   parseLabel で 数に 直してから くらべる。読めない 札が あった ときだけ
      //   もとの とおり「数字でない」と 言う（ことばの 札を ならべる 国語の
      //   問題を エラーに しない ため）。
      const line0 = item.prompt.join("");
      // ★「0.01の **位**が 大きい じゅんに」は **数そのもの**の 大小では ない
      //   （1.23・1.07・1.45 を 0.01の 位で 見ると 7・5・3）。
      //   位・けた・数字・分母・分子の ことを 言って いる ときは 見ない。
      const partOnly = /位|くらい|けた|数字|分母|分子/.test(line0);
      // ★札を 数に 直して ならべる。たんいが ちがう ときは そろえてから くらべる。
      //   そろえられない ときは null（＝何も 言わない）。
      const sorted5 = () => {
        const vs = item.answer.map((i) => parseLabel(item.tokens[i]));
        if (vs.some((x) => !x || x.pre)) return null;
        const units = [...new Set(vs.map((x) => unitKey(x.unit)))];
        if (units.length === 1) return vs.map((x) => x.v);
        // たんいが ちがう … 同じ グループの たんい どうしだけ そろえる
        if (units.some((u) => !SCALE[u])) return null;
        const g = SCALE[units[0]][0];
        if (units.some((u) => SCALE[u][0] !== g)) return null;
        const same = vs.map((x) => rMul(x.v, rat(SCALE[unitKey(x.unit)][1], 1)));
        return same.some((x) => !x) ? null : same;
      };
      if (!partOnly && /(?:ちいさい|小さい)\s*(?:じゅん|順)/.test(line0)) {
        const vs = sorted5();
        if (vs) {
          if (vs.some((v, i) => i > 0 && rCmp(v, vs[i - 1]) < 0)) add("ちいさい じゅんに なっていない");
        } else if (/ちいさい\s*じゅん/.test(line0)) {
          const nums = item.answer.map((i) => Number(item.tokens[i]));
          if (nums.some(Number.isNaN)) add("並べ替えの札が数字でない");
          else if (nums.some((v, i) => i > 0 && v < nums[i - 1])) add("ちいさい じゅんに なっていない");
        }
      }
      if (!partOnly && /(?:おおきい|大きい)\s*(?:じゅん|順)/.test(line0)) {
        const vs = sorted5();
        if (vs) {
          if (vs.some((v, i) => i > 0 && rCmp(v, vs[i - 1]) > 0)) add("おおきい じゅんに なっていない");
        } else if (/おおきい\s*じゅん/.test(line0)) {
          const nums = item.answer.map((i) => Number(item.tokens[i]));
          if (nums.some((v, i) => i > 0 && v > nums[i - 1])) add("おおきい じゅんに なっていない");
        }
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
  if (want != null) {
    let got = null;
    if (item.type === "input") got = Number(item.answer);
    else if (item.type === "choice") {
      const c = item.choices?.[item.answer];
      const label = typeof c === "string" ? c : c?.label;
      if (label != null && /^\d+$/.test(String(label))) got = Number(label);
    }
    if (got == null) unchecked.push(`${where}（答えが数字でないので検算できず）`);
    else if (got !== want) add(`計算が合わない：答えは ${got} だが ${want} のはず`);
  } else {
    // ★5年の 検算（小数・分数・百分率・速さ・平均・体積・円周・面積・約数倍数）。
    //   1〜4年の 読み取りが「わからない」と 言った ときだけ ここに 来るので、
    //   もう 見て いる 問題の 見方は 1つも 変わらない。
    const w5 = expected5(item);
    if (!w5) {
      unchecked.push(`${where}「${item.prompt.join(" ")}」`);
    } else if (w5.parity) {
      const g5 = parityOf(item);
      const name = (p) => (p === "even" ? "ぐう数" : "き数");
      if (!g5) unchecked.push(`${where}（答えが数字でないので検算できず）`);
      else if (g5 !== w5.parity) add(`計算が合わない：答えは ${name(g5)} だが ${name(w5.parity)} のはず`);
    } else {
      const g5 = answer5(item);
      if (!g5) {
        unchecked.push(`${where}（答えが数字でないので検算できず）`);
      } else {
        const how = cmp5(w5, g5);
        // ★たんいが そろわない ときは エラーに しない。見のこしに する
        if (how === "skip") unchecked.push(`${where}（たんいが そろわないので検算できず）`);
        else if (how === "ng") {
          add(`計算が合わない：答えは ${g5.show} だが ${ratShow(w5.v, /分の/.test(g5.show))}${w5.unit || ""} のはず`);
        }
      }
    }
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

/**
 * 同じ 問題が 2つ ないかを 見る（決定174）。
 *
 * ★**問題文だけで くらべては いけない。**
 *   「この 形は 線対しょう?」は **絵**を 変えて 何問も 出す。
 *   「ただしく よめるのは どれ?」は **札**を 変えて 何問も 出す。
 *   どちらも 正しい 作り方。問題文だけで 数えると、1〜6年で 395件 出て
 *   **ほとんどが 正常**だった（そこで 気づいた）。
 *   だから **問題文 ＋ 絵 ＋ 札 ＋ 正解** が ぜんぶ そろって 同じ ときだけ
 *   「同じ 問題」と する。子どもから 見て 見分けが つかない ものだけ。
 * ★なぜ 検査に 入れるか
 *   6年の 係が 自分で 照合して、`order` の 問題文が
 *   **3年の y15-012 と まったく 同じ**だったのを 見つけた。
 *   係ごとに 手で やって いた ので、やらない 係が いたら すりぬける。
 *   ここに 入れれば ぜんぶの 回で かならず 見る。
 */
const PROMPTS = new Map();
function checkSame(unitId, item) {
  const key = JSON.stringify([
    item.prompt || [],
    item.figure ?? null,
    item.choices ?? null,
    item.tokens ?? null,
    item.answer ?? null,
    item.char ?? null,
  ]);
  const first = PROMPTS.get(key);
  if (first) warns.push(`${unitId} ${item.id}: ${first} と まるごと 同じ 問題`);
  else PROMPTS.set(key, `${unitId} ${item.id}`);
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
        checkSame(data.unitId, it);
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
