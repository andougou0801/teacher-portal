// 6年算数（r）・6年国語（s）の 単元 44個を いっぺんに 作る。問題は まだ 入れない。
//
//   使いかた： node scripts/make-g6-units.mjs
//
// ★中身は 学習指導要領（平成29年告示）の 原文で 確かめた
//   （国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/ の chap2-1.htm と chap2-3.htm）。
//
// ★6年は 小学校の さいごの 学年。これで 1〜6年が そろう。
//
// ★「対称」の **称 は 教育漢字に ない**（中学で ならう）。
//   だから 単元の 名まえは「線対しょうな 図形」と まぜ書きに する。
//   同じ りゆうで「特ちょう」「柱状グラフ」の 字づかいも 下で 機械で 見て いる。
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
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
  if (dup.length) throw new Error(`2回 書いた字「${[...new Set(dup)].join("")}」`);
  out.push([...all].filter((c) => !used.has(c)).join(""));
  return out;
}

const sk = (id, name, power) => ({ id, name, power });
const NAME_BAD = [];

/* ══════════════════ 6年 算数（r01〜r22）══════════════════
   〔第6学年〕で **6年から はじめて 出て くる**ところ：
     A(1) 分数の 乗法・除法（乗数・除数が 整数の ときも 含む）／
          逆数／整数・小数の 乗除を 分数に まとめる（内容の取扱い(1)）
     A(2) **文字（a・x）を 用いた 式**
     B(1) **縮図・拡大図**／**対称な 図形**（線対称・点対称）
     B(2) 身の回りの 形の **概形と およその 面積**
     B(3) **円の 面積**（円周率は 3.14＝内容の取扱い(3)）
     B(4) **角柱・円柱の 体積**
     C(1) **比例**の 意味と 性質・問題解決／**反比例**
     C(2) **比**（比の値・等しい比）
     D(1) **代表値**（平均値・中央値・最頻値）／**度数分布**（ドットプロット・階級）
     D(2) **起こり得る場合**（落ちや 重なりなく 調べる）
*/
const R_SKILLS = {
  r01: ["線対しょうを 見つける", "対しょうの じく", "重なる 点と 辺"],
  r02: ["点対しょうを 見つける", "対しょうの 中心", "重なる 点と 辺"],
  r03: ["文字で 式に あらわす", "文字に 数を 入れる", "式の いみを 読む"],
  r04: ["分数 × 整数", "分数 ÷ 整数", "約分しながら 計算する"],
  r05: ["分数 × 分数", "積の 大きさ", "文の もんだい"],
  r06: ["分数 ÷ 分数", "商の 大きさ", "文の もんだい"],
  r07: ["逆数を 見つける", "わり算を かけ算に する", "計算の きまり"],
  r08: ["小数を 分数に する", "分数と 小数の 計算", "3つの 数の 計算"],
  r09: ["円の 面積の 公式", "半径から 求める", "直径から 求める"],
  r10: ["およその 形に 見る", "およその 面積", "およその 体積"],
  r11: ["角柱の 体積", "円柱の 体積", "底面積 × 高さ"],
  r12: ["比を 書く", "比の 値", "等しい 比"],
  r13: ["比を かんたんに する", "全体を 比で 分ける", "文の もんだい"],
  r14: ["拡大図を かく", "縮図を かく", "対おうする 辺と 角"],
  r15: ["縮尺を 読む", "縮図から 長さを 求める", "地図で つかう"],
  r16: ["比例の 式", "表と グラフ", "きまった 数"],
  r17: ["比例で 数を 求める", "重さから 数を 知る", "文の もんだい"],
  r18: ["反比例の 意味", "かけて 一定", "表と グラフ"],
  r19: ["平均値", "中央値", "最ひん値"],
  r20: ["ちらばりを 表に する", "柱状グラフを 読む", "かいきゅうで 分ける"],
  r21: ["ならべ方", "組み合わせ方", "落ちなく 重なりなく"],
  r22: ["数と 計算", "図形と 量", "変化と データ"],
};
const R_POWER = ["calc", "calc", "read"];
// [unitId, 学期, 順, 題, よりどころ, もやもや, たてもの]
const G6_MATH = [
  ["r01", 1, 1, "線対しょうな 図形", "B(1)ア(イ)", "sentaishoumoya", "sentaishounoyakata"],
  ["r02", 1, 2, "点対しょうな 図形", "B(1)ア(イ)", "tentaishoumoya", "tentaishounotou"],
  ["r03", 1, 3, "文字と 式", "A(2)ア(ア)", "mojishikimoya", "mojishikikoubou"],
  ["r04", 1, 4, "分数 × 整数・分数 ÷ 整数", "A(1)ア(ア)(イ)", "bunseimoya", "bunseinohashi"],
  ["r05", 1, 5, "分数の かけ算", "A(1)ア(ア)(イ)", "bunkakemoya", "bunkakekoubou"],
  ["r06", 1, 6, "分数の わり算", "A(1)ア(ア)(イ)", "bunwarimoya", "bunwarikoubou"],
  ["r07", 1, 7, "逆数と 計算の きまり", "A(1)ア(ウ)／取扱い(1)", "gyakusuumoya", "gyakusuunoie"],
  ["r08", 1, 8, "分数と 小数の まじった 計算", "取扱い(1)", "majirimoya", "majirinoniwa"],
  ["r09", 2, 9, "円の 面積", "B(3)ア(ア)", "enmensekimoya", "enmensekihiroba"],
  ["r10", 2, 10, "およその 形と 面積", "B(2)ア(ア)", "oyosomoya", "oyosonooka"],
  ["r11", 2, 11, "角柱と 円柱の 体積", "B(4)ア(ア)", "chuutaimoya", "chuutainokura"],
  ["r12", 2, 12, "比", "C(2)ア(ア)", "himoya", "hinomon"],
  ["r13", 2, 13, "比を つかって", "C(2)イ(ア)", "hitsukaimoya", "hitsukainomichi"],
  ["r14", 2, 14, "拡大図と 縮図", "B(1)ア(ア)", "kakudaimoya", "kakudainoyakata"],
  ["r15", 2, 15, "縮図を つかって 長さを 求める", "B(1)イ(ア)", "shukuzumoya", "shukuzunotou"],
  ["r16", 2, 16, "比例", "C(1)ア(ア)(イ)", "hirei6moya", "hirei6nohashi"],
  ["r17", 3, 17, "比例を つかって", "C(1)ア(イ)", "hireitsukaimoya", "hireitsukainomichi"],
  ["r18", 3, 18, "反比例", "C(1)ア(ウ)", "hanhireimoya", "hanhireinosaka"],
  ["r19", 3, 19, "データの 特ちょうを 調べる", "D(1)ア(ア)", "daihyouchimoya", "daihyouchikan"],
  ["r20", 3, 20, "ちらばりと 柱状グラフ", "D(1)ア(イ)", "dosuumoya", "dosuunooka"],
  ["r21", 3, 21, "場合の 数", "D(2)ア(ア)", "baaimoya", "baainomori"],
  ["r22", 3, 22, "6年の まとめ", "第6学年ぜんたい", "shime6moya", "shime6mon"],
];

