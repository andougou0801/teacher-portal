/* ============================================================
   ことばのまち ／ 5年 こくご q01〜q08 の もやもや 8体
   ------------------------------------------------------------
   ・決まりは これまでの 24ファイルと まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、
     輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや
     有名ゲームの てきには 似せて いない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり）。

   ・【色の きめかた】
     moya-art*.js ぜんぶ（この8体を のぞいて 30ファイル・213体。
     さいごに 測り直した ときの 数）の 体の色を
     CIELab に なおして、既存色からの 最小ΔE（CIE76）を
     総当たりで しらべた。
       既存どうしの「いちばん近いとなりとのΔE」は
       中央値 13.7／最小 3.2。既存の 集合じたいが
       ΔE25 で ならんで いないので、ΔE25以上は 求めない。
     5年こくごの 22体は 明るさで 3つに 分けて ある。
     この 8体は **HSLのL 10〜40 の「くらい側」**。
     （q09〜q15 は L42〜62、q16〜q22 は L65〜90）
     8体の 明るさも 段ちがいに して、しかも
     **8体どうしの ΔE が 34以上**（いちばん 近い 組で 34.5）に
     なる ように えらんだ。

       shizen5moya  #4D7703  h 82 s95 L24  こけ色      最小ΔE 16.8（すがたもや #5C9A14）
       wagomoya     #2E1605  h 25 s80 L10  こげ茶     最小ΔE 20.3（てがみ4もや #0F1A15）
       jukugo5moya  #00004D  h240 s100 L15 くろに近い紺 最小ΔE 20.0（くくひょうもや #4E176E）
       goujunmoya   #604D00  h 48 s100 L19 こい からし  最小ΔE 19.4（ばめんもや #6B4523）
       iken5moya    #00C2C2  h180 s100 L38 青みどり    最小ΔE 15.5（いたもや #5EC0A8）
       kokoro5moya  #9F0421  h349 s95 L32  しんく      最小ΔE 16.7（しかくもや #9B2608）
       youshimoya   #CC008F  h318 s100 L40 赤むらさき  最小ΔE 16.0（くみもや #C4287A）
       kankei5moya  #7F0099  h290 s100 L30 むらさき    最小ΔE 16.7（まとまりもや #55239E）

     ★【あとから 直した ところ】わごもやは はじめ
       #013801（くろに 近い 緑・L11）に して いた。
       そのときは 既存 177体しか なく、最小ΔE 22.1 で あいて いた。
       ところが 作って いる あいだに ほかの 絵係の
       moya-art-p2.js（5年さんすう・ぜんぶ 緑）が でき、
       **やくつうもや #1C4A1C との ΔE が 9.1**に なって しまった。
       そこで 206体で 測り直し、L10〜40 の 中で いちばん あいて
       いた **こげ茶 #2E1605（最小ΔE 20.3）**に かえた。
       ★色は 最後に **かならず もう一度**（moya-art*.js ぜんぶで）
       測り直すこと。同時に 何人も 作って いるので、
       さきに 測った 値は すぐ 古くなる。
     ★体が くらいので、しるしは ぜんぶ クリーム #FFF4E2。
     ★色は いちばん 最後の 手がかり。見分けの 柱は 形（シルエット）。

   ・【8体の シルエット（48pxで これだけ 見えれば よい）】
       shizen5moya … たいらな そこの 山（ドーム）。中に 入れ子の 輪 3重
       wagomoya    … ◖■▶ 左が まるく・まん中が 四角・右が とがる 3つつなぎ
       jukugo5moya … 大きい 四角＋小さい 四角が ぴったり くっついた 段つき
       goujunmoya  … 高さの ちがう ふだ 3まいが はなれて 立つ（低・高・中）
       iken5moya   … 左右 きっちり 対しょうの 角丸四角。おなかだけ 点と 波
       kokoro5moya … まんまる 1つ。おなかに 大きな うずが 1つ
       youshimoya  … かどの とがった 正方形。ちょうど 中心に 玉 1つ・顔は 下
       kankei5moya … 大きい まると 小さい まる。ふとい 橋と ほそい 弧で つながる

   ・【にている 既存キャラと どこが ちがうか】
     ▼kankei5moya ↔ じんぶつ4もや（moya-art-t3.js・#7EA081 緑ねずみ L56）
       じんぶつ4もやは「**まったく 同じ 大きさ**の まる 2つ＋
       あいだを **ほそい たて線 1本**。目が **4つ**・口が **2つ**」。
       こちらは
         ①まるの 大きさが ちがう（左 r21・右 r16）
         ②つなぎが **2本**で、1本は **ふとい よこ橋**、
           もう1本は **ほそい 弧**が 上を またぐ（たて線は 1本も ない）
         ③顔は **1つ**（左の 大きい まるだけ）。目は 2つ・口は 1つ
         ④色が 緑ねずみ L56 → むらさき L30（明度が 26ちがう）
       の 4つで ちがう。
     ▼iken5moya ↔ じじつもや（moya-art-t3.js・#7D8156 オリーブ L42）
       ↔ へんもや（moya-art-y2.js・#411029 ワイン黒 L16）
       じじつもやは 輪かくが **D字**（左が かどの とがった 四角・
       右が ほんものの 半円）で、顔は まるい 右がわ。
       へんもやは 輪かくは 角丸四角だが **2色**（左 ワイン黒・
       右 クリーム）で 分かれめが x46 の 非対しょう。
       こちらは
         ①輪かくが **左右 きっちり 対しょう**の 角丸四角 1つ
           （D字でも 非対しょうでも ない）
         ②**1色**。ぬり分けを して いない
         ③顔は **まん中**（左右 どちらかに よって いない）
         ④分けるのは **おなかの 模様だけ**。
           左は クリームの **玉 3つが たてに ならぶ**、
           右は クリームの **波 1本**
         ⑤色が オリーブ L42／ワイン黒 L16 → 青みどり L38 で、
           3つを ならべると「オリーブのD」「ワイン黒と クリームの 2色」
           「青みどりの 左右対しょう」に なる。
     ▼jukugo5moya ↔ kankei5moya（どちらも「2つ」の はなし）
       jukugo は **かどの とがった 四角 2つが すきま 0で くっついて
       1つの かたまり**（つなぎは ない）。
       kankei は **まるが 2つ・あいだが 18px あいて、橋 2本で つながる**。
       48pxで「くっついた 四角の かたまり」と「はなれた まる 2つ」。
       さらに 色が 紺 L15 ↔ むらさき L30。
     ▼jukugo5moya ↔ くみもや（#C4287A L46。左が まるい かたまり・
       右が かどの 四角・じかに くっつく・さかいめに 白い たて線）
       くみもやは **左が まる**。こちらは **左右 どちらも 四角**で、
       しかも **大きさが ちがう**（44角と 32角）。
       色も 赤むらさき L46 → くろに近い紺 L15。
     ▼jukugo5moya ↔ なかま4もや（#D4B3A0・まん中が ぬけた 大きな輪＋
       中に 丸 3つ）／つなぎもや（#4F5BA6・角丸ブロック 2つ＋ぼうと
       まるい むすびめ）／つなぎ2もや（くさりの輪 2つ）／
       つなぎ3もや（くさりの輪 3つ）／けたもや（#E0A23C・たてに 2つ＋
       まん中の 帯）／さんけたもや（同じ はこ 3つ よこ一れつ）とは、
       こちらは **あなが 1つも なく**、**つなぎの ぼうも 帯も なく**、
       **大きさの ちがう 四角が 2つ 直に くっつく**だけ である ところで
       ちがう。
     ▼shizen5moya ↔ しぜん4もや（moya-art-t1.js・#76462E 茶・
       上べりも 下べりも まっすぐな 平らな 大地＋よこじま 3本が
       左べりから 右べりまで **つきぬける**）
       ↔ しぜん3もや（moya-art-y1.js・#2B5A54・とがった 山 1つ＋
       下べりが 波＋川の 線 2本）
       ↔ しぜんもや（#6FA85A・もみの木）／しぜん2もや（#2E6BE0・空と山なみ）
       こちらは
         ①上べりが **まるい ドーム**（まっすぐでも とがってでも ない）、
           下べりだけ まっすぐ
         ②しるしが **しま模様では ない**。左右の はしまで いかない
           **入れ子の 輪（等高線）が 3重**で、1本ずつ 下べりで 閉じる
         ③色が 茶 L32／こい青緑 L26 → こけ色 L24（色あいが 82）
       の 3つで ちがう。
     ▼shizen5moya ↔ わりあいもや（#C5A5B2・大きい 輪の あなの 中に
       小さい クリームの 輪が 入る 入れ子）
       わりあいもやは **ほんものの あな**が あいて いて 背景が ぬける。
       こちらは **あなが 1つも ない**。輪は クリームの 線だけ。
     ▼wagomoya ↔ くみもや（左まる＋右四角の 2つつなぎ）
       ↔ へんか4もや（#D1BA7B・左が まるく 右が 一点に とがる。顔は
       まるい 左がわ）／へんか3もや（#B4B479・左が とがり 右が まんまる）
       ↔ かたちもや2（#D97A2B・しかく＋さんかく）
       こちらは **3つ**に 分かれる（まる・四角・とがり）。
       しかも 顔は **まん中の 四角**（へんか4もやは まるい 左、
       へんか3もやは まるい 右）。
       くみもや・へんか系は ぜんぶ **2つ**なので、48pxでも
       「かどが 上下に 2つ 出て いる まん中の 四角」が 数えられる。
       色も L65／L59／L46 → L10（こげ茶）。
     ▼goujunmoya ↔ ならべことば（#D9B07A・ふだが 3枚、**上の ひもで
       つながり**、まん中の ふだが 顔）
       ↔ だんらくもや（#1430E0・同じ 大きさの 四角 3つが **たてに**）
       ↔ ばいもや（#332EA0・同じ 四角 3つが 右下へ **ずれて かさなる**）
       ↔ さんけたもや（#B6B51B・同じ はこ 3つ よこ一れつ＋下に はこ）
       ↔ はいく4もや（たんざく 2まい）／たんかもや（たんざく 1まい・
       上が 三角）
       こちらは
         ①3まいの **高さが ぜんぶ ちがう**（56・68・48。下べりだけ そろう）
         ②ひもも 帯も なく、**10pxずつ はなれて 立つ**
         ③**左の ふだが 顔**（ならべことばは まん中）
         ④まん中の ふだに **クリームの たて長の わ＋上むきの 矢じるし**
           （まわって 入れかわる しるし）。これが ある 子は ほかに いない
       の 4つで ちがう。
     ▼goujunmoya ↔ しごと4もや（#3D4D2E・低い よこ長の 体の 上から
       とってが 3本 のびる）／ひょうもや（#3E9E8A・ます目の 四角い体から
       たてぼう 3本が 上へ はみ出す）
       この 2体は **下に つながった 1つの 体**が ある。
       こちらは 下に 台が なく、3まいが **ばらばらに 立って いる**
       （足もとまで すきまが ぬける）。
     ▼kokoro5moya ↔ きもち3もや（moya-art-y3.js・#AFFF8A L77・
       いちばん 大きい まる r41・**顔だけ**で できて いて まゆが 2本）
       ↔ きもち4もや（#9398BE L66・よこに ひろい 楕円の 中に
       **小さな顔が もう 1つ**）
       ↔ きもちもや（#A2F6EF・たてに うねる 帯）
       ↔ ききもや（#00A8C4・大きな 耳の 中に 白い 三日月の うず）
       ↔ ことわざもや（#E3CBF6・まきものの まるまりの 中に うずまき）
       こちらは
         ①まる r36 の 中に、**顔は 上の ほうに 小さく**（r4.8）
         ②**まゆは 1本も ない**
         ③おなかの 大半を **クリームの うずが 1つ**（1.5まき・はば28）
           しめる。うずが **体の まん中**に ある 子は ほかに いない
           （ききもやは 耳の 中、ことわざもやは 両はしの まるまりの 中）
         ④色が L77／L66 → L32 の しんく
       の 4つで ちがう。
     ▼youshimoya ↔ ちょっかくもや（moya-art-g2b.js・#8C5EA8 L52・
       かどの とがった 正方形＋**4つの かどに ちょっかくの しるし**＋
       下に 長方形の わく）
       ↔ めんせきもや（#17453D L18・とがった 正方形を クリームの
       **ます目が 4×4 で うめつくす**）
       ↔ えんもや（#96EBA2・まんまる＋よこ長の 輪＋まん中の 点＋
       はんけいの 線）
       ↔ だいじもや（#8A4FE8・虫めがね）／かどもや（#FF7B47・半円＋
       下べりの まん中に 中心の 点）／なかま4もや（輪の 中に 丸 3つ）
       こちらは
         ①しるしが **ちょうど 中心の 玉 1つだけ**（かどにも へりにも
           ます目にも 何も ない）
         ②**顔が 下べりより**（目 y70・口 y80）。上半分は 玉だけ。
           177体で 顔が こんなに 下に ある 子は いない
         ③わくも え（とって）も 輪も はんけいの 線も ない
         ④色が むらさき L52／こい緑 L18 → 赤むらさき L40
       の 4つで ちがう。

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本（3本）で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";
const CREAM = "#FFF4E2";

/* ---------- 共通のパーツ（これまでの24ファイルと 同じもの） ---------- */

