/* ============================================================
   かずのまち ／ 2年 さんすう 3学期の もやもや 6体
   ------------------------------------------------------------
   ・決まりは これまでの 8ファイル（moya-art.js／moya-art-jp.js／
     moya-art-m2.js／moya-art-m3.js／moya-art-jp2.js／moya-art-jp3.js／
     moya-art-g2.js／moya-art-g2b.js）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> は つかわない。ぜんぶ 自分で 考えた かたち。
     実在の キャラクターや 有名ゲームの てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【既存61体は こういう形】
       さんすう1学期12 … まんまる(r28)＋ぼんぼり／ひらたい楕円が たてに3つ／
         ふたこぶ／上がデコボコ4つ／右が まるく 欠けた丸＋目1つ／ドーナツ／
         よこ長カプセル(rx15)＋上べりに 目もり4本／高さちがいの ぼう3本が 体／
         かどの まるい さんかく／角丸四角(56×52)＋ベル耳2つ＋おなかに 小さい とけい／
         下が ほそまる コップ＋とって＋波線／よこ広たまご(rx29)＋リボン
       こくご1学期8 … たて長たまご＋はねの尾／ふだ3枚＋ひも／大きい楕円＋
         小さい子分／つぶ3つの三つ葉／丸(r26)＋てんの尾＋かぎかっこ／
         3つの玉が よこに よりそう／ふきだし／かいだん3だん(右上がり・
         1まいの かたまり・顔は 右うえ・水色)
       さんすう2学期5 … 玉3つを ぼうに 通した たて／しずく＋上むき矢＋右上の白玉／
         右へ かたむいた板＋下むき矢／つぶ12こ そのものが 体／右が とがった 矢じるし
       さんすう3学期6 … たて長角丸(44×70)＋中に つぶ12こ(よこ4×たて3)／
         たて2本の はしら＋帯／よこ長の 帯(84×42・rx6)＋たての くぎり線＋
         右に テープ図の ます3つ（＝ずもや）／ちいさい体4つが 手つなぎ／
         ひしがた4まいの いろいた／いちばん 大きい まる(r33)＋輪＋＋−○△＋よこ手2つ
       こくご2学期8 … かどが とがった10かくけい／たて長の ふで／ふねの どう＋ほ／
         四角い はんこ(60×58・rx5・上に つまみ・白い 二重わく)／2だんの もみの木／
         ななめの たまご＋かさねた手／ドーム＋レンズ／ひらいた 本
       こくご3学期6 … まちの スカイライン／まるい体2つが ななめに かさなる／
         よこに 角丸ブロック2つ＋ぼう／てんびん＋ぶら下がる玉2つ／
         よこに ひらいた まきもの／まる(r30)＋もじの しるし
       2年1学期8 … ます目の四角(68×46)＋上へ ぼう3本／たて2だん＋はみ出す よこ線1本／
         まん中が くびれた I がた／たて長の ものさし(28×74・rx4・からし色・
         左べりに はりが 1本・右べりだけに INKの めもり)／よこ長の 楕円(rx40・
         もも色)＋たて くぎり線2本／かど四角の ます＋上の ふち＋まっすぐな 水面／
         よこ長角丸＋左右へ はみ出す やじるし2本／ちいさい まる(r24)＋右うえの はぐるま
       2年2学期8 … まる(r30)が とけいの 文字ばん＋はり2本／しかく＋さんかくの 2色／
         かどの とがった 正方形(58×58)／ちいさい頭＋よこ長おなかに つぶ12こ／
         ます目の ひょう(64×62)＋右べりに ます1つ／よこ長 六かくけい(左右が とがる)／
         こい緑の 大きい 角丸四角(82×68)＋白い ＋／たて3だん＋よこ線2本

   ・【自分は こう変えた（かぶらせない ための めも）】
       meetorumoya  … たてに いちばん 長い体（はば26・y5〜85＝たかさ80）。
                      上と 下の はしが さんかくに とがって いて、ぜんたいが
                      「↕」の かたち（たてむきの 両矢じるし）に なっている。
                      左右 りょうほうの べりに 白い めもりが 4本ずつ。
                      ★ものさしもや（2年1学期・28×74の 角丸・からし色・
                      左べりから はりが 1本 出る・めもりは 右べりだけ・INK色）
                      とは、①上下が とがって いる（角丸では ない）
                      ②めもりが 左右 両がわ・しかも 白い
                      ③色が からし色 → こい あい緑 の 3つで ちがう。
                      ★はしらもや（たて2本の はしら）とは 1本だけ、
                      ふでもや（たて長の ふで）とは 上下 両方が とがる ところで
                      ちがう。48pxでも「たてに 長い とがった ぼう」で わかる。
       teepumoya    … よこ長の 帯が 2本。上の 帯は みじかく（46×24）うすい色、
                      下の 帯は 長く（86×30）本体色。下の 帯の ほうが 右へ
                      ずっと のびて いるので、シルエットが 右下がりの だんだんに
                      なる。顔は 下の 長い 帯の 左に ある。
                      ★ずもや（3学期・よこ長の 帯が 1本だけ・84×42・だいだい色・
                      くぎり線は INK・右に 白い ます3つ）とは、
                      ①帯が 2本（上みじかい・下ながい）で 上下に すきまが ある
                      ②上の 帯だけ うすい色の 2色づかい
                      ③色が だいだい → あかむらさき の 3つで ちがう。
                      ★ブロックもや（よこに 角丸ブロック2つ）は よこ 2つ ならび。
                      こちらは たてに 2だんで、長さが ちがう。
       bunmoya      … まるを おなじ 大きさの 3つに 分けた形。
                      体は 3分の2（まるから 右の 1きれが 欠けた形）で、
                      欠けた 1きれが 右よこに すこし はなれて ういている
                      （その 1きれだけ うすい色）。
                      体の 中に 白い はんけいの 線が 1本（＝3つに 分かれて いる
                      しるし）。
                      ★ドーナツもや（まん中に あな）とは あなが なく、
                      ★かけたもや（右が まるく 欠けた丸＋目1つ）とは
                      欠けかたが「まるく」では なく「さんかくの きれ」で、
                      しかも その きれが 外に 1つ ういて いる ところで ちがう。
                      ★とけいもや系の まる（r28〜r33）とは、輪郭が まるく
                      つながって いない（くさび形に 切れて いる）ので
                      48pxでも シルエットが ちがう。
       hakomoya     … はこの形。正面の 四角（48×44・かどは 四角）に、
                      右うえへ ずれた 上の 面（へいこう四辺形）と 右の 面が
                      ついた 立体の はこ。面ごとに こい・ふつう・うすい の
                      3つの 色あいに して、へんが はっきり 見えるように した。
                      ちょう点 7つに 白い ● が ついて いる。
                      ★ちょっかくもや（かどが とがった 正方形58×58・むらさき・
                      しるしは 白い ちょっかく4つ）とは、右うえへ のびる
                      立体の 面が 2つ ついて いて（シルエットが 左右 非対しょうの
                      六かくけい）、色も 3色・くすんだ 茶 という ところで ちがう。
                      ★きまりもや（よこ長 六かくけい・左右 対しょう・きみどり）
                      とは、六かくけいでも 左右 非対しょうで、まん中に 点線が
                      なく 面の さかいめが あるので ちがう。
       baimoya      … おなじ 形（38×38の 角丸四角）が 3つ、右下へ ずれて
                      かさなって いる。いちばん 手まえ（左うえ）に 顔。
                      3つとも おなじ 大きさ・おなじ 形で、それぞれに 白い つぶが
                      1つ ずつ あるので「おなじものが 3つ分」と わかる。
                      ★じゅんばんもや（こくご1学期・かいだん3だん）は
                      ①右「上」がりで ②1まいの つながった かたまりで
                      ③下べりが まっすぐ ④顔が 右うえ ⑤水色。
                      こちらは ①右「下」がりで ②おなじ四角が 3まい、
                      それぞれ 輪郭が 見える ③下べりが だんだん ④顔が 左うえ
                      ⑤こい あいいろ。むきが はんたいなので 48pxでも 分かれる。
                      ★かさねもや（まるい体2つが ななめに かさなる）とは、
                      まるでは なく 四角で、2つでは なく 3つ。
       shiagemoya   … 2年の まとめ。いちばん 大きい体（88×72）。
                      上べりの まん中に 大きな V の きりこみが あって、
                      そこから はっぱが 出る（この きりこみが ほかの どの子にも
                      ない しるし）。おなかに 2年で 出てきた ものが 3つ
                      まざって いる（白い わくだけの しるし）：
                      左＝めもりの ついた たて長の ものさし、
                      まん中＝はんけいの 線が 入った まる（分数）、
                      右＝くぎり線の 入った よこ長の 帯（テープ図）。
                      ★まとめもや（3学期・いちばん 大きい まる r33・うすい 輪＋
                      ＋−○△＋よこ手2つ）とは、まるでは なく 四角で、
                      上に V の きりこみが あり、しるしが 記号では なく
                      「3つの 小さい 道具の 絵」で、色も ブロンズ。
                      ★まんもや（こい緑の 角丸四角 82×68・白い ＋ の くぎり）
                      とは、①上の V の きりこみ ②くぎり線が なく かわりに
                      小さい しるしが 3つ ③色が こい緑 → ブロンズ金 でちがう。

   ・色は 既存61体と ぶつからない ところを えらんだ（色あいの すきまを
     しらべた うえで）：
       meetorumoya #12757E（h184・こい あい緑。既存は h168と h190で
                   どちらも ずっと あかるい）
       teepumoya   #A32FA0（h302・あざやかな あかむらさき。
                   既存の むらさきは くすんだ もの ばかり）
       bunmoya     #2E9B3E（h127・まっすぐな 緑。h104〜h142は あいていた）
       hakomoya    #6E6257（h27・s13 の くすんだ 茶。こんなに くすんだ
                   こい色は 1つも なかった）
       baimoya     #332EA0（h242・こい あいいろ。h232〜h253は あいていた）
       shiagemoya  #8C7A1F（h52・こい ブロンズ金。h48〜h68は あいていた）

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";

/* ---------- 共通のパーツ（これまでの8ファイルと 同じもの） ---------- */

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

