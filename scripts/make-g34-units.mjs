// 3年国語（y）・4年算数（z）・4年国語（t）の 単元 66個を **いっぺんに** 作る。
// 問題は まだ 入れない。
//
//   使いかた： node scripts/make-g34-units.mjs
//
// ★中身は 学習指導要領（平成29年告示）の 原文で 確かめた
//   （国立教育政策研究所 erid.nier.go.jp/files/COFS/h29e/ の chap2-1.htm と chap2-3.htm）。
//
// ★漢字の わりふり（決定114・122）
//   ・配当表の 順（音読み五十音順）では なく **いみの まとまり**で 分ける
//   ・5つめの かたまりは「のこり ぜんぶ」に する。こう すると
//     **足しわすれ・かぶりが ぜったいに 起きない**（下で 機械で 確かめる）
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

/** いみで 分ける。さいごの かたまりは のこり ぜんぶ */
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
  // ★まとめて 言う。1字ずつ 止まると 直すのに 何回も かかる
  if (outside.length) throw new Error(`配当表に ない字「${[...new Set(outside)].join("")}」`);
  if (dup.length) console.log(`  （2回 書いた字は はじいた：${[...new Set(dup)].join("")}）`);
  out.push([...all].filter((c) => !used.has(c)).join(""));
  return out;
}

const sk = (id, name, power) => ({ id, name, power });
/** 名まえに ならっていない 漢字が あった もの（まとめて 出す） */
const NAME_BAD = [];

/* ══════════════════ 3年 国語（y01〜y22）══════════════════
   〔第3学年及び第4学年〕で **3年から はじめて 出て くる**ところ：
     (1)ウ 送り仮名／改行／**ローマ字**
     (1)オ 様子・行動・気持ち・性格を表す語句／性質や役割による語句のまとまり
     (1)カ **修飾と被修飾**／**指示する語句と接続する語句**／**段落の役割**
     (1)キ 敬体と常体
     (2)イ **比較や分類**／**辞書や事典の使い方**／引用
     (3)ア **短歌や俳句**／(3)イ **ことわざ・慣用句・故事成語**／(3)ウ **へんやつくり**
     C(1)ウ **要約**
*/
const Y_K = split(H(3), [
  // しぜん・からだ
  "暗温寒暑氷湯波湖岸港島坂根葉緑炭鉄銀油柱植実豆畑農羊洋陽皮鼻歯指身息血深央横界州",
  // 学校・ことば・とき
  "委育究級係研習宿式題帳調筆表部勉問練漢詩章談対申次終第等倍両列度予世昔昭期秒君丁",
  // まちと しごと
  "医員院駅屋階館宮橋局区県庫所住神祭商仕事者主相族他童都役路業客",
  // 気もちと ようす
  "悪安意化急苦軽幸重真全速短美平味命由有様和悲福想感定反負病死", // ← 他 は 上で つかうので はじかれる
]);
const Y_NEW = { y01: Y_K[0], y06: Y_K[1], y11: Y_K[2], y16: Y_K[3], y20: Y_K[4] };