/* ══════════════════ 6年 国語（s01〜s22）══════════════════
   〔第5学年及び第6学年〕の うち、**5年（q01〜q22）で まだ つかって いない**ところ。
     (1)ア 言葉には 相手との つながりを つくる はたらき
     (1)イ **話し言葉と 書き言葉**の ちがい
     (1)ウ **漢字と 仮名**の つかい分け／送り仮名・仮名づかい
     (1)オ **思考に かかわる 語句**／語感
     (1)カ 文と文との **接続の関係**／話や文章の **種類と 特徴**
     (2)イ **情報と情報との 関係付け**／図による 語句の関係の あらわし方
     (3)ウ **語句の由来**／時間の経過による **言葉の変化**・世代の ちがい／
           **仮名及び漢字の由来・特質**
     A(1)ア 話題を 決め 材料を 分類・関係付ける
     A(1)イ 事実と感想・意見を 区別した **話の構成**
     A(1)ウ **資料を 活用**して 表現を 工夫
     A(1)エ 話し手の 目的・自分の **聞く意図**に 応じて 聞く
     B(1)ウ **簡単に 書く／詳しく 書く**
     B(1)オ 文や文章を **整える**（推敲）
     B(2)イ **短歌や 俳句**を つくる
     C(2)ア **説明や解説の 文章を 比較**して 読む
     C(2)ウ **複数の本や新聞**を 活用して 報告する
*/
const S_K = split(H(6), [
  // s01 からだと いのち（38字）
  "胃筋胸骨腸肺脳背腹舌乳臓針痛傷看誕卵幼蚕呼吸盛若存亡忘我己仁姿視聖誠純善孝恩",
  // s06 社会と きまり（38字）
  "憲閣権党庁裁皇后郷衆従署諸処賃銭済宅窓幕盟陛律臨論誌詞訳討批否認承宣専担探就",
  // s11 しぜんと もの（38字）
  "砂泉灰穀糖源潮宙宇域片樹絹俵棒枚冊磁鋼蒸染洗暖蔵納届補宝模装創操奏層株干巻簡",
  // s16 うごきと 考え（37字）
  "拡革割危机揮貴疑供勤系敬警劇激穴券厳誤降刻困座策至私射捨尺収宗縦縮熟除将障",
  // s19 のこり ぜんぶ
]);
const S_NEW = { s01: S_K[0], s06: S_K[1], s11: S_K[2], s16: S_K[3], s19: S_K[4] };
const S_SKILLS = {
  s01: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  s02: ["話し言葉の とくちょう", "書き言葉の とくちょう", "つかい分ける"],
  s03: ["漢字と かなを 分ける", "送りがな", "かなづかい"],
  s04: ["かなの 生まれ", "漢字の 生まれ", "字の なりたち"],
  s05: ["つなぎ言葉の はたらき", "文と 文を つなぐ", "文章の 種類"],
  s06: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  s07: ["むかしと 今の 言葉", "世代で ちがう 言葉", "言葉の 由来"],
  s08: ["考えを あらわす 言葉", "にた 言葉を えらぶ", "言葉の かんじ方"],
  s09: ["二つの 事がらを つなぐ", "同じ・ちがいで 分ける", "まとめて 考える"],
  s10: ["図に あらわす", "図から 読む", "言葉の つながり"],
  s11: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  s12: ["話題を 決める", "材料を 分ける", "話の 組み立て"],
  s13: ["資料を えらぶ", "資料を 見せて 話す", "伝わる 工夫"],
  s14: ["話し手の ねらい", "自分の 聞く ねらい", "くらべて 考える"],
  s15: ["みじかく 書く", "くわしく 書く", "目的に あわせる"],
  s16: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  s17: ["読み返して 直す", "文を ととのえる", "つたわる 書き方"],
  s18: ["たん歌の リズム", "はい句の リズム", "つくって みる"],
  s19: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  s20: ["二つの 説明を くらべる", "書き方の ちがい", "どちらが わかるか"],
  s21: ["本で 調べる", "新聞で 調べる", "調べて 知らせる"],
  s22: ["6年の かん字", "ことばの きまり", "読んで こたえる"],
};
const S_POWER = ["word", "word", "read"];
const G6_JP = [
  ["s01", 1, 1, "かん字を よむ（からだと いのち）", "(1)エ", "karada6moya", "karada6niwa"],
  ["s02", 1, 2, "話し言葉と 書き言葉", "(1)イ／(1)ア", "hanashikotobamoya", "hanashikotobahiroba"],
  ["s03", 1, 3, "漢字と かなの つかい分け", "(1)ウ", "kanakanjimoya", "kanakanjikoubou"],
  ["s04", 1, 4, "かなと 漢字の 由来", "(3)ウ", "yuraimoya", "yurainodou"],
  ["s05", 1, 5, "つなぎ言葉と 文章の 種類", "(1)カ", "shuruimoya", "shuruinoyakata"],
  ["s06", 1, 6, "かん字を よむ（社会と きまり）", "(1)エ", "shakai6moya", "shakai6machi"],
  ["s07", 1, 7, "言葉の 変化と 世代の ちがい", "(3)ウ", "kotobahenkamoya", "kotobahenkanomichi"],
  ["s08", 1, 8, "考えを あらわす 言葉", "(1)オ", "shikoumoya", "shikounoza"],
  ["s09", 2, 9, "じょうほうを 関係づける", "(2)イ", "kankeizukemoya", "kankeizukekan"],
  ["s10", 2, 10, "図で 言葉の 関係を あらわす", "(2)イ", "zukankeimoya", "zukankeinohashi"],
  ["s11", 2, 11, "かん字を よむ（しぜんと もの）", "(1)エ", "shizen6moya", "shizen6mori"],
  ["s12", 2, 12, "話の 組み立てを 考えて 話す", "A(1)アイ", "hanashikouseimoya", "hanashikouseidai"],
  ["s13", 2, 13, "資料を つかって 発表する", "A(1)ウ", "shiryoumoya", "shiryoukan"],
  ["s14", 2, 14, "ねらいを 考えて 聞く", "A(1)エ", "kikikatamoya", "kikikatanoza"],
  ["s15", 2, 15, "みじかく 書く・くわしく 書く", "B(1)ウ", "mijikakumoya", "mijikakukoubou"],
  ["s16", 2, 16, "かん字を よむ（うごきと 考え）", "(1)エ", "ugoki6moya", "ugoki6hiroba"],
  ["s17", 3, 17, "文章を ととのえる", "B(1)オ", "totonoemoya", "totonoekoubou"],
  ["s18", 3, 18, "たん歌と はい句を つくる", "B(2)イ", "tanhaimoya", "tanhainoniwa"],
  ["s19", 3, 19, "かん字を よむ（のこりの かん字）", "(1)エ", "nokori6moya", "nokori6kura"],
  ["s20", 3, 20, "説明を 読みくらべる", "C(2)ア", "setsumeikurabemoya", "setsumeikurabekan"],
  ["s21", 3, 21, "本や 新聞で 調べて つたえる", "C(2)ウ", "shinbunmoya", "shinbunkan"],
  ["s22", 3, 22, "6年の まとめ", "第6学年ぜんたい", "shime6jpmoya", "shime6jpmon"],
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
    // 単元の 名まえと スキル名にも、ならって いない 漢字は つかえない（決定116）。
    // ★算数でも 見る。5年で「展開図」の 展 が 6年だと ここで わかった（決定149）。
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
    ...makeUnits(G6_MATH, {
      grade: 6, subject: "math", prefix: "g6-math",
      skills: R_SKILLS, powers: R_POWER,
      baseKanji: H(1) + H(2) + H(3) + H(4) + H(5) + H(6), // 決定138：学年相当まで
    }),
    ...makeUnits(G6_JP, {
      grade: 6, subject: "japanese", prefix: "g6-japanese",
      newKanji: S_NEW, skills: S_SKILLS, powers: S_POWER,
      baseKanji: H(1) + H(2) + H(3) + H(4) + H(5),
    }),
  ];

  if (NAME_BAD.length) {
    console.log("★ならって いない 漢字が 名まえに 入って います。直して ください：");
    for (const b of NAME_BAD) console.log("  " + b);
    process.exit(1);
  }

  // ★もやもや・たてもの・単元idが すでに ある ものと かぶって いないか。
  //   3年・4年の ときに 4組 ぶつかった（決定145）。**出す前に 機械で 見る。**
  const taken = { unitId: new Set(), monster: new Set(), building: new Set() };
  // ★自分が 前に 書いた g6 の ファイルは 数に 入れない。
  //   入れると 2回目に 走らせた とき「ぜんぶ かぶって いる」と 言い出す。
  for (const f of readdirSync(unitDir).filter((n) => /^g[1-5]-.*\.json$/.test(n))) {
    const d = JSON.parse(readFileSync(join(unitDir, f), "utf8"));
    if (d.unitId) taken.unitId.add(d.unitId);
    if (d.monster) taken.monster.add(d.monster);
    if (d.building) taken.building.add(d.building);
  }
  const clash = [];
  const mine = { unitId: new Set(), monster: new Set(), building: new Set() };
  for (const u of all) {
    for (const k of ["unitId", "monster", "building"]) {
      const v = u[k];
      if (taken[k].has(v)) clash.push(`${u.unitId} の ${k}「${v}」が すでに ある`);
      if (mine[k].has(v)) clash.push(`${u.unitId} の ${k}「${v}」が 6年の 中で かぶって いる`);
      mine[k].add(v);
    }
  }
  if (clash.length) {
    console.log("★名まえが かぶって います：");
    for (const c of clash) console.log("  " + c);
    process.exit(1);
  }

  let wrote = 0;
  for (const u of all) {
    const path = join(unitDir, `${u.prefix}-${u.unitId}.json`);
    if (existsSync(path)) {
      console.log(`・${u.prefix}-${u.unitId}.json は すでに ある。さわらない`);
      continue;
    }
    writeFileSync(path, JSON.stringify(u.body, null, 2) + "\n", "utf8");
    wrote++;
  }

  // ★manifest は「学年 × 教科 × 学期」の かたまりの ならび（grades）で、
  //   その 中に units が 入って いる。**単元の 平らな ならびでは ない。**
  //   さいしょ man.units に 足そうと して 落ちた。形を 見てから 書くこと。
  const man = JSON.parse(readFileSync(manifestPath, "utf8"));
  const have = new Set();
  for (const g of man.grades) for (const u of g.units) have.add(u.unitId);
  for (const u of all) {
    if (have.has(u.unitId)) continue;
    let bucket = man.grades.find(
      (g) => g.grade === u.body.grade && g.subject === u.body.subject && g.term === u.term,
    );
    if (!bucket) {
      bucket = { grade: u.body.grade, subject: u.body.subject, term: u.term, units: [] };
      man.grades.push(bucket);
    }
    bucket.units.push({
      unitId: u.unitId,
      title: u.title,
      order: u.order,
      file: `units/${u.prefix}-${u.unitId}.json`,
      monster: u.monster,
      building: u.building,
      skills: u.skills,
    });
  }
  for (const g of man.grades) g.units.sort((a, b) => a.order - b.order);
  man.grades.sort((a, b) => a.grade - b.grade || a.subject.localeCompare(b.subject) || a.term - b.term);
  man.updated = new Date().toISOString().slice(0, 10);
  writeFileSync(manifestPath, JSON.stringify(man, null, 2) + "\n", "utf8");
  const total = man.grades.reduce((n, g) => n + g.units.length, 0);

  console.log(`6年の 単元を ${wrote}本 作りました（算数 ${G6_MATH.length}／国語 ${G6_JP.length}）`);
  console.log(`国語の 新出漢字： ${Object.entries(S_NEW).map(([k, v]) => `${k}=${[...v].length}字`).join(" ")}`);
  console.log(`  合わせて ${Object.values(S_NEW).reduce((n, v) => n + [...v].length, 0)}字（配当表 ${[...H(6)].length}字）`);
  console.log(`manifest の 単元は ぜんぶで ${total}本`);
}

main();
