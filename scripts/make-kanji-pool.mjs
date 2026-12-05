// すでに ある ポータルの 道具から、漢字の データを 取り出して
// 勉強ゲームで つかえる 形に 書き出す。
//
//   使いかた： node scripts/make-kanji-pool.mjs
//   出てくる もの： docs/study-game/questions/kanji-pool.json
//
// ★なぜ これを 作るか（運営者の 案）
//   「漢字テストメーカー」と「漢字れんしゅう」に、教育漢字1026字ぜんぶの
//   **読み・意味・れい文**が すでに 入って いる。
//   同じ ものを もう一度 手で 書くのは むだだし、**学校で すでに つかって いる
//   言い回しと そろう**ほうが 子どもに とって わかりやすい。
//
// ★データの 形（道具の 中の 書きかた）
//   [漢字, 語1, 読み1, 意味1, れい文1, 語2, 読み2, 意味2]
//   語2から あとは 空の ことも ある。れい文は 語1の ぶんだけ。
//
// ★気をつける ところ（そのままでは つかえない）
//   ① **れい文に その学年では ならわない 漢字が 入って いる**。
//      「公園で 友だちに 会う。」の 友 は 2年だが、
//      「理科の じかんに …」の 理科 のように 学年が まざる ことも ある。
//      単元ごとに「出して よい 漢字」で ふるいに かける ひつようが ある。
//   ② **まちがいの 選たくしが ない**。読みを えらばせる 問題を 作るには、
//      ほかの 漢字の 読みから 作る ひつようが ある。
//      この スクリプトは「読みが ちがう ほかの 漢字」を いっしょに 書き出す。
//   ③ **やさしい 順に ならんで いない**（音読みの 五十音順）。
//      単元に 分けるのは 人が 決める。
//
// ★「漢字テストメーカー」の 中の **児童名の リスト（NAMES）は つかわない**。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcPath = join(root, "public", "tools", "kanji-test-maker.html");
const altPath = join(root, "public", "tools", "kanji-practice.html");
const outPath = join(root, "docs", "study-game", "questions", "kanji-pool.json");

// 学習指導要領（平成29年告示）別表 学年別漢字配当表。
// ★国立教育政策研究所の ページ（erid.nier.go.jp/files/COFS/h29e/chap2-1.htm）の
//   原文から 写した。道具の 中の 学年わけを **これで 検算する**。
//   （www.nier.go.jp/guideline/… の ほうは もう 見られない）
// ★写す ときの 気をつけ どころ
//   ・学年の おわりに「（○字）」と 字数が 書いて ある。**かならず 数を 合わせる**。
//     4年の 写しで「満」を 1字 落として、ここで 捕まった ことが ある。
//   ・同じ 字が 2回 入って いないかも 数える。
//   ・★このページの 4年の ところは「埼」が **「崎」で 表示されて いる**
//     （ページの 中に「埼」が 1つも ない）。ページの 作りの ほうが まちがい なので、
//     4年は「最 埼 材 崎」が 正しい。ページを そのまま 写して 直さない こと。
const HAIT0 = {
  1: "一右雨円王音下火花貝学気九休玉金空月犬見五口校左三山子四糸字耳七車手十出女小上森人水正生青夕石赤千川先早草足村大男竹中虫町天田土二日入年白八百文木本名目立力林六",
  2:
    "引羽雲園遠何科夏家歌画回会海絵外角楽活間丸岩顔汽記帰弓牛魚京強教近兄形計元言原戸" +
    "古午後語工公広交光考行高黄合谷国黒今才細作算止市矢姉思紙寺自時室社弱首秋週春書少" +
    "場色食心新親図数西声星晴切雪船線前組走多太体台地池知茶昼長鳥朝直通弟店点電刀冬当" +
    "東答頭同道読内南肉馬売買麦半番父風分聞米歩母方北毎妹万明鳴毛門夜野友用曜来里理話",
  3:
    "悪安暗医委意育員院飲運泳駅央横屋温化荷界開階寒感漢館岸起期客究急級宮球去橋業曲局" +
    "銀区苦具君係軽血決研県庫湖向幸港号根祭皿仕死使始指歯詩次事持式実写者主守取酒受州" +
    "拾終習集住重宿所暑助昭消商章勝乗植申身神真深進世整昔全相送想息速族他打対待代第題" +
    "炭短談着注柱丁帳調追定庭笛鉄転都度投豆島湯登等動童農波配倍箱畑発反坂板皮悲美鼻筆" +
    "氷表秒病品負部服福物平返勉放味命面問役薬由油有遊予羊洋葉陽様落流旅両緑礼列練路和",
  4:
    "愛案以衣位茨印英栄媛塩岡億加果貨課芽賀改械害街各覚潟完官管関観願岐希季旗器機議求" +
    "泣給挙漁共協鏡競極熊訓軍郡群径景芸欠結建健験固功好香候康佐差菜最埼材崎昨札刷察参" +
    "産散残氏司試児治滋辞鹿失借種周祝順初松笑唱焼照城縄臣信井成省清静席積折節説浅戦選" +
    "然争倉巣束側続卒孫帯隊達単置仲沖兆低底的典伝徒努灯働特徳栃奈梨熱念敗梅博阪飯飛必" +
    "票標不夫付府阜富副兵別辺変便包法望牧末満未民無約勇要養浴利陸良料量輪類令冷例連老労録",
  5:
    "圧囲移因永営衛易益液演応往桜可仮価河過快解格確額刊幹慣眼紀基寄規喜技義逆久旧救居" +
    "許境均禁句型経潔件険検限現減故個護効厚耕航鉱構興講告混査再災妻採際在財罪殺雑酸賛" +
    "士支史志枝師資飼示似識質舎謝授修述術準序招証象賞条状常情織職制性政勢精製税責績接" +
    "設絶祖素総造像増則測属率損貸態団断築貯張停提程適統堂銅導得毒独任燃能破犯判版比肥" +
    "非費備評貧布婦武復複仏粉編弁保墓報豊防貿暴脈務夢迷綿輸余容略留領歴",
  6:
    "胃異遺域宇映延沿恩我灰拡革閣割株干巻看簡危机揮貴疑吸供胸郷勤筋系敬警劇激穴券絹権" +
    "憲源厳己呼誤后孝皇紅降鋼刻穀骨困砂座済裁策冊蚕至私姿視詞誌磁射捨尺若樹収宗就衆従" +
    "縦縮熟純処署諸除承将傷障蒸針仁垂推寸盛聖誠舌宣専泉洗染銭善奏窓創装層操蔵臓存尊退" +
    "宅担探誕段暖値宙忠著庁頂腸潮賃痛敵展討党糖届難乳認納脳派拝背肺俳班晩否批秘俵腹奮" +
    "並陛閉片補暮宝訪亡忘棒枚幕密盟模訳郵優預幼欲翌乱卵覧裏律臨朗論",
};

