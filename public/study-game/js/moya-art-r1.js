/* ============================================================
   かずのまち ／ 6年 さんすう 1〜2学期の もやもや 8体（r01〜r08）
   ------------------------------------------------------------
   ・決まりは これまでの 30ファイルと まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform / use は つかわない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり）。

   ・【体の色は 自分で 選んで いない】
     5年の とき、絵係が 何人も 同時に 走って それぞれ「いまある色」を 測り、
     あとから できた ファイルと ぶつかった（3回）。
     今回は **まとめ役が 先に 44色を 計算して 配った**ものを そのまま つかう。
     いまある 221体と 6年の ほかの 36体の ぜんぶに 対して
     いちばん 近い 相手との ΔE が 14.2 いじょうに なるよう 選ばれて いる。
     **1色も 変えて いない。**
       sentaishoumoya #86F25F ／ tentaishoumoya #6EC200 ／
       mojishikimoya  #FF66FF ／ bunseimoya     #0000D6 ／
       bunkakemoya    #FF00FF ／ bunwarimoya    #7F9900 ／
       gyakusuumoya   #710FB3 ／ majirimoya     #7DE888

   ・【だから 見分けは かたちで つける】
     とくに ぶんせい・ぶんかけ・ぶんわり・ぎゃくすう・まじり の 5体は
     ぜんぶ「分数」の 単元。**5体ぜんぶを 分数の かたち（角丸四角に
     クリームの よこ線）に すると 48pxで 見分けが つかない。**
     しかも その かたちは いまある 221体で すでに 8回 つかわれて いる
     （bunsuu5moya／yakutsuumoya／ibunbomoya／kobunmoya／kabunmoya／
       bunsuu4keisanmoya／bunsuumoya(x2)／bunsuukeisanmoya）。
     そこで 5体の シルエットを ぜんぶ 別の 系統に した：
       ぶんせい  … 大きな ×（2本の ななめの ぼうが 交わる）
       ぶんかけ  … 大きさの ちがう 四角 2つが ななめに かさなる
       ぶんわり  … 上を さす 矢（さんかくの あたま＋ほそい じく）
       ぎゃくすう… ▲ と ▼（同じ さんかくを 180どまわした 2つ）
       まじり    … まるい体の ななめ 4すみから 四角の かどが とび出す
     1体も「クリームの よこ線が 1本 通った 角丸四角」に して いない。

   ・【8体の シルエット（48pxで ここで 見分ける）】
       sentaishoumoya … よこに ならぶ 2つの まるい ふくらみ。上の まん中と
                        下の まん中が ふかく V に へこむ（ちょうネクタイ型）。
                        まん中の 帯に 顔。上の へこみと 下の へこみに
                        こい緑の 点線（対しょうの じく）が とび出す。
       tentaishoumoya … 四角から **ななめ 向かいあう 2つの かど**（右上と
                        左下）が 28×28 四角く かけて いる。まん中に
                        こい緑の 点（対しょうの 中心）と 半回転の 矢。
       mojishikimoya  … ⊥（たて長の ふだが よこ長の 台に 立つ）。
                        台に こい色の **x** と **＝**。
       bunseimoya     … 大きな **×**。顔は 左うえの うで。
                        まん中に クリームの 大きな **÷**。
       bunkakemoya    … 56×58 の 四角と 46×42 の 四角が ななめに かさなり、
                        **かさなった ところ（22×22）だけ うすい色**。
                        そこに こい色の ×。
       bunwarimoya    … 上を さす **矢**。あたまが さんかく（よこ84）、
                        じくが ほそい（よこ36）。じくに よこ線 2本
                        （上が 長く 下が みじかい）。
       gyakusuumoya   … 左が **▲**（とがりが 上）、右が **▼**（とがりが 下）。
                        左は「点の 下に 線」、右は「線の 下に 点」で、
                        同じ しるしが 180ど まわって いる。
       majirimoya     … まるい体の ななめ 4すみから、うすい色の
                        四角の かどが 4つ とび出す。
                        おなかに 分数の 線 1本と 小数点の 点 1つ。

   ・【いまある 221体で ぶつかりかけた 相手と、どう 変えたか】
     ★kagimoya（2年こくご・みどり #14C97E・ふとい L が 2つ 点対しょうに
       向かいあう。L は miter の 直角で、2つの あいだに すきまが ある）
       … tentaishoumoya の 第一あん（ななめに ならぶ ブロック 2つ）は
       これと ほぼ 同じに なった。そこで **1つづきの 四角から
       ななめ 向かいあう かどを 2つ くりぬく**形に かえた。
       ちがい：①はなれた 2つでは なく **1つの かたまり**
              ②L字では なく「四角から 2か所 かけた」形
              ③まん中に 対しょうの 中心（点）と 半回転の 矢が ある
              ④色が みどり → きみどり。
     ★kukuhyoumoya（3年・こい むらさき #4E176E・
       `M10 12H90V56H64V84H10Z` ＝ ます目の体の **右下の かどが 1つだけ**
       四角く かけて いる）
       … tentaishoumoya が いちばん にる 相手。
       ちがい：①かけて いる かどが **2つ**（右上と 左下）で、ななめに
                向かいあう。1つでは ない
              ②ます目（たて3本＋よこ1本の 白い こうし）が ない
              ③L字の 見出し帯も ない
              ④まん中に 点と 矢が ある
              ⑤色が こい むらさき（明度26）→ きみどり（明度42）。
     ★goudoumoya（5年・あおむらさき #294AC2・上べりが ななめの くさびが
       2つ、12pxの すきまを あけて 鏡に うつしたように 向かいあう）
       … sentaishoumoya が にかけた 相手（どちらも 左右 対しょう）。
       ちがい：①**はなれて いない**。1つの 体で、まん中の 帯で
                つながって いる
              ②へりが くさび（直線）では なく まるい ふくらみ
              ③上と 下が V に へこむ（goudoumoya は 上べりだけ ななめ）
              ④対しょうの じく（点線）が 体の 外へ とび出す。
     ★kimarimoya（2年・きみどり #8FBF2F・左右 対しょうの 六かくけい
       `M28 26H72L88 54 72 82H28L12 54z`、まん中に 白い たて点線）
       … sentaishoumoya と「左右対しょう＋まん中の 点線」で にかけた。
       ちがい：①六かくけい（上べりと 下べりが まっすぐ）では なく、
                上の まん中と 下の まん中が **ふかく V に へこむ**
              ②点線が 体の 中では なく **体の 外（へこみ）に とび出す**
              ③つぶの ならび（たて2よこ3／たて3よこ2）が ない
              ④色が きみどり #8FBF2F（明度47）→ あかるい きみどり
                #86F25F（明度85）。ならべると「くらい六かく」と
                「あかるい ちょうネクタイ」。
     ★shime4jpmoya（4年こくご・#543F69・たてに 3段。上が いちばん ひろく
       96 → 68 → 40 と かくかく せまく なる）／
       hissan3moya（3年・#801CE3・かくばった 3だん＋いちばん下に
       よこ96 の ひろい だん）
       … sentaishoumoya の 第一あんは「左右 対しょうの 3だんの
       ピラミッド」だった。**この 2体と 同じ 系統**だったので やめて、
       ちょうネクタイ型に かえた。
     ★suichokumoya（4年・だいだい #FA9E00・たて棒と よこ棒が 直角に
       交わる 十字。よこ棒は 下より）
       … bunseimoya（大きな ×）が にかけた 相手。
       ちがい：①うでの むきが **45ど ちがう**（＋ ↔ ×）
              ②suichokumoya は よこ棒が 下よりで 左右 対しょうでは ない
              ③うでの 先が まるい（ストローク 2本かさね）
              ④まん中に ÷ が ある（suichokumoya は 白い 正方形と よこ線2本）
              ⑤色が だいだい → こい あお。
     ★houimoya（2年こくご・#F02DC2・上右下左の 4つの かどが とがり、
       あいだが へこむ 4ほうの 星）
       … bunseimoya と まざりかけた。とがりの むきが 上下左右 ↔ ななめ
       4すみ で ちがい、こちらは **うでが まるい ぼう**で へこみが ない。
     ★tsukaiwakemoya（3年・まっ赤 #FF3333・二また。下の 胴から ふとい
       うでが 左うえと 右うえへ。先に 白い × と ÷）
       … bunseimoya と「× と ÷ を もつ」で にかけた。
       ちがい：①うでが 2本（Y字）では なく **4本（×字）**
              ②記号が うでの 先では なく **まん中に ÷ ひとつだけ**
              ③胴（角丸四角）が ない
              ④色が まっ赤 → こい あお。
     ★warimoya（3年・÷ の かたち。上に まる、まん中に よこ長の 帯、
       下に 同じ まる）
       … bunwarimoya（分数の わり算）が にかけた。
       ちがい：①まる・帯・まる では なく **矢**（さんかくの あたま＋じく）
              ②÷ の 記号を つかって いない（よこ線 2本だけ）
              ③色が ちがう。
     ★meetorumoya（2年・たてに いちばん 長い体で 上と 下の はしが
       さんかくに とがる）
       … bunwarimoya と にかけた。
       ちがい：①とがるのは **上だけ**（下は 角丸の じく）
              ②あたまの さんかくが よこ84 と とても ひろい
                （meetorumoya は ほそい まま とがる）
              ③左右の めもりが ない。
     ★baimoya（2年・こい あいいろ #332EA0・**おなじ 大きさの** 四角が
       3つ 右下へ ずれて かさなる）／
       nikenikemoya（3年・#FFC7CE・**まったく 同じ 大きさの** 角丸バー
       2本が 右へ22 下へ24 ずれて かさなる）
       … bunkakemoya が いちばん にる 相手。
       ちがい：①かずが **2つ**（baimoya は 3つ）
              ②2つの 大きさが **はっきり ちがう**（56×58 と 46×42）。
                baimoya・nikenikemoya は どちらも 同じ 大きさで、
                「同じ ものが ずれて いる」が しるしに なって いる
              ③**かさなった ところだけ うすい色**に なって いて、
                そこに × が 入る（かけ算の 面積）。
                2体には かさなりを 色で 見せる ところが ない。
     ★shousuumoya（3年・大きい はこと 小さい はこが **下べりで そろい**、
       あいだの 下よりに まるい 点）
       … bunkakemoya と にかけた。
       ちがい：①下べりが そろって いない（ななめに かさなる）
              ②2つが **かさなって いる**（shousuumoya は はなれて ならぶ）
              ③かさなりが うすい色。
     ★sankakumoya3（3年・二等辺三角形 1つ）／kakudo5moya（5年・直角三角形）
       … gyakusuumoya が にかけた。
       ちがい：①さんかくが **2つ**で、1つは とがりが 上・もう1つは 下
              ②2つは まん中の 角丸の つなぎで つながって いる
              ③点と 線の しるしが 180ど まわって いる。
     ★itamoya（1年・四角を かどで 立てた ひしがたが さんかくの いろいた
       4まいに わかれる）
       … gyakusuumoya と にかけた。ひしがた 1つ ↔ ▲と▼ の 2つで
       ぜんたいの 形が ちがい、こちらは **4まいでは なく 2つ**。
     ★hanashiai4moya（4年・丸が 4つ 輪の形に はなれて ならび、まん中が
       あな）／yakusuumoya（5年・四角 4つが 2×2 に はなれて ならぶ）
       … majirimoya の 第一あん（2×2 の まる 4つ）は これと かぶった。
       そこで **まる 1つの 体に、四角の かどが 4つ とび出す**形に かえた。
       ちがい：①1つづきの 体（はなれた 4つでは ない）
              ②まん中に あなが ない
              ③とび出すのは まるでは なく **とがった かど**。
     ★takakukeimoya（5年・#FF6BDF・たてむきの 正六角形に 円の わくが
       内せつする）
       … majirimoya と「まると 多角形の 組み合わせ」で にかけた。
       ちがい：①円が **わく（線）では なく 体そのもの**
              ②四角の かどが 円の 外へ **とび出す**（takakukeimoya は
                円が 内がわに おさまって いる）
              ③かどが 6つでは なく 4つ、しかも ななめ。
     ★kanjimoya（1年・四角い はんこの体の **頭に 四角い つまみ**）／
       shigoto4moya（4年・低い よこ長の 体の 上から **とってが 3本**）
       … mojishikimoya（⊥）が にかけた 相手。
       ちがい：①上に 立つのは **1つ**（shigoto4moya は 3つ）
              ②つまみ・とってでは なく、体と 同じ はばの ふとい ふだで、
                1つづきの path で つながって いる（⊥ の シルエット）
              ③台に x と ＝ の しるしが ある。
     ★kata2moya（2年こくご・T字（ト））
       … mojishikimoya と にかけた。T／ト ↔ ⊥ で とがりの むきが
       上下 ぎゃく。こちらは 台が よこ88 と ひろい。
     ★shikakumoya（3年・□を つかった 式。角丸四角に 四角い あな）
       … mojishikimoya と 同じ「式」の 単元どうし。
       ちがい：①あなが ない
              ②シルエットが ⊥（四角 1つでは ない）
              ③しるしが ＋ では なく **x と ＝**。

   ・【しるしの 色は コントラスト比を 計算して 決めた】
     クリーム #FFF4E2 は **あかるい 体では 消える**。じっさいに 計算した：
       #86F25F × クリーム → 1.30（×）  #0A2410 → 11.69（○）
       #7DE888 × クリーム → 1.40（×）  #0A2410 → 10.82（○）
       #6EC200 × クリーム → 2.06（×）  #0A2410 →  7.37（○）
       #FF66FF × クリーム → 2.24（×）  #2E0026 →  7.51（○）
       #FF00FF × クリーム → 2.88（×）  #200019 →  6.23（○）
       #7F9900 × クリーム → 2.99（×）  #231A00 →  5.30（○）
       #0000D6 × クリーム → 9.79（○）
       #710FB3 × クリーム → 7.97（○）
     8体ぜんぶ 4.5いじょうに なって いる。
     （#7F9900 は いちばん むずかしく、こい緑 #0C2E12 では 4.56 しか
       出なかった。こい こげ茶 #231A00 に して 5.30 まで 上げた）

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";
const CREAM = "#FFF4E2";

/* ---------- 共通のパーツ（これまでの30ファイルと 同じもの） ---------- */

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

