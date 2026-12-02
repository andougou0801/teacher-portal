// 2年1学期（国語）の単元ファイルの ひな形を 作る。問題は まだ入れない。
//
//   使いかた： node scripts/make-g2-jp-term1-units.mjs
//
// ★中身は 学習指導要領（平成29年告示・第2章第1節 国語・〔第1学年及び第2学年〕）の
//   原文で 確かめた（国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/chap2-1.htm）。
//   1年と2年は **おなじ くくり**なので、1年の22単元で すでに やった ことと
//   ぶつからない ように、**2年で はじめて 出て くる ところ**を えらんだ：
//     〔知技〕(1)エ 「第2学年においては，学年別漢字配当表の第2学年までに配当されて
//                   いる漢字を読むこと。また，第1学年に配当されている漢字を書き，
//                   文や文章の中で使うとともに，第2学年に配当されている漢字を
//                   漸次書き，文や文章の中で使うこと」 → w01・w02・w04
//     〔知技〕(1)ウ 「片仮名で書く語の種類を知り，文や文章の中で使うこと」 → w03
//     〔知技〕(1)カ 「文の中における主語と述語との関係に気付くこと」 → w05
//     〔知技〕(1)オ 「言葉には意味による語句のまとまりがあることに気付き，
//                   語彙を豊かにすること」 → w06
//     〔知技〕(2)ア 「共通，相違，事柄の順序など情報と情報との関係」 → w07
//     〔思判表〕C(1)イ・エ 「場面の様子や登場人物の行動」「場面の様子に着目して，
//                   登場人物の行動を具体的に想像すること」 → w08
//
// ★「かん字を かく」について
//   このゲームには **文字を 打ちこむ ところが 1か所も ない**（決めごと）。
//   だから 2年の「書く」は、**正しい 漢字を えらぶ・つかう**ところまでに する。
//   手で 書く 練習は、ポータルの「漢字れんしゅう」と「げんこう用紙メーカー」の
//   紙の ほうで やる。ここで むりに なぞり書きに しないのは、
//   ひらがな・カタカナ92字の 筆順データは 作ったが、**漢字240字ぶんの 筆順データは
//   まだ ない**から（作るなら それ だけで ひと仕事。いまは 問題を ふやす ほうが さき）。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const manifestPath = join(root, "docs", "study-game", "questions", "manifest.json");

/** 1年で ならった 漢字 80字（2年では これを 書いて つかう） */
const G1 =
  "一右雨円王音下火花貝学気九休玉金空月犬見五口校左三山子四糸字耳七車手十出女小上森" +
  "人水正生青夕石赤千川先早草足村大男竹中虫町天田土二日入年白八百文木本名目立力林六";

/** w01 とき の かん字 20字（2年の配当表から えらんだ） */
const K_TOKI = "朝昼夜春夏秋冬毎曜週時間今午後前半分明晴";

/** w04 からだ・かぞく・生きもの の かん字 20字 */
const K_IKIMONO = "顔首心体頭毛親兄弟姉妹友父母牛魚鳥馬肉羽";