const G3_JP = [
  ["y01", 1, 1, "かん字を よむ（しぜんと からだ）", "〔知識及び技能〕(1)エ", "shizen3moya", "shizen3mori",
    [sk("y01-yomi", "よみかたを しる", "word"), sk("y01-imi", "いみを しる", "word"), sk("y01-bun", "文の 中で つかう", "read")]],
  ["y02", 1, 2, "ローマ字", "〔知識及び技能〕(1)ウ", "romajimoya", "romajinomon",
    [sk("y02-yomu", "ローマ字を 読む", "word"), sk("y02-kaku", "ローマ字で 書く", "write"), sk("y02-tsukau", "名前や 地名で つかう", "read")]],
  ["y03", 1, 3, "国語じてんの つかい方", "〔知識及び技能〕(2)イ", "jitenmoya", "jitennoyakata",
    [sk("y03-junjo", "のっている じゅんばん", "word"), sk("y03-hiku", "ことばを 引く", "read"), sk("y03-imi", "いくつかの いみ", "word")]],
  ["y04", 1, 4, "くわしく する ことば", "〔知識及び技能〕(1)カ", "kuwashikumoya", "kuwashikunohiroba",
    [sk("y04-donna", "どんな・どのように", "read"), sk("y04-kakaru", "どの ことばに かかるか", "read"), sk("y04-tsukau", "くわしく 書く", "write")]],
  ["y05", 1, 5, "気もちを あらわす ことば", "〔知識及び技能〕(1)オ", "kimochimoya", "kimochinoniwa",
    [sk("y05-kimochi", "気もちの ことば", "word"), sk("y05-tsuyosa", "気もちの つよさ", "compare"), sk("y05-bamen", "ばめんから 読みとる", "read")]],
  ["y06", 1, 6, "かん字を よむ（学校と ことば）", "〔知識及び技能〕(1)エ", "manabi3moya", "manabi3kan",
    [sk("y06-yomi", "よみかたを しる", "word"), sk("y06-okuri", "おくりがなを そろえる", "write"), sk("y06-bun", "文の 中で つかう", "read")]],
  ["y07", 1, 7, "だんらくの やくわり", "〔知識及び技能〕(1)カ", "danrakumoya", "danrakunotou",
    [sk("y07-wakeru", "だんらくに 分ける", "read"), sk("y07-chushin", "中心の 文を 見つける", "read"), sk("y07-tsunagi", "だんらくの つながり", "read")]],
  ["y08", 1, 8, "こそあどことば", "〔知識及び技能〕(1)カ", "kosoadomoya", "kosoadonomichi",
    [sk("y08-sasu", "何を さして いるか", "read"), sk("y08-tsukai", "こ・そ・あ・ど の つかい分け", "word"), sk("y08-naosu", "こそあどを 入れかえる", "write")]],
  ["y09", 2, 9, "へんと つくり", "〔知識及び技能〕(3)ウ", "henmoya", "hennokoubou",
    [sk("y09-hen", "へんを 見つける", "shape"), sk("y09-tsukuri", "つくりを 見つける", "shape"), sk("y09-imi", "へんから いみを 考える", "word")]],
  ["y10", 2, 10, "ことわざと 体の ことば", "〔知識及び技能〕(3)イ", "kotowazamoya", "kotowazanoyado",
    [sk("y10-imi", "ことわざの いみ", "word"), sk("y10-kanyou", "体の ことばの 言い方", "word"), sk("y10-bamen", "ばめんに あてはめる", "read")]],
  ["y11", 2, 11, "かん字を よむ（まちと しごと）", "〔知識及び技能〕(1)エ", "machi3moya", "machi3no mon".replace(" ", ""),
    [sk("y11-yomi", "よみかたを しる", "word"), sk("y11-imi", "いみを しる", "word"), sk("y11-bun", "文の 中で つかう", "read")]],
  ["y12", 2, 12, "つなぎことばと 文の つづき方", "〔知識及び技能〕(1)カ", "tsunagi3moya", "tsunagi3hashi",
    [sk("y12-erabu", "あう つなぎことば", "read"), sk("y12-hataraki", "はたらきで 分ける", "word"), sk("y12-naosu", "2つの 文を 1つに", "write")]],
  ["y13", 2, 13, "ていねいな 言い方と ふつうの 言い方", "〔知識及び技能〕(1)キ", "keitai3moya", "keitai3yakata",
    [sk("y13-mikake", "けいたいと じょうたい", "word"), sk("y13-soroeru", "文の 終わりを そろえる", "write"), sk("y13-aite", "あいてに あわせる", "read")]],
  ["y14", 2, 14, "くらべて 読む", "〔知識及び技能〕(2)イ", "kuraberu3moya", "kurabe3tou",
    [sk("y14-onaji", "同じ ところ", "compare"), sk("y14-chigai", "ちがう ところ", "compare"), sk("y14-wakeru", "なかまに 分ける", "read")]],
  ["y15", 2, 15, "たん歌と はいく", "〔知識及び技能〕(3)ア", "tankamoya", "tankanoniwa",
    [sk("y15-rizumu", "五・七・五の リズム", "word"), sk("y15-kigo", "きせつの ことば", "word"), sk("y15-kanjiru", "音読して かんじる", "read")]],
  ["y16", 2, 16, "かん字を よむ（気もちと ようす）", "〔知識及び技能〕(1)エ", "kimochi3moya", "kimochi3kura",
    [sk("y16-yomi", "よみかたを しる", "word"), sk("y16-okuri", "おくりがなを そろえる", "write"), sk("y16-bun", "文の 中で つかう", "read")]],
  ["y17", 3, 17, "だいじな ところを みじかく まとめる", "〔思考力，判断力，表現力等〕C(1)ウ", "youyakumoya", "youyakunomon",
    [sk("y17-chushin", "中心に なる 語と 文", "read"), sk("y17-kezuru", "いらない ところを けずる", "read"), sk("y17-matome", "みじかく 言いかえる", "word")]],
  ["y18", 3, 18, "気もちの かわり方を 読む", "〔思考力，判断力，表現力等〕C(1)エ", "henka3moya", "henkanooka",
    [sk("y18-maeato", "前と あとで くらべる", "compare"), sk("y18-kikkake", "かわった きっかけ", "read"), sk("y18-seikaku", "人がらを 読みとる", "read")]],
  ["y19", 3, 19, "引用して 書く", "〔知識及び技能〕(2)イ", "inyoumoya", "inyounoie",
    [sk("y19-kagi", "かぎ「」で 引く", "write"), sk("y19-dedokoro", "出どころを 書く", "write"), sk("y19-tsukau", "引用を つかって 書く", "read")]],
  ["y20", 3, 20, "かん字を よむ（のこりの かん字）", "〔知識及び技能〕(1)エ", "nokori3moya", "nokori3kura",
    [sk("y20-yomi", "よみかたを しる", "word"), sk("y20-imi", "いみを しる", "word"), sk("y20-bun", "文の 中で つかう", "read")]],
  ["y21", 3, 21, "物語を 読む", "〔思考力，判断力，表現力等〕C(1)エ", "monogatari3moya", "monogatari3za",
    [sk("y21-joukei", "じょうけいを 思いうかべる", "read"), sk("y21-koudou", "行動から 気もちを 読む", "read"), sk("y21-kansou", "かんそうを もつ", "word")]],
  ["y22", 3, 22, "3年の まとめ", "第3学年 ぜんたい", "shime3moya", "shime3mon",
    [sk("y22-kanji", "3年の かん字", "word"), sk("y22-kimari", "ことばの きまり", "write"), sk("y22-yomu", "読んで こたえる", "read")]],
];

