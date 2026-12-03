// 2年3学期（国語）の単元ファイルの ひな形を 作る。問題は まだ入れない。
// これで **2年の 漢字160字が ぜんぶ そろう**（40＋60＋60）。
//
//   使いかた： node scripts/make-g2-jp-term3-units.mjs
//
// ★中身は 学習指導要領（平成29年告示・第2章第1節 国語・〔第1学年及び第2学年〕）の
//   原文で 確かめた（国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/chap2-1.htm）。
//   1年の22単元・2年の16単元で **まだ やって いない ところ**を えらんだ：
//     〔知識及び技能〕(1)イ 「音節と文字との関係，**アクセントによる語の意味の違い**
//                   などに気付くとともに…」                          → w18
//     〔思判表〕C(2)ア 「**事物の仕組みを説明した文章**などを読み，分かったことや
//                   考えたことを述べる活動」／C(1)ア「時間的な順序や事柄の順序
//                   などを考えながら，内容の大体を捉えること」        → w20
//     〔知識及び技能〕(1)エ 2年の漢字（のこり60字）                   → w17・w19・w21
//     第2学年 ぜんたいの ふりかえり                                   → w22
//
// ★「アクセントによる語の意味の違い」(1)イ は、1年でも 2年でも **1度も
//   やって いなかった**。「はし（橋・はし・端）」「あめ（雨・あめ）」のように、
//   **おなじ かなでも 高さで いみが かわる**ところ。音が 出せる ゲームなので、
//   読み上げと あわせると いちばん 向いて いる 単元。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const manifestPath = join(root, "docs", "study-game", "questions", "manifest.json");

/** w17 まちと みせ */
const K_MACHI = "市店売買寺社門戸道京国公場内外家番電汽船";
/** w19 かたちと こえ */
const K_KATACHI = "形角丸細太長高広遠近声歌鳴楽活元知直線組";
/** w21 ほうがくと いろいろ */
const K_HOUI = "東西南北方万才何会交同台刀弓矢紙自食用古";

export const G2_JP_TERM3 = [
  {
    unitId: "w17",
    order: 17,
    title: "かん字を よむ（まちと みせ）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "misemoya",
    building: "misenomichi",
    kanji: K_MACHI,
    skills: [
      { id: "w17-yomi", name: "よみかたを しる", power: "word" },
      { id: "w17-imi", name: "いみを しる", power: "word" },
      { id: "w17-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w18",
    order: 18,
    title: "おなじ 音の ことば",
    youryou: "〔知識及び技能〕(1)イ",
    monster: "otomoya",
    building: "otonohiroba",
    kanji: "",
    skills: [
      { id: "w18-takasa", name: "こえの たかさで いみが かわる", power: "word" },
      { id: "w18-dou", name: "おなじ 音の ちがう ことば", power: "word" },
      { id: "w18-bun", name: "ぶんの 中で 見わける", power: "read" },
    ],
  },
  {
    unitId: "w19",
    order: 19,
    title: "かん字を よむ（かたちと こえ）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "sugatamoya",
    building: "sugatanokoubou",
    kanji: K_KATACHI,
    skills: [
      { id: "w19-yomi", name: "よみかたを しる", power: "word" },
      { id: "w19-okuri", name: "おくりがなを そろえる", power: "write" },
      { id: "w19-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w20",
    order: 20,
    title: "せつめい文を よむ",
    youryou: "〔思考力，判断力，表現力等〕C(1)ア・C(2)ア",
    monster: "setsumeimoya",
    building: "setsumeinoyakata",
    kanji: "",
    skills: [
      { id: "w20-junjo", name: "しくみの じゅんじょを おう", power: "read" },
      { id: "w20-toi", name: "きかれて いる ことを 見つける", power: "read" },
      { id: "w20-wakatta", name: "わかった ことを いう", power: "word" },
    ],
  },
  {
    unitId: "w21",
    order: 21,
    title: "かん字を よむ（ほうがくと かず）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "houimoya",
    building: "houinotou",
    kanji: K_HOUI,
    skills: [
      { id: "w21-yomi", name: "よみかたを しる", power: "word" },
      { id: "w21-imi", name: "いみを しる", power: "word" },
      { id: "w21-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w22",
    order: 22,
    title: "2年の まとめ",
    youryou: "第2学年 ぜんたい",
    monster: "tabidachimoya",
    building: "tabidachinohiroba",
    kanji: "",
    skills: [
      { id: "w22-kanji", name: "2年の かん字", power: "word" },
      { id: "w22-kimari", name: "文の きまり", power: "write" },
      { id: "w22-yomu", name: "読んで こたえる", power: "read" },
    ],
  },
];

function main() {
  const prev = JSON.parse(readFileSync(join(unitDir, "g2-japanese-w16.json"), "utf8"));
  let cum = prev.allowedKanji || "";
  let made = 0;
  for (const u of G2_JP_TERM3) {
    cum += u.kanji || "";
    const file = join(unitDir, `g2-japanese-${u.unitId}.json`);
    if (existsSync(file)) {
      console.log(`・${u.unitId} は すでに ある（さわらない）`);
      continue;
    }
    // 単元の 名まえと スキル名にも、ならっていない 漢字は つかえない（決定116）
    const ok = new Set([...cum]);
    for (const [where, t] of [["名まえ", u.title], ...u.skills.map((s) => ["スキル " + s.id, s.name])]) {
      const bad = [...new Set([...t].filter((c) => /[一-鿿]/.test(c) && !ok.has(c)))];
      if (bad.length) throw new Error(`${u.unitId} の ${where}「${t}」に ならっていない漢字「${bad.join("")}」`);
    }
    writeFileSync(
      file,
      JSON.stringify(
        {
          schemaVersion: 1,
          unitId: u.unitId,
          grade: 2,
          subject: "japanese",
          term: 3,
          order: u.order,
          title: u.title,
          monster: u.monster,
          building: u.building,
          skills: u.skills,
          allowedKanji: cum,
          newKanji: u.kanji || "",
          items: [],
        },
        null,
        2,
      ) + "\n",
      "utf8",
    );
    made++;
    console.log(`○ ${u.unitId} ${u.title}（${u.youryou}）かん字 ${[...cum].length}字${u.kanji ? `／あたらしく ${[...u.kanji].length}字` : ""}`);
  }

  const m = JSON.parse(readFileSync(manifestPath, "utf8"));
  let group = m.grades.find((g) => g.grade === 2 && g.subject === "japanese" && g.term === 3);
  if (!group) {
    group = { grade: 2, subject: "japanese", term: 3, units: [] };
    m.grades.push(group);
  }
  for (const u of G2_JP_TERM3) {
    if (group.units.some((x) => x.unitId === u.unitId)) continue;
    group.units.push({
      unitId: u.unitId,
      title: u.title,
      order: u.order,
      file: `units/g2-japanese-${u.unitId}.json`,
      monster: u.monster,
      building: u.building,
      skills: u.skills,
    });
  }
  group.units.sort((a, b) => a.order - b.order);
  m.grades.sort(
    (a, b) =>
      a.grade - b.grade ||
      (a.subject === "math" ? 0 : 1) - (b.subject === "math" ? 0 : 1) ||
      a.term - b.term,
  );
  m.updated = new Date().toISOString().slice(0, 10);
  writeFileSync(manifestPath, JSON.stringify(m, null, 2) + "\n", "utf8");
  console.log(`\n作った単元：${made}／manifest の2年国語3学期：${group.units.length}単元`);
  console.log(`2年の かん字：${[...cum].length - 80}字（160字で そろう）`);
}

main();
