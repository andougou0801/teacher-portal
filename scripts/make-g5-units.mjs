// 5年算数（p）・5年国語（q）の 単元 44個を いっぺんに 作る。問題は まだ 入れない。
//
//   使いかた： node scripts/make-g5-units.mjs
//
// ★中身は 学習指導要領（平成29年告示）の 原文で 確かめた
//   （国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/ の chap2-1.htm と chap2-3.htm）。
//
// ★漢字の わりふり（決定114・122）
//   いみの まとまりで 分け、5つめを「のこり ぜんぶ」に する。
//   こう すると 足しわすれ・かぶりが ぜったいに 起きない（下で 機械で 確かめる）。
//
// ★算数の つかえる漢字は **その学年の 配当字まで**（決定138）。
//   4年算数で「面せき」「へん」の 混ぜ書きに なって 読みにくかったので 先生の 判断で そろえた。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const unitDir = join(root, "docs", "study-game", "questions", "units");
const manifestPath = join(root, "docs", "study-game", "questions", "manifest.json");
const pool = JSON.parse(
  readFileSync(join(root, "docs", "study-game", "questions", "kanji-pool.json"), "utf8"),
);
const H = (g) => pool.grades[String(g)].haitou;

function split(all, groups) {
  const used = new Set();
  const out = [];
  const outside = [];
  const dup = [];
  for (const g of groups) {
    const chars = [...g].filter((c) => {
      if (!all.includes(c)) { outside.push(c); return false; }
      if (used.has(c)) { dup.push(c); return false; }
      used.add(c);
      return true;
    });
    out.push(chars.join(""));
  }
  if (outside.length) throw new Error(`配当表に ない字「${[...new Set(outside)].join("")}」`);
  if (dup.length) console.log(`  （2回 書いた字は はじいた：${[...new Set(dup)].join("")}）`);
  out.push([...all].filter((c) => !used.has(c)).join(""));
  return out;
}

const sk = (id, name, power) => ({ id, name, power });
const NAME_BAD = [];

