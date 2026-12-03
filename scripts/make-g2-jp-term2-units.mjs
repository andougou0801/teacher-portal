// 2年2学期（国語）の単元ファイルの ひな形を 作る。問題は まだ入れない。
//
//   使いかた： node scripts/make-g2-jp-term2-units.mjs
//
// ★中身は 学習指導要領（平成29年告示・第2章第1節 国語・〔第1学年及び第2学年〕）の
//   原文で 確かめた（国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/chap2-1.htm）。
//   1年の22単元と 2年1学期の8単元で **まだ やって いない ところ**を えらんだ：
//     〔知技〕(1)ウ 「句読点の打ち方，かぎ（「　」）の使い方を理解して
//                   文や文章の中で使うこと」                        → w10
//     〔知技〕(1)キ 「丁寧な言葉と普通の言葉との違いに気を付けて使うとともに，
//                   敬体で書かれた文章に慣れること」                → w12
//     〔思判表〕B(1)ウ 「語と語や文と文との続き方に注意しながら，
//                   内容のまとまりが分かるように書き表し方を工夫する」→ w13
//     〔思判表〕A(1)エ 「話し手が知らせたいことや自分が聞きたいことを
//                   落とさないように集中して聞き，話の内容を捉えて
//                   感想をもつこと」／オ「相手の発言を受けて話をつなぐ」→ w15
//     〔思判表〕C(1)ウ 「文章の中の重要な語や文を考えて選び出すこと」  → w16
//     〔知技〕(1)エ 2年の漢字                                        → w09・w11・w14
//
// ★「話すこと・聞くこと」(A) は **1年の22単元に 1つも なかった**。
//   声を 出す ところは 画面では できないが、「聞いて 答える」なら
//   読み上げ（speech）で 出せるので、w15で はじめて 入れる。
//
// ★2年の漢字160字の わりふり
//     1学期 40字（とき20・からだと生きもの20）
//     2学期 60字（学校20・しぜん20・うごき20）  ← ここ
//     3学期 60字
//   わけかたは 音読み五十音順では なく **いみの まとまり**で 決めた。
//   配当表の 順は 学ぶ 順では ないので、そのまま 使うと
//   「引・羽・雲・園・遠」のように ばらばらな 20字に なって しまう。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const manifestPath = join(root, "docs", "study-game", "questions", "manifest.json");

/** w09 学校と べんきょう */
const K_GAKKO = "教室科語算理図工作書読聞話答点数記画絵計";
/** w11 しぜんと いろ */
const K_SHIZEN = "雲雪風星光海岩谷池原野里色黄黒茶麦米地園";
/** w14 うごきと ようす */
const K_UGOKI = "行来帰歩走止引回切合当通考思言強弱多少新";