/* ---------- あかるい 体に つかう こい しるしの色 ---------- */

/* せんたいしょう #86F25F（明度85）・てんたいしょう #6EC200・
   まじり #7DE888（明度82）の 3体で つかう こい緑。
   クリームは この 3体では 1.30／2.06／1.40 しか 出ず、48pxで 消えた。
   #0A2410 なら 11.69／7.37／10.82。 */
const DEEP_GREEN = "#0A2410";

/* もじしきもや #FF66FF（うすい ピンクむらさき）で つかう こい むらさき。
   クリーム 2.24 → 7.51。 */
const DEEP_PLUM = "#2E0026";

/* ぶんかけもや #FF00FF（あざやかな マゼンタ）で つかう いちばん こい むらさき。
   クリーム 2.88 → 6.23。 */
const DEEP_MAG = "#200019";

/* ぶんわりもや #7F9900（オリーブ）で つかう こげ茶。
   クリーム 2.99 → 5.30。こい緑 #0C2E12 では 4.56 しか 出なかった。 */
const DEEP_OLIVE = "#231A00";

/* ぶんかけもやの「かさなった ところ」の うすい色（体より ずっと あかるい）。 */
const KAKE_OVERLAP = "#FFC2FF";

/* まじりもやの「四角の かど」の うすい色。
   はじめ #C6F5CB に したら、体 #7DE888 と 近すぎて 48pxで
   かどが 体に とけた。#DBF8DF まで あかるく して 分けた。 */
