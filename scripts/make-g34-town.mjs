// 3年国語（y）・4年算数（z）・4年国語（t）の まち66棟と しょうごう66を
// public/study-game/js/content.js に 書きくわえる。
//
// ★なぜ スクリプトに するか（決定136）
//   前の コミットで 単元ファイルだけ 作って content.js を わすれた。
//   手で 66行×2 を 書くと かならず かぶりと もれが 出るので、
//   名まえの 表を ここに おいて、置きかえを 機械に やらせる。
//
// ★たてる 場所は x（3年算数）の 地区と 同じ ならべ方。
//   1学期の8棟は 手前2列、2学期の8棟は おくの だんだん、3学期の6棟は まんなかの だん。
//
// 使い方： node scripts/make-g34-town.mjs
import fs from "node:fs";

const FILE = "public/study-game/js/content.js";

// 1単元ごとに [建物の名まえ, 形, しょうごうの名まえ]。
// ★名まえは ぜんぶ かな。国語の単元は 単元ごとに つかえる漢字が ちがうので、
//   漢字を つかうと 検査（checkUnitNames）に 止められる。
const Y = [
  ["しぜんのこもり", "field", "しぜんの よみびと"],
  ["ローマじのもん", "signpost", "ローマじの つかいて"],
  ["じてんのやかた", "library", "じてんの さがしびと"],
  ["くわしくひろば", "plaza", "くわしくの めいじん"],
  ["きもちのにわ", "paddy", "きもちの ことばびと"],
  ["まなびのかん", "house", "まなびの よみびと"],
  ["だんらくのとう", "tower", "だんらくの みわけびと"],
  ["こそあどのみち", "pathway", "こそあどの ゆびさし"],
  ["へんのこうぼう", "workshop", "へんの みわけびと"],
  ["ことわざのやど", "shop", "ことわざの つかいて"],
  ["まちのもん", "gate", "まちの よみびと"],
  ["つなぎのおおはし", "bridge", "つなぎの めいじん"],
  ["ていねいのやかた", "twinhouse", "ていねいの はなしびと"],
  ["くらべのとう", "uptower", "くらべの よみびと"],
  ["たんかのにわ", "easel", "たんかの うたびと"],
  ["きもちのくら", "granary", "きもちの よみびと"],
  ["ようやくのもん", "downgate", "ようやくの めいじん"],
  ["かわりのおか", "lighthouse", "かわりの よみとり"],
  ["いんようのいえ", "waterhouse", "いんようの かきびと"],
  ["のこりのくら", "barn", "のこりの よみびと"],
  ["ものがたりざ", "stage", "ものがたりの よみびと"],
  ["しめのひろば", "archgate", "3ねんの ことばびと"],
];
const Z = [
  ["ちょうのくら", "granary", "ちょうの よみて"],
  ["わりひっさんこうぼう", "workshop", "わりひっさんの めいじん"],
  ["かどのとう", "tower", "かどの はかりびと"],
  ["わりひっさんやぐら", "uptower", "2けたわりの めいじん"],
  ["がいすうのおか", "easel", "がいすうの みつもりびと"],
  ["すいちょくのもん", "gate", "すいちょくの みわけびと"],
  ["しかっけいのいえ", "house", "しかっけいの みわけびと"],
  ["おれせんのおか", "signpost", "おれせんの よみて"],
  ["しょうすうのやぐら", "spire", "しょうすうの しくみびと"],
  ["たしひきこうぼう", "factory", "しょうすうの たしひきびと"],
  ["めんせきのひろば", "plaza", "めんせきの はかりびと"],
  ["かぶんのいえ", "twinhouse", "かぶんの なおしびと"],
  ["たいぶんのこうぼう", "barn", "ぶんすうの たしひきびと"],
  ["きまりのやかた", "library", "きまりの くふうびと"],
  ["ちょくほうこうぼう", "monument", "ちょくほうたいの みとりびと"],
  ["いちのとう", "lighthouse", "いちの つたえびと"],
  ["かけわりこうぼう", "pencilshop", "かけわりの めいじん"],
  ["かわりのはし", "bridge", "かわりの みつけびと"],
  ["わりあいのもん", "downgate", "わりあいの くらべびと"],
  ["ふたつのかん", "shop", "ふたつの みかたびと"],
  ["そろばんのやぐら", "abacus", "そろばんの たまさばき"],
  ["しめのだいもん", "archgate", "4ねんの しめくくり"],
];
const T = [
  ["しぜんのはやし", "field", "しぜんと とちの よみびと"],
  ["ことばのこうぼう", "workshop", "ことばの なかまわけびと"],
  ["かんじてんのやかた", "library", "かんじてんの さがしびと"],
  ["しゅごのはし", "bridge", "しゅごの みつけびと"],
  ["せつめいのかん", "shop", "せつめいの くらべびと"],
  ["まなびのいえ", "house", "まなびの かきびと"],
  ["だんらくのやぐら", "tower", "だんらくの つなぎびと"],
  ["かわりのさか", "easel", "きもちの かわりよみ"],
  ["こじのやど", "paddy", "こじせいごの つかいて"],
  ["ようやくのだいもん", "gate", "ようやくの まとめびと"],
  ["きもちのこうえん", "well", "きもちと うごきの よみびと"],
  ["けいたいのやかた", "twinhouse", "けいたいの つかいわけ"],
  ["はいくのこみち", "pathway", "たんかと はいくの うたびと"],
  ["じょうほうのとう", "spire", "じょうほうの くらべびと"],
  ["はなしあいひろば", "plaza", "はなしあいの まとめびと"],
  ["しごとのまち", "pencilshop", "しごとの よみびと"],
  ["じんぶつざ", "stage", "じんぶつの よみびと"],
  ["じじつのもん", "downgate", "じじつと かんそうの わけびと"],
  ["てがみきょく", "post", "てがみの かきびと"],
  ["のこりのこぐら", "granary", "のこりの かきびと"],
  ["ものがたりのぶたい", "monument", "ものがたりの つたえびと"],
  ["しめのとびら", "archgate", "4ねんの ことばびと"],
];

