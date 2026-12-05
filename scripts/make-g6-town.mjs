// 6年算数（r）・6年国語（s）の まち44棟と しょうごう44を content.js に 書きくわえる。
// 作りは scripts/make-g5-town.mjs と 同じ（決定136）。
// 使い方： node scripts/make-g6-town.mjs
//
// ★3年・4年の ときに **単元ファイルだけ 作って content.js を わすれ**、
//   まちに 建物が 出ない ままに なって いた（決定145）。
//   だから 単元を 作ったら つづけて これを 走らせる。
import fs from "node:fs";

const FILE = "public/study-game/js/content.js";

// [建物の名まえ, 形, しょうごうの名まえ]。名まえは ぜんぶ かな。
const R = [
  ["たいしょうのかがみ", "library", "せんたいしょうの みつけびと"],
  ["てんたいしょうのとう", "tower", "てんたいしょうの みつけびと"],
  ["もじしきこうぼう", "workshop", "もじの つかいて"],
  ["ぶんせいのはし", "bridge", "ぶんすうと せいすうの かけはし"],
  ["ぶんすうかけこうぼう", "factory", "ぶんすうかけの めいじん"],
  ["ぶんすうわりこうぼう", "barn", "ぶんすうわりの めいじん"],
  ["ぎゃくすうのいえ", "house", "ぎゃくすうの みつけびと"],
  ["まじりのにわ", "paddy", "まじり けいさんの めいじん"],
  ["えんめんせきのひろば", "plaza", "えんの めんせきびと"],
  ["およそのおか", "easel", "およその はかりびと"],
  ["ちゅうたいのくら", "granary", "ちゅうたいの はかりびと"],
  ["ひのもん", "gate", "ひの よみびと"],
  ["ひつかいのみち", "pathway", "ひの つかいて"],
  ["かくだいのやかた", "twinhouse", "かくだいしゅくずの えがきびと"],
  ["しゅくずのとう", "spire", "しゅくしゃくの よみびと"],
  ["ひれい6のはし", "signpost", "ひれいの しらべびと"],
  ["ひれいつかいのみち", "well", "ひれいの つかいて"],
  ["はんぴれいのさか", "lighthouse", "はんぴれいの みつけびと"],
  ["だいひょうちかん", "monument", "だいひょうちの よみびと"],
  ["ちらばりのおか", "field", "ちらばりの よみびと"],
  ["ばあいのもり", "stage", "ばあいの かぞえびと"],
  ["しめ6のせきもん", "archgate", "6ねんの しめくくり"],
];
const S = [
  ["からだのにわ", "paddy", "からだの かんじびと"],
  ["はなしことばひろば", "plaza", "はなしことばの みわけびと"],
  ["かなかんじこうぼう", "workshop", "かんじと かなの つかいて"],
  ["ゆらいのどう", "library", "もじの ゆらいびと"],
  ["しゅるいのやかた", "twinhouse", "ぶんしょうの みわけびと"],
  ["しゃかいのまち", "pencilshop", "しゃかいの かんじびと"],
  ["ことばへんかのみち", "pathway", "ことばの うつりかわり"],
  ["しこうのざ", "stage", "かんがえの ことばびと"],
  ["かんけいづけかん", "monument", "じょうほうの むすびびと"],
  ["ずかんけいのはし", "bridge", "ずで あらわす ひと"],
  ["しぜん6のもり", "field", "しぜんの かんじびと"],
  ["はなしこうせいだい", "easel", "はなしの くみたてびと"],
  ["しりょうかん", "house", "しりょうの つかいて"],
  ["ききかたのざ", "well", "ねらいを きく ひと"],
  ["みじかくこうぼう", "factory", "みじかく くわしく かくひと"],
  ["うごき6のひろば", "barn", "うごきの かんじびと"],
  ["ととのえこうぼう", "gate", "ぶんしょうの ととのえびと"],
  ["たんはいのにわ", "tower", "たんかと はいくの つくりて"],
  ["のこり6のくら", "granary", "のこりの かんじびと"],
  ["せつめいくらべかん", "spire", "くらべ読みの めいじん"],
  ["しんぶんかん", "lighthouse", "ほんと しんぶんの しらべびと"],
  ["しめ6のことばもん", "archgate", "6ねんの ことばの しめくくり"],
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
  block("r", R, "g6-math", "6年の かずのまち（22棟）"),
  block("s", S, "g6-japanese", "6年の ことばのまち（22棟）"),
];

let src = fs.readFileSync(FILE, "utf8");
if (src.includes('unit: "r01"')) {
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