export const G2_JP_TERM2 = [
  {
    unitId: "w09",
    order: 9,
    title: "かん字を よむ（学校と べんきょう）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "gakumoya",
    building: "manabinoyakata",
    kanji: K_GAKKO,
    skills: [
      { id: "w09-yomi", name: "よみかたを しる", power: "word" },
      { id: "w09-imi", name: "いみを しる", power: "word" },
      { id: "w09-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w10",
    order: 10,
    title: "かぎ「」と 文の きまり",
    youryou: "〔知識及び技能〕(1)ウ",
    monster: "kagimoya",
    building: "kaginomon",
    kanji: "",
    skills: [
      { id: "w10-kagi", name: "かぎ「」の つかいかた", power: "write" },
      { id: "w10-tenmaru", name: "、と。の うちかた", power: "write" },
      { id: "w10-bun", name: "ぶんを 読みやすく する", power: "read" },
    ],
  },
  {
    unitId: "w11",
    order: 11,
    title: "かん字を よむ（しぜんと いろ）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "shizen2moya",
    building: "shizennomori",
    kanji: K_SHIZEN,
    skills: [
      { id: "w11-yomi", name: "よみかたを しる", power: "word" },
      { id: "w11-imi", name: "いみを しる", power: "word" },
      { id: "w11-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w12",
    order: 12,
    title: "ていねいな いいかたと ふつうの いいかた",
    youryou: "〔知識及び技能〕(1)キ",
    monster: "teinei2moya",
    building: "teineinoyado",
    kanji: "",
    skills: [
      { id: "w12-mikake", name: "ていねいな いいかたを 見つける", power: "word" },
      { id: "w12-naosu", name: "いいかたを そろえる", power: "write" },
      { id: "w12-aite", name: "あいてに あわせて つかう", power: "read" },
    ],
  },
  {
    unitId: "w13",
    order: 13,
    title: "つなぎことば",
    youryou: "〔思考力，判断力，表現力等〕B(1)ウ",
    monster: "tsunagi2moya",
    building: "tsunaginoeki",
    kanji: "",
    skills: [
      { id: "w13-erabu", name: "あう つなぎことばを えらぶ", power: "read" },
      { id: "w13-hataraki", name: "つなぎことばの はたらき", power: "word" },
      { id: "w13-kumitate", name: "文を つないで 一つに する", power: "write" },
    ],
  },
  {
    unitId: "w14",
    order: 14,
    title: "かん字を よむ（うごきと ようす）",
    youryou: "〔知識及び技能〕(1)エ",
    monster: "ugokimoya",
    building: "ugokinohiroba",
    kanji: K_UGOKI,
    skills: [
      { id: "w14-yomi", name: "よみかたを しる", power: "word" },
      { id: "w14-okuri", name: "おくりがなを そろえる", power: "write" },
      { id: "w14-bun", name: "ぶんの 中で つかう", power: "read" },
    ],
  },
  {
    unitId: "w15",
    order: 15,
    title: "よく 聞いて こたえる",
    youryou: "〔思考力，判断力，表現力等〕A(1)エ・オ",
    monster: "kikimoya",
    building: "kikinoyagura",
    kanji: "",
    skills: [
      { id: "w15-otosanai", name: "だいじな ことを おとさず 聞く", power: "read" },
      { id: "w15-kanso", name: "聞いて かんそうを もつ", power: "read" },
      { id: "w15-tsunagu", name: "あいての 話を うけて 話す", power: "word" },
    ],
  },
  {
    unitId: "w16",
    order: 16,
    title: "だいじな ことばを 見つける",
    youryou: "〔思考力，判断力，表現力等〕C(1)ウ",
    monster: "daijimoya",
    building: "daijinokura",
    kanji: "",
    skills: [
      { id: "w16-kurikaesi", name: "くりかえし 出て くる ことば", power: "read" },
      { id: "w16-chushin", name: "中心に なる 文", power: "read" },
      { id: "w16-matome", name: "みじかく まとめる", power: "word" },
    ],
  },
];

function main() {
  // その単元までに ならった 漢字を かさねて いく。
  // 1学期の さいごの 単元（w08）の allowedKanji から つづける。
  const prev = JSON.parse(readFileSync(join(unitDir, "g2-japanese-w08.json"), "utf8"));
  let cum = prev.allowedKanji || "";
  let made = 0;
  for (const u of G2_JP_TERM2) {
    cum += u.kanji || "";
    const file = join(unitDir, `g2-japanese-${u.unitId}.json`);
    if (existsSync(file)) {
      console.log(`・${u.unitId} は すでに ある（さわらない）`);
      continue;
    }
    // 単元の 名まえと スキル名にも、ならっていない 漢字は つかえない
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
          term: 2,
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
  let group = m.grades.find((g) => g.grade === 2 && g.subject === "japanese" && g.term === 2);
  if (!group) {
    group = { grade: 2, subject: "japanese", term: 2, units: [] };
    m.grades.push(group);
  }
  for (const u of G2_JP_TERM2) {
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
  console.log(`\n作った単元：${made}／manifest の2年国語2学期：${group.units.length}単元`);
}

main();