// たてる ところ。x（3年算数）と 同じ ならべ方にして、まちの そだち方を そろえる
const SPOTS = [
  [12, 50], [34, 48], [56, 50], [80, 46],
  [12, 76], [35, 78], [58, 78], [80, 74],
  [7, 33], [19, 33], [31, 33], [43, 33], [55, 33], [67, 33], [79, 33], [91, 33],
  [10, 60], [26, 60], [42, 60], [58, 60], [74, 60], [90, 60],
];
const MATS = ["ki", "ishi", "nendo", "glass"];
const COSTS = [14, 16, 18, 20, 22, 24];

function unitPath(prefix, n) {
  const id = prefix + String(n).padStart(2, "0");
  const dir = "docs/study-game/questions/units/";
  if (prefix === "y") return [id, dir + "g3-japanese-" + id + ".json"];
  if (prefix === "z") return [id, dir + "g4-math-" + id + ".json"];
  return [id, dir + "g4-japanese-" + id + ".json"];
}

function block(prefix, table, comment) {
  const bld = [];
  const ttl = [];
  for (let i = 0; i < 22; i++) {
    const [unit, path] = unitPath(prefix, i + 1);
    const u = JSON.parse(fs.readFileSync(path, "utf8"));
    if (!u.building) throw new Error(unit + " に building が ない");
    const [name, shape, title] = table[i];
    const [x, y] = SPOTS[i];
    bld.push(
      `  { id: "${u.building}", name: "${name}", unit: "${unit}", shape: "${shape}", ` +
        `mat: "${MATS[i % 4]}", cost: ${COSTS[i % 6]}, x: ${x}, y: ${y} },`,
    );
    ttl.push(`  { id: "t-${unit}", name: "${title}", unit: "${unit}" },`);
  }
  return {
    bld: `  // ===== ${comment} =====\n` + bld.join("\n"),
    ttl: `  // ${comment}\n` + ttl.join("\n"),
  };
}

const parts = [
  block("y", Y, "3年の ことばのまち（22棟）"),
  block("z", Z, "4年の かずのまち（22棟）"),
  block("t", T, "4年の ことばのまち（22棟）"),
];

let src = fs.readFileSync(FILE, "utf8");
if (src.includes('unit: "y01"')) {
  console.error("すでに 書きくわえて あります。何も しません。");
  process.exit(1);
}

function appendTo(text, head, add) {
  const i = text.indexOf(head);
  if (i < 0) throw new Error(head + " が 見つからない");
  const end = text.indexOf("\n];", i);
  if (end < 0) throw new Error(head + " の おわりが 見つからない");
  return text.slice(0, end) + "\n" + add + text.slice(end);
}

src = appendTo(src, "export const BUILDINGS = [", parts.map((p) => p.bld).join("\n"));
src = appendTo(src, "export const TITLES = [", parts.map((p) => p.ttl).join("\n"));
fs.writeFileSync(FILE, src);

// かぶりの 検査（ここで 止めないと まちが こわれる）
const ids = [...src.matchAll(/\{ id: "([^"]+)", name: "([^"]+)", unit: "([a-z][0-9]{2})"/g)];
const seen = new Map();
let bad = 0;
for (const m of ids) {
  for (const [kind, v] of [["id", m[1]], ["name", m[2]]]) {
    const key = kind + ":" + v;
    if (seen.has(key)) {
      console.error(`× ${kind} が かぶって います：${v}（${seen.get(key)} と ${m[3]}）`);
      bad++;
    } else seen.set(key, m[3]);
  }
}
const units = [...src.matchAll(/unit: "([a-z][0-9]{2})"/g)].map((m) => m[1]);
console.log(`建物＋しょうごう の 行： ${units.length}（単元 ${units.length / 2}）`);
console.log(bad ? `× かぶり ${bad}件` : "○ id と 名まえの かぶり なし");
process.exit(bad ? 1 : 0);