export const G2_JP_TERM1 = [
  {
    unitId: "w01",
    order: 1,
    title: "かん字を よむ（とき）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "tokimoya",
    building: "tokinokoyomi",
    kanji: K_TOKI,
    skills: [
      { id: "w01-yomi", name: "よみかたを しる", power: "word" },
      { id: "w01-imi", name: "いみを しる", power: "word" },
      { id: "w01-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w02",
    order: 2,
    title: "1年の かん字を つかう",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "tsukaimoya",
    building: "tsukainokoubou",
    kanji: "",
    skills: [
      { id: "w02-erabu", name: "あう かん字を えらぶ", power: "write" },
      { id: "w02-okuri", name: "おくりがなを そろえる", power: "write" },
      { id: "w02-bun", name: "ぶんに あてはめる", power: "read" },
    ],
  },
  {
    unitId: "w03",
    order: 3,
    title: "かたかなで かく ことば",
    youryou: "〔知識及び技能〕(1)ウ",
    monster: "kata2moya",
    building: "katakananomise",
    kanji: "",
    skills: [
      { id: "w03-shurui", name: "どんな ことばを かたかなで かくか", power: "word" },
      { id: "w03-erabu", name: "かたかなに なおす", power: "word" },
      { id: "w03-bun", name: "ぶんの 中で 見わける", power: "read" },
    ],
  },
  {
    unitId: "w04",
    order: 4,
    title: "かん字を よむ（からだと 生きもの）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "ikimoya",
    building: "ikimononomori",
    kanji: K_IKIMONO,
    skills: [
      { id: "w04-yomi", name: "よみかたを しる", power: "word" },
      { id: "w04-imi", name: "いみを しる", power: "word" },
      { id: "w04-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w05",
    order: 5,
    title: "しゅごと じゅつごを くわしく",
    youryou: "〔知識及び技能〕(1)カ",
    monster: "kumimoya",
    building: "kumitatenohashi",
    kanji: "",
    skills: [
      { id: "w05-sagasu", name: "「なにが」「だれが」を さがす", power: "read" },
      { id: "w05-kuwashiku", name: "くわしく する ことば", power: "read" },
      { id: "w05-naoru", name: "つながらない ぶんを なおす", power: "write" },
    ],
  },
  {
    unitId: "w06",
    order: 6,
    title: "ことばの なかま（いみの まとまり）",
    youryou: "〔知識及び技能〕(1)オ",
    monster: "matomarimoya",
    building: "matomarinohiroba",
    kanji: "",
    skills: [
      { id: "w06-nakama", name: "なかまに わける", power: "word" },
      { id: "w06-hiroi", name: "ひろい ことば せまい ことば", power: "word" },
      { id: "w06-hantai", name: "はんたいの いみ", power: "word" },
    ],
  },
  {
    unitId: "w07",
    order: 7,
    title: "じゅんじょと くらべかた",
    youryou: "〔知識及び技能〕(2)ア",
    monster: "kuramoya2",
    building: "kurabenomon",
    kanji: "",
    skills: [
      { id: "w07-junjo", name: "ことがらの じゅんじょ", power: "read" },
      { id: "w07-onaji", name: "おなじ ところ", power: "compare" },
      { id: "w07-chigai", name: "ちがう ところ", power: "compare" },
    ],
  },
  {
    unitId: "w08",
    order: 8,
    title: "ばめんを 思いうかべて よむ",
    youryou: "〔思考力，判断力，表現力等〕C(1)イ・エ",
    monster: "bamenmoya",
    building: "omoinoniwa",
    kanji: "",
    skills: [
      { id: "w08-bamen", name: "いつ どこの はなしか", power: "read" },
      { id: "w08-koudou", name: "なにを したか", power: "read" },
      { id: "w08-souzou", name: "どんな ようすか 思いうかべる", power: "read" },
    ],
  },
];

function main() {
  // 漢字は かさねて いく（その単元までに ならった ぶん ぜんぶ つかえる）。
  // ★2年生は 1年の 80字を 書いて つかう 学年なので、1年ぶんは さいしょから 入れる。
  let cum = G1;
  let made = 0;
  for (const u of G2_JP_TERM1) {
    cum += u.kanji || "";
    const file = join(unitDir, `g2-japanese-${u.unitId}.json`);
    if (existsSync(file)) {
      console.log(`・${u.unitId} は すでに ある（さわらない）`);
      continue;
    }
    writeFileSync(
      file,
      JSON.stringify(
        {
          schemaVersion: 1,
          unitId: u.unitId,
          grade: 2,
          subject: "japanese",
          term: 1,
          order: u.order,
          title: u.title,
          monster: u.monster,
          building: u.building,
          skills: u.skills,
          // その単元までに つかって よい 漢字（1年の80字＋2年で ここまでに 出した ぶん）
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
  let group = m.grades.find((g) => g.grade === 2 && g.subject === "japanese" && g.term === 1);
  if (!group) {
    group = { grade: 2, subject: "japanese", term: 1, units: [] };
    m.grades.push(group);
  }
  for (const u of G2_JP_TERM1) {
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
  console.log(`\n作った単元：${made}／manifest の2年国語1学期：${group.units.length}単元`);
}

main();