/* ══════════════════ 4年 算数（z01〜z22）══════════════════ */
const G4_MATH = [
  ["z01", 1, 1, "大きい 数（億と 兆）", "A(1)ア(ア)", "choumoya", "chounokura"],
  ["z02", 1, 2, "わり算の ひっ算（わる数 1けた）", "A(3)ア(ア)(イ)", "warihissan1moya", "warihissankoubou"],
  ["z03", 1, 3, "角の 大きさ", "B(5)ア(ア)(イ)", "kadomoya", "kadonotou"],
  ["z04", 1, 4, "わり算の ひっ算（わる数 2けた）", "A(3)ア(ア)", "warihissan2moya", "warihissanyagura"],
  ["z05", 1, 5, "がい数と 四捨五入", "A(2)ア(ア)(イ)(ウ)", "gaisuumoya", "gaisuunooka"],
  ["z06", 1, 6, "すい直と 平行", "B(1)ア(ア)", "suichokumoya", "suichokunomon"],
  ["z07", 1, 7, "四角形（平行四辺形・ひし形・台形）", "B(1)ア(イ)", "shikakkei4moya", "shikakkeinoie"],
  ["z08", 1, 8, "折れ線グラフ", "C(1)ア(ア)・D(1)ア(イ)", "oresenmoya", "oresennooka"],
  ["z09", 2, 9, "小数（1/100の位まで）", "A(4)ア(イ)", "shousuu4moya", "shousuu4tou"],
  ["z10", 2, 10, "小数の たし算・ひき算", "A(4)ア(ウ)", "shousuu4keisanmoya", "shousuu4koubou"],
  ["z11", 2, 11, "面積", "B(4)ア(ア)(イ)", "mensekimoya", "mensekinohiroba"],
  ["z12", 2, 12, "分数（仮分数と 帯分数）", "A(5)ア(ア)", "kabunmoya", "kabunnoie"],
  ["z13", 2, 13, "分数の たし算・ひき算", "A(5)ア(イ)", "bunsuu4keisanmoya", "bunsuu4koubou"],
  ["z14", 2, 14, "計算の きまり", "A(6)ア(ア)・A(7)ア(ア)", "kimari4moya", "kimari4yakata"],
  ["z15", 2, 15, "直方体と 立方体", "B(2)ア(ア)(ウ)", "chokuhoumoya", "chokuhoukoubou"],
  ["z16", 2, 16, "ものの 位置", "B(3)ア(ア)", "ichimoya4", "ichinotou4"],
  ["z17", 3, 17, "小数の かけ算・わり算", "A(4)ア(エ)", "shousuukakemoya", "shousuukakekoubou"],
  ["z18", 3, 18, "変わり方", "C(1)ア(ア)", "kawarimoya", "kawarinohashi"],
  ["z19", 3, 19, "わりあい（かんたんな ばあい）", "C(2)ア(ア)", "wariaimoya", "wariainomon"],
  ["z20", 3, 20, "2つの 見方の 表", "D(1)ア(ア)", "hyou4moya", "hyou4kan"],
  ["z21", 3, 21, "そろばん（大きい 数と 小数）", "A(8)ア(ア)", "soroban4moya", "soroban4dou"],
  ["z22", 3, 22, "4年の まとめ", "第4学年 ぜんたい", "shime4moya", "shime4mon"],
];
const Z_SKILLS = {
  z01: ["大きい 数を 読む", "10倍と 1/10", "数の 大小"],
  z02: ["わる数 1けたの ひっ算", "答えの たしかめ", "文の もんだい"],
  z03: ["分どきで はかる", "角を かく", "角の たし算・ひき算"],
  z04: ["わる数 2けたの ひっ算", "見当を つける", "文の もんだい"],
  z05: ["四捨五入する", "上から 何けたの がい数", "見つもる"],
  z06: ["すい直を 見つける", "平行を 見つける", "すい直と 平行を かく"],
  z07: ["平行四辺形", "ひし形と 台形", "たいかく線"],
  z08: ["折れ線グラフを 読む", "変わり方を 読む", "グラフに あらわす"],
  z09: ["1/100の 位", "小数の しくみ", "小数の 大小"],
  z10: ["小数の たし算", "小数の ひき算", "文の もんだい"],
  z11: ["面積の たんい", "正方形と 長方形の 面積", "大きい 面積（m²・km²）"],
  z12: ["真分数・仮分数・帯分数", "大きさの 等しい 分数", "分数の 大小"],
  z13: ["分数の たし算", "分数の ひき算", "くり上がる 分数"],
  z14: ["（ ）の ある 計算", "四則の まじった 計算", "計算の きまりで くふう"],
  z15: ["面・辺・頂点", "見取図と 展開図", "すい直と 平行の かんけい"],
  z16: ["平面の 上の 位置", "空間の 中の 位置", "位置を 数で あらわす"],
  z17: ["小数 × 整数", "小数 ÷ 整数", "文の もんだい"],
  z18: ["ともなって 変わる 2つの 数", "表に あらわす", "式に あらわす"],
  z19: ["何倍かで くらべる", "もとに する 大きさ", "わりあいを つかう"],
  z20: ["2つの 見方で 分ける", "表を 読む", "表に まとめる"],
  z21: ["大きい 数を 入れる", "小数を 入れる", "そろばんで 計算"],
  z22: ["数と 計算", "図形と 量", "文の もんだい"],
};
const Z_POWER = ["count", "shape", "read"];

