// 5年算数（p）・5年国語（q）の まち44棟と しょうごう44を content.js に 書きくわえる。
// 作りは scripts/make-g34-town.mjs と 同じ（決定136）。
// 使い方： node scripts/make-g5-town.mjs
import fs from "node:fs";

const FILE = "public/study-game/js/content.js";

// [建物の名まえ, 形, しょうごうの名まえ]。名まえは ぜんぶ かな。
const P = [
  ["せいすうこうぼう", "abacus", "せいすうの よみて"],
  ["ぐうきのもん", "gate", "ぐうきの みわけびと"],
  ["やくすうのいえ", "house", "やくすうの さがしびと"],
  ["ばいすうのとう", "tower", "ばいすうの さがしびと"],
  ["かけざん5こうぼう", "factory", "しょうすうかけの めいじん"],
  ["わりざん5こうぼう", "workshop", "しょうすうわりの めいじん"],
  ["ごうどうのひろば", "plaza", "ごうどうの みわけびと"],
  ["かくどのとう", "lighthouse", "かくどの たしびと"],
  ["ぶんすう5のいえ", "twinhouse", "ぶんすうと しょうすうの かけはし"],
  ["やくつうこうぼう", "barn", "やくぶんつうぶんの めいじん"],
  ["いぶんぼのはし", "bridge", "いぶんぼの けいさんびと"],
  ["へいきんのひろば", "field", "へいきんの ならしびと"],
  ["たんいりょうのくら", "granary", "たんいりょうの くらべびと"],
  ["はやさのみち", "pathway", "はやさの はかりびと"],
  ["めんせき5のひろば", "paddy", "めんせきの こうしきびと"],
  ["たいせきのくら", "monument", "たいせきの はかりびと"],
  ["わりあい5のもん", "downgate", "ひゃくぶんりつの つかいて"],
  ["おびグラフのおか", "easel", "グラフの よみとき"],
  ["たかくけいのやかた", "library", "たかくけいの えがきびと"],
  ["かくちゅうのとう", "spire", "かくちゅうの みとりびと"],
  ["ひれいのはし", "signpost", "ひれいの みつけびと"],
  ["しめのせきもん", "archgate", "5ねんの しめくくり"],
];
const Q = [
  ["しぜんのおおもり", "field", "おおちの よみびと"],
  ["わごのやかた", "library", "わごかんごの みわけびと"],
  ["じゅくごのこうぼう", "workshop", "じゅくごの くみたてびと"],
  ["ごじゅんのはし", "bridge", "ごじゅんの めいじん"],
  ["いけんのもん", "gate", "いけんの わけびと"],
  ["こころのにわ", "paddy", "こころの よみびと"],
  ["ようしのとう", "tower", "ようしの まとめびと"],
  ["かんけいざ", "stage", "かんけいの よみびと"],
  ["けいごのやかた", "twinhouse", "けいごの つかいて"],
  ["たとえのにわ", "well", "たとえの めいじん"],
  ["はたらきのまち", "pencilshop", "はたらきの よみびと"],
  ["げんいんのはし", "pathway", "げんいんの みつけびと"],
  ["こぶんのどう", "monument", "こぶんの うたびと"],
  ["ほうげんのみち", "signpost", "ほうげんの ききびと"],
  ["ずひょうかん", "shop", "ずひょうの つかいて"],
  ["くらしのかん", "house", "くらしの よみびと"],
  ["はなしあい5ひろば", "plaza", "はなしあいの ひろげびと"],
  ["こうせいのとう", "spire", "すじみちの くみたてびと"],
  ["のこりのおおぐら", "granary", "のこりの よみかきびと"],
  ["じんぶつぞうざ", "clocktower", "じんぶつぞうの えがきびと"],
  ["でんきのやど", "post", "でんきの よみびと"],
  ["しめのことばもん", "archgate", "5ねんの ことばびと"],
];

// たてる ところ。ほかの 学年と 同じ ならべ方（1学期8・2学期8・3学期6）
const SPOTS = [
  [12, 50], [34, 48], [56, 50], [80, 46],
  [12, 76], [35, 78], [58, 78], [80, 74],
  [7, 33], [19, 33], [31, 33], [43, 33], [55, 33], [67, 33], [79, 33], [91, 33],
  [10, 60], [26, 60], [42, 60], [58, 60], [74, 60], [90, 60],
];
const MATS = ["ki", "ishi", "nendo", "glass"];
const COSTS = [14, 16, 18, 20, 22, 24];

function block(prefix, table, dir, comment) {
  const bld = [];
  const ttl = [];
  for (let i = 0; i < 22; i++) {
    const unit = prefix + String(i + 1).padStart(2, "0");
    const u = JSON.parse(fs.readFileSync(`docs/study-game/questions/units/${dir}-${unit}.json`, "utf8"));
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
  block("p", P, "g5-math", "5年の かずのまち（22棟）"),
  block("q", Q, "g5-japanese", "5年の ことばのまち（22棟）"),
];

let src = fs.readFileSync(FILE, "utf8");
if (src.includes('unit: "p01"')) {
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