const MAJIRI_CORNER = "#DBF8DF";

/* ---------- 8体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* r01 線対しょうな 図形
     － よこに ならぶ 2つの まるい ふくらみ。上の まん中と 下の まん中が
       ふかく V に へこむ。まん中の 帯に 顔。へこみに 対しょうの じく */
  sentaishoumoya: {
    color: "#86F25F",
    soft: "#C6F0B0",
    topBefore: "",
    /* ★左右は x=50 で ぴったり 鏡。おなじ Q の 組を 符号だけ 変えて
       書いて いる（左 x8 ↔ 右 x92、左 x30 ↔ 右 x70）。
       ★上の へこみ（y12→34）と 下の へこみ（y66→86）は 同じ ふかさ 22。
       はじめ ふかさを 12 に したら、48pxで ただの よこ長の 楕円に 見えて
       「左右 2つ」が 数えられなかった。22 まで ふかく すると
       よこはばが y20で 40 → y49で 84 → y80で 40 と なり、
       48pxでも はっきり 2つの ふくらみに 分かれた。
       ★まん中の 帯は y32〜66（たて34）。ここを 24 に したら 顔が
       入らず、44 に したら へこみが 浅く なった。 */
    body:
      `<path d="M50 32Q50 12 30 12Q8 12 8 30Q8 49 8 68Q8 86 30 86Q50 86 50 66` +
      `Q50 86 70 86Q92 86 92 68Q92 49 92 30Q92 12 70 12Q50 12 50 32Z" ` +
      `fill="#86F25F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは 2つ。
       ①左右の ふくらみに **おたがいの 鏡像**の 三角（左は 左むき・
         右は 右むき）。x=50 で おり返すと ぴったり 重なる。
         おなじ むきに したら「対しょう」に ならなかった。
       ②上下の へこみに とび出す **こい緑の たて点線**＝対しょうの じく。
         体の 中に 引くと 顔を たてに 切って しまったので、
         **体の 外（へこみ）だけ**に 置いた。
         へこみは 48pxで 12px ぶん あり、点線は 1.2px なので
         へこみを うめて しまわない。
       ★クリームでは この 体（明度85）で 1.30 しか 出ず 消えたので
       ぜんぶ こい緑。 */
    mark:
      `<path d="M50 2V30M50 68V90" fill="none" stroke="${DEEP_GREEN}" stroke-width="2.8" stroke-dasharray="5 4"/>` +
      `<path d="M32 38 18 49 32 60Z" fill="${DEEP_GREEN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<path d="M68 38 82 49 68 60Z" fill="${DEEP_GREEN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
    topAfter: "",
    eyes: [[41, 43, 5.2], [59, 43, 5.2]],
    mouth: [50, 55],
    cheek: [[26, 66], [74, 66]],
    sproutAt: [50, 30],
    feet: [26, 74],
    feetY: 90,
    drop: 2,
  },

  /* r02 点対しょうな 図形
     － 四角から ななめ 向かいあう 2つの かどが 四角く かけて いる。
       まん中に 対しょうの 中心（点）と 半回転の 矢 */
  tentaishoumoya: {
    color: "#6EC200",
    soft: "#B2DE86",
    topBefore: "",
    /* ★x10〜90・y10〜86 の 四角から、**右上（x62〜90・y10〜38）**と
       **左下（x10〜38・y58〜86）**の 28×28 を 四角く 取って ある。
       まん中（50,48）を 中心に 180ど まわすと ぴったり 重なる
       （16,10→84,86／90,44→10,52／62,38→38,58 で 確かめた）。
       ★かけて いる ところを 20×20 に したら、48pxで ただの
       「かどが まるい 四角」に 見えた。28×28（48pxで 13px）まで
       大きく すると 背景が はっきり 入り、シルエットが
       「ななめに ずれた かたまり」に なった。
       ★外がわの かど 4つは Q で まるめ、**かけた ところの 内がわの
       かどは とがらせた**。まるめると「ただ へこんで いる」に 見えて
       「四角く かけて いる」が 出なかった。 */
    body:
      `<path d="M16 10H62V38H84Q90 38 90 44V80Q90 86 84 86H38V58H16` +
      `Q10 58 10 52V16Q10 10 16 10Z" fill="#6EC200" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★はじめ まん中に「半回転の 弧＋矢じり」を 描いた。104pxでは
       読めたが、**48pxに 焼いたら ただの こい しみに なった**
       （弧 4px は 48pxで 1.9px、矢じりは 4px しか ない）。
       そこで 弧を やめ、**ひらいた かぎ（＞ と ＜）を 2つ**に した。
       左うえの ＞ と 右したの ＜ は まん中（50,48）で 180ど まわすと
       ぴったり 重なる（15,44→85,52／25,50→75,46／15,56→85,40）。
       2つが 同じ むきでは なく「まわって いる」ので、
       せんたいしょうもや（左右の 鏡像＝◀ と ▶）とは 別に 見える。
       ★さいしょ ＞ を y42〜54 に 置いたら、**口（y41）と つながって
       1本の 長い よこ線に 見えた**（48pxで 口の 左はしと ＞ の 上の
       はしが 4pxしか はなれて いなかった）。
       顔を 上（目 y24・口 y36）へ 上げ、＞ を y44〜56 へ 下げて、
       ななめに 12 はなした。
       ★まん中の 点は 対しょうの 中心。r5 では 48pxで 2.4px しか
       なかったので r6 に した。
       ★クリームでは 2.06 しか 出ないので こい緑。 */
    mark:
      `<path d="M15 44 25 50 15 56" fill="none" stroke="${DEEP_GREEN}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M85 52 75 46 85 40" fill="none" stroke="${DEEP_GREEN}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="50" cy="48" r="6" fill="${DEEP_GREEN}" stroke="${INK}" stroke-width="2.2"/>`,
    topAfter: "",
    eyes: [[30, 24, 5.2], [48, 24, 5.2]],
    mouth: [39, 36],
    cheek: [[21, 35], [57, 35]],
    /* ★はっぱの めを y10（上べり）から 出したら、葉の 先が y−4.8 まで
       出て 100×100の 外で 切れた。y20 から 出すと y1.8 で おさまる。 */
    sproutAt: [20, 20],
    /* ★下べりは x38〜84 しか ない（左下が かけて いる）。
       あしを [30,70] に したら 左の あしが 背景に ういた。
       [48,74] に して 体の 下に 入れた。 */
    feet: [48, 74],
    feetY: 90,
    drop: 2,
  },

  /* r03 文字と 式
     － ⊥。たて長の ふだが よこ長の 台に 立つ。台に こい色の x と ＝ */
  mojishikimoya: {
    color: "#FF66FF",
    soft: "#F2BCF2",
    topBefore: "",
    /* ★ふだ（x30〜70・y8〜56）と 台（x6〜94・y56〜86）を
       **1つの path**で つないで いる。2つの rect を かさねたら
       つなぎ目の 輪郭が 体の 中に のこって「2ひき」に 見えた。
       ★台の はばは 88。ふだの 40 の 2ばい いじょうに する と
       48pxで ⊥ に 見える。64 に したら ただの「太い T」に 見えた。 */
    body:
      `<path d="M40 8H60Q70 8 70 18V56H84Q94 56 94 66V78Q94 86 84 86H16` +
      `Q6 86 6 78V66Q6 56 16 56H30V18Q30 8 40 8Z" ` +
      `fill="#FF66FF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは 台に「x ＝」。文字と 式の 単元なので、
       ○や＋では なく **アルファベットの x** そのものを 置いた。
       ★x は 2本の ななめ線（18×16）。はじめ 12×12 に したら
       48pxで ただの 点に 見えた。
       ★＝ は 2本の よこ線。あいだを 6 に したら 48pxで くっついて
       1本に 見えたので 10 に ひろげた。
       ★クリームでは 2.24 しか 出ないので こい むらさき。 */
    mark:
      `<path d="M16 64 34 80M34 64 16 80" fill="none" stroke="${DEEP_PLUM}" stroke-width="5.5" stroke-linecap="round"/>` +
      `<path d="M56 66H84M56 76H84" fill="none" stroke="${DEEP_PLUM}" stroke-width="5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[41, 26, 5.2], [59, 26, 5.2]],
    mouth: [50, 38],
    cheek: [[36, 47], [64, 47]],
    sproutAt: [50, 18],
    feet: [28, 72],
    feetY: 90,
    drop: 2,
  },

  /* r04 分数 × 整数・分数 ÷ 整数
     － 大きな ×。顔は 左うえの うで。まん中に クリームの 大きな ÷ */
  bunseimoya: {
    color: "#0000D6",
    soft: "#8F8FD4",
    /* ★うでは つかいわけもや（3年）と 同じ やりかたで、
       **1本の 線を 2回 ストロークして** 作って いる
       （すみ色 36 の 上に 本体色 30）。先は まるい。
       ★× の むきに したのは、十字（＋）だと すいちょくもや（4年）と
       かぶるから。45ど かたむける だけで 48pxでも はっきり 別に なる。
       ★はじめ はしを (16,16)-(84,84) に したら、まるい 先（すみ色の
       半径18）が **100×100の 外に 出て 4すみが 切れた**。
       (26,22)-(74,68) に ちぢめて、よこ 8〜92・たて 4〜86 に おさめた。
       ★たてを よこより みじかく して いるのは、下の まるい 先が
       もやのつぶ（y87〜94）に かぶるのを よけるため。 */
    topBefore: `<path d="M26 22 74 68M74 22 26 68" fill="none" stroke="${INK}" stroke-width="36" stroke-linecap="round"/>`,
    body: `<path d="M26 22 74 68M74 22 26 68" fill="none" stroke="#0000D6" stroke-width="30" stroke-linecap="round"/>`,
    /* ★はじめ 顔を 左うえの うでに、÷ を まん中に 置いた。
       48pxに 焼いたら **目が うでの へりに かかって 消えかけた**
       （ななめの うでは 目の 高さで 42しか なく、しかも ななめに
       きれる）。顔を **まん中（いちばん ひろい ところ）**に 動かし、
       ÷ を 左したの うでへ うつした。これで 両方 はっきり 見える。
       ★÷ は 左した の うでの 上に たてに ならべる（玉・線・玉）。
       口（50,52）から よこに 18 はなして あるので、x3の
       しょうすうけいさんもやで 起きた「目が 3つに 見える」に
       ならない。 */
    mark:
      `<circle cx="32" cy="52" r="4.2" fill="${CREAM}"/>` +
      `<path d="M22 62H42" fill="none" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="32" cy="72" r="4.2" fill="${CREAM}"/>`,
    topAfter: "",
    eyes: [[41, 40, 5.4], [59, 40, 5.4]],
    mouth: [50, 52],
    cheek: [[35, 47], [65, 47]],
    /* ★はっぱの めは 2本の うでの あいだの V（上の すきま）から
       出る。x=50 での 体の てっぺんは y24.2 なので y26 から。 */
    sproutAt: [50, 26],
    feet: [26, 74],
    feetY: 90,
    drop: 2,
  },

  /* r05 分数の かけ算
     － 大きさの ちがう 四角 2つが ななめに かさなり、かさなった
       ところだけ うすい色。そこに こい色の × */
  bunkakemoya: {
    color: "#FF00FF",
    soft: "#EBA3E9",
    topBefore: "",
    /* ★2つの 四角を **わざと ちがう 大きさ**に した（56×58 と 46×42）。
       ばいもや（同じ 四角 3つ）・にけにけもや（同じ バー 2本）は
       「同じ ものが ずれて いる」が しるしなので、こちらは
       「ちがう 大きさの 2つ」で 分ける。
       ★かさなりは x42〜64・y44〜66 の 22×22。
       はじめ 14×14 に したら 48pxで 7px しか なく、うすい色の
       パッチが 見えなかった。22×22（48pxで 10.5px）で 読めた。
       ★小さい ほうを **あとに** 描く。先に 描くと 大きい 四角の
       輪郭が 上に のって「手まえ・おく」が 分からなかった。 */
    body:
      `<rect x="8" y="8" width="56" height="58" rx="10" fill="#FF00FF" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="42" y="44" width="46" height="42" rx="10" fill="#FF00FF" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★かさなった ところだけ うすい色＝「分子×分子・分母×分母 で
       できる ところ（面積）」。そこに × を 1つ。
       ★2つの 四角には それぞれ こい色の よこ線 1本（分数の 線）。
       長さを 18 と 16 に して、どちらも 1本だけに した。
       2本ずつ 入れたら ぶんすうけいさんもや（3年・よこ線 2本）と
       まざった。
       ★クリームでは 2.88 しか 出ないので こい むらさき。 */
    topAfter:
      `<rect x="42" y="44" width="22" height="22" rx="4" fill="${KAKE_OVERLAP}" stroke="${INK}" stroke-width="2.6"/>` +
      `<path d="M47 49 59 61M59 49 47 61" fill="none" stroke="${DEEP_MAG}" stroke-width="4.4" stroke-linecap="round"/>` +
      `<path d="M12 58H28" fill="none" stroke="${DEEP_MAG}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M68 74H84" fill="none" stroke="${DEEP_MAG}" stroke-width="5" stroke-linecap="round"/>`,
    eyes: [[26, 28, 5.4], [44, 28, 5.4]],
    mouth: [35, 41],
    cheek: [[16, 40], [54, 40]],
    /* ★はっぱの めを y8（上べり）から 出したら、葉の 先が y−6.8 まで
       出て 切れた。y20 から 出すと y1.8 で おさまる。 */
    sproutAt: [34, 20],
    /* ★はじめ 左の よこ線を y54 に 置いたら、48pxで 口（y41）の すぐ下に
       見えて「口が 2つ」に なった。y58・x12〜28 まで 左下へ ずらした。
       ★あしは はじめ [30,70] に した。大きい 四角の 下べりは y66 しか
       なく、左の あしが 24px も はなれて **ういて** 見えた。
       下まで とどいて いるのは 小さい 四角（x42〜88・y44〜86）だけ
       なので、あしを [52,78] に 入れた。 */
    feet: [52, 78],
    feetY: 90,
    drop: 2,
  },

  /* r06 分数の わり算
     － 上を さす 矢。あたまが さんかく（よこ84）、じくが ほそい（よこ36）。
       じくに よこ線 2本（上が 長く 下が みじかい） */
  bunwarimoya: {
    color: "#7F9900",
    soft: "#C4CE92",
    topBefore: "",
    /* ★「分数で わると 答えが 大きく なる」ので **上むきの 矢**。
       わりもや（3年・÷ の かたち＝まる・帯・まる）とは シルエットが
       まるごと ちがう。
       ★あたまの さんかくは よこ84（x8〜92）。はじめ よこ56 に したら
       48pxで めーとるもや（上下が とがる ほそ長い体）と 同じに 見えた。
       84 まで ひろげると「矢じるし」に なった。
       ★じくは よこ36（x32〜68）。あたまの 84 の 半分より ほそく すると
       48pxでも 段が はっきり 出る。 */
    body:
      `<path d="M50 6 92 44H68V82Q68 86 64 86H36Q32 86 32 82V44H8Z" ` +
      `fill="#7F9900" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★じくの よこ線は 2本。上が 長く（24）下が みじかい（12）。
       「大きい 分数 ÷ 小さい 分数」の かたち。
       ★ぶんすうけいさんもや（3年）の よこ線 2本は **体の 外へ 16ずつ
       はみ出して** いて、長さも 同じ。こちらは どちらも じくの 中で、
       長さが はっきり ちがう。
       ★クリームでは 2.99 しか 出ないので こげ茶。 */
    mark: `<path d="M38 58H62M44 74H56" fill="none" stroke="${DEEP_OLIVE}" stroke-width="5.5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[41, 26, 5.2], [59, 26, 5.2]],
    mouth: [50, 37],
    cheek: [[29, 36], [71, 36]],
    /* ★はっぱの めは あたまの てっぺん（y6）から 出すと 100×100の
       外に はみ出して 切れる。右の かたから 出す。
       x76 では きらきら（87,26）と 葉が かさなって ごちゃついたので
       x66 まで 内がわへ 寄せた。 */
    sproutAt: [66, 42],
    feet: [40, 60],
    feetY: 90,
    drop: 2,
  },

  /* r07 逆数と 計算の きまり
     － 左が ▲（とがりが 上）、右が ▼（とがりが 下）。
       左は「点の 下に 線」、右は「線の 下に 点」 */
  gyakusuumoya: {
    color: "#710FB3",
    soft: "#B392CE",
    /* ★2つの さんかくは まん中（50,46）を 中心に 180ど まわした
       おなじ もの（28,8→72,84／4,84→96,8／52,84→48,8 で 確かめた）。
       ★つなぎの 角丸は **先に** 描く。あとに 描くと つなぎの 輪郭が
       さんかくの 上に のって「3つの かたまり」に 見えた。
       けたもや（1年）と 同じ やりかた。
       ★はじめ つなぎを x38〜62 に した。2つの さんかくは まん中の
       高さで ほそいので、**かさなりが 片がわ 2px しか なく、
       48pxで 3つの かたまりに 見えた**。
       x24〜76 まで ひろげると、かさなりが 片がわ 14px に なって
       1つづきの 体に 見えた（たてを y42〜54 に して、
       この 帯じたいも 180ど まわして 同じ に なるように して ある）。 */
    topBefore: `<rect x="24" y="42" width="52" height="12" rx="6" fill="#710FB3" stroke="${INK}" stroke-width="2.5"/>`,
    /* ★▲ と ▼ を **左右に ならべた**。たてに ならべたら
       しょうすう4けいさんもや（角丸 2だん）と 同じ ならびに なった。
       ★さんかくを 1つに したら さんかくもや3（3年）と 同じに なるので
       かならず 2つ。1つは とがりが 上、もう1つは 下。 */
    body:
      `<path d="M28 8 52 84H4Z" fill="#710FB3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M72 84 48 8H96Z" fill="#710FB3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★ここが 逆数の しるし。
       左の ▲ … 上に **点**、下に **線**（3分の1 の かたち）
       右の ▼ … 上に **線**、下に **点**（ひっくり返した 分数）
       この 2組は まん中（50,46）で 180ど まわすと ぴったり 重なる
       （28,24→72,68／20,36→80,56／36,36→64,56）。
       ★おなじ しるしを 2つ 置いたら ただの かざりに 見えた。
       上下を 入れかえる ことが「逆数」なので、そこだけで 分ける。
       ★線を y46（まん中）に 置いたら、つなぎの 帯と かさなって
       ただの ベルトに 見えた。帯（y42〜54）の 外へ、
       左は y36・右は y56 に ずらした。 */
    mark:
      `<circle cx="28" cy="24" r="3.8" fill="${CREAM}"/>` +
      `<path d="M20 36H36" fill="none" stroke="${CREAM}" stroke-width="4.6" stroke-linecap="round"/>` +
      `<path d="M64 56H80" fill="none" stroke="${CREAM}" stroke-width="4.6" stroke-linecap="round"/>` +
      `<circle cx="72" cy="68" r="3.8" fill="${CREAM}"/>`,
    topAfter: "",
    /* ★顔は 左の ▲ の **下の ひろい ところ**。
       はじめ 目を y58 に したら、上の しるしの 線（y46）が
       まゆげに 見えて「よこ線が 3本」に なった。
       y64 まで 下げると しるしと 18 はなれて 顔に 見えた。 */
    eyes: [[20, 64, 5], [36, 64, 5]],
    mouth: [28, 75],
    cheek: [[14, 74], [42, 74]],
    sproutAt: [28, 22],
    feet: [28, 72],
    feetY: 88,
    drop: 2,
  },

  /* r08 分数と 小数の まじった 計算
     － まるい体の ななめ 4すみから、うすい色の 四角の かどが とび出す。
       おなかに 分数の 線 1本と 小数点の 点 1つ */
  majirimoya: {
    color: "#7DE888",
    soft: "#C2E8C6",
    /* ★四角（60×60・かどは とがったまま）を **先に** 描いて、
       その上に まる（r36）を 重ねる。
       ・四角の かどは まん中から 42.4 はなれて いて、まるの 36 より
         外。だから **ななめ 4すみが とび出す**。
       ・まるは 36、四角の へりまでは 30。だから **4つの へりの まん中は
         まるが ふくらんで 外へ 出る**。
       つまり「とがった かど 4つ」と「ふくらんだ へり 4つ」が
       かわりばんこに ならぶ。まる（小数の 点）と 四角（分数の ます）が
       まざった体。
       ★はじめ 四角 56×56・まる r32 に した。まるが 四角の へりより
       **内がわ**だったので、48pxで **ただの「四角い わくの 中の まる」**に
       見えた（四角の へりが 1辺あたり 25px も 見えて いた）。
       たかくけいもや（5年・六かくけいに 円が 内せつ）と 同じ 見え方。
       まるを r36 に して へりから ふくらませると、見える 四角の へりは
       1か所 10px に へり、4すみの ツノと 4つの ふくらみが
       かわりばんこの かたちに なった。
       ★四角を あとに 描いたら、四角の 輪郭が まるの 上に のって
       また「わくの 中の まる」に もどる。かならず 先に 描く。
       ★かどだけ うすい色に して、まると 色を 分けた。
       おなじ 色だと「まざって いる」が 見えなかった。 */
    topBefore: `<rect x="20" y="18" width="60" height="60" fill="${MAJIRI_CORNER}" stroke="${INK}" stroke-width="3"/>`,
    body: `<circle cx="50" cy="48" r="36" fill="#7DE888" stroke="${INK}" stroke-width="3"/>`,
    /* ★おなかの しるしは **わざと 2しゅるい**。
       左が 分数の 線（よこ線 1本）、右が 小数点（まるい 点 1つ）。
       おなじ しるしを 2つ 並べたら「まじり」に 見えなかった。
       ★クリームでは 1.40 しか 出ず、48pxで きれいに 消えたので こい緑。 */
    mark:
      `<path d="M24 64H42" fill="none" stroke="${DEEP_GREEN}" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="64" cy="64" r="5" fill="${DEEP_GREEN}"/>`,
    topAfter: "",
    eyes: [[41, 38, 5.4], [59, 38, 5.4]],
    mouth: [50, 50],
    cheek: [[28, 48], [72, 48]],
    sproutAt: [50, 22],
    feet: [36, 64],
    feetY: 90,
    drop: 3,
  },
};