/* ══════════════════ 5年 算数（p01〜p22）══════════════════
   〔第5学年〕で **5年から はじめて 出て くる**ところ：
     A(1) ぐう数き数／約数・倍数（用語：最大公約数・最小公倍数）
     A(2) 10倍・1/10 などを 小数点の 位置を 移して つくる
     A(3) 乗数・除数が **小数**の 乗除／あまりの 大きさ
     A(4) 整数・小数を 分数に／除法の 結果を 分数で／倍分（用語：通分・約分）
     A(5) **異分母**の 分数の 加減
     B(1) **合同**／多角形の 性質／**正多角形**／**円周率**（3.14）
     B(2) **角柱・円柱**（用語：底面・側面）
     B(3) 三角形・平行四辺形・ひし形・台形の **面積の公式**
     B(4) **体積**（cm³・m³）
     C(1) **比例**（簡単な場合）
     C(2) **単位量当たりの大きさ・速さ**
     C(3) わりあい／**百分率（％）**（歩合にも ふれる）
     D(1) **円グラフ・帯グラフ**／統計的な問題解決
     D(2) **平均**
*/
const P_SKILLS = {
  p01: ["10倍・100倍", "1/10・1/100", "小数点を 動かす"],
  p02: ["2で わって 分ける", "ぐう数と き数の 見分け", "たした ときの ぐう数き数"],
  p03: ["約数を 見つける", "公約数", "最大公約数"],
  p04: ["倍数を 見つける", "公倍数", "最小公倍数"],
  p05: ["小数 × 小数", "積の 大きさ", "文の もんだい"],
  p06: ["小数 ÷ 小数", "あまりの 大きさ", "商の がい数"],
  p07: ["合同な 図形", "対おうする 辺と 角", "合同な 図形を かく"],
  p08: ["三角形の 角の 和", "四角形の 角の 和", "多角形の 角の 和"],
  p09: ["わり算と 分数", "分数を 小数に", "小数を 分数に"],
  p10: ["大きさの 等しい 分数", "約分", "通分"],
  p11: ["分母の ちがう たし算", "分母の ちがう ひき算", "文の もんだい"],
  p12: ["平均を 求める", "平均から もとを 求める", "平均を つかう"],
  p13: ["こみぐあいを くらべる", "1あたりの 大きさ", "文の もんだい"],
  p14: ["速さを 求める", "道のりと 時間", "速さの たんい"],
  p15: ["三角形の 面積", "平行四辺形の 面積", "台形と ひし形の 面積"],
  p16: ["体積の たんい", "直方体と 立方体の 体積", "大きい 体積"],
  p17: ["わりあいを 求める", "百分率で あらわす", "くらべる 量と もとに する 量"],
  p18: ["帯グラフを 読む", "円グラフを 読む", "グラフに あらわす"],
  p19: ["正多角形の 性質", "円周の 長さ", "円周率を つかう"],
  p20: ["角柱と 円柱", "底面と 側面", "てん開図"],
  p21: ["ともなって 変わる 2つの 量", "比例の かんけい", "式に あらわす"],
  p22: ["数と 計算", "図形と 量", "変化と データ"],
};
const P_POWER = ["calc", "calc", "read"];
// [unitId, 学期, 順, 題, よりどころ, もやもや, たてもの]
const G5_MATH = [
  ["p01", 1, 1, "整数と 小数", "A(2)ア(ア)", "seisuu5moya", "seisuu5koubou"],
  ["p02", 1, 2, "ぐう数と き数", "A(1)ア(ア)", "guukimoya", "guukinomon"],
  ["p03", 1, 3, "約数と 最大公約数", "A(1)ア(イ)", "yakusuumoya", "yakusuunoie"],
  ["p04", 1, 4, "倍数と 最小公倍数", "A(1)ア(イ)", "baisuumoya", "baisuunotou"],
  ["p05", 1, 5, "小数の かけ算", "A(3)ア(ア)(イ)(ウ)", "shousuukake5moya", "shousuukake5koubou"],
  ["p06", 1, 6, "小数の わり算", "A(3)ア(イ)", "shousuuwari5moya", "shousuuwari5koubou"],
  ["p07", 1, 7, "合同な 図形", "B(1)ア(ア)", "goudoumoya", "goudounohiroba"],
  ["p08", 1, 8, "図形の 角", "B(1)ア(イ)", "kakudo5moya", "kakudo5tou"],
  ["p09", 2, 9, "分数と 小数", "A(4)ア(ア)(イ)", "bunsuu5moya", "bunsuu5noie"],
  ["p10", 2, 10, "約分と 通分", "A(4)ア(ウ)(エ)", "yakutsuumoya", "yakutsuukoubou"],
  ["p11", 2, 11, "分数の たし算・ひき算", "A(5)ア(ア)", "ibunbomoya", "ibunbonohashi"],
  ["p12", 2, 12, "平均", "D(2)ア(ア)", "heikinmoya", "heikinnohiroba"],
  ["p13", 2, 13, "単位量あたりの 大きさ", "C(2)ア(ア)", "tanimoya", "taninokura"],
  ["p14", 2, 14, "速さ", "C(2)ア(ア)", "hayasamoya", "hayasanomichi"],
  ["p15", 2, 15, "四角形と 三角形の 面積", "B(3)ア(ア)", "menseki5moya", "menseki5hiroba"],
  ["p16", 2, 16, "体積", "B(4)ア(ア)(イ)", "taisekimoya", "taisekinokura"],
  ["p17", 3, 17, "わりあいと 百分率", "C(3)ア(ア)(イ)", "wariai5moya", "wariai5mon"],
  ["p18", 3, 18, "帯グラフと 円グラフ", "D(1)ア(ア)", "obigurafumoya", "obigurafunooka"],
  ["p19", 3, 19, "正多角形と 円", "B(1)ア(ウ)(エ)", "takakukeimoya", "takakukeinoyakata"],
  ["p20", 3, 20, "角柱と 円柱", "B(2)ア(ア)", "kakuchuumoya", "kakuchuunotou"],
  ["p21", 3, 21, "比例", "C(1)ア(ア)／A(6)", "hireimoya", "hireinohashi"],
  ["p22", 3, 22, "5年の まとめ", "第5学年ぜんたい", "shime5moya", "shime5mon"],
];