/* ══════════════════ 4年 国語（t01〜t22）══════════════════ */
const T_K = split(H(4), [
  // しぜん・土地・県の 名まえ
  "茨媛岡潟熊崎埼滋鹿縄栃奈梨阪阜富香佐賀城井沖梅松菜果芽産塩灯種類量浴浅熱飛季",
  // 学校・ことば・学ぶ
  "英加課覚各官管関観願議求給挙訓鏡競極径景芸欠結建健験固功候康察参散氏司試児辞失借",
  // 気もち・ようす・うごき
  "愛案以位印栄億改械害街希旗器機泣共協群軍郡好",
  // しごと・社会・くらし
  "衣貨賀街官民兵別辺変便包法望牧末満未無約勇要養利陸良料輪令冷例連老労録",
]);
const T_NEW = { t01: T_K[0], t06: T_K[1], t11: T_K[2], t16: T_K[3], t20: T_K[4] };

const G4_JP = [
  ["t01", 1, 1, "かん字を よむ（しぜんと 土地）", "〔知識及び技能〕(1)エ", "shizen4moya", "shizen4mori"],
  ["t02", 1, 2, "じゅく語の 組み立て", "〔知識及び技能〕(1)オ", "jukugomoya", "jukugonokoubou"],
  ["t03", 1, 3, "漢字じてんの つかい方", "〔知識及び技能〕(2)イ", "kanjiten moya".replace(" ", ""), "kanjitennoyakata"],
  ["t04", 1, 4, "主語・じゅつ語と かざることば", "〔知識及び技能〕(1)カ", "shushoku4moya", "shushokunohashi"],
  ["t05", 1, 5, "せつ明の しかたを くらべる", "〔思考力，判断力，表現力等〕C(1)ア", "setsumei4moya", "setsumei4kan"],
  ["t06", 1, 6, "かん字を よむ（学校と 学ぶ）", "〔知識及び技能〕(1)エ", "manabi4moya", "manabi4kan"],
  ["t07", 1, 7, "だんらくの つながり", "〔知識及び技能〕(1)カ", "danraku4moya", "danraku4tou"],
  ["t08", 1, 8, "気もちの かわり方を 読む", "〔思考力，判断力，表現力等〕C(1)エ", "henka4moya", "henka4oka"],
  ["t09", 2, 9, "ことわざと こじせいご", "〔知識及び技能〕(3)イ", "kojimoya", "kojinoyado"],
  ["t10", 2, 10, "ようやくする", "〔思考力，判断力，表現力等〕C(1)ウ", "youyaku4moya", "youyaku4mon"],
  ["t11", 2, 11, "かん字を よむ（気もちと うごき）", "〔知識及び技能〕(1)エ", "kimochi4moya", "kimochi4niwa"],
  ["t12", 2, 12, "けいたいと じょうたい", "〔知識及び技能〕(1)キ", "keitai4moya", "keitai4yakata"],
  ["t13", 2, 13, "短歌と はいく", "〔知識及び技能〕(3)ア", "haiku4moya", "haiku4niwa"],
  ["t14", 2, 14, "じょうほうの くらべ方", "〔知識及び技能〕(2)ア・イ", "jouhoumoya", "jouhounotou"],
  ["t15", 2, 15, "話し合いの しかた", "〔思考力，判断力，表現力等〕A(1)オ", "hanashiai4moya", "hanashiainohiroba"],
  ["t16", 2, 16, "かん字を よむ（しごとと くらし）", "〔知識及び技能〕(1)エ", "shigoto4moya", "shigoto4machi"],
  ["t17", 3, 17, "人物の 気もちと せいかく", "〔思考力，判断力，表現力等〕C(1)エ", "jinbutsu4moya", "jinbutsu4za"],
  ["t18", 3, 18, "事実と 感想を 分ける", "〔思考力，判断力，表現力等〕B(1)ウ", "jijitsumoya", "jijitsunomon"],
  ["t19", 3, 19, "手紙を 書く", "〔思考力，判断力，表現力等〕B(2)イ", "tegami4moya", "tegami4kyoku"],
  ["t20", 3, 20, "かん字を よむ（のこりの かん字）", "〔知識及び技能〕(1)エ", "nokori4moya", "nokori4kura"],
  ["t21", 3, 21, "物語を 読んで つたえ合う", "〔思考力，判断力，表現力等〕C(1)カ", "monogatari4moya", "monogatari4za"],
  ["t22", 3, 22, "4年の まとめ", "第4学年 ぜんたい", "shime4jpmoya", "shime4jpmon"],
];
const T_SKILLS = {
  t01: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  t02: ["にた いみを 重ねる", "はんたいの いみを 組む", "上が 下を くわしく する"],
  t03: ["部首で 引く", "画数で 引く", "音よみ・くんよみで 引く"],
  t04: ["主語と じゅつ語を 見つける", "かざることばを 見つける", "文の 組み立てを 図に する"],
  t05: ["はじめ・中・おわり", "れいの 出し方", "くらべて 読む"],
  t06: ["よみかたを しる", "おくりがなを そろえる", "文の 中で つかう"],
  t07: ["だんらくの 役わり", "だんらくの つながり", "組み立てを つかむ"],
  t08: ["気もちの かわり方", "かわった わけ", "ようすを 思いうかべる"],
  t09: ["ことわざの いみ", "こじせいごの いみ", "ばめんに あてはめる"],
  t10: ["中心と なる 語・文", "いらない ところを けずる", "みじかく まとめる"],
  t11: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  t12: ["けいたいと じょうたい", "文の 終わりを そろえる", "あいてに あわせる"],
  t13: ["五・七・五と 五・七・五・七・七", "きせつの ことば", "リズムを かんじる"],
  t14: ["くらべる・分ける", "引用の しかた", "出どころを しめす"],
  t15: ["役わりを 決めて 話す", "考えを くらべる", "まとめる"],
  t16: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  t17: ["行動から せいかくを 読む", "気もちの かわり方", "人物どうしの かんけい"],
  t18: ["事実と 感想を 分ける", "理由と れいを 書く", "文を ととのえる"],
  t19: ["手紙の 形", "あいさつと 用けん", "あいてに あわせた 書き方"],
  t20: ["よみかたを しる", "いみを しる", "文の 中で つかう"],
  t21: ["読んで かんそうを もつ", "かんじ方の ちがいに 気づく", "つたえ合う"],
  t22: ["4年の かん字", "ことばの きまり", "読んで こたえる"],
};
const T_POWER = ["word", "word", "read"];