// ★7年いじょうは ない（小学校は 6年まで）。6年の 配当表は 2026-12-05 に
//   原文（erid.nier.go.jp/files/COFS/h29e/chap2-1.htm）から 写した。
//   写しまちがいが ないかは 2つの やり方で 確かめた：
//   ①表じしんが「（191字）」と 書いて いて、写した 字数も 191。
//   ②1〜5年の 835字と 足すと **1026字**＝教育漢字の ぜんぶの 数に ぴったり 合う。
//   ★4年は この 原文の 写しで「崎」が 2回 出て「埼」が 落ちて いた（決定137）。
//     字数だけ 数えても 気づけない。**前の 学年と かぶって いないか**も 見ること。
const UNVERIFIED_FROM = 7;

// ★この スクリプトが 面どうを みる 学年。
const GRADES = [1, 2, 3, 4, 5, 6];

function pickSource() {
  if (existsSync(srcPath)) return srcPath;
  if (existsSync(altPath)) return altPath;
  throw new Error("漢字の道具が 見つかりません（public/tools/kanji-*.html）");
}

/**
 * 道具の HTML から grade ごとの 行を 取り出す。
 * ★`grade: N,` で きって、つぎの `grade:` までの あいだに ある 行を ひろう。
 *   はじめは「grade: N … kanji: [ … ]」を ひとかたまりで さがして いたが、
 *   ファイルの 上のほうに **書きかたの せつめいの コメント**に
 *   `{ grade: 2, label: "2年生", kanji: [...] } の形で` と 書いて あって、
 *   そこに 食いついた ぶん **1年ぶんが まるごと 飛ばされて いた**。
 */
