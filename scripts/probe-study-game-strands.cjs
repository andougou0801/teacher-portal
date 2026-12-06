const fs = require("fs");
const dir = "docs/study-game/questions/units";
const files = fs.readdirSync(fs.existsSync(dir) ? dir : "public/study-game/data/units");
const base = fs.existsSync(dir) ? dir : "public/study-game/data/units";

const MATH = [
  ["kazu", /かず|数の|大きい数|位|小数|分数|整数|倍数|約数|がい数|たし|^0/],
  ["tashi", /たし算|ひき算|たしざん|ひきざん|くり上が|くり下が|筆算（たし|加法|減法/],
  ["kake", /かけ算|わり算|かけざん|わりざん|九九|乗法|除法|あまり/],
  ["zukei", /形|図形|三角|四角|円|立体|角|対称|体積|面積|展開|合同|拡大|縮/],
  ["ryou", /長さ|かさ|重さ|時こく|時間|単位|はかり|ものさし|mL|kg/],
  ["kankei", /割合|比|比例|反比例|変わり方|速さ|単位量/],
  ["data", /表|グラフ|平均|ちらばり|場合|整理|ドット|柱状/],
];
const JP = [
  ["moji", /ひらがな|かたかな|かん字|漢字|ローマ字|文字|書きじゅん/],
  ["kotoba", /ことば|言葉|language|主語|述語|modifier|文の|品詞|語|送りがな|じてん|辞典|和語|敬語/],
  ["yomu", /よむ|読む|せつめい|説明|物語|詩|文章|読み/],
  ["kaku", /かく|書く|作文|手紙|日記|記ろく|報告|意見/],
  ["hanasu", /はなす|話す|きく|聞く|スピーチ|話し合/],
  ["dentou", /むかし|昔|古文|漢文|ことわざ|慣用|故事|short poem|俳句|短歌|伝統/],
];

const out = { math: {}, japanese: {} };
const un = [];
for (const f of files) {
  const d = JSON.parse(fs.readFileSync(base + "/" + f, "utf8"));
  const id = d.unitId;
  if (!id) continue;
  const subj = /^[jsyqtw]/.test(id) ? null : null;
  const isJp = /^(j|s|w|y|t|q)/.test(id) ? null : null;
  const title = d.title || "";
  // 教科は manifest から
  out._titles = out._titles || [];
  out._titles.push([id, title]);
}
const man = JSON.parse(fs.readFileSync("public/study-game/data/manifest.json", "utf8"));
const subjOf = {};
for (const g of man.grades || []) for (const u of g.units || []) subjOf[u.unitId] = g.subject;

const counts = {};
for (const [id, title] of out._titles) {
  const subj = subjOf[id] || "?";
  const rules = subj === "math" ? MATH : JP;
  const hit = rules.find(([, re]) => re.test(title));
  const key = subj + ":" + (hit ? hit[0] : "???");
  counts[key] = (counts[key] || 0) + 1;
  if (!hit) un.push(`${subj} ${id} ${title}`);
}
console.log("合計", out._titles.length);
console.log(JSON.stringify(counts, null, 1));
console.log("--- 分けられなかった", un.length, "件 ---");
console.log(un.slice(0, 40).join("\n"));