/* ---------- 6体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* v17 長い ものの ながさ（m）
     － たてに いちばん 長い体。上と 下の はしが さんかくに とがって、
       ぜんたいが たてむきの 両矢じるし「↕」。めもりは 左右 両がわ */
  meetorumoya: {
    color: "#12757E",
    soft: "#9ECFD6",
    /* ★とがった はしを topBefore に 置いて 体より 先に 描き、体の 角丸四角で
       つけ根を かくした。あとから 描くと つけ根の 線が 体の 上に のって
       「首の わ」みたいに 見えた。 */
    topBefore:
      `<path d="M50 5 63 19H37z" fill="#12757E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M50 85 63 71H37z" fill="#12757E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    body: `<rect x="37" y="17" width="26" height="56" rx="2" fill="#12757E" stroke="${INK}" stroke-width="3"/>`,
    /* ★ものさしもや（2年1学期）は めもりが 右べりだけ・INK色・はりが 左に 出る。
       かぶらせない ために めもりを 左右 両がわ・白に して、
       長いの／みじかいの を 交ごに した（長いのが 大きい めもり）。
       ★はじめ めもりを y=44から 入れたら 口（y=41）と くっついて
       「は」に 見えたので、いちばん 上の めもりを y=49 まで 下げた。 */
    mark:
      `<path d="M37 49h9M37 61h9M63 49h-9M63 61h-9" fill="none" stroke="#FFF4E2" stroke-width="2.8" stroke-linecap="round"/>` +
      `<path d="M37 55h5M37 67h5M63 55h-5M63 67h-5" fill="none" stroke="#FFF4E2" stroke-width="2.4" stroke-linecap="round"/>`,
    eyes: [[44, 30, 4.8], [56, 30, 4.8]],
    mouth: [50, 41],
    cheek: [[41, 39], [59, 39]],
    /* ★体が ほそいので はっぱを 真上に 置くと とがった はしと かさなる。
       右べりの 上の ほうから 出すように した。 */
    sproutAt: [63, 24],
    feet: [41, 59],
    feetY: 90,
    drop: 2,
  },

  /* v18 図を つかって かんがえよう
     － よこ長の 帯が 2本。上は みじかくて うすい色、下は 長くて 本体色。
       顔は 下の 長い 帯の 左 */
  teepumoya: {
    color: "#A32FA0",
    soft: "#E2A6E0",
    topBefore: "",
    body:
      `<rect x="8" y="18" width="62" height="26" rx="8" fill="#E2A6E0" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="8" y="50" width="86" height="30" rx="9" fill="#A32FA0" stroke="${INK}" stroke-width="3"/>`,
    /* ★ずもや（帯 1本・84×42）と かぶらない ように、
       ①帯を 2本に し ②上の 帯を すこし みじかく（62）して 右はしの いちが
       下の 帯の くぎり線（x=70）と そろうように し
       ③上の 帯だけ うすい色に した。
       ★はじめ 上の 帯を はば46に したら 帽子（ぼうし）を かぶった 頭に
       見えて、「帯が 2本」に ならなかったので はば62まで のばした。
       これで「おなじ むきの 帯が 2本、下の ほうが 長い」に なる。
       ★はじめ 2本の あいだを 3pxに したら 48pxで くっついて 1つの
       ふとい 帯に 見えたので 6pxに ひろげた。 */
    mark:
      `<path d="M39 18v26" fill="none" stroke="#FFF4E2" stroke-width="2.8"/>` +
      `<path d="M70 50v30" fill="none" stroke="#FFF4E2" stroke-width="3"/>` +
      `<rect x="74" y="57" width="16" height="16" rx="2" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="58" cy="65" r="3.4" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>`,
    eyes: [[24, 60, 5], [40, 60, 5]],
    mouth: [32, 71],
    cheek: [[15, 70], [49, 70]],
    sproutAt: [25, 18],
    feet: [30, 58],
    feetY: 88,
  },

  /* v19 分数
     － まるを おなじ 大きさの 3つに 分けた形。体は 3分の2で、
       のこりの 1きれが 右よこに はなれて ういている */
  bunmoya: {
    color: "#2E9B3E",
    soft: "#A4DCAC",
    topBefore: "",
    /* ★まるを 4つに 分けると、のこった 体の 中に 白い はんけいの 線が
       2本 でき、その 1本が かならず 顔の まん中を たてに つきぬけて
       しまった（口を 2つに 切って しまう）。
       3つに 分ける ことに して、切り口を 右の 1きれに すると
       白い 線が 1本（左うえむき）だけに なり、顔の ある 上の へやが
       いちばん ひろく 取れた。分数の はじめは 3分の1なので ちょうど よい。
       ★きれを 右へ ずらす だけでは 切り口と すきまが できなかったので、
       右へ 9・下へ 3 ずらして 両方の 切り口に すきまを 作った。 */
    body: `<path d="M50 46L50 74A28 28 0 1 1 74.2 32Z" fill="#2E9B3E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    topAfter: `<path d="M59 49L83.2 35A28 28 0 0 1 59 77Z" fill="#A4DCAC" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    mark: `<path d="M50 46 25.8 32" fill="none" stroke="#FFF4E2" stroke-width="3.2" stroke-linecap="round"/>`,
    eyes: [[41, 31, 5], [59, 31, 5]],
    mouth: [50, 42],
    cheek: [[32, 33], [66, 33]],
    sproutAt: [50, 18],
    feet: [40, 58],
    feetY: 88,
  },

  /* v20 はこの形
     － 正面の 四角＋右うえへ のびる 上の面と 右の面。面が 3つ 見える
       立体の はこ。ちょう点に 白い ● */
  hakomoya: {
    color: "#6E6257",
    soft: "#C9BDAF",
    /* ★上の面と 右の面を 先に 描いて、正面の 四角を いちばん 上に かぶせた。
       逆に すると 正面の へんが 見えなく なった。
       ★面ごとに うすい（上）・中くらい（右）・こい（正面）の 3つの 色あいに
       した。1色だと 48pxで ただの 六かくけいに 見えて、立体に ならなかった。 */
    topBefore:
      `<path d="M16 40 38 22H86L64 40Z" fill="#C9BDAF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M64 40 86 22V66L64 84Z" fill="#9C8D7E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    body: `<rect x="16" y="40" width="48" height="44" fill="#6E6257" stroke="${INK}" stroke-width="3"/>`,
    /* ★ちょう点の ● は はじめ r3.4 で 置いたら 48pxで 輪郭と くっついて
       へんが ふとく 見えただけ だったので r2.6 に して、
       かわりに 面の 色の ちがいで 立体を 見せる ほうに よせた。 */
    mark:
      `<circle cx="38" cy="22" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>` +
      `<circle cx="86" cy="22" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>` +
      `<circle cx="16" cy="40" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>` +
      `<circle cx="64" cy="40" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>` +
      `<circle cx="86" cy="66" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>` +
      `<circle cx="16" cy="84" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>` +
      `<circle cx="64" cy="84" r="2.6" fill="#FFF4E2" stroke="${INK}" stroke-width="1.8"/>`,
    eyes: [[31, 54, 5], [49, 54, 5]],
    mouth: [40, 66],
    cheek: [[22, 65], [58, 65]],
    sproutAt: [60, 30],
    feet: [28, 50],
    feetY: 92,
    drop: 4,
  },

  /* v21 ばいと 大きい かけ算
     － おなじ 38×38の 角丸四角が 3つ、右下へ ずれて かさなる。
       顔は いちばん 手まえ（左うえ）。それぞれに 白い つぶが 1つ */
  baimoya: {
    color: "#332EA0",
    soft: "#AEAAE4",
    topBefore: "",
    /* ★じゅんばんもや（かいだん3だん）は 右「上」がり。
       こちらは わざと 右「下」がりに して、むきを はんたいに した。
       さらに あちらは 1まいの つながった かたまりだが、こちらは
       おなじ四角 3まいが それぞれ 輪郭を もって かさなって いる
       （＝「おなじものが 3つ分」）。
       ★ずらす はばを 18にしたら 3まいが はなれて「3びき」に 見えたので、
       13に ちぢめて かさなりを 作った。 */
    body:
      `<rect x="36" y="40" width="38" height="38" rx="7" fill="#332EA0" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="23" y="26" width="38" height="38" rx="7" fill="#332EA0" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="10" y="12" width="38" height="38" rx="7" fill="#332EA0" stroke="${INK}" stroke-width="3"/>`,
    /* ★つぶを 手まえの 四角の まん中（口の すぐ下）に 置いたら、
       あごの ほくろのように 見えたので、3つとも おなじ ずらしはばで
       ななめに ならべた。3つが きれいな ななめ一れつに なって
       「おなじものが 3つ分」が はっきり した。 */
    mark:
      `<circle cx="42" cy="44" r="3.6" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="55" cy="58" r="3.6" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="68" cy="72" r="3.6" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>`,
    eyes: [[22, 26, 4.8], [36, 26, 4.8]],
    mouth: [29, 36],
    cheek: [[16, 35], [42, 35]],
    sproutAt: [29, 12],
    feet: [44, 64],
    feetY: 88,
    drop: -2,
  },

  /* v22 2年の まとめ
     － いちばん 大きい体（88×72）。上べりの まん中に 大きな V の きりこみ。
       おなかに 2年の 道具が 3つ（ものさし・分数の まる・テープ図） */
  shiagemoya: {
    color: "#8C7A1F",
    soft: "#DED08C",
    topBefore: "",
    /* ★まとめもや（r33の まる）・まんもや（こい緑の 角丸四角 82×68）と
       どちらにも 近い ので、上べりの まん中に 大きな V の きりこみを
       入れた。この きりこみは ほかの 61体に ひとつも ないので、
       48pxでも「上が へこんで いる いちばん 大きいやつ」で わかる。
       ★きりこみの ふかさを 10に したら 48pxで ほとんど 見えなかったので
       16（y=12→28）まで ふかく した。
       ★おなかの しるしは はじめ ＋ や ○ の 記号に したが、それだと
       まとめもや（＋−○△）と 同じに なるので、2年で ならった 道具
       3つ（ものさし・分数の まる・テープ図）の 白い わくに した。
       ★まん中の まるを「中心から 上へ 線1本」に したら とけいの はりに
       見えて じかんもや（2学期）と かぶったので、
       3つに 分けた Y の 線（ぶんもやと おなじ 分けかた）に 変えた。 */
    body: `<path d="M18 12H38L50 28 62 12H82Q94 12 94 24V72Q94 84 82 84H18Q6 84 6 72V24Q6 12 18 12Z" fill="#8C7A1F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    mark:
      `<rect x="13" y="52" width="13" height="28" rx="2" fill="none" stroke="#FFF4E2" stroke-width="2.6"/>` +
      `<path d="M26 59h-6M26 66h-6M26 73h-6" fill="none" stroke="#FFF4E2" stroke-width="2"/>` +
      `<circle cx="50" cy="66" r="11" fill="none" stroke="#FFF4E2" stroke-width="2.6"/>` +
      `<path d="M50 66V77M50 66 40.5 60.5M50 66 59.5 60.5" fill="none" stroke="#FFF4E2" stroke-width="2.4" stroke-linecap="round"/>` +
      `<rect x="68" y="56" width="22" height="18" rx="2" fill="none" stroke="#FFF4E2" stroke-width="2.6"/>` +
      `<path d="M79 56v18" fill="none" stroke="#FFF4E2" stroke-width="2"/>`,
    eyes: [[38, 33, 5.6], [62, 33, 5.6]],
    mouth: [50, 45],
    cheek: [[21, 44], [79, 44]],
    /* ★はっぱは V の きりこみの 底から 出す。ほかの子は みんな
       まっすぐな 上べりから 出るので、ここも 見分けに なる。 */
    sproutAt: [50, 28],
    feet: [38, 62],
    feetY: 90,
    drop: 2,
  },
};

