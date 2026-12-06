/* ============================================================
   ことばのまち ／ 6年 こくご 1学期の もやもや 8体（s01〜s08）
   ------------------------------------------------------------
   ・決まりは これまでの 30ファイル（moya-art.js ほか）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform / use は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【色は えらんで いない】
     44色は まとめ役が 先に 計算して 配った ものを そのまま つかって いる。
     いまある 221体と 6年の ほかの 36体の ぜんぶに 対して、いちばん 近い
     相手との ΔE が 14.2 いじょう。1つも 変えて いない。
       karada6moya       #CBEB00（いちばん 近い ΔE 17.20 ↔ #A7EF31 sankakumoya3）
       hanashikotobamoya #00FF4C（ΔE 16.46 ↔ #52EB00 shime3moya）
       kanakanjimoya     #5C0037（ΔE 15.77 ↔ #6B2B5E teinei2moya）
       yuraimoya         #00FF00（ΔE 15.19 ↔ #52EB00 shime3moya）
       shuruimoya        #FFA352（ΔE 14.74 ↔ #E0A23C ketamoya）
       shakai6moya       #869F60（ΔE 14.40 ↔ #B4B479 henka3moya）
       kotobahenkamoya   #778217（ΔE 14.30 ↔ #9AA83F kurabemoya）
       shikoumoya        #FF0044（ΔE 14.23 ↔ #FF3333 tsukaiwakemoya）
     ★しるし（もようの 線）の 色だけは 自分で 決めた。下の コントラスト表。

   ・【48pxで 何で 見分けるか（形 → もよう → 色）】
       karada6moya       よこに ねた ハート（上に ふたこぶ・下が 1点）
       hanashikotobamoya ななめ 4本の うで＝ふとい ×（まん中に まるい ハブ）
       kanakanjimoya     あなが 2つ あいて 背景が すける（四角い あな＋まるい あな）
       yuraimoya         たてに ほそい レンズ（上も 下も 1点に とがる）
       shuruimoya        パズルの ピース（右に でっぱり・左に へこみ）
       shakai6moya       まる＋体より 左右へ 21ずつ はみ出す ふとい おび
       kotobahenkamoya   ひらいた おうぎ（下が ほそく・上べりが 3つの 山）
       shikoumoya        でんきゅう（まるい 頭＋ほそい くび＋四角い 口金）

   ・【みどり 4体を どう 描き分けたか】★ここが いちばん 大事
     まとめ役の 色は ΔE 14 いじょう 空いて いるが、#00FF4C と #00FF00 は
     48pxで ならべると どちらも「あざやかな みどり」に しか 見えない。
     #869F60 と #778217 も どちらも「くすんだ みどり」。
     そこで **4体の シルエットを ぜんぶ ちがう「種類」に した**。
     色を 見る 前に 形で 分かれる ように なって いる。
       hanashikotobamoya … **ななめに ひろがる ×**。4すみへ うでが のびて、
                           うでの あいだが ぜんぶ 背景（すきまが 4つ）。
                           たて横に ならぶ ものが 1つも ない。
       yuraimoya         … **たてに ほそい 1本の レンズ**。よこ52・たて76 で
                           この 8体で いちばん ほそ長い。すきまは 1つも なく、
                           上と 下が 1点に とがる。
                           ★×と レンズは「よこ82のひろがり」↔「よこ52のほそさ」
                             「ななめ」↔「たて」「すきま4つ」↔「すきま0」で、
                             48pxでも ひとめで ちがう。
       shakai6moya       … **まる＋よこ一本の ふとい おび**。おびが 体の 外へ
                           左右に 21ずつ はみ出すので、48pxでは
                           「よこに 1本 ひいた まる」に 見える。
                           たての ものが 1つも ない。
       kotobahenkamoya   … **ひらいた おうぎ**。下が よこ18 まで ほそく、
                           上が よこ76 まで ひろがり、上べりが 3つの 山に
                           なって いる。よこの 線は 1本も ない。
                           ★しゃかい6もやと ことばへんかもやは
                             「よこ一本＋まる（上下 対しょう）」↔
                             「下すぼまり＋ギザギザの 上べり（上下 非対しょう）」。
                             48pxに して かさねて 見ると、前者は「－」、
                             後者は「∧」の かたまりに 見える。
     ★さらに もようも かぶらないように した：
       ×       … うでの 先の しるし 2つ（左は 玉・右は よこ線 2本）
       レンズ   … たての みき 1本＋えだ 2本（ねっこ）
       まる＋おび… おびの 上の たてぼう 3本
       おうぎ   … おうぎの ほねが 3本（ななめに ひろがる）

   ・【いまある 221体で ぶつかりかけた 相手と、どう 変えたか】
       karada6moya（ハート）
         ★wakemoya（1年さんすう・うすい ミント #8FD3A8・まるい体の
           **上が ふたこぶ**。下に 白い 点線と 玉 2つ、よこに みじかい 手）
           … 上の ふたこぶが そっくり だった。こちらは
           ①下が **1点に とがる**（わけもやは 下が まるい）
           ②よこの 手が ない
           ③しるしが 点線＋玉では なく **みゃくの ジグザグ 1本**
           ④色が うすい ミント（明度69）→ あざやかな 黄みどり（明度46・彩度100）。
         ★kimochimoya（3年こくご・気もちを あらわす ことば）は note に
           「**ハートでは なく**、たてに うねる 帯」と 書いて あり、
           ハートは まだ 1体も いない。ここを もらった。
         ★oresenmoya（4年さんすう・折れ線グラフ・こい茶の ギザギザ線が
           よこに 大きい 角丸四角を 横切る）… しるしの ジグザグが 近い。
           こちらは ①体が ハート ②ギザギザが よこ18 しか なく
           まん中だけ（折れ線もやは 体を 左から 右へ ぜんぶ 横切る）
           ③折れ目の 点が ない の 3つでちがう。
       hanashikotobamoya（×）
         ★tsukaiwakemoya（3年さんすう・まっ赤 #FF3333・**Y字**。うでが
           左うえと 右うえの 2本、下は 角丸の 胴）… 同じ
           「ストローク 2本で うでを 作る」やりかた。こちらは
           ①うでが **4本**（下にも 2本 のびる）
           ②胴（角丸四角）が なく まん中は **まるい ハブ**
           ③48pxで Y ↔ × に 見える の 3つでちがう。
         ★suichokumoya（4年さんすう・たて棒と よこ棒が 直角に 交わる 十字）
           … 交わる 2本という ところが 近い。こちらは **ななめ**で、
           たて横の 線が 1本も ない（＋ ↔ ×）。
         ★houimoya（2年こくご・ほういじしん・上右下左の 4かどが とがり、
           あいだの へりが へこむ）… 4方向という ところが 近い。
           こちらは ①4方向が **ななめ** ②うでの あいだが
           へこみでは なく **ぜんぶ 背景**（うでが はなれて いる）でちがう。
       kanakanjimoya（あなが 2つ）
         ★shikakumoya（3年さんすう・こい れんが色 #9B2608・角丸四角に
           **四角い あなが 1つ**・左に 白い ＋）… 同じ fill-rule="evenodd"。
           こちらは ①あなが **2つ** ②しかも **かたちが ちがう**
           （左が 四角・右が まる）③しるしが ＋ では なく たてぼう 1本
           ④色が れんが色 → ほとんど 黒い ワイン（明度18）の 4つでちがう。
         ★zeromoya（1年・ドーナツ・まるい あなが 1つ）、
           nakama4moya（4年・輪の あなが 1つ）、
           wariaimoya（4年・入れ子の 輪）… ぜんぶ あなが **1つ**。
           「数えられる あなが 2つ」は この子だけ。
         ★henmoya（3年こくご・**いちばん こい ワイン黒**・角丸の体が たての
           線で 左右に 分かれ、左が ワイン黒・右が クリーム）… 色が とても
           近い 仲間。だから **たてに 分ける 作りは やめた**。
           こちらは 分かれて いなくて、あなが 2つ あいて いる。
       yuraimoya（たてに ほそい レンズ）
         ★takakukeimoya（5年さんすう・上と 下が とがった **たてむきの
           正六角形**・中に 円の わ・かどに 点 6つ）… 上下が とがる ところが
           同じ。こちらは ①へりが **まるい 曲線**（六角形は まっすぐな へりと
           4つの かど）②中に 円の わが なく、たての みき＋えだ 2本
           ③よこ52 で もっと ほそい の 3つでちがう。
         ★monogatari3moya（3年・ひらいた 本・上べりも 下べりも **V**）
           … V は **へこみ**、こちらは **とがり**。へこみと とがりは
           48pxで 正はんたいに 見える。
       shuruimoya（パズルの ピース）
         ★kanjitenmoya（4年こくご・とじた 本・右べりから クリームの つまみが
           3つ よこへ 22px とび出す）… 右へ 出っぱる ところが 近い。
           こちらは ①出っぱりが **1つ**で、しかも **まるい**
           ②左に **へこみ**が あって 左右 非対しょう
           ③色が 木色 → あかるい だいだい の 3つでちがう。
         ★hikimoya（1年・右がわが まるく **欠けた** 体）… 欠けが 近いが、
           こちらは 欠けが **左**で、しかも 反対がわに 同じ 大きさの
           出っぱりが ある（欠けた ぶんが 向こうに 出て いる）。
         ★youyakumoya（3年・じょうご・クリームの よこ線が 60→44→28 と
           みじかく なる）… しるしの よこ線が 近い。こちらは
           3本が **ながさでは なく かたちで ちがう**
           （まっすぐ／波／点線）。文章の 種類が 3つ、という しるし。
       shakai6moya（まる＋おび）
         ★sorobanmoya（3年さんすう・よこ長の はりが 1本 体を つきぬける）
           … よこ一本が 近い。こちらは ①体が **まる 1つ**
           （そろばんもやは ひしがたの 玉 3つ）②たての ぼうが ない
           ③おびが 体の 外へ 21ずつ はみ出す の 3つでちがう。
         ★kimari4moya（4年さんすう・まるい体の 左右に まるく そった
           かっこ（ ）が はりつき、体より 上下に はみ出す）… まる＋左右の
           出っぱりで 近い。こちらは 出っぱりが **まっすぐな よこ帯 1本**で、
           上下では なく **左右**へ はみ出す（48pxで 「( ) 」↔「－」）。
         ★gakumoya（2年こくご・黒板・板より ひろい チョーク台が 下べりに
           つく）… はみ出す 帯が 近い。こちらは 帯が **下べりでは なく
           体の まん中**を よこぎる。
       kotobahenkamoya（おうぎ）
         ★matomarimoya（2年こくご・こい むらさき #55239E・上が ひろい
           台形の かご・ふちから 玉が 4つ 顔を 出す）… 下すぼまりで 上が
           ひろい ところが 同じ。こちらは ①上べりの でこぼこが
           **かごの 外の 玉では なく 輪かく そのもの**（3つの 山）
           ②へりが まっすぐでは なく ふくらむ
           ③中に ななめの ほねが 3本 ある の 3つでちがう。
         ★youyakumoya（3年・じょうご ▽＋くび＋はこ）… 上下が 反対
           （じょうごは 下に くびと はこが つく。おうぎは 下が 1点）。
         ★kiromoya（3年さんすう・上が せまく 下が ひろい 台形）…
           上下が 正はんたい。
       shikoumoya（でんきゅう）
         ★tsukaiwakemoya（3年さんすう・#FF3333・Y字）… **44色の 中で
           いちばん 近い 相手（ΔE 14.23）**。だから 形は いちばん 遠くに
           した。こちらは ①うでも 二またも 1つも ない
           ②まる＋くび＋四角の **たて一れつ**（Yは ななめに ひろがる）
           ③48pxで 「ひろがる」↔「すっと たつ」に 見える。
         ★youyakumoya（3年・じょうご ▽＋くび＋はこ）… ▽ ↔ まる。
           上の 大きい かたちが さんかくか まるかで 分かれる。
         ★kazumoya（1年・まんまるの体に ぼんぼりが 1つ）… つけ足しが
           **上**か **下**かで ちがう（でんきゅうは 下に 口金）。
         ★matomemoya（1年さんすうの まとめ・大きい まる＋よこに 手 2つ）
           … 手が よこ、こちらは 口金が 下。

   ・【しるしの 色と コントラスト比（じっさいに 計算した）】
     あかるい 体に クリーム #FFF4E2 は 48pxで 消える。
     くすんだ 体では クリームも こい色も ぎりぎりなので、いちばん こい
     ところまで 下げて 4.5 を こえさせた。
       karada6moya       #CBEB00 ↔ #40000F  12.59
       hanashikotobamoya #00FF4C ↔ #0A2A1A  11.34
       kanakanjimoya     #5C0037 ↔ #FFF4E2  12.77 （こい体なので クリーム）
       yuraimoya         #00FF00 ↔ #0D2410  11.98
       shuruimoya        #FFA352 ↔ #3A1200   8.38
       shakai6moya       #869F60 ↔ #17200A   5.73
       kotobahenkamoya   #778217 ↔ #080C00   4.69
       shikoumoya        #FF0044 ↔ #120008   5.18
     ★kotobahenkamoya は 明度が まん中（L*52）なので、クリーム 3.87・
       白 4.26・#2B2A28 でも 3.41 と ぜんぶ 4.5 に 足りなかった。
       ほとんど 黒の #080C00 まで 下げて やっと 4.69。
       shikoumoya（L*54）も 同じで、クリーム 3.62 → #120008 で 5.18。
       enmoya（3年・しるしは 白では なく 体より こい緑）と 同じ 考え。

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
     ★あしは feetY 80〜88 に おさえた。ground() の かげは cy=feetY+7・
       ry=4.5 なので、feetY を 90 より 下げると 100×100 を はみ出す。
   ============================================================ */