/* ══════════════════ 5年 国語（q01〜q22）══════════════════
   〔第5学年及び第6学年〕で **5年から はじめて 出て くる**ところ：
     (1)イ 話し言葉と書き言葉の ちがい
     (1)オ 語句と語句との関係／**語句の構成や変化**（＝じゅく語の 組み立て）
     (1)カ **語句の係り方や語順**／話や文章の 種類と 特徴
     (1)キ **日常よく使われる敬語**
     (1)ク **比喩や反復**などの 表現の工夫
     (2)ア **原因と結果**など 情報と情報との関係
     (2)イ 図などによる 語句と語句との関係の表し方
     (3)ア **古文や漢文**・近代以降の文語調
     (3)ウ 語句の由来／**共通語と方言**／仮名及び漢字の由来
     A(1)オ 立場や意図を明確にして **計画的に 話し合う**
     B(1)イ 筋道の通った 文章の **構成や展開**
     B(1)エ **図表やグラフ**を 用いて 書く
     C(1)ア 事実と感想・意見との関係／**要旨**
     C(1)イ 登場人物の **相互関係**や心情を **描写**を基に
     C(1)エ **人物像**や物語の **全体像**／**表現の効果**
     C(2)イ **伝記**を 読む
*/
const Q_K = split(H(5), [
  // q01 しぜんと 土地（38字）
  "圧囲液河桜鉱耕航混災酸枝素燃肥粉綿豊脈永久境均築堂銅停程墓防破容余測張貯輸貿",
  // q06 心と 考え（40字）
  "応易快喜義救許志情性精夢迷賛責絶潔確慣眼似示識謝修述得判評非備貧弁保暴務略留象興",
  // q11 はたらきと もの（40字）
  "営衛益演格額刊検査資飼師士支史舎授術序招証賞織職製税績接設造像増則属率損貸団断提",
  // q16 くらしと きまり（35字）
  "往可仮価過規紀基寄逆旧居禁句型経件険限現減故個護効厚構講告再妻採際在財",
  // q19 のこり ぜんぶ
]);
const Q_NEW = {
  q01: Q_K[0], q06: Q_K[1], q11: Q_K[2], q16: Q_K[3], q19: Q_K[4],
};
const Q_SKILLS = {
  q01: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  q02: ["和語・漢語・外来語", "見分け方", "言いかえる"],
  q03: ["にた いみを 重ねる", "はんたいの いみを 組む", "上が 下を くわしく する"],
  q04: ["語の かかり方", "語じゅんを 変える", "文の 組み立て"],
  q05: ["事実と 意見を 分ける", "意見を ささえる りゆう", "書き分ける"],
  q06: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  q07: ["中心と なる 文", "文章ぜんたいの 組み立て", "まとめを つかむ"],
  q08: ["人物の かんけい", "心の ようす", "えがき方から 読む"],
  q09: ["ていねいな 言い方", "うやまう 言い方", "あいてに あわせる"],
  q10: ["たとえ", "くりかえし", "よびかけと とい"],
  q11: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  q12: ["原いんと 結果", "つなぎことばで しめす", "じゅんじょを たどる"],
  q13: ["古文の ひびき", "今と ちがう 言い方", "むかしの 人の 見方"],
  q14: ["共通語と 方言", "地いきの ことば", "つかい分ける"],
  q15: ["図表を 読む", "図表を つかって 書く", "引用と 出どころ"],
  q16: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  q17: ["立場を はっきり させる", "計画を 立てて 話し合う", "考えを 広げる"],
  q18: ["はじめ・中・おわり", "すじみちを 通す", "文章を ととのえる"],
  q19: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  q20: ["どんな 人かを 思いうかべる", "お話ぜんたいを つかむ", "あらわし方の はたらき"],
  q21: ["伝記を 読む", "その人の 生き方", "自分と くらべる"],
  q22: ["5年の かん字", "ことばの きまり", "読んで こたえる"],
};
const Q_POWER = ["word", "word", "read"];
const G5_JP = [
  ["q01", 1, 1, "かん字を よむ（しぜんと 土地）", "(1)エ", "shizen5moya", "shizen5mori"],
  ["q02", 1, 2, "和語・漢語・外来語", "(3)ウ", "wagomoya", "wagonoyakata"],
  ["q03", 1, 3, "じゅく語の 組み立て", "(1)オ", "jukugo5moya", "jukugo5koubou"],
  ["q04", 1, 4, "文の 組み立てと 語じゅん", "(1)カ", "goujunmoya", "goujunnohashi"],
  ["q05", 1, 5, "事実と 意見を 区別する", "C(1)ア／B(1)ウ／A(1)イ", "iken5moya", "iken5mon"],
  ["q06", 1, 6, "かん字を よむ（心と 考え）", "(1)エ", "kokoro5moya", "kokoro5niwa"],
  ["q07", 1, 7, "文章ぜんたいを つかむ", "C(1)ア", "youshimoya", "youshinotou"],
  ["q08", 1, 8, "人物の かんけいを 読む", "C(1)イ", "kankei5moya", "kankei5za"],
  ["q09", 2, 9, "けい語", "(1)キ", "keigomoya", "keigonoyakata"],
  ["q10", 2, 10, "たとえと くりかえし", "(1)ク", "tatoemoya", "tatoenoniwa"],
  ["q11", 2, 11, "かん字を よむ（はたらきと もの）", "(1)エ", "hataraki5moya", "hataraki5machi"],
  ["q12", 2, 12, "原いんと 結果", "(2)ア", "genninmoya", "genninnohashi"],
  ["q13", 2, 13, "古文に 親しむ", "(3)ア", "kobunmoya", "kobunnodou"],
  ["q14", 2, 14, "共通語と 方言", "(3)ウ", "hougenmoya", "hougennomichi"],
  ["q15", 2, 15, "図表を つかって 書く", "B(1)エ／(2)イ", "zuhyoumoya", "zuhyoukan"],
  ["q16", 2, 16, "かん字を よむ（くらしと きまり）", "(1)エ", "kurashi5moya", "kurashi5kan"],
  ["q17", 3, 17, "話し合って 考えを 広げる", "A(1)オ", "hanashiai5moya", "hanashiai5hiroba"],
  ["q18", 3, 18, "文章の 組み立てを 考えて 書く", "B(1)イ", "kousei5moya", "kousei5tou"],
  ["q19", 3, 19, "かん字を よむ（のこりの かん字）", "(1)エ", "nokori5moya", "nokori5kura"],
  ["q20", 3, 20, "どんな 人かを 想ぞうする", "C(1)エ", "jinbutsuzoumoya", "jinbutsuzouza"],
  ["q21", 3, 21, "伝記を 読む", "C(2)イ", "denkimoya", "denkinoyado"],
  ["q22", 3, 22, "5年の まとめ", "第5学年ぜんたい", "shime5jpmoya", "shime5jpmon"],
];

