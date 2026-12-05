/* ============================================================
   ことばのまち ／ 5年 こくご q09〜q15 の もやもや 7体
   ------------------------------------------------------------
   ・決まりは これまでの moya-art*.js と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     <g> / transform / filter / mask / gradient は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり）。

   ・【色の きめかた】
     既存の moya-art*.js ぜんぶ（177体）の color を CIELab に なおして
     しらべた。既存どうしの「いちばん近い となりとの ΔE」は
       最小 3.2 ／ 中央値 13.7 ／ 最大 24.0
     で、既存の 集合じたいが ΔE25 で ならんで いない。
     なので「ΔE25以上」は 目標に しないで、
     **HSLの 明度 42〜62（5年こくごの まん中の 帯）の 中で、
     既存色からの 最小ΔEが いちばん 大きく なる 7色**を
     総当たり（色あい 2度きざみ × 彩度 4きざみ × 明度 42〜62）で えらんだ。
     さらに 7体どうしが つぶれない ように
       ①明度を 42／46／50／53／56／59／62 と 段ちがいに
       ②色あいを 40度以上 はなす
       ③7体どうしの ΔE を 32以上
     を 条件に 入れて さがした。けっか：

       keigomoya      #C51195  hsl(316,84,42)  Lab L*45  最小ΔE 16.9（ほういもや #F02DC2）
       hataraki5moya  #EBC400  hsl( 50,100,46) Lab L*80  最小ΔE 19.4（だれもや #F7C04A）
       genninmoya     #FF0000  hsl(  0,100,50) Lab L*53  最小ΔE 18.3（つかいわけもや #FF3333）
       kobunmoya      #670FFF  hsl(262,100,53) Lab L*39  最小ΔE 18.7（ひっさん3もや #801CE3）
       tatoemoya      #1F62FF  hsl(222,100,56) Lab L*47  最小ΔE 22.6（だいじもや #8A4FE8）
       zuhyoumoya     #2EFF74  hsl(140,100,59) Lab L*89  最小ΔE 18.7（しょうすうもや #2BEB85）
       hougenmoya     #3DFFFF  hsl(180,100,62) Lab L*92  最小ΔE 19.4（きまり4もや #76EFCF）

     7体どうしの ΔE は いちばん 近い ところでも 44
     （#670FFF ↔ #1F62FF）で、既存の 中央値 13.7 の 3倍 ある。

   ・【しるしの 色】★まん中の 明度なので ここが いちばん 大事。
     クリーム #FFF4E2 は Lab L*97。体との 明度の 差が 40を 切ると
     48pxで 溶けて 消える。そこで 体ごとに 分けた：
       L*45 の #C51195 → クリーム（差 52）
       L*53 の #FF0000 → クリーム（差 44）
       L*39 の #670FFF → クリーム（差 58）
       L*47 の #1F62FF → クリーム（差 50）
       L*80 の #EBC400 → こい 茶 #4A2B00（L*21・差 59）
       L*89 の #2EFF74 → こい 緑 #0A4A1E（L*27・差 62）
       L*92 の #3DFFFF → こい 藍 #0B3A52（L*23・差 69）
     ★あかるい 3体（はたらき5・ずひょう・ほうげん）に クリームの
       しるしを 置いたら、48pxで ぜんぶ 消えた。こい色に して なおした。

   ・【見分けの 柱は かたち】48pxで 目で 見て なおした ところは
     それぞれの 体の コメントに ★で 書いて ある。

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";
const CREAM = "#FFF4E2";

/* ---------- 共通のパーツ（これまでの ファイルと 同じもの） ---------- */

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

/* はたらき5もや だけが つかう こい 茶（体 #EBC400 は Lab L*80 で
   あかるいので、クリームの しるしは 48pxで 消えた）。 */
const GEAR_DARK = "#4A2B00";

/* ほうげんもや だけが つかう こい 藍（体 #3DFFFF は Lab L*92）。 */
const BUBBLE_DARK = "#0B3A52";

/* ずひょうもや だけが つかう こい 緑（体 #2EFF74 は Lab L*89）。 */
const CHART_DARK = "#0A4A1E";