/* ══════════════════ 書き出し ══════════════════ */
function makeUnits(list, { grade, subject, prefix, newKanji, skills, powers, baseKanji }) {
  const out = [];
  let cum = baseKanji || "";
  for (const row of list) {
    const [unitId, term, order, title, youryou, monster, building, inlineSkills] = row;
    cum += (newKanji && newKanji[unitId]) || "";
    const sks =
      inlineSkills ||
      skills[unitId].map((name, i) => sk(`${unitId}-s${i + 1}`, name, powers[i]));
    const body = {
      schemaVersion: 1,
      unitId,
      grade,
      subject,
      term,
      order,
      title,
      monster,
      building,
      skills: sks,
      items: [],
    };
    if (subject === "japanese") {
      body.allowedKanji = cum;
      body.newKanji = (newKanji && newKanji[unitId]) || "";
      // 単元の 名まえと スキル名にも、ならっていない 漢字は つかえない（決定116）
      const ok = new Set([...cum]);
      for (const [where, t] of [["名まえ", title], ...sks.map((s) => ["スキル " + s.id, s.name])]) {
        const bad = [...new Set([...t].filter((c) => /[一-鿿]/.test(c) && !ok.has(c)))];
        if (bad.length) NAME_BAD.push(`${unitId} の ${where}「${t}」→「${bad.join("")}」`);
      }
    } else {
      // 算数は 問題文で その学年までの 漢字を つかう（決定125）
      body.allowedKanji = cum;
      body.newKanji = "";
    }
    out.push({ unitId, term, order, title, youryou, monster, building, skills: sks, body, prefix });
  }
  return out;
}

function main() {
  const all = [
    ...makeUnits(G3_JP, {
      grade: 3, subject: "japanese", prefix: "g3-japanese",
      newKanji: Y_NEW, baseKanji: H(1) + H(2),
    }),
    ...makeUnits(G4_MATH, {
      grade: 4, subject: "math", prefix: "g4-math",
      skills: Z_SKILLS, powers: Z_POWER, baseKanji: H(1) + H(2) + H(3),
    }),
    ...makeUnits(G4_JP, {
      grade: 4, subject: "japanese", prefix: "g4-japanese",
      newKanji: T_NEW, baseKanji: H(1) + H(2) + H(3),
      skills: T_SKILLS, powers: T_POWER,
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

  for (const [g, groups] of [[3, Y_K], [4, T_K]]) {
    const tot = groups.reduce((a, b) => a + [...b].length, 0);
    console.log(`${g}年の 漢字：${groups.map((x) => [...x].length).join("+")} = ${tot}字（配当表 ${[...H(g)].length}字）`);
  }
  console.log(`manifest の 単元：${m.grades.reduce((a, g) => a + g.units.length, 0)}`);
}

main();