/* ══════════════════ 書き出し ══════════════════ */
function makeUnits(list, { grade, subject, prefix, newKanji, skills, powers, baseKanji }) {
  const out = [];
  let cum = baseKanji || "";
  for (const row of list) {
    const [unitId, term, order, title, youryou, monster, building] = row;
    cum += (newKanji && newKanji[unitId]) || "";
    const sks = skills[unitId].map((name, i) => sk(`${unitId}-s${i + 1}`, name, powers[i]));
    const body = {
      schemaVersion: 1,
      unitId, grade, subject, term, order, title, monster, building,
      skills: sks, items: [],
      allowedKanji: cum,
      newKanji: subject === "japanese" ? (newKanji && newKanji[unitId]) || "" : "",
    };
    // 単元の 名まえと スキル名にも、ならっていない 漢字は つかえない（決定116）
    const ok = new Set([...cum]);
    for (const [where, t] of [["名まえ", title], ...sks.map((s) => ["スキル " + s.id, s.name])]) {
      const bad = [...new Set([...t].filter((c) => /[一-鿿]/.test(c) && !ok.has(c)))];
      if (bad.length) NAME_BAD.push(`${unitId} の ${where}「${t}」→「${bad.join("")}」`);
    }
    out.push({ unitId, term, order, title, youryou, monster, building, skills: sks, body, prefix });
  }
  return out;
}