/* ---------- 組み立て（これまでの8ファイルと 同じ） ---------- */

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
   2年 さんすう 3学期の もやもや 6体
   ============================================================ */
export const MOYA_ART_G2C = {
  meetorumoya: {
    name: "めーとるもや",
    unit: "v17",
    note: "長い ものの ながさ（m）。たてに いちばん 長い体で、上と 下の はしが さんかくに とがる。左右 両べりに 白い めもりが 4本ずつ",
    svg: normalArt(PARTS.meetorumoya),
    friendSvg: friendArt(PARTS.meetorumoya),
    color: PARTS.meetorumoya.color,
  },
  teepumoya: {
    name: "てーぷもや",
    unit: "v18",
    note: "図を つかって かんがえよう。よこ長の 帯が 2本。上は みじかくて うすい色、下は 長くて こい色。下の 帯に くぎり線と 白い ます",
    svg: normalArt(PARTS.teepumoya),
    friendSvg: friendArt(PARTS.teepumoya),
    color: PARTS.teepumoya.color,
  },
  bunmoya: {
    name: "ぶんもや",
    unit: "v19",
    note: "分数。まるを おなじ 大きさの 3つに 分けた形。体は 3分の2で、のこりの 1きれが 右よこに はなれて ういている",
    svg: normalArt(PARTS.bunmoya),
    friendSvg: friendArt(PARTS.bunmoya),
    color: PARTS.bunmoya.color,
  },
  hakomoya: {
    name: "はこもや",
    unit: "v20",
    note: "はこの形。正面の 四角に 上の面と 右の面が ついた 立体の はこ。面が 3つの 色あいに 分かれ、ちょう点に 白い ●",
    svg: normalArt(PARTS.hakomoya),
    friendSvg: friendArt(PARTS.hakomoya),
    color: PARTS.hakomoya.color,
  },
  baimoya: {
    name: "ばいもや",
    unit: "v21",
    note: "ばいと 大きい かけ算。おなじ 四角が 3つ、右下へ ずれて かさなる体。顔は いちばん 手まえの 左うえ",
    svg: normalArt(PARTS.baimoya),
    friendSvg: friendArt(PARTS.baimoya),
    color: PARTS.baimoya.color,
  },
  shiagemoya: {
    name: "しあげもや",
    unit: "v22",
    note: "2年の まとめ。いちばん 大きい体で、上べりの まん中に 大きな V の きりこみ。おなかに ものさし・分数の まる・テープ図が まざって いる",
    svg: normalArt(PARTS.shiagemoya),
    friendSvg: friendArt(PARTS.shiagemoya),
    color: PARTS.shiagemoya.color,
  },
};

export const MOYA_ORDER_G2C = [
  "meetorumoya",
  "teepumoya",
  "bunmoya",
  "hakomoya",
  "baimoya",
  "shiagemoya",
];

export const MOYA_NAMES_G2C = Object.fromEntries(
  MOYA_ORDER_G2C.map((id) => [id, MOYA_ART_G2C[id].name]),
);

/* さんすうの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtG2c(id, mood = "normal", size = 100) {
  const a = MOYA_ART_G2C[id] || MOYA_ART_G2C.meetorumoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