const INK = "#2B2A28";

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

/* からだ6もや だけが つかう しるしの 色。
   体が とても あかるい（明度46・彩度100の 黄みどり・L*88）ので、
   クリームは コントラスト 1.25 で まるごと 消える。
   いのちの しるし（みゃく）なので、黒ではなく こい 血の色に した。 */
const PULSE = "#40000F";

/* はなしことばもや だけが つかう しるしの 色（体と 同じ みどりの
   いちばん こい ところ）。クリームは 1.25 で 消える。 */
const KOE = "#0A2A1A";

/* ゆらいもや だけが つかう しるしの 色。はなしことばもやの しるしと
   わざと ちがう こい色に して、2体の もようも かぶらない ように した。 */
const NEKKO = "#0D2410";

/* しゅるいもや だけが つかう しるしの 色（だいだいの いちばん こい ところ）。 */
const SHURUI_MARK = "#3A1200";

/* しゃかい6もや だけが つかう しるしの 色。体が L*62 なので
   クリームは 2.70 しか なく つかえない。 */
const KIMARI = "#17200A";

/* ことばへんかもや だけが つかう しるしの 色。体が L*52 で、
   クリーム 3.87・白 4.26・すみ色 3.41 の どれも 4.5 に 足りない。
   ほとんど 黒の ここまで 下げて やっと 4.69。 */