function main() {
  const all = [
    ...makeUnits(G5_MATH, {
      grade: 5, subject: "math", prefix: "g5-math",
      skills: P_SKILLS, powers: P_POWER,
      baseKanji: H(1) + H(2) + H(3) + H(4) + H(5), // 決定138：学年相当まで
    }),
    ...makeUnits(G5_JP, {
      grade: 5, subject: "japanese", prefix: "g5-japanese",
      newKanji: Q_NEW, skills: Q_SKILLS, powers: Q_POWER,
      baseKanji: H(1) + H(2) + H(3) + H(4),
    }),
  ];

  if (NAME_BAD.length) {
    console.log(`■ 名まえに ならっていない 漢字：${NAME_BAD.length}件`);
    for (const b of NAME_BAD) console.log("  ×" + b);
    process.exit(1);
  }
  let made = 0;
  for (const u of all) {
    const file = join(unitDir, `${u.prefix}-${u.unitId}.json`);
    if (existsSync(file)) { console.log(`・${u.unitId} は すでに ある`); continue; }
    writeFileSync(file, JSON.stringify(u.body, null, 2) + "\n", "utf8");
    made++;
  }
  console.log(`作った単元：${made}`);

  const m = JSON.parse(readFileSync(manifestPath, "utf8"));
  for (const u of all) {
    let g = m.grades.find((x) => x.grade === u.body.grade && x.subject === u.body.subject && x.term === u.term);
    if (!g) { g = { grade: u.body.grade, subject: u.body.subject, term: u.term, units: [] }; m.grades.push(g); }
    if (g.units.some((x) => x.unitId === u.unitId)) continue;
    g.units.push({
      unitId: u.unitId, title: u.title, order: u.order,
      file: `units/${u.prefix}-${u.unitId}.json`,
      monster: u.monster, building: u.building, skills: u.skills,
    });
  }
  for (const g of m.grades) g.units.sort((a, b) => a.order - b.order);
  m.grades.sort((a, b) => a.grade - b.grade || (a.subject === "math" ? 0 : 1) - (b.subject === "math" ? 0 : 1) || a.term - b.term);
  m.updated = new Date().toISOString().slice(0, 10);
  writeFileSync(manifestPath, JSON.stringify(m, null, 2) + "\n", "utf8");

  const tot = Q_K.reduce((a, b) => a + [...b].length, 0);
  console.log(`5年の 漢字：${Q_K.map((x) => [...x].length).join("+")} = ${tot}字（配当表 ${[...H(5)].length}字）`);
  console.log(`manifest の 単元：${m.grades.reduce((a, g) => a + g.units.length, 0)}`);
  // もやもや・たてもの の id が かぶって いないか
  const ids = new Set();
  for (const u of all) for (const v of [u.monster, u.building]) {
    if (ids.has(v)) console.log(`× id が かぶって いる：${v}`);
    ids.add(v);
  }
}

main();