/* ---------- 組み立て（これまでの30ファイルと 同じ） ---------- */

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
   6年 さんすう 1〜2学期の もやもや 8体
   ============================================================ */
export const MOYA_ART_R1 = {
  sentaishoumoya: {
    name: "せんたいしょうもや",
    unit: "r01",
    note: "線対しょうな 図形。よこに ならぶ 2つの まるい ふくらみ。上の まん中と 下の まん中が ふかく V に へこむ（ちょうネクタイ型）。へこみに こい緑の たて点線（対しょうの じく）が とび出し、左右の ふくらみに おたがいの 鏡像の 三角が 1つずつ",
    svg: normalArt(PARTS.sentaishoumoya),
    friendSvg: friendArt(PARTS.sentaishoumoya),
    color: PARTS.sentaishoumoya.color,
  },
  tentaishoumoya: {
    name: "てんたいしょうもや",
    unit: "r02",
    note: "点対しょうな 図形。四角から ななめ 向かいあう 2つの かど（右上と 左下）が 28×28 四角く かけて いる。まん中に こい緑の 点（対しょうの 中心）と 半回転の 矢",
    svg: normalArt(PARTS.tentaishoumoya),
    friendSvg: friendArt(PARTS.tentaishoumoya),
    color: PARTS.tentaishoumoya.color,
  },
  mojishikimoya: {
    name: "もじしきもや",
    unit: "r03",
    note: "文字と 式。⊥ の かたち。たて長の ふだ（よこ40）が よこ長の 台（よこ88）に 立つ 1つづきの体。台に こい むらさきの x と ＝",
    svg: normalArt(PARTS.mojishikimoya),
    friendSvg: friendArt(PARTS.mojishikimoya),
    color: PARTS.mojishikimoya.color,
  },
  bunseimoya: {
    name: "ぶんせいもや",
    unit: "r04",
    note: "分数 × 整数・分数 ÷ 整数。体が 大きな × （ふとい ななめの ぼう 2本が 交わる）。顔は 左うえの うで。まん中に クリームの 大きな ÷",
    svg: normalArt(PARTS.bunseimoya),
    friendSvg: friendArt(PARTS.bunseimoya),
    color: PARTS.bunseimoya.color,
  },
  bunkakemoya: {
    name: "ぶんかけもや",
    unit: "r05",
    note: "分数の かけ算。大きさの ちがう 四角 2つ（56×58 と 46×42）が ななめに かさなり、かさなった ところ（22×22）だけ うすい色。そこに こい むらさきの ×。2つの 四角には よこ線 1本ずつ",
    svg: normalArt(PARTS.bunkakemoya),
    friendSvg: friendArt(PARTS.bunkakemoya),
    color: PARTS.bunkakemoya.color,
  },
  bunwarimoya: {
    name: "ぶんわりもや",
    unit: "r06",
    note: "分数の わり算。上を さす 矢。あたまが ひろい さんかく（よこ84）、じくが ほそい（よこ36）。じくに こげ茶の よこ線 2本（上が 長く 下が みじかい）",
    svg: normalArt(PARTS.bunwarimoya),
    friendSvg: friendArt(PARTS.bunwarimoya),
    color: PARTS.bunwarimoya.color,
  },
  gyakusuumoya: {
    name: "ぎゃくすうもや",
    unit: "r07",
    note: "逆数と 計算の きまり。左が ▲（とがりが 上）、右が ▼（とがりが 下）で、同じ さんかくを 180ど まわした 2つ。左は 点の 下に 線、右は 線の 下に 点（ひっくり返した 分数）",
    svg: normalArt(PARTS.gyakusuumoya),
    friendSvg: friendArt(PARTS.gyakusuumoya),
    color: PARTS.gyakusuumoya.color,
  },
  majirimoya: {
    name: "まじりもや",
    unit: "r08",
    note: "分数と 小数の まじった 計算。まるい体（r32）の ななめ 4すみから、うすい色の 四角（56×56）の かどが とび出す。おなかに 分数の 線 1本と 小数点の 点 1つ",
    svg: normalArt(PARTS.majirimoya),
    friendSvg: friendArt(PARTS.majirimoya),
    color: PARTS.majirimoya.color,
  },
};

export const MOYA_ORDER_R1 = [
  "sentaishoumoya",
  "tentaishoumoya",
  "mojishikimoya",
  "bunseimoya",
  "bunkakemoya",
  "bunwarimoya",
  "gyakusuumoya",
  "majirimoya",
];

export const MOYA_NAMES_R1 = Object.fromEntries(
  MOYA_ORDER_R1.map((id) => [id, MOYA_ART_R1[id].name]),
);

/* さんすうの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtR1(id, mood = "normal", size = 100) {
  const a = MOYA_ART_R1[id] || MOYA_ART_R1.sentaishoumoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