const HENKA_MARK = "#080C00";

/* しこうもや だけが つかう しるしの 色。体が L*54 で 同じ わけ。
   クリーム 3.62 → これで 5.18。 */
const SHIKOU_MARK = "#120008";

/* ---------- 8体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* s01 かん字を よむ（からだと いのち）
     － ハート。上に ふたこぶ、下が 1点。まん中に みゃくの ジグザグ */
  karada6moya: {
    color: "#CBEB00",
    soft: "#E4F09B",
    topBefore: "",
    /* ★ハートは 221体に 1体も ない。kimochimoya（3年・気もちを あらわす
       ことば）の note に わざわざ「**ハートでは なく**」と 書いて あったので、
       からだと いのち の 子に もらった。
       ★わけもや（1年・まるい体の 上が ふたこぶ）と 分けるために、
       下を **はっきり 1点**に した。はじめ 下を y78 で まるく とめたら、
       48pxで わけもやと 同じ「上が 2つに 分かれた まる」に 見えた。
       y82 まで のばして 1点に すると、ハートに なった。
       ★ふたこぶの 谷は y27。ここを y20 まで 浅く したら 48pxで
       ただの まるに 見えた。27 まで 下げると 2つの こぶが 数えられた。 */
    body:
      `<path d="M50 82C16 58 8 32 24 19C36 10 47 15 50 27C53 15 64 10 76 19` +
      `C92 32 84 58 50 82Z" fill="#CBEB00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★みゃくの ジグザグ。折れ線もや（4年）の ギザギザは 体を 左から 右へ
       ぜんぶ 横切るが、こちらは よこ22 だけ・まん中だけ。
       ★口（y53）より 9px 下から 始めて いるので 48pxでも 顔と 混ざらない。
       ★はじめ 線を 3.5 に したら 48pxで 消えた。5 に した。 */
    mark:
      `<path d="M36 70h5l3.5-8 4.5 15 3.5-7h6" fill="none" stroke="${PULSE}"` +
      ` stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    topAfter: "",
    eyes: [[40, 41, 5.4], [60, 41, 5.4]],
    mouth: [50, 53],
    cheek: [[24, 51], [76, 51]],
    /* ★はっぱの めは ふたこぶの 谷（y27）から。ちょうど すきまに おさまる。 */
    sproutAt: [50, 27],
    feet: [38, 62],
    feetY: 88,
    drop: 2,
  },

  /* s02 話し言葉と 書き言葉
     － ふとい ×。4すみへ うでが のび、まん中に まるい ハブ。
       左うえの 先に 玉（声）、右うえの 先に よこ線 2本（字） */
  hanashikotobamoya: {
    color: "#00FF4C",
    soft: "#A8F2C0",
    /* ★うでは おともや・つかいわけもやと 同じ やりかたで、
       **1本の 線を 2回 ストロークして** 作って いる
       （すみ色 26 の 上に 本体色 20）。先は まるい。
       ★つかいわけもや（Y字）と かぶらない ように、うでを **4本**に して
       下にも のばした。48pxで Y ↔ × に はっきり 分かれる。
       ★すいちょくもや（＋）と 分けるため、たて横の 線は 1本も つかって
       いない。ぜんぶ ななめ。
       ★はじめ うでを (20,18)-(80,78) まで ひろげたら、先の まるい キャップ
       （半径13）が y91 まで 出て、なかまの姿の あしと かさなった。
       (28,24)-(72,70) に ちぢめて y11〜83 に おさめた。 */
    topBefore:
      `<path d="M28 24 72 70M72 24 28 70" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>` +
      `<path d="M28 24 72 70M72 24 28 70" fill="none" stroke="#00FF4C" stroke-width="20" stroke-linecap="round"/>`,
    /* ★まん中の まるい ハブは **うでより あとに** 描く。先に 描くと
       うでの 輪郭が 顔の 上に のった。
       ★ハブが ないと 4本の うでだけに なって、48pxで 顔を 置く ところが
       なかった。r19 まで 大きく すると 目と 口が ちゃんと 入った。 */
    body: `<circle cx="50" cy="47" r="19" fill="#00FF4C" stroke="${INK}" stroke-width="3"/>`,
    /* ★左うえの 先に 玉（話し言葉＝声は ひとかたまり）、
       右うえの 先に よこ線 2本（書き言葉＝字は ならぶ）。
       左右で ちがう しるしに した。同じ しるしを 2つ 置いたら
       ただの かざりに 見えて「2つの ことば」に ならなかった。
       ★下の うで 2本は わざと 何も つけない（左右 非対しょう）。 */
    mark:
      `<circle cx="28" cy="24" r="6" fill="${KOE}"/>` +
      `<path d="M66 20h12M66 28h12" fill="none" stroke="${KOE}" stroke-width="3.5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[42, 42, 5], [58, 42, 5]],
    mouth: [50, 53],
    cheek: [[34, 52], [66, 52]],
    /* ★はっぱの めは ハブの 上べり（y28）から。上の うで 2本の
       V の すきまに ちょうど おさまる。 */
    sproutAt: [50, 28],
    /* ★あしは 下の うでの 先（x28・x72）の 下に 置く。x38/62 に したら
       うでの あいだの すきまに あって ういて 見えた。 */
    feet: [30, 70],
    feetY: 88,
    drop: 2,
  },

  /* s03 漢字と かなの つかい分け
     － 角丸の 体に あなが 2つ。左は 四角い あな（漢字）、
       右は まるい あな（かな）。あいだに クリームの たてぼう */
  kanakanjimoya: {
    color: "#5C0037",
    soft: "#A8738F",
    topBefore: "",
    /* ★あなは fill-rule="evenodd" で くりぬいて ある（しかくもやの
       四角い あなと 同じ やりかた。filter も mask も つかって いない）。
       ★しかくもや（3年）は あなが **1つ**。こちらは **2つ**で、しかも
       **かたちが ちがう**（四角＝漢字・まる＝かな）。これが
       「つかい分け」の しるしに なって いる。
       ★はじめ あなを 20×20 と r9 に したら、48pxで ただの 2つの 点に
       見えて「ぬけて いる」が 分からなかった。24×24 と r11 まで
       大きく すると 背景が はっきり 見えた。
       ★へんもや（3年・いちばん こい ワイン黒・たての 線で 左右に
       分かれる）と 色が とても 近い 仲間なので、**たてに 分ける 作りは
       いっさい つかって いない**。 */
    body:
      `<path d="M26 8H74Q90 8 90 24V66Q90 82 74 82H26Q10 82 10 66V24Q10 8 26 8Z` +
      `M22 48H46V72H22Z` +
      `M58 60a11 11 0 1 0 22 0a11 11 0 1 0-22 0Z" fill-rule="evenodd" fill="#5C0037"` +
      ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★たてぼうは 2つの あなの あいだ（よこ12の すきま）の まん中。
       「ここまでは 漢字、ここからは かな」の しるし。
       体が こい（L*18）ので クリームが いちばん はっきり 出る（12.77）。 */
    mark: `<path d="M52 50v20" fill="none" stroke="#FFF4E2" stroke-width="5.5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[40, 26, 5.4], [60, 26, 5.4]],
    mouth: [50, 37],
    cheek: [[23, 36], [77, 36]],
    /* ★はっぱの めは y8（上べり）だと 100×100の 外に 切れる。
       y18 から 出すと ちょうど おさまる。 */
    sproutAt: [50, 18],
    feet: [34, 66],
    feetY: 88,
  },

  /* s04 かなと 漢字の 由来
     － たてに ほそい レンズ（木の葉）。上も 下も 1点に とがる。
       中に たての みき 1本と えだ 2本（ねっこ） */
  yuraimoya: {
    color: "#00FF00",
    soft: "#A6EFA6",
    topBefore: "",
    /* ★よこ52・たて76。この 8体で いちばん ほそ長い。
       はなしことばもや（×・よこ82）と 48pxで ならべると
       「ひろがる」↔「すっと たつ」で ひとめで 分かれる。
       ★たかくけいもや（5年・たてむきの 正六角形）と 分けるために、
       へりを ぜんぶ **曲線**に した（六角形は まっすぐな へりと 4つの かど）。
       ★はじめ よこを 68 に したら、48pxで ただの たまごに 見えて
       上下の とがりが 消えた。52 まで ほそく すると とがりが 立った。 */
    body:
      `<path d="M50 8C70 24 76 36 76 46C76 58 66 72 50 84C34 72 24 58 24 46` +
      `C24 36 30 24 50 8Z" fill="#00FF00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★由来＝もとから えだが 出る。たての みき 1本＋えだ 2本で、
       「数えられる 3本」に して ある。
       ★はじめ しるしを 2本の 弧（年輪）に したら、48pxで 口が
       3つに 見えた。みきと えだに すると 顔と 混ざらなく なった。 */
    mark:
      `<path d="M50 56v22M50 65l-10-7M50 71l10-7" fill="none" stroke="${NEKKO}"` +
      ` stroke-width="4.5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[41, 36, 5.2], [59, 36, 5.2]],
    mouth: [50, 47],
    cheek: [[33, 46], [67, 46]],
    sproutAt: [50, 24],
    feet: [38, 62],
    feetY: 88,
  },

  /* s05 つなぎ言葉と 文章の 種類
     － パズルの ピース。右べりに まるい でっぱり、左べりに まるい へこみ。
       おなかに かたちの ちがう しるし 3本（まっすぐ・波・点線） */
  shuruimoya: {
    color: "#FFA352",
    soft: "#F4D4B6",
    topBefore: "",
    /* ★つなぎ言葉＝つなぐ もの なので パズルの ピースに した。
       221体に パズルは 1体も いない。
       ★へこみは **体の 輪かくの 中に 弧で 作って ある**（evenodd で
       まるを 引くと、体の 外の ところにも 輪郭の 弧が 出て、
       うく あわ に 見えた）。
       ★でっぱりは 右へ 9、へこみは 中へ 13。はじめ どちらも 6に したら
       48pxで ただの 角丸四角に 見えた。
       ★でっぱりは y33〜55（上より）、へこみは y40〜62（下より）で
       高さを ずらして ある。そろえると 左右 対しょうに 見えた。
       ★かんじてんもや（4年・右べりから つまみが 3つ 出る）とは、
       出っぱりが **1つ**で **まるい**ところ、そして 反対がわに
       **へこみ**が ある ところでちがう。 */
    body:
      `<path d="M24 12H66Q78 12 78 24V33A11.2 11.2 0 0 1 78 55V68Q78 80 66 80H24` +
      `Q12 80 12 68V62A11.2 11.2 0 1 0 12 40V24Q12 12 24 12Z" fill="#FFA352"` +
      ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★文章の 種類が 3つ、の しるし。ようやくもや（3年・じょうご）の
       クリーム線は「ながさ」が 60→44→28 と かわるが、こちらは
       **かたち**が かわる（まっすぐ／波／点線）。48pxでも 3つが
       べつの ものだと 分かる。
       ★3本は x30 から。左の へこみ（y40〜62で x22.8 まで 入る）に
       かからない いちに して ある。 */
    mark:
      `<path d="M30 58h28" fill="none" stroke="${SHURUI_MARK}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<path d="M30 67q7-6 14 0t14 0" fill="none" stroke="${SHURUI_MARK}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<path d="M30 76h28" fill="none" stroke="${SHURUI_MARK}" stroke-width="4.5"` +
      ` stroke-linecap="round" stroke-dasharray="5 7"/>`,
    topAfter: "",
    /* ★体の まん中は x45（x12〜78）なので、顔も x45 に よせて ある。
       x50 に 置いたら でっぱりの ほうに かたよって 見えた。 */
    eyes: [[36, 32, 5.2], [54, 32, 5.2]],
    mouth: [45, 43],
    cheek: [[26, 42], [64, 42]],
    sproutAt: [45, 18],
    feet: [32, 58],
    feetY: 88,
  },

  /* s06 かん字を よむ（社会と きまり）
     － まるい体に、体より 左右へ 21ずつ はみ出す ふとい おび。
       おびの 上に たてぼう 3本（きまり） */
  shakai6moya: {
    color: "#869F60",
    soft: "#C6D0B4",
    topBefore: "",
    /* ★48pxでの 見分けは「よこ一本が 体から 突き出して いる」こと。
       おびは x4〜96、まるは x19〜81 なので 左右に 21ずつ 出る。
       ★きまりもや（4年・まるい体の 左右に かっこ（ ））とは、
       出っぱりが **まっすぐな よこ帯 1本**で、上下では なく 左右へ
       はみ出す ところでちがう（48pxで 「( )」↔「－」）。
       ★がくもや（2年・黒板＋はみ出す チョーク台）とは、帯が
       **下べりでは なく まん中**を よこぎる ところでちがう。
       ★はじめ おびを x14〜86（まると ほぼ 同じ はば）に したら、
       48pxで 突き出しが 消えて ただの まるに 見えた。
       x4〜96 まで のばすと はっきり「－」に なった。
       ★おびの 高さは 18。10 に したら 48pxで ただの 線に 見えて、
       体の 一部に 見えなかった。
       ★おびは まるより **あとに** 描く。先に 描くと まるの 輪郭が
       おびの 上に のって、おびが うしろに 沈んで 見えた。 */
    body:
      `<circle cx="50" cy="42" r="31" fill="#869F60" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="4" y="54" width="92" height="18" rx="9" fill="#869F60" stroke="${INK}" stroke-width="3"/>`,
    /* ★たてぼう 3本は おびの 上。左と 右の 2本は **まるの 外に 出て
       いる おびの ところ**に 置いて ある（x20・x80）。
       これで「おびが 体から 出て いる」が もようでも 分かる。
       ★体が L*62 なので クリームは 2.70 しか なく つかえない。
       いちばん こい こけ色（5.73）に した。 */
    mark:
      `<path d="M20 58v10M50 58v10M80 58v10" fill="none" stroke="${KIMARI}"` +
      ` stroke-width="5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[40, 34, 5.4], [60, 34, 5.4]],
    mouth: [50, 45],
    cheek: [[26, 44], [74, 44]],
    sproutAt: [50, 15],
    /* ★体の 下べりが y73 なので、あしは y84。y88 だと おびから
       はなれて ういて 見えた。 */
    feet: [34, 66],
    feetY: 84,
    drop: 1,
  },

  /* s07 言葉の 変化と 世代の ちがい
     － ひらいた おうぎ。下が ほそく、上べりが 3つの 山。
       中に ななめの ほねが 3本 */
  kotobahenkamoya: {
    color: "#778217",
    soft: "#BBC089",
    topBefore: "",
    /* ★しゃかい6もやと 同じ くすんだ みどりなので、形を 上下 非対しょうに
       した。しゃかい6もやは「よこ一本＋まる」で 上下 対しょう、
       こちらは「下が 1点・上が ギザギザ」。48pxに すると 前者は「－」、
       後者は「∧」の かたまりに 見える。
       ★上べりは 3つの 山（世代）。山の 谷は y36・36、いちばん 高い
       ところは y24。はじめ 谷を y30 に したら 山の ふかさが 6しか なく、
       48pxで ただの 丸い 上べりに 見えた。36 まで 下げて ふかさ 12に
       すると 3つの 山が 数えられた。
       ★まとまりもや（2年・上が ひろい 台形の かご＋玉 4つ）とは、
       上べりの でこぼこが **かごの 外の 玉では なく 輪かく そのもの**
       である ところ、へりが ふくらむ ところでちがう。
       ★おうぎを まっすぐ 立てると 左右 対しょうに なるので、
       下の 軸を x36〜54（まん中より 左）に ずらして ある。 */
    body:
      `<path d="M36 78L14 40Q27 16 41 36Q54 12 67 36Q80 18 90 42L54 78Q45 84 36 78Z"` +
      ` fill="#778217" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★おうぎの ほね 3本。軸（45,52）から ななめに ひろがる。
       よこの 線は 1本も ない（しゃかい6もやは よこ帯＋たてぼう）。
       ★はじめ 軸を (45,74) に して 顔の 上を 通したら、ほねが
       目の うしろから 出て 見えた。軸を y52 まで 上げて、ほねを
       ぜんぶ 顔より 上に おさめた。
       ★体が L*52 で、クリーム 3.87・白 4.26・すみ色 3.41 の どれも
       4.5 に 足りない。ほとんど 黒の #080C00（4.69）に した。 */
    mark:
      `<path d="M45 52 22 34M45 52 45 34M45 52 70 36" fill="none" stroke="${HENKA_MARK}"` +
      ` stroke-width="4" stroke-linecap="round"/>`,
    topAfter: "",
    /* ★顔は おうぎの 下はんぶん（ほねより 下）。 */
    eyes: [[41, 60, 5.2], [59, 60, 5.2]],
    mouth: [50, 70],
    cheek: [[34, 68], [59, 68]],
    sproutAt: [48, 34],
    feet: [36, 56],
    feetY: 88,
    drop: 2,
  },

  /* s08 考えを あらわす 言葉
     － でんきゅう。まるい 頭、ほそい くび、四角い 口金。
       頭の 中に ！、口金に よこ線 2本 */
  shikoumoya: {
    color: "#FF0044",
    soft: "#F2A2B4",
    topBefore: "",
    /* ★44色の 中で いちばん 近い 相手が つかいわけもや（#FF3333・
       ΔE 14.23）なので、形を いちばん 遠くに した。
       つかいわけもやは Y字で **ななめに ひろがる**。こちらは
       まる＋くび＋口金の **たて一れつ**で、うでも 二またも 1つも ない。
       ★ようやくもや（3年・じょうご ▽＋くび＋はこ）とは、上の 大きい
       かたちが **さんかく ↔ まる** で ちがう。48pxでも ここで 分かれる。
       ★かずもや（1年・まんまるの体に ぼんぼり 1つ）とは、つけ足しが
       **上 ↔ 下** で 正はんたい。
       ★はじめ くびを よこ14 に したら、48pxで まると 口金が
       くっついて ただの 「まる＋台」に 見えた。よこ20 に ひろげ、
       口金を よこ32 に して 3つの だんが 数えられる ように した。
       ★くびと 口金は まるより **あとに** 描く。先に 描くと まるの
       輪郭が 上に のって、下が 沈んで 見えた。 */
    body:
      `<circle cx="50" cy="36" r="27" fill="#FF0044" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="40" y="60" width="20" height="12" rx="3" fill="#FF0044" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="34" y="70" width="32" height="14" rx="5" fill="#FF0044" stroke="${INK}" stroke-width="3"/>`,
    /* ★考えが ひかった しるしは ！（ぼう＋点）。口金の よこ線 2本は
       ねじ。ぜんぶ 体の 中に あるので、48pxで 背景に まぎれない。
       ★はじめ ！の 点を r2.6 に したら 48pxで 消えた。4 に した。
       ★体が L*54 なので クリームは 3.62 しか なく つかえない。
       いちばん こい ワイン黒（5.18）に した。 */
    mark:
      `<path d="M50 49v7" fill="none" stroke="${SHIKOU_MARK}" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="50" cy="61" r="4" fill="${SHIKOU_MARK}"/>` +
      `<path d="M39 75h22M39 80h22" fill="none" stroke="${SHIKOU_MARK}" stroke-width="4" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[40, 30, 5.4], [60, 30, 5.4]],
    mouth: [50, 41],
    cheek: [[27, 40], [73, 40]],
    sproutAt: [50, 18],
    feet: [38, 62],
    feetY: 88,
    drop: 2,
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
   6年 こくご 1学期の もやもや 8体（s01〜s08）
   ============================================================ */
export const MOYA_ART_S1 = {
  karada6moya: {
    name: "からだ6もや",
    unit: "s01",
    note: "かん字を よむ（からだと いのち）。よこに ねた ハートの体。上に ふたこぶ、下が 1点に とがる。まん中に こい血色の みゃくの ジグザグが 1本",
    svg: normalArt(PARTS.karada6moya),
    friendSvg: friendArt(PARTS.karada6moya),
    color: PARTS.karada6moya.color,
  },
  hanashikotobamoya: {
    name: "はなしことばもや",
    unit: "s02",
    note: "話し言葉と 書き言葉。ふとい × の体。ななめの うでが 4すみへ のび、まん中に まるい ハブ。左うえの 先に こい玉（声）、右うえの 先に よこ線 2本（字）",
    svg: normalArt(PARTS.hanashikotobamoya),
    friendSvg: friendArt(PARTS.hanashikotobamoya),
    color: PARTS.hanashikotobamoya.color,
  },
  kanakanjimoya: {
    name: "かなかんじもや",
    unit: "s03",
    note: "漢字と かなの つかい分け。角丸の 体に あなが 2つ あいて 背景が すける。左は 四角い あな（漢字）、右は まるい あな（かな）。あいだに クリームの たてぼう 1本",
    svg: normalArt(PARTS.kanakanjimoya),
    friendSvg: friendArt(PARTS.kanakanjimoya),
    color: PARTS.kanakanjimoya.color,
  },
  yuraimoya: {
    name: "ゆらいもや",
    unit: "s04",
    note: "かなと 漢字の 由来。たてに ほそい レンズ（木の葉）の体。上も 下も 1点に とがる。中に こい色の みき 1本と えだ 2本（ねっこ）",
    svg: normalArt(PARTS.yuraimoya),
    friendSvg: friendArt(PARTS.yuraimoya),
    color: PARTS.yuraimoya.color,
  },
  shuruimoya: {
    name: "しゅるいもや",
    unit: "s05",
    note: "つなぎ言葉と 文章の 種類。パズルの ピースの体。右べりに まるい でっぱり、左べりに まるい へこみ。おなかに かたちの ちがう しるし 3本（まっすぐ・波・点線）",
    svg: normalArt(PARTS.shuruimoya),
    friendSvg: friendArt(PARTS.shuruimoya),
    color: PARTS.shuruimoya.color,
  },
  shakai6moya: {
    name: "しゃかい6もや",
    unit: "s06",
    note: "かん字を よむ（社会と きまり）。まるい体に ふとい おびが 1本 まわり、体より 左右へ 21ずつ はみ出す。おびの 上に こい色の たてぼう 3本（きまり）",
    svg: normalArt(PARTS.shakai6moya),
    friendSvg: friendArt(PARTS.shakai6moya),
    color: PARTS.shakai6moya.color,
  },
  kotobahenkamoya: {
    name: "ことばへんかもや",
    unit: "s07",
    note: "言葉の 変化と 世代の ちがい。ひらいた おうぎの体。下が よこ18 まで ほそく、上べりが 3つの 山に なって いる。中に ななめの ほねが 3本",
    svg: normalArt(PARTS.kotobahenkamoya),
    friendSvg: friendArt(PARTS.kotobahenkamoya),
    color: PARTS.kotobahenkamoya.color,
  },
  shikoumoya: {
    name: "しこうもや",
    unit: "s08",
    note: "考えを あらわす 言葉。でんきゅうの体。まるい 頭・ほそい くび・四角い 口金の 3だんが たて一れつ。頭の 中に こい ！、口金に よこ線 2本",
    svg: normalArt(PARTS.shikoumoya),
    friendSvg: friendArt(PARTS.shikoumoya),
    color: PARTS.shikoumoya.color,
  },
};

export const MOYA_ORDER_S1 = [
  "karada6moya",
  "hanashikotobamoya",
  "kanakanjimoya",
  "yuraimoya",
  "shuruimoya",
  "shakai6moya",
  "kotobahenkamoya",
  "shikoumoya",
];

export const MOYA_NAMES_S1 = Object.fromEntries(
  MOYA_ORDER_S1.map((id) => [id, MOYA_ART_S1[id].name]),
);

/* こくごの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtS1(id, mood = "normal", size = 100) {
  const a = MOYA_ART_S1[id] || MOYA_ART_S1.karada6moya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