function parse(html) {
  const out = new Map(); // grade -> [[...8項目], ...]
  const marks = [...html.matchAll(/grade:\s*(\d)\s*,/g)];
  for (let i = 0; i < marks.length; i++) {
    const grade = Number(marks[i][1]);
    const from = marks[i].index;
    const to = i + 1 < marks.length ? marks[i + 1].index : html.length;
    const seg = html.slice(from, to);
    const rows = [];
    for (const m of seg.matchAll(/\[((?:"(?:[^"\\]|\\.)*"\s*,?\s*){8})\]/g)) {
      const cells = [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((c) => c[1]);
      if (cells.length === 8) rows.push(cells);
    }
    // 同じ grade が 2回 出る ことは ない はずだが、多いほうを のこす
    if (rows.length && rows.length > (out.get(grade)?.length || 0)) out.set(grade, rows);
  }
  return out;
}

function main() {
  const src = pickSource();
  const html = readFileSync(src, "utf8");
  const parsed = parse(html);

  const pool = { source: "public/tools/" + src.split(/[\\/]/).pop(), grades: {} };
  const notes = [];

  for (const grade of GRADES) {
    const rows = parsed.get(grade);
    if (!rows) {
      // ★道具に その学年の データが ない とき。
      //   読み・いみ・れい文を **でっち上げない**。配当表だけ 入れて おく。
      notes.push(
        `${grade}年は 配当表だけ。読み・いみ・れい文は 未整備（道具に ${grade}年の データが ない）`,
      );
      pool.grades[grade] = { count: 0, haitou: HAIT0[grade] || "", items: [] };
      continue;
    }
    if (grade < UNVERIFIED_FROM) {
      const expect = new Set([...HAIT0[grade]]);
      const got = new Set(rows.map((r) => r[0]));
      const missing = [...expect].filter((c) => !got.has(c));
      const extra = [...got].filter((c) => !expect.has(c));
      if (missing.length) notes.push(`${grade}年：配当表に あるのに 道具に ない字「${missing.join("")}」`);
      if (extra.length) notes.push(`${grade}年：道具に あるのに 配当表に ない字「${extra.join("")}」`);
    } else {
      notes.push(`${grade}年：配当表を まだ 写して いないので 検算して いない`);
    }

    // ★その学年までに ならう 漢字。これ いがいが 出て きたら その学年には 出せない。
    //   （2026-12-03 に 1・2年 ひとまとめ から 学年ごとに 変えた。
    //     3年を 足した ときに、1年の「家族」の 族が 3年だと 通って しまうので）
    const low = new Set([...Array(grade).keys()].flatMap((i) => [...(HAIT0[i + 1] || "")]));
    const outside = (s) => [...(s || "")].filter((c) => /[一-鿿]/.test(c) && !low.has(c));

    const items = rows.map((r) => {
      const words = [];
      // ★`ng` は「その学年までには ならわない 漢字」。
      //   「家族」の 族、「牛乳」の 乳、「場所」の 所 のように、
      //   **ことばや れい文に 上の学年の 漢字が まざって いる**ので、
      //   問題係が すぐ よりわけられる ように ここで 出して おく。
      // ★`kanji` は その ことば・れい文に 出て くる 漢字 ぜんぶ。
      //   `ng` は その学年までには ならわない ぶんだけ。
      //   単元の allowedKanji は **その単元まで**に しぼられて いる（1学期なら 120字）ので、
      //   「2年の字では あるが この単元では まだ つかえない」ことが ある。
      //   それは `ng` では わからないので、`kanji` と allowedKanji を
      //   つき合わせて もらう（2026-12-02、問題係が 昼の れい文「昼に ごはんを 食べる。」で
      //   つまずいた）。
      const kanjiIn = (s) => [...new Set([...(s || "")].filter((c) => /[一-鿿]/.test(c)))].join("");
      if (r[1]) {
        words.push({
          word: r[1], yomi: r[2], imi: r[3], rei: r[4] || "",
          kanji: kanjiIn(r[1]),
          reiKanji: kanjiIn(r[4]),
          ng: outside(r[1]).join(""),
          reiNg: outside(r[4]).join(""),
        });
      }
      if (r[5]) {
        words.push({
          word: r[5], yomi: r[6], imi: r[7], rei: "",
          kanji: kanjiIn(r[5]),
          reiKanji: "",
          ng: outside(r[5]).join(""),
          reiNg: "",
        });
      }
      return { char: r[0], words };
    });
    pool.grades[grade] = {
      count: items.length,
      haitou: HAIT0[grade] || "",
      items,
    };
  }

  // 読みの 一覧（まちがいの 選たくしを 作る ための もと）
  for (const grade of Object.keys(pool.grades)) {
    const yomi = new Map();
    for (const it of pool.grades[grade].items) {
      for (const w of it.words) {
        if (!yomi.has(w.yomi)) yomi.set(w.yomi, []);
        yomi.get(w.yomi).push(it.char);
      }
    }
    // おなじ 読みが 2字 いじょうに ある もの（まちがいの 選たくしに すると
    // どちらも 正しく なって しまう ので、問題係に 知らせる）
    pool.grades[grade].sameYomi = Object.fromEntries(
      [...yomi.entries()].filter(([, cs]) => cs.length > 1),
    );
  }

  pool.notes = notes;
  pool.updated = new Date().toISOString().slice(0, 10);
  writeFileSync(outPath, JSON.stringify(pool, null, 1) + "\n", "utf8");

  console.log(`もとにした もの：${pool.source}`);
  for (const g of Object.keys(pool.grades)) {
    const p = pool.grades[g];
    const withRei = p.items.filter((i) => i.words[0]?.rei).length;
    const two = p.items.filter((i) => i.words.length > 1).length;
    console.log(
      `${g}年：${p.count}字（配当表 ${[...(HAIT0[g] || "")].length}字）` +
        `／れい文つき ${withRei}字／語が2つ ${two}字`,
    );
  }
  const checked = GRADES.filter((g) => g < UNVERIFIED_FROM);
  console.log(
    `\n合計：配当表 ${checked.reduce((n, g) => n + [...HAIT0[g]].length, 0)}字` +
      `／道具から 取れた ${checked.reduce((n, g) => n + (pool.grades[g]?.count || 0), 0)}字`,
  );
  if (notes.length) {
    console.log("\n■ 気をつける こと");
    for (const n of notes) console.log("  ・" + n);
  } else {
    console.log(
      `\n${checked[0]}〜${checked[checked.length - 1]}年 ぜんぶ 配当表と ぴったり 合って いる`,
    );
  }
  console.log(`\n書いた：${outPath}`);
}

main();