/* ---------- 7体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* q09 けい語
     － 体が 上下 2段。上の 段が ひろくて 高く 持ち上がり、
       下の 段が せまくて ひくい。あいだは 34px すけて いる */
  keigomoya: {
    color: "#C51195",
    soft: "#D98AC2",
    topBefore: "",
    /* ★★ここが いちばん ぶつかる ところ。
       けいたい4もや（4年こくご t12・くすんだ あおねずみ #576794）も
       「上下 2つに はなれた 体」で、上が まるい カプセル（52×41）、
       下が 下の かど 2つが 外へ とがる 台形、あいだは **7px**。
       48pxで ならべて 見くらべて、つぎの 3つで 分けた：
       ①**上下の 大きさが 逆**。こちらは 上が ひろくて 大きい
         （80×30）、下は せまくて ひくい（36×18）。
         けいたい4もやは 上が ちいさい カプセル、下が ひろい 台形。
         48pxの シルエットが「上が 重い」↔「下が 重い」に なる。
       ②**あいだの すきまが 34px**（けいたい4もやは 7px）。
         48pxに すると 16px の 空きで、ぜんぜん べつの 2つに 見える。
         ★はじめ すきまを 18px に したら、48pxで 2段が
         近すぎて けいたい4もやと 同じ「ふたつに 割れた 体」に
         見えた。34px まで ひろげたら はっきり 分かれた。
       ③かたちが どちらも **かどの ある 角丸の 板**。
         まるい カプセルでも、とがった 台形でも ない。
       ★ていねいもや（2年 j14・ななめの 体＋かさねた 手）、
       ていねい2もや（3年 w12・まるい あたまが 左下に ぶら下がる
       ふかい おじぎ）、けいたい3もや（3年 y13・ふとい く形（>）の
       おじぎ）とは、**おじぎを して いない**ところでちがう。
       3体は ぜんぶ ななめ／曲がった 1つづきの 体で、こちらは
       まっすぐな 板が 2まい はなれて 浮いて いる。
       ★しょうすう4けいさんもや（z10・角丸ブロックが たてに 2だん）
       とは、①2だんの 大きさが ぜんぜん ちがう ②あいだを
       つきぬける たて線が ない ところでちがう。 */
    body:
      `<rect x="10" y="6" width="80" height="30" rx="9" fill="#C51195" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="32" y="70" width="36" height="18" rx="7" fill="#C51195" stroke="${INK}" stroke-width="3"/>`,
    /* ★上の 段に クリームの ▲（高める）、下の 段に ▼（へりくだる）。
       向きが 反対の さんかくが 2つ だけ なので、48pxでも
       「上は 上むき・下は 下むき」が わかる。
       ★▲は わざと 右より（x69〜85）。顔（x36〜64）と はなれるし、
       左右 非対しょうに なる。
       ★はじめ ▲▼を はば 10 に したら 48pxで ただの 点に 見えた。
       16 まで 大きく したら さんかくに 見えた。 */
    mark:
      `<path d="M77 11 85 25 69 25Z" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M50 84 42 73 58 73Z" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    topAfter: "",
    eyes: [[41, 19, 5.2], [59, 19, 5.2]],
    mouth: [50, 29],
    cheek: [[26, 28], [74, 28]],
    /* ★上の 段の 上べりは y6。はっぱの めを y6 から 出すと
       100×100の 外で 切れるので、y18（段の 中）から 出して いる
       （しかくもや・しめもやと 同じ やりかた）。 */
    sproutAt: [50, 18],
    /* ★あしは 下の 段（x32〜68）の 外に 出る ように x24 と x76。
       段が せまいので、そろえると あしが 見えなく なった。 */
    feet: [24, 76],
    feetY: 90,
  },

  /* q10 たてと くりかえし
     － おなじ かたちの うすい 影が 体の よこに もう 1つ。
       かどを ななめに 切った たて長の 板 2まい */
  tatoemoya: {
    color: "#1F62FF",
    soft: "#9FB6F2",
    /* ★影は **体より 先に** 描く。あとに 描くと 影の 輪郭が
       体の 上に のって、どちらが 前なのか 分からなく なった。
       ★影は 体と **まったく おなじ かたち・おなじ 大きさ**で、
       右へ 30・上へ 8 ずらして ある（transform は つかえないので
       おなじ path を 座標を 足して 2回 書いて いる）。
       色は うすい あお（soft）なので、48pxでも
       「こい 板の うしろに うすい 板が もう 1まい」に 見える。
       ★ずれを **よこ向き**に した。にけにけもや（3年 x17・
       ほとんど 白い さくら色・よこ長の バー 58×32 が 右22下24 に
       ななめに ずれる）とは、
       ①板が **たて長**（42×62）で、ずれが ほぼ よこ
       ②2まいの **色が ちがう**（こい あお ＋ うすい あお。
         にけにけもやは 2本とも おなじ 色）
       ③明度が 89 → 56 で まっ反対 の 3つでちがう。
       ★せつめい4もや（t05・うすい ベージュ #EFDED2・たて長の 紙が
       2まい よこに ならび、あいだに こい たて線 1本）とは、
       ①2まいが **かさなって いる**（あちらは 16px の すきまが ある）
       ②1まいが うすい 影で、もう 1まいが こい 本体
       ③あいだに たて線が ない ところでちがう。
       ★かどを ななめに 切った ところ（右上）が 2まいで そろうので
       「おなじ かたちが もう 1つ」が 48pxでも わかる。 */
    topBefore: `<path d="M48 12H70L80 22V66Q80 74 72 74H46Q38 74 38 66V22Q38 12 48 12Z" fill="#9FB6F2" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    body: `<path d="M18 20H40L50 30V74Q50 82 42 82H16Q8 82 8 74V30Q8 20 18 20Z" fill="#1F62FF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは クリームの ふとい よこ線 **1本** だけ。
       ★はじめ「＝」の ように 2本（y60・y70）に したら、48pxで
       あいだの すきまが 2.6px しか なく、1本の 太い 帯に 見えた。
       かぞえられないなら 1本の ほうが はっきりする ので 1本に した。
       ほうげんもやの こい しるし（線 1本／玉 1つ）とは
       色（クリーム ↔ こい 藍）も 置きかた（本体の おなか ↔
       ふきだしの 中）も ちがう。 */
    mark: `<path d="M18 64h24" fill="none" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[22, 38, 5], [38, 38, 5]],
    mouth: [30, 50],
    cheek: [[14, 49], [46, 49]],
    sproutAt: [28, 24],
    feet: [20, 42],
    feetY: 88,
  },

  /* q11 かん字（はたらきと もの）
     － 外の へりが 歯車。かどの ある 台形の 歯が 7つ。
       まん中の 下に こい 茶の 軸あな */
  hataraki5moya: {
    color: "#EBC400",
    soft: "#EDDF9B",
    topBefore: "",
    /* ★歯は **かどの ある 台形**（根もとの はば 13.6 → 先の はば
       10.8）。ぜんぶ 直線で、まるい ところが 1つも ない。
       これが がいすうもや（4年 z05・おうど色 #AB760D・小さな まる
       12こで 輪かくが できて いて へりが ぼやける）との
       いちばんの ちがい。48pxに すると あちらは「もこもこ」、
       こちらは「ギザギザ」に 見える。
       ★たすもや（1年・上が デコボコ4つ）とは、
       ①デコボコが 上だけでは なく **ぐるっと 1周**
       ②こぶが まるでは なく とがった 台形 ③＋の あめを
       もって いない ところでちがう。
       ★おさらいもや（よこに ひろい たまご体＋リボン）とは
       まるごと ちがう。
       ★くふうもや（2年 v08・ちいさい まるい 体の 右うえに
       **ちいさな はぐるまが 1つ** くっつく）とは、
       こちらは **体ぜんたいが 歯車** である ところでちがう。
       くふうもやの 歯車は かざり、こちらは 体。
       ★はじめ 歯を 9つに したら、48pxで 歯の あいだが つぶれて
       ただの まるに 見えた。7つに へらして、歯の 高さを 13（根もと
       r28 → 先 r41）まで 高く したら、48pxでも 歯が 数えられる
       くらい はっきり 出た。 */
    body:
      `<path d="M43.2 22.8L44.6 9.4L55.4 9.4L56.8 22.8L67.0 27.8L78.4 20.5L85.1 28.8L75.5 38.4` +
      `L78.0 49.4L90.8 53.8L88.4 64.3L75.0 62.6L67.9 71.5L72.5 84.3L62.8 88.9L55.7 77.4` +
      `L44.3 77.4L37.2 88.9L27.5 84.3L32.1 71.5L25.0 62.6L11.6 64.3L9.2 53.8L22.0 49.4` +
      `L24.5 38.4L14.9 28.8L21.6 20.5L33.0 27.8Z" fill="#EBC400" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★軸あなは **こい 茶**。体が Lab L*80 と あかるいので、
       クリームの あなは 48pxで 完全に 消えた（1回 目で 見て なおした）。
       ★あなは 顔の 下（cy68）。顔の まん中（cy50）に 置いたら
       口と くっついて「口が 2つ」に 見えた。
       ★r を 6 に したら 48pxで 消えたので 9 に した。 */
    mark: `<circle cx="50" cy="68" r="9" fill="${GEAR_DARK}"/>`,
    topAfter: "",
    eyes: [[41, 38, 5.2], [59, 38, 5.2]],
    mouth: [50, 50],
    cheek: [[29, 48], [71, 48]],
    sproutAt: [50, 18],
    feet: [36, 64],
    feetY: 92,
    drop: 2,
  },

  /* q12 原いんと 結果
     － 左の 大きい まる（原いん・顔）から 右の クリームの まる
       （結果）へ、ふとい 矢が 1本。向きが はっきり する */
  genninmoya: {
    color: "#FF0000",
    soft: "#F5A8A8",
    /* ★クリームの まる（結果）を **いちばん 先に** 描き、そのあと
       矢、さいごに 左の まる（原いん）を 描く。
       こうすると 矢じるしの 先が クリームの まるに **ささって
       見える**。じゅんばんを 逆に したら、矢が まるの うしろに
       かくれて「ただの 玉が 2つ」に 見えた。 */
    topBefore: `<circle cx="82" cy="52" r="15" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>`,
    /* ★矢は 1本だけ・まっすぐ よこ。じくの 高さ 16・矢じるしの
       はば 24・たて 38。
       ★しょうすうかけもや（4年 z17・ピンク #FF5C87・よこ長の 体の
       左下から 右うえへ **ななめ**の ふとい 矢）とは、
       ①矢が **まっすぐ よこ**（ななめでは ない）
       ②体が よこ長の 1つの かたまりでは なく **まる 2つ**
       ③矢の 先に クリームの まるが ある の 3つでちがう。
       ★いちもや（1年 u16・だいだい赤 #E1736E・左は まっすぐな かべ
       で 手が 1本、右が とがった 矢じるし）とは、
       ①左が かべでは なく **まるい 玉**
       ②矢じるしの 先に **べつの まるが ある**（いちもやは 体の
         右そのものが とがって いる）ところでちがう。
       ★せつめいもや（2年 w20・ほとんど 白い #CFE8D8・大きさの
       ちがう はこ 3つを 矢じるし 3本で つなぐ）とは、
       ①つなぐ ものが **2つ**（3つでは ない）
       ②はこでは なく まる
       ③矢が **1本**で ずっと 太い
       ④明度が 86 → 50 の 4つでちがう。
       ★くわしくもや（3年 y04・まるい 体から 左うえへ **ほそい** 矢が
       のびて ふだを さす）とは、矢の むきが 右で、太さが ぜんぜん
       ちがう ところでちがう。
       ★さかもや（2年 v07・やじるしが 右うえと 左したに 1つずつ）
       とは、矢が 1本だけで 向きが 1つに きまって いる ところでちがう。
       ★はじめ 矢じるしの たてを 26 に したら、48pxで じくと
       同じ 太さに 見えて 向きが 分からなかった。38 まで 大きく
       したら、48pxでも「右を さして いる」が すぐ わかった。 */
    body:
      `<path d="M30 44H56V33L80 52L56 71V60H30Z" fill="#FF0000" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="26" cy="52" r="24" fill="#FF0000" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは 右の クリームの まる（結果）そのもの。
       体が Lab L*53 なので クリームとの 差は 44 あり、48pxでも
       白い 玉が はっきり 見える（目で 確かめた）。
       おなかには なにも 置かない。矢と まるで もう いっぱい。 */
    mark: "",
    topAfter: "",
    eyes: [[18, 47, 5.2], [34, 47, 5.2]],
    mouth: [26, 60],
    cheek: [[10, 57], [42, 57]],
    sproutAt: [26, 30],
    /* ★体の 下べりは 左の まるの y76。あしを y90 に したら
       なかまの姿で 体から はなれて 浮いた。y84 に 上げた。 */
    feet: [18, 40],
    feetY: 84,
  },

  /* q13 古文に 親しむ
     － 巻いた 紙が たてに 1本。上に 古い 結びめ（ちょう結び）と
       しばった ひもの 帯 */
  kobunmoya: {
    color: "#670FFF",
    soft: "#BBA6F7",
    topBefore: "",
    body: `<rect x="31" y="24" width="38" height="64" rx="11" fill="#670FFF" stroke="${INK}" stroke-width="3"/>`,
    /* ★おなかの クリームの よこ線は **1本** だけ（紙の はし）。
       たんかもや（3年 y15・たんざく・おなかに クリームの よこ線
       3本）と 数で 分かれる。 */
    mark: `<path d="M38 80h24" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`,
    /* ★★こじもや（4年こくご t09・こい あい #2A3892・**たて長の
       糸まきが 2本** よこに ならび、上下の はしが 体より 太い
       楕円に ふくらむ）とは、
       ①まきものが **1本** だけ
       ②上に **結びめ**が ある（こじもやの 上は ふくらんだ 楕円）
       ③はしが ふくらまない（まっすぐな 角丸）の 3つでちがう。
       48pxで ならべると「ふとい はしらが 2本」↔
       「ほそい 1本の 上に ちょう結び」で シルエットが ちがう。
       ★ことわざもや（3年 y10・うすい ライラック #E3CBF6・よこ長の
       まきもの 1本が ななめの Z）、むかしもや（1年 j21・よこに
       ひらいた まきもの）とは、こちらは **たて向き**で、しかも
       上に 結びめが ある ところでちがう。
       ★かんじてんもや（t03）・じてんもや（y03）は **本**で、
       まきものでは ない。
       ★いんようもや（3年 y19・たて長の うすい 紙＋かぎかっこが
       外へ はみ出す）とは、上の 結びめ と 色（うすい 白緑 ↔
       あざやかな すみれ）でちがう。
       ★結びめは **体より あとに** 描く。先に 描くと 体の 輪郭が
       結びめの 上に のって、ひもが 紙の うしろに 沈んだ。
       ★結びめは わざと 左より（中心 x40）。右うえに はっぱの めが
       入る すきまを あけた。左右 非対しょうにも なる。
       ★ひもの 帯（x28〜72）は 体（x31〜69）より 左右へ 3px
       はみ出すので、48pxでも「しばって ある」が シルエットに 出る。
       ★はじめ 結びめを「まる 1つ」に したら、48pxで ただの
       こぶに 見えて ききもや（まるい 耳が 1つ）に 近づいた。
       ちょう結び（はねが 2まい ＋ まん中の 玉）に 変えたら、
       48pxでも よこに ひろがる 結びめに 見えた。 */
    topAfter:
      `<path d="M40 16 26 9V23Z" fill="${CREAM}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
      `<path d="M40 16 54 9V23Z" fill="${CREAM}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
      `<rect x="28" y="28" width="44" height="11" rx="4" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="40" cy="16" r="4.6" fill="${CREAM}" stroke="${INK}" stroke-width="2.4"/>`,
    eyes: [[41, 54, 5], [59, 54, 5]],
    mouth: [50, 66],
    cheek: [[35, 65], [65, 65]],
    sproutAt: [64, 28],
    feet: [34, 66],
    feetY: 92,
    drop: 2,
  },

  /* q14 共通語と 方言
     － おなじ かたちの ふきだしが 3つ。中の 模様だけ ちがう
       （顔／こい線 1本／こい玉 1つ） */
  hougenmoya: {
    color: "#3DFFFF",
    soft: "#BEF5F5",
    topBefore: "",
    /* ★3つは **まったく おなじ 大きさ（34×28）・おなじ かたち・
       おなじ 向きの しっぽ**（左下へ）。おなじ ことを べつの
       言い方で 言う、という 意味。
       ★ならべかたは 上に 2つ・下に 1つ。48pxで
       「ふきだしが 3つ」が 数えられるか 目で 見て 決めた。
       ★はじめ 3つを ななめ 一れつ（右下へ）に ならべたら、
       48pxで 上下の すきまが 1pxに なって 2つ目と 3つ目が
       くっついた。上 2つ（よこの すきま 18）＋下 1つ
       （たての すきま 7）に 変えたら 3つに 分かれた。
       ★たとえもや（q10・おなじ かたちが もう 1つ）との ちがいは
       **かず と しっぽ**：
       ①たとえは **2まい**（本体＋影）で、こちらは **3つ**
       ②たとえは 影が **うすい色**、こちらは 3つとも **おなじ 色**
       ③こちらは ぜんぶに **しっぽ**が ある（ふきだし）。
         たとえの 板には しっぽが ない
       ④中の 模様が 3つとも ちがう（顔／線／玉）。
         たとえの 影の 中は からっぽ
       ⑤色が あざやかな あお ↔ あかるい 水いろ（ΔE118）。
       ★だれもや（1年 j07・山ぶき #F7C04A・ふきだしの かたちの 体が
       **1つ**だけ・目が とても 大きく 口が ぱっくり）とは、
       かずが 3つ である ことと、目が ふつうの 大きさ である
       ところでちがう。
       ★ものがたり4もや（4年 t21・ひらいた **本**の 上に クリームの
       ふきだしが **2つ** 立ち上がる）とは、
       ①本が ない（ふきだし だけが 体）
       ②かずが 3つ ③ふきだしが 体と おなじ 色（クリームでは ない）
       の 3つでちがう。
       ★おはなしもや（j16）・はなしあい4もや（t15・まるが 4つ 輪に
       ならぶ）・つなぎ3もや（y12・くさりの 輪 3つ）とは、
       しっぽの ある ふきだし である ところでちがう。
       輪の 3体は まん中に あなが あいて いる。 */
    body:
      `<path d="M14 8H32Q40 8 40 16V28Q40 36 32 36H27L11 46L16 36H14Q6 36 6 28V16Q6 8 14 8Z" fill="#3DFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M66 8H84Q92 8 92 16V28Q92 36 84 36H79L63 46L68 36H66Q58 36 58 28V16Q58 8 66 8Z" fill="#3DFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M40 52H58Q66 52 66 60V72Q66 80 58 80H53L37 90L42 80H40Q32 80 32 72V60Q32 52 40 52Z" fill="#3DFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは **こい 藍**。体が Lab L*92 なので、クリームでは
       48pxで あとかたも なく 消えた（目で 見て なおした）。
       ★右上の ふきだしは **線 1本**、下の ふきだしは **玉 1つ**。
       はじめ 下を「線 2本」に したら、48pxで 2本の あいだが
       2.4pxしか なくて 1本の 太い 線に 見え、右上と 見分けが
       つかなかった。**まるい 玉 1つ**に 変えたら、48pxでも
       「線」と「玉」で はっきり 分かれた。 */
    mark:
      `<path d="M66 22h18" fill="none" stroke="${BUBBLE_DARK}" stroke-width="5.5" stroke-linecap="round"/>` +
      `<circle cx="49" cy="66" r="7.5" fill="${BUBBLE_DARK}"/>`,
    topAfter: "",
    eyes: [[17, 21, 4.8], [31, 21, 4.8]],
    mouth: [24, 31],
    cheek: [[11, 30], [37, 30]],
    sproutAt: [23, 14],
    /* ★あしは 下の ふきだし（x32〜66）の 外に 出る ように x26 と x76。 */
    feet: [26, 76],
    feetY: 92,
    drop: 2,
  },

  /* q15 図表を つかって 書く
     － 体の 中に ちいさい 表（2×2）と ちいさい グラフ（ぼう3本）が
       よこに ならぶ。両方 ある のが この子だけ */
  zuhyoumoya: {
    color: "#2EFF74",
    soft: "#AFF0C3",
    topBefore: "",
    body: `<rect x="6" y="18" width="88" height="68" rx="13" fill="#2EFF74" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは **こい 緑**。体が Lab L*89 なので クリームでは
       48pxで 消えた（目で 見て なおした）。
       ★左が 表（わく＋たて線 1本＋よこ線 1本＝ます 4つ）、
       右が グラフ（下の 線＋高さの ちがう ぼう 3本）。
       **「表」と「グラフ」が 1つの 体の 中に ならぶ**のは この子だけ。
       ★ひょうもや（2年 v01・青緑 #3E9E8A・ます目の 体から たての
       ぼうが 3本 **上へ はみ出す**）とは、
       ①ぼうが 体の **中**に おさまる（外へ 出ない）
       ②表と グラフが **べつべつに ならぶ**（あちらは 体ぜんたいが
         ます目）
       ③色が 青緑（明度43）→ あかるい 緑（明度59・ΔE なし）でちがう。
       ★しらべもや（1年 u08・高さの ちがう ぼう 3本 **そのものが 体**）
       とは、ぼうが 体の 中の ちいさい しるしである ところでちがう。
       ★ぼうグラフもや（3年 x07・よこむきの ぼうが 右へ 3本 出て
       右べりが ギザギザ）とは、ぼうが **たて**で、体の 外へ
       出ない ところでちがう。
       ★おれせんもや（4年 z08・角丸四角を ギザギザの 線が 1本
       よこぎる）とは、線では なく ぼうと ます目 である ところでちがう。
       ★くくもや（v13）・くくひょうもや（x01）・めんせきもや（z11）・
       ます目の ひょう系とは、**ます目が 体ぜんたいでは なく
       左半分の ちいさい わく**だけ である ところでちがう。
       右半分に ぼうグラフが ならぶので、48pxでも
       「左は こうし・右は ギザギザの ぼう」と 中が 2つに 分かれて
       見える。
       ★ひょう4もや（z20・角丸の ます 3つが L字）とは、
       ます目が わくの 中で つながって いる ところでちがう。
       ★はじめ 表の 線を 2.4、ぼうの はばを 5 に したら、
       48pxで 表は ただの こい 四角に、ぼうは すじに 見えた。
       線を 3.2〜3.6、ぼうを 8 まで 太く したら、48pxでも
       ます目と ぼうが 分かれて 見えた。
       ★ぼうの 高さは 10／18／26 と はっきり 変えた。
       おなじ 高さに したら 48pxで ただの しましまに 見えた。 */
    mark:
      `<rect x="12" y="52" width="36" height="28" rx="2" fill="none" stroke="${CHART_DARK}" stroke-width="3.6"/>` +
      `<path d="M30 52v28M12 66h36" fill="none" stroke="${CHART_DARK}" stroke-width="3.2"/>` +
      `<path d="M54 80h34" fill="none" stroke="${CHART_DARK}" stroke-width="3.4" stroke-linecap="round"/>` +
      `<rect x="56" y="70" width="8" height="10" fill="${CHART_DARK}"/>` +
      `<rect x="68" y="62" width="8" height="18" fill="${CHART_DARK}"/>` +
      `<rect x="80" y="54" width="8" height="26" fill="${CHART_DARK}"/>`,
    topAfter: "",
    eyes: [[41, 32, 5.2], [59, 32, 5.2]],
    mouth: [50, 43],
    cheek: [[24, 42], [76, 42]],
    sproutAt: [50, 18],
    feet: [36, 64],
    feetY: 90,
    drop: 2,
  },
};