function eyesOpen(eyes) {
  return eyes
    .map(
      ([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>` +
        `<circle cx="${x}" cy="${y}" r="${(r * 0.44).toFixed(1)}" fill="${INK}"/>`,
    )
    .join("");
}

function eyesClosed(eyes) {
  return eyes
    .map(
      ([x, y, r]) =>
        `<path d="M${x - r} ${y + 1}q${r} ${(-r * 1.7).toFixed(1)} ${r * 2} 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
    )
    .join("");
}

function mouthFlat([x, y]) {
  return `<path d="M${x - 8} ${y}h16" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
}

function mouthSmile([x, y]) {
  return `<path d="M${x - 8} ${y - 2}q8 9 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
}

function puffs(soft, drop = 0) {
  return (
    `<circle cx="27" cy="${86 + drop}" r="5" fill="${soft}" stroke="${INK}" stroke-width="2.5"/>` +
    `<circle cx="50" cy="${92 + drop}" r="4" fill="${soft}" stroke="${INK}" stroke-width="2.5"/>` +
    `<circle cx="73" cy="${85 + drop}" r="5.5" fill="${soft}" stroke="${INK}" stroke-width="2.5"/>`
  );
}

function ground(color, feet, y) {
  return (
    `<ellipse cx="50" cy="${y + 7}" rx="22" ry="4.5" fill="#E7DCC4"/>` +
    feet
      .map(
        (fx) =>
          `<ellipse cx="${fx}" cy="${y}" rx="9" ry="6" fill="${color}" stroke="${INK}" stroke-width="2.5"/>`,
      )
      .join("")
  );
}

function sprout(x, y) {
  return (
    `<path d="M${x} ${y}v-9" fill="none" stroke="#4E9B52" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M${x} ${y - 9}q10-8 15-2-6 8-15 2z" fill="#5BBF6A" stroke="${INK}" stroke-width="2.5"/>` +
    `<path d="M${x} ${y - 4}q-9-6-13-1 5 6 13 1z" fill="#7ED18A" stroke="${INK}" stroke-width="2.5"/>`
  );
}

function cheeks(list) {
  return list
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#F0A6A0" opacity=".75"/>`)
    .join("");
}

function sparkle(x, y, s = 8) {
  const q = s * 0.28;
  const n = (v) => Number(v.toFixed(1));
  return (
    `<path d="M${n(x)} ${n(y - s)}L${n(x + q)} ${n(y - q)}L${n(x + s)} ${n(y)}` +
    `L${n(x + q)} ${n(y + q)}L${n(x)} ${n(y + s)}L${n(x - q)} ${n(y + q)}` +
    `L${n(x - s)} ${n(y)}L${n(x - q)} ${n(y - q)}Z" fill="#F2B23C" stroke="${INK}" stroke-width="1.8"/>`
  );
}

function sparkles() {
  return sparkle(14, 24, 8) + sparkle(87, 26, 6.5) + sparkle(84, 70, 5.5);
}

/* かんけい5もや だけが つかう「ほそい 弧」の 色。
   この 弧は まるの あいだ（＝背景の 紙の 上）を とおるので、
   クリームでは 紙に まけて 48pxで 完全に 消えた
   （じんぶつ4もやが たて線を こい色に したのと 同じ 考え）。
   体より ずっと こい むらさき黒。 */
const KAN_LINE = "#2B0034";

/* ---------- 8体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* q01 かん字（しぜんと 土地）
     － たいらな そこの 山（ドーム）。中に 等高線の 輪が 3重 */
  shizen5moya: {
    color: "#4D7703",
    soft: "#A6BB81",
    topBefore: "",
    /* ★上べりは まるい ドーム、下べりだけ まっすぐで かども 直角。
       しぜん4もや（上べりも 下べりも まっすぐ）とも
       しぜん3もや（上が とがった 山・下べりが 波）とも
       シルエットが ちがう。 */
    body: `<path d="M8 88V54Q8 14 50 14 92 14 92 54V88Z" fill="#4D7703" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    mark: "",
    /* ★等高線の 輪は **体より あとに** 描く。先に 描くと 体の 輪郭が
       上に のって 線が 沈んで 見えた。
       ★3本とも 下べり（y88）で 閉じるので、1本ずつが「輪」に 見える。
       左右の はしまで いかないので しま模様には ならない
       （しぜん4もやの よこじまは 左べりから 右べりまで つきぬける）。
       ★足もとの すきまは 左 16・右 12。はじめ 左右 8pxに したら
       48pxで くっついて 1まいの 板に 見えた。 */
    topAfter:
      `<path d="M12 88V58Q12 46 50 46 88 46 88 58V88" fill="none" stroke="${CREAM}" stroke-width="4"/>` +
      `<path d="M28 88V64Q28 57 52 57 76 57 76 64V88" fill="none" stroke="${CREAM}" stroke-width="4"/>` +
      `<path d="M44 88V72Q44 68 54 68 64 68 64 72V88" fill="none" stroke="${CREAM}" stroke-width="4"/>`,
    eyes: [[38, 32, 5.6], [62, 32, 5.6]],
    mouth: [50, 44],
    cheek: [[22, 42], [78, 42]],
    sproutAt: [50, 14],
    feet: [30, 70],
    feetY: 92,
    drop: 2,
  },

  /* q02 和語・漢語・外来語
     － 体が 3つに 分かれる。左が まるく・まん中が 四角・右が とがる */
  wagomoya: {
    color: "#2E1605",
    soft: "#968A82",
    topBefore: "",
    /* ★まる → 四角 → 三角 の 順に 描く。あとに 描いた ものの 輪郭が
       前の ものの 上に のるので、
       x36（まると 四角の さかいめ）と x68（四角と 三角の さかいめ）に
       こい たて線が 1本ずつ 出て、「3つに 分かれて いる」が
       数えられる。
       ★まん中の 四角だけ たてに 長く（y26〜74）して、まるの
       上下（y31〜69）より かどを 出して ある。48pxで
       「まん中に かどが 4つ 出て いる」が シルエットで わかる。
       ★三角の そこべりは 四角の 右べり（x68）と ぴったり 同じ。
       これで 右が 一点（x96）に とがる。 */
    body:
      `<circle cx="24" cy="50" r="19" fill="#2E1605" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="36" y="26" width="32" height="48" fill="#2E1605" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M68 26 96 50 68 74Z" fill="#2E1605" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★【目で 見て 直した ところ】はじめ 左の へやに クリームの
       まる（r6・x18 y50）、右の とがりに クリームの 三角を
       置いて「へやの かたちと 同じ しるし」に して いた。
       ところが 110pxで 見たら、左の まるが 目（r5・y42）と
       ほとんど 同じ 大きさ・同じ 高さに なって しまい、
       **「目が 3つ ある 子」**に 見えた。
       しるしを やめて、さかいめの **クリームの たて線 2本**に
       かえた。これなら「2本の 線で 3つの へやに 分かれて いる」が
       数えられて、目とは ぜったいに まちがえない。
       ★線は へやの 中では なく さかいめ（x37・x68）に ある。
       じゅくご5もやの さかいめの 線は **1本**なので、
       本数で 見分けられる。 */
    mark:
      `<path d="M37 37V63" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M68 31V69" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[44, 42, 5], [60, 42, 5]],
    mouth: [52, 55],
    /* ★【目で 見て 直した ところ】はじめ ほおを まん中の 四角の
       中（x40・x64）に 置いた。すると **なかまの姿で ほおが
       さかいめの クリームの たて線（x37・x68）に かぶさって、
       線が ほとんど 消えた**。48pxで「3つに 分かれて いる」が
       わからなく なる。ほおを 左の まると 右の とがりに うつして
       線から はなした。 */
    cheek: [[22, 56], [78, 54]],
    sproutAt: [52, 26],
    feet: [26, 56],
    feetY: 82,
    drop: -2,
  },

  /* q03 じゅく語の 組み立て
     － 大きい 四角と 小さい 四角が ぴったり くっついて 1つに なる */
  jukugo5moya: {
    color: "#00004D",
    soft: "#7F7FA6",
    topBefore: "",
    /* ★2つとも **かどが とがった 四角**。大きさは 44角と 32角で
       わざと ちがえた（くみもやは 左が まる、こちらは 両方 四角)。
       ★すきまは **0**。x52 で ぴったり 接する。
       kankei5もやは 18px あけて 橋で つなぐので、48pxで
       「1つの かたまり」と「はなれた 2つ」に 分かれる。
       ★たての いちを ずらして（大 y26〜70・小 y34〜66）
       右べりに 段を 作った。左右 非対しょうに なる。 */
    body:
      `<rect x="8" y="26" width="44" height="44" fill="#00004D" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="52" y="34" width="32" height="32" fill="#00004D" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★さかいめの クリームの たてぼう。これが「2つが くっついて
       1つに なった」しるし。
       ★小さい 四角の たて（y34〜66）いっぱいに して ある。
       はじめ 大きい 四角の たて（y26〜70）いっぱいに のばしたら、
       48pxで ぼうが 体から 上下に はみ出して「3つめの ほそい ふだ」
       に 見えた。 */
    topAfter: `<path d="M52 37V63" fill="none" stroke="${CREAM}" stroke-width="5.5" stroke-linecap="round"/>`,
    eyes: [[20, 44, 5.4], [40, 44, 5.4]],
    mouth: [30, 57],
    cheek: [[13, 55], [47, 55]],
    sproutAt: [30, 26],
    feet: [20, 44],
    feetY: 78,
    drop: -4,
  },

  /* q04 文の 組み立てと 語じゅん
     － 高さの ちがう ふだ 3まいが はなれて 立つ。
       まん中の ふだに まわる 矢の わ */
  goujunmoya: {
    color: "#604D00",
    soft: "#AFA67F",
    topBefore: "",
    /* ★3まいの 高さを ぜんぶ ちがえた（56・68・48）。下べりだけ
       y86 で そろう。だんらくもや・ばいもや・さんけたもやは
       「まったく 同じ 大きさ」が しるしなので、ちょうど 逆。
       ★すきまは **10pxずつ**。はじめ 6pxに したら 48pxで
       3まいが くっついて 1まいの 板に 見えた。
       ★ひもや 台で つないで いない（ならべことばは 上の ひも、
       しごと4もや・ひょうもやは 下の 台）。足もとまで すきまが
       ぬけるので、48pxでも 3まい 数えられる。 */
    body:
      `<rect x="3" y="30" width="24" height="56" rx="3" fill="#604D00" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="37" y="18" width="24" height="68" rx="3" fill="#604D00" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="71" y="38" width="24" height="48" rx="3" fill="#604D00" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★まん中の ふだに クリームの たて長の わ（rx8 ry14）と、
       その 上に 上むきの 矢じるし。「ぐるりと まわって 入れかわる」の
       しるし。
       ★はじめ まるい わ（r9）に したら 48pxで ただの 玉に 見えた。
       たて長に すると「ひとまわりする 道」に 見えた。
       ★矢じるしは わの 上に くっつけず 2px あけた。くっつけたら
       48pxで わと ひとつづきの 「風せん」に 見えた。 */
    topAfter:
      `<ellipse cx="49" cy="46" rx="8" ry="14" fill="none" stroke="${CREAM}" stroke-width="4"/>` +
      `<path d="M42 30H56L49 21Z" fill="${CREAM}"/>`,
    eyes: [[10, 48, 4.6], [20, 48, 4.6]],
    mouth: [15, 61],
    cheek: [[6, 59], [24, 59]],
    sproutAt: [49, 18],
    feet: [15, 49, 83],
    feetY: 92,
    drop: 2,
  },

  /* q05 事実と 意見を 区別する
     － 輪かくは 左右 きっちり 対しょう。
       おなかだけ 左が 玉 3つ・右が 波 1本 */
  iken5moya: {
    color: "#00C2C2",
    soft: "#7FE0E0",
    topBefore: "",
    /* ★輪かくは **1色**の 角丸四角 1つ。左右 ぴったり 対しょう
       （x12〜88・まん中 x50）。
       じじつもや（左が 四角・右が 半円の D字）とも
       へんもや（2色・分かれめ x46 の 非対しょう）とも
       シルエットが ちがう。
       ★顔も **まん中**（目 x39/x61）。じじつもやは 右より、
       へんもやは 左よりなので、3体を ならべると 顔の いちで わかる。 */
    body: `<rect x="12" y="16" width="76" height="70" rx="14" fill="#00C2C2" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★分けるのは おなかの 模様だけ。たての くぎり線も クリームに
       して ある（こい線に したら 48pxで 体が 2つに 割れて 見えて
       「対しょうな 1つの 体」が こわれた）。
       ★左は 玉 3つ（r4.8・12pxおき）。はじめ r3.6・8pxおきに したら
       48pxで ただの たての 点線に 見えて 数えられなかった。
       ★右は 波 1本（上下に ±8）。はじめ ±5に したら 48pxで
       まっすぐな よこ線に 見えた。
       ★くぎり線は 口（y46）より 8px 下から 始める。顔と 混ざらない。 */
    topAfter:
      `<path d="M50 54V84" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="30" cy="60" r="4.8" fill="${CREAM}"/>` +
      `<circle cx="30" cy="70" r="4.8" fill="${CREAM}"/>` +
      `<circle cx="30" cy="80" r="4.8" fill="${CREAM}"/>` +
      `<path d="M57 70Q64 54 71 70 78 86 85 70" fill="none" stroke="${CREAM}" stroke-width="4.5" stroke-linecap="round"/>`,
    eyes: [[39, 34, 5.6], [61, 34, 5.6]],
    mouth: [50, 46],
    cheek: [[22, 44], [78, 44]],
    sproutAt: [50, 16],
    feet: [36, 64],
    feetY: 92,
    drop: 2,
  },

  /* q06 かん字（心と 考え）
     － まんまるの 体の 中に 大きな うずが 1つ */
  kokoro5moya: {
    color: "#9F0421",
    soft: "#CF8190",
    topBefore: "",
    body: `<circle cx="50" cy="52" r="36" fill="#9F0421" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★うずは 半円を 4つ つないだ もの（r4 → r12 → r16 と
       だんだん 大きく なる）。はば 28・たて 32 で、
       体の 下 2/3 を しめる。
       ★うずの 向きは 左 → 右 → 左。はじめ r5/r11/r14 に したら
       まきの あいだが 9pxしか なく、48pxで つぶれて ただの
       「ぬりつぶした 玉」に 見えた。r4/r12/r16 に して
       あいだを 12pxに ひろげたら、まきが 3本 見えた。
       ★うずは **体より あとに** 描く。
       ★ふとさ 5。3に したら 48pxで 消えた。 */
    topAfter: `<path d="M50 68A4 4 0 1 1 50 60A12 12 0 1 1 50 84A16 16 0 1 1 50 52" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`,
    /* ★顔は わざと **小さく 上より**（r4.8・y33）。
       きもち3もや（r41 の まる 1つが 顔だけ・まゆ 2本）と
       ぶつからない ように、まゆは 1本も つけず、
       目も いちばん 小さい ほうに して ある。 */
    eyes: [[40, 33, 4.8], [60, 33, 4.8]],
    mouth: [50, 43],
    cheek: [[32, 41], [68, 41]],
    sproutAt: [50, 16],
    feet: [36, 64],
    feetY: 94,
    drop: 2,
  },

  /* q07 文章ぜんたいを つかむ
     － かどの とがった 正方形の ちょうど 中心に 玉が 1つ。顔は 下 */
  youshimoya: {
    color: "#CC008F",
    soft: "#E57FC7",
    topBefore: "",
    /* ★78×78 の **かどが とがった 正方形**（x11〜89・y7〜85）。
       rx を 0 に して ある。 */
    body: `<rect x="11" y="7" width="78" height="78" fill="#CC008F" stroke="${INK}" stroke-width="3"/>`,
    /* ★玉は 正方形の **ちょうど 中心**（x50・y46＝(7+85)/2）。
       「いちばん 言いたい こと」なので、しるしは これ 1つだけ。
       かどにも へりにも ます目にも 何も 置いて いない
       （ちょっかくもやは かど 4つ、めんせきもやは ます目 4×4）。
       ★r11。はじめ r7に したら 48pxで ただの 点に 見えて
       「ちょうど 中心」が 分からなかった。r11 まで 大きく すると
       体の 1/7 を しめて、まん中に ある ことが はっきり した。 */
    mark: `<circle cx="50" cy="46" r="11" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>`,
    topAfter: "",
    /* ★顔は **下べりより**（目 y70・口 y80）。
       玉の 下べり（y58.5）から 目の 上べり（y64.8）まで 6pxあける。
       はじめ 目を y64 に したら 48pxで 玉と 目が くっついて
       「目が 3つ」に 見えた。 */
    eyes: [[38, 70, 5.2], [62, 70, 5.2]],
    mouth: [50, 80],
    cheek: [[27, 79], [73, 79]],
    sproutAt: [50, 7],
    feet: [32, 68],
    feetY: 91,
  },

  /* q08 人物の かんけいを 読む
     － 大きい まると 小さい まるが、ふとい 橋と ほそい 弧で つながる */
  kankei5moya: {
    color: "#7F0099",
    soft: "#BF7FCC",
    /* ★つなぎは **体より 先に** 描く。あとに 描くと 橋の 輪郭が
       まるの 上に のって「まるの 前に 置いた 棒」に 見えた。
       先に 描くと 橋の はしが まるの 中に かくれて、
       「まるから 出て いる」に 見える。
       ★【目で 見て 直した ところ】はじめ 2つの まるを ほぼ
       おなじ 高さ（y54 と y56）に ならべて、あいだを
       **よこ向きの ふとい 棒**で つないで いた。
       110pxで 見たら **どう見ても 「くるま」**だった
       （まる 2つ＝タイヤ、よこ棒＝車体、下の もやのつぶ＝かげ）。
       もやもやは「分からなさの かたまり」なので、のりものに
       見えては いけない。
       右の まるを **20px 上げて ななめ**に ならべ、ふとい 橋も
       ななめに した。これで 車輪の ならびが こわれた。
       ★ふとい 橋は **ななめの ふとい 線**（こい ふちどり 18＋
       体色 12）。ほそい 弧は ふとさ 5.5。
       48pxでは 8.6px と 2.6px に なるので、ふとさの ちがいが
       はっきり わかる。
       ★弧は まるの あいだ（背景の 紙）を とおるので こい色。
       クリームでは 紙に まけて 消えた。
       ★ふとい 橋は 2本の ストロークを かさねて 作って いる
       （<path> だけ。gradient も filter も つかって いない）。 */
    topBefore:
      `<path d="M32 38Q50 14 70 30" fill="none" stroke="${KAN_LINE}" stroke-width="5.5" stroke-linecap="round"/>` +
      `<path d="M38 56 70 44" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>` +
      `<path d="M38 56 70 44" fill="none" stroke="#7F0099" stroke-width="12" stroke-linecap="round"/>`,
    /* ★まるの 大きさを わざと ちがえた（左 r22・右 r15）。
       じんぶつ4もやは「まったく 同じ 大きさ」で しかも
       たての いちも おなじ なので、ちょうど 逆。
       ★たての いちも 16px ずらして ある（y58 と y42）。
       ★あいだは 15px（x48〜63）。じんぶつ4もやは 10px。 */
    body:
      `<circle cx="26" cy="58" r="22" fill="#7F0099" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="78" cy="42" r="15" fill="#7F0099" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    topAfter: "",
    /* ★顔は **1つ**。左の 大きい まるだけ。
       じんぶつ4もやは 目が 4つ・口が 2つ なので、
       ここが 48pxで いちばん 強い 手がかりに なる。 */
    eyes: [[18, 52, 5], [34, 52, 5]],
    mouth: [26, 65],
    /* ★ほおは ふとい 橋（y45〜63 あたり）より 下に 置いた。
       y63 に したとき、右の ほおが 橋に のって 橋の はしが
       にごって 見えた。 */
    cheek: [[11, 66], [41, 68]],
    sproutAt: [26, 36],
    feet: [16, 38],
    feetY: 86,
    drop: -2,
  },
};

/* ---------- 組み立て（これまでの24ファイルと 同じ） ---------- */

function normalArt(p) {
  return (
    (p.topBefore || "") +
    p.body +
    (p.mark || "") +
    (p.topAfter || "") +
    eyesOpen(p.eyes) +
    (p.mouthNormal || mouthFlat(p.mouth)) +
    puffs(p.soft, p.drop || 0)
  );
}

function friendArt(p) {
  return (
    ground(p.color, p.feet, p.feetY) +
    (p.topBefore || "") +
    p.body +
    (p.mark || "") +
    (p.topAfter || "") +
    sprout(p.sproutAt[0], p.sproutAt[1]) +
    eyesClosed(p.eyes) +
    (p.mouthFriend || mouthSmile(p.mouth)) +
    cheeks(p.cheek) +
    sparkles()
  );
}

/* ============================================================
   5年 こくご q01〜q08 の もやもや 8体
   ============================================================ */
export const MOYA_ART_Q1 = {
  shizen5moya: {
    name: "しぜん5もや",
    unit: "q01",
    note: "かん字（しぜんと 土地）。たいらな そこの 山（ドーム）。中に クリームの 等高線の 輪が 3重、1本ずつ 下べりで 閉じる。しま模様では ない",
    svg: normalArt(PARTS.shizen5moya),
    friendSvg: friendArt(PARTS.shizen5moya),
    color: PARTS.shizen5moya.color,
  },
  wagomoya: {
    name: "わごもや",
    unit: "q02",
    note: "和語・漢語・外来語。体が 3つに 分かれ、左は まるい・まん中は 四角・右は とがる。左に クリームの まる、右に クリームの 三角。顔は まん中の 四角",
    svg: normalArt(PARTS.wagomoya),
    friendSvg: friendArt(PARTS.wagomoya),
    color: PARTS.wagomoya.color,
  },
  jukugo5moya: {
    name: "じゅくご5もや",
    unit: "q03",
    note: "じゅく語の 組み立て。かどの とがった 四角が 2つ（44角と 32角）、すきま 0で ぴったり くっついて 1つに なる。さかいめに クリームの たてぼう",
    svg: normalArt(PARTS.jukugo5moya),
    friendSvg: friendArt(PARTS.jukugo5moya),
    color: PARTS.jukugo5moya.color,
  },
  goujunmoya: {
    name: "ごじゅんもや",
    unit: "q04",
    note: "文の 組み立てと 語じゅん。高さの ちがう ふだ 3まい（56・68・48）が 10pxずつ はなれて 立つ。まん中の ふだに クリームの たて長の わと 上むきの 矢じるし。顔は 左の ふだ",
    svg: normalArt(PARTS.goujunmoya),
    friendSvg: friendArt(PARTS.goujunmoya),
    color: PARTS.goujunmoya.color,
  },
  iken5moya: {
    name: "いけん5もや",
    unit: "q05",
    note: "事実と 意見を 区別する。輪かくは 左右 きっちり 対しょうの 角丸四角 1色。おなかだけ クリームの くぎり線で 分かれ、左は 玉 3つ、右は 波 1本",
    svg: normalArt(PARTS.iken5moya),
    friendSvg: friendArt(PARTS.iken5moya),
    color: PARTS.iken5moya.color,
  },
  kokoro5moya: {
    name: "こころ5もや",
    unit: "q06",
    note: "かん字（心と 考え）。まんまるの 体の 中に クリームの 大きな うずが 1つ（1.5まき）。顔は 小さく 上より、まゆは ない",
    svg: normalArt(PARTS.kokoro5moya),
    friendSvg: friendArt(PARTS.kokoro5moya),
    color: PARTS.kokoro5moya.color,
  },
  youshimoya: {
    name: "ようしもや",
    unit: "q07",
    note: "文章ぜんたいを つかむ。かどの とがった 正方形の ちょうど 中心に クリームの 玉が 1つだけ。顔は 下べりより",
    svg: normalArt(PARTS.youshimoya),
    friendSvg: friendArt(PARTS.youshimoya),
    color: PARTS.youshimoya.color,
  },
  kankei5moya: {
    name: "かんけい5もや",
    unit: "q08",
    note: "人物の かんけいを 読む。大きさの ちがう まるが 2つ（r21と r16）、18px はなれて、ふとい 橋と ほそい 弧の 2本で つながる。顔は 左の 大きい まるだけ",
    svg: normalArt(PARTS.kankei5moya),
    friendSvg: friendArt(PARTS.kankei5moya),
    color: PARTS.kankei5moya.color,
  },
};

export const MOYA_ORDER_Q1 = [
  "shizen5moya",
  "wagomoya",
  "jukugo5moya",
  "goujunmoya",
  "iken5moya",
  "kokoro5moya",
  "youshimoya",
  "kankei5moya",
];

export const MOYA_NAMES_Q1 = Object.fromEntries(
  MOYA_ORDER_Q1.map((id) => [id, MOYA_ART_Q1[id].name]),
);

/* さんすう・こくごの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtQ1(id, mood = "normal", size = 100) {
  const a = MOYA_ART_Q1[id] || MOYA_ART_Q1.shizen5moya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