/* ---------- 組み立て（これまでの ファイルと 同じ） ---------- */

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
   5年 こくご q09〜q15 の もやもや 7体
   ============================================================ */
export const MOYA_ART_Q2 = {
  keigomoya: {
    name: "けいごもや",
    unit: "q09",
    note: "けい語。体が 上下 2段。上は ひろくて 高く 持ち上がり、下は せまくて ひくい。あいだが 34px すけて いる。上に クリームの ▲、下に ▼",
    svg: normalArt(PARTS.keigomoya),
    friendSvg: friendArt(PARTS.keigomoya),
    color: PARTS.keigomoya.color,
  },
  tatoemoya: {
    name: "たとえもや",
    unit: "q10",
    note: "たとえと くりかえし。かどを ななめに 切った たて長の 板。そのよこに おなじ かたちの うすい 影が もう 1まい（右へ 30・上へ 8）。おなかに クリームの よこ線 1本",
    svg: normalArt(PARTS.tatoemoya),
    friendSvg: friendArt(PARTS.tatoemoya),
    color: PARTS.tatoemoya.color,
  },
  hataraki5moya: {
    name: "はたらき5もや",
    unit: "q11",
    note: "かん字（はたらきと もの）。外の へりが 歯車。かどの ある 台形の 歯が 7つ ぐるっと ならぶ。顔の 下に こい 茶の 軸あなが 1つ",
    svg: normalArt(PARTS.hataraki5moya),
    friendSvg: friendArt(PARTS.hataraki5moya),
    color: PARTS.hataraki5moya.color,
  },
  genninmoya: {
    name: "げんいんもや",
    unit: "q12",
    note: "原いんと 結果。左の 大きい まる（顔）から 右の クリームの まるへ、ふとい 矢が まっすぐ よこに 1本。矢じるしが 右の まるに ささる",
    svg: normalArt(PARTS.genninmoya),
    friendSvg: friendArt(PARTS.genninmoya),
    color: PARTS.genninmoya.color,
  },
  kobunmoya: {
    name: "こぶんもや",
    unit: "q13",
    note: "古文に 親しむ。巻いた 紙が たてに 1本だけ。上に クリームの ちょう結び（古い 結びめ）と しばった ひもの 帯。おなかに よこ線 1本",
    svg: normalArt(PARTS.kobunmoya),
    friendSvg: friendArt(PARTS.kobunmoya),
    color: PARTS.kobunmoya.color,
  },
  hougenmoya: {
    name: "ほうげんもや",
    unit: "q14",
    note: "共通語と 方言。おなじ かたち・おなじ 大きさの ふきだしが 3つ（上に 2つ・下に 1つ）。中の 模様だけ ちがう（顔／こい線 1本／こい玉 1つ）",
    svg: normalArt(PARTS.hougenmoya),
    friendSvg: friendArt(PARTS.hougenmoya),
    color: PARTS.hougenmoya.color,
  },
  zuhyoumoya: {
    name: "ずひょうもや",
    unit: "q15",
    note: "図表を つかって 書く。体の 中に ちいさい 表（ます 4つ）と ちいさい ぼうグラフ（高さの ちがう ぼう 3本）が よこに ならぶ。どちらも 体の 外へ 出ない",
    svg: normalArt(PARTS.zuhyoumoya),
    friendSvg: friendArt(PARTS.zuhyoumoya),
    color: PARTS.zuhyoumoya.color,
  },
};

export const MOYA_ORDER_Q2 = [
  "keigomoya",
  "tatoemoya",
  "hataraki5moya",
  "genninmoya",
  "kobunmoya",
  "hougenmoya",
  "zuhyoumoya",
];

export const MOYA_NAMES_Q2 = Object.fromEntries(
  MOYA_ORDER_Q2.map((id) => [id, MOYA_ART_Q2[id].name]),
);

/* さんすうの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtQ2(id, mood = "normal", size = 100) {
  const a = MOYA_ART_Q2[id] || MOYA_ART_Q2.keigomoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
