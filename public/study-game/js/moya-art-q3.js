/* ============================================================
   ことばのまち ／ 5年 こくご q16〜q22 の もやもや 7体
   ------------------------------------------------------------
   ・決まりは これまでの ファイル（moya-art.js ほか）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せて いない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【色の きめかた】
     moya-art*.js ぜんぶ（28ファイル・222体。ほかの 絵係が 同時に 作って
     いる p1/p2/p3/q1/q2 と、q01〜q08 の 下書き 8色も 入れて ある）を
     CIELab に なおして、CIEDE2000 で 測った。
     5年こくご 22体は 明るさで 3つに 分けて いて、
     q01〜q08 が L10〜40、q09〜q15 が L42〜62、この 7体が **L65〜90**。
     L65〜90 の はんいは 既存で いちばん こみあって いて、
     **どの 色を えらんでも 既存色からの 最小ΔE は 11 より 下**に なる
     （総当たりで 測った 上限が 10.1〜11.0）。
     そこで「既存からの 最小ΔE を 9.0 以上に そろえ、なおかつ
     7体 どうしの 最小ΔE を できるだけ 大きく する」で えらんだ。
     けっか ＝ 既存からの 最小ΔE 9.0〜10.0、7体 どうしの 最小ΔE 15.0。
     （既存色どうしの「いちばん 近い となりとのΔE」は 中央値 15.3 なので、
       この 7体は 既存の となりどうしと 同じくらい 離れて いる）
       のこり5もや        #C29589 h13 s32 L65（最小ΔE 9.5 なかま4もや #D4B3A0）
       くらし5もや        #BEB79D h47 s20 L68（最小ΔE 9.2 いぶんぼもや #B3C2A3）
       こうせい5もや      #B5A7C8 h265 s23 L72（最小ΔE 9.0 きもち4もや #9398BE）
       でんきもや        #ECFE90 h70 s98 L78（最小ΔE 10.0 くらもや2 #E8E63A）
       しめ5こくごもや    #FED4A9 h30 s98 L83（最小ΔE 9.0 しかっけい4もや #FFEDC7）
       はなしあい5もや    #C2F0F9 h190 s82 L87（最小ΔE 9.8 ながさもや #7FD4E8）
       じんぶつぞうもや    #F1DADF h347 s45 L90（最小ΔE 9.0 せつめい4もや #EFDED2）
     明るさは 65／68／72／78／83／87／90 で 段ちがいに して ある。

   ・【しるしは ぜんぶ こい色】
     体が ぜんぶ 明るい（Lab L* 66〜92）ので、クリーム #FFF4E2 の しるしは
     コントラスト比が **1.01〜2.43** しか 出ない（48pxで 完全に 消える）。
     この 7体は しるしを ぜんぶ こい色に して、
     体との コントラスト比を **5.6〜9.2** に した。
       くらし5もや #3F3418（6.1） はなしあい5もや #15455F（8.4）
       こうせい5もや #332553（6.1） のこり5もや #4A1620（5.6）
       じんぶつぞうもや #5B2238（9.2） でんきもや #4C4A08（8.4）
       しめ5こくごもや #6B3209（7.3）
     クリームは 1か所も つかって いない。

   ・【シルエットで 分ける（いちばん 大事）】
       くらし5もや      … **のきが 左右に はみ出す 家**（屋根が 92・
                        かべが 64 なので 両がわに 14ずつ 段が できる）
       はなしあい5もや  … **しっぽの ある ふきだし 2つ**が ななめに かさなる
       こうせい5もや    … **大きさの ちがう 3段**が 8pxの 細い 首で つながり、
                        まん中の 段だけ **四角い あなが あいた わく**
       のこり5もや      … **たいこ（たるがた）**。上べりと 下べりは まっすぐ、
                        左右の へりが 外へ ふくらむ。中に かたち 8つ
       じんぶつぞうもや  … **人の形が 3まい**（左うえ・右した・まん中）
                        かさなる。うしろの 2まいは こい ピンク
       でんきもや        … **上が Λ に もり上がった 本**の 上に、
                        顔の ある **人の形が 1つ** 立つ
       しめ5こくごもや  … **旗**。左に たての ぼう、右に うねる はた。
                        7体で いちばん 大きい（96×92）

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";

/* ---------- 共通のパーツ（これまでのファイルと 同じもの） ---------- */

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

/* ---------- しるしの 色（ぜんぶ こい色。クリームは つかわない） ----------
   体が ぜんぶ L65〜90 の 明るい色 なので、クリーム #FFF4E2 では
   コントラスト比が 1.0〜2.4 しか 出ず、48pxで 消える。
   7体ぶん、体ごとに いちばん はっきり 出る こい色を 当てた。 */
const MARK_KURASHI = "#3F3418"; /* うすい 木色の 家に／比 6.1 */
const MARK_HANASHI = "#15455F"; /* うすい 水色の ふきだしに／比 8.4 */
const MARK_KOUSEI = "#332553"; /* うすい むらさきの 段に／比 6.1 */
const MARK_NOKORI = "#4A1620"; /* くすんだ あかの たいこに／比 5.6 */
const MARK_DENKI = "#4C4A08"; /* きみどりの 本に／比 8.4 */
const MARK_SHIME = "#6B3209"; /* あんずの 旗に／比 7.3。ぼうも この色 */

/* じんぶつぞうもや の うしろの 層 2まいだけが つかう 色。
   体（#F1DADF・L90）より ずっと こい ので、48pxでも
   「3まい かさなって いる」が 見える。 */
const ZOU_BACK = "#D3A9B6";

/* ---------- 7体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* q16 かん字（くらしと きまり）
     － のきが 左右に はみ出す 家。屋根は よこ92、かべは よこ64 */
  kurashi5moya: {
    color: "#BEB79D",
    soft: "#DED9CB",
    topBefore: "",
    /* ★ここが いちばん 大事。**ただの 五かくけいには しない**。
       しめ5もや（5年さんすうの まとめ・moya-art-p3.js・#33023C）が
       「上が 1点に とがり 下が 平らな 五かくけい（かどが 5つ）」
       なので、同じ まちに 五かくけいを 2つ 置く わけには いかない。
       そこで **屋根を かべより ずっと ひろく** した。
       屋根は x4〜96（よこ92）、かべは x18〜82（よこ64）なので、
       y40 の ところで 左右に **14ずつ の 段（のき）**が できる。
       よこはばは y20で 44 → y40で 92 → y42で 64 と 2回 変わる。
       48pxでも「屋根が かべより はみ出して いる」が はっきり 出る。
       ★さんかくもや3（2等辺三角形・かどが ぜんぶ とがる）とは、
       下に 四角い かべが ある ところでちがう。
       ★かたち2もや（左下の しかく＋右うえの さんかくが ななめに
       くっつく）とは、こちらは 左右 対しょうで、
       さんかくが 上に **まっすぐ のって いる** ところでちがう。
       ★まちもや（上べりが まちの スカイライン・とんがり屋根が 5つ）
       とは、とんがりが **1つ だけ** ところでちがう。 */
    body:
      `<path d="M50 6 96 40H4Z" fill="#BEB79D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M18 40H82V80Q82 86 76 86H24Q18 86 18 80Z" fill="#BEB79D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★顔は **屋根**（さんかく）の 中。かべには しるしだけを 置く。
       ★しるしは「ゆかの 線 1本」と「とびらの 四角 1つ」。
       とびらは x40〜60・y62〜84 で、48pxでも 9.6×10.6px のこる。
       ★たびだちもや（2年こくごの まとめ・門・**くぐれる あな**が ある）
       とは、こちらの とびらは **ふさがった こい四角**で、
       背景は 見えない ところでちがう。
       ★はじめ とびらを x44〜56（よこ12）に したら、48pxで
       ただの たてぼう 1本に 見えた。よこ20 まで ひろげると
       「とびら」に 見えた。 */
    mark:
      `<path d="M26 52h48" fill="none" stroke="${MARK_KURASHI}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<rect x="40" y="62" width="20" height="22" rx="2" fill="${MARK_KURASHI}"/>`,
    topAfter: "",
    eyes: [[41, 28, 5], [59, 28, 5]],
    mouth: [50, 37],
    cheek: [[28, 36], [72, 36]],
    sproutAt: [50, 16],
    feet: [36, 64],
    feetY: 90,
    drop: 2,
  },

  /* q17 話し合って 考えを 広げる
     － しっぽの ある ふきだしが 2つ、ななめに かさなる */
  hanashiai5moya: {
    color: "#C2F0F9",
    soft: "#E2F7FC",
    /* ★右の ふきだしと その しっぽを **先に** 描き、左の ふきだしを
       あとに かさねる。こうすると 右の 輪郭が 左の うしろに 入って
       「2つが まん中で 重なって いる」が はっきり する。 */
    topBefore:
      `<path d="M72 72H86L90 88Z" fill="#C2F0F9" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="44" y="34" width="50" height="42" rx="14" fill="#C2F0F9" stroke="${INK}" stroke-width="3"/>`,
    /* ★左の ふきだし（顔つき）と その しっぽ。
       ★にけにけもや（3年さんすう・#FFC7CE・まったく 同じ 大きさの
       **角丸バー 2本**（58×32）が 右下へ ずれて かさなる）とは、
       ①バーでは なく **たても よこも ある ふきだし**（52×42／50×42）
       ②どちらにも **しっぽ**が ついて 下へ とび出す
       ③色が うすい さくら色 → うすい 水色（ΔE 38）の 3つでちがう。
       ★はなしあい4もや（4年・#101032・丸が 4つ わの 形に ならび
       まん中が あな）とは、かずが 2つで、しかも まん中が
       **ふさがって 重なって いる**（あなが ない）ところでちがう。
       ★ほうげんもや（5年こくご q09〜q15・#3DFFFF・おなじ かたち・
       おなじ 大きさの ふきだしが **3つ**。上に 2つ・下に 1つ）とは、
       ①かずが **2つ**
       ②2つが **じかに 重なって いる**（はなれて いない）
       ③明るさが L62 → L87 の 3つでちがう。 */
    body:
      `<path d="M14 52H28L8 70Z" fill="#C2F0F9" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="6" y="12" width="52" height="42" rx="14" fill="#C2F0F9" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは 右の ふきだしの 中だけ（相手の ことば）。
       左の ふきだしには 顔が ある ので 何も 入れない。
       これで「じぶんの ふきだし」と「相手の ふきだし」の
       やくわりが ちがう ことが 48pxでも わかる。
       ★2本の 長さを わざと 変えた（26 と 18）。 */
    mark: `<path d="M62 50h26M62 62h18" fill="none" stroke="${MARK_HANASHI}" stroke-width="4.2" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[24, 30, 5.2], [42, 30, 5.2]],
    mouth: [33, 41],
    cheek: [[14, 40], [52, 40]],
    sproutAt: [33, 12],
    feet: [28, 62],
    feetY: 90,
    drop: 2,
  },

  /* q18 文章の 組み立てを 考えて 書く
     － 大きさの ちがう 3段が 細い 首で つながる。
       まん中の 段だけ 四角い あなが あいた わく */
  kousei5moya: {
    color: "#B5A7C8",
    soft: "#D8D0E4",
    /* ★首（つなぎ）は 体より **先に** 描く。あとに 描くと
       段の 輪郭の 上に のって、段が 首の うしろに 沈んで 見えた。
       ★首は 8×7。だんらく4もやの 12×10 より ほそい。 */
    topBefore:
      `<rect x="46" y="20" width="8" height="7" fill="#B5A7C8" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="46" y="67" width="8" height="7" fill="#B5A7C8" stroke="${INK}" stroke-width="3"/>`,
    /* ★ここが いちばん ぶつかる ところ。
       ★だんらく4もや（4年こくご・#886644・**まったく おなじ
       大きさの** ブロック 52×22 が 3つ たてに ならび、12pxの 首で
       つながる。首に クリームの よこ線）とは、
       ①3つの 大きさが **ぜんぶ ちがう**（28×16 ／ 72×40 ／ 46×14）。
         よこはばが 28 → 72 → 46 と 変わるので、48pxでも
         「はじめ・中・おわり の やくわりが ちがう」が 見える
       ②まん中の 段に **四角い あなが あいて いて 背景が 見える**
         （だんらく4もやは 3つとも ふさがって いる）
       ③顔が **まん中の 大きい 段**に ある（だんらく4もやは
         いちばん 上の 段が 顔）
       ④しるしが 首では なく **段の 中**（上の段 1本・下の段 2本）
       ⑤色が こい 茶（L40）→ うすい むらさき（L72・ΔE 35.7）
       の 5つでちがう。
       ★だんらくもや（3年こくご・#1430E0・まったく おなじ 38×21 が
       3つ、9pxの すきまを あけて **ばらばらに うく**）とは、
       ①首で つながって いて シルエットが ひとつづき
       ②大きさが ぜんぶ ちがう
       ③あなが ある
       ④色が こい あお（L48）→ うすい むらさき（ΔE 43.8）でちがう。
       ★しめ4こくごもや（4年の まとめ・#543F69・たてに 重なった
       3段の 台。96 → 68 → 40 と **だんだん せまく** なる。
       すきまも 首も ない）とは、
       ①段と 段の あいだに **8pxの 細い 首**が 見える
       ②大きさが 小 → 大 → 中 で、だんだん せまくは ならない
       ③あなが ある
       ④大きさが 96×90 → 72×84 でこちらが 小さい の 4つでちがう。
       ★せつめいもや（2年こくご・#CFE8D8・大きさの ちがう はこが
       3つ、すみあおの **矢じるし 3本**で つながる。はこは ばらばらの
       いちに ちらばる）とは、
       ①3つが **たて一れつに そろって いる**（ちらばって いない）
       ②矢じるしが 1つも ない（つなぎは まっすぐな 首）
       ③あなが ある の 3つでちがう。
       ★ばいすう系（p1・#8585FF・おなじ 四角が 右へ 3つ だんだん
       大きく なる）とは、ならびが **よこでは なく たて** で、
       しかも 大きさが 小→大→中 の 山がたに なる ところでちがう。 */
    body:
      `<rect x="36" y="4" width="28" height="16" rx="5" fill="#B5A7C8" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M20 27H80Q86 27 86 33V61Q86 67 80 67H20Q14 67 14 61V33Q14 27 20 27Z` +
      `M56 36H80V58H56Z" fill-rule="evenodd" fill="#B5A7C8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="27" y="74" width="46" height="14" rx="5" fill="#B5A7C8" stroke="${INK}" stroke-width="3"/>`,
    /* ★あなは **右より**（x56〜80）。まん中に 置くと 口の すぐ下に
       大きな 四角が ならんで、110pxで「とても 大きく あけた 口」に
       見えた。顔を 左（x28・x44）に よせて、あなを 右に ずらすと
       「顔の よこに あなが ある」に 見えた。
       ★はじめ あなを 16×12 に したら、48pxで ただの こい しるしに
       見えて「ぬけて いる」が 分からなかった。24×22 まで 大きく
       すると 背景が はっきり 見えて、シルエットが「わく」に なった。
       ★しるしは 上の 段に 1本、下の 段に 2本。長さも 14／28／20 と
       ぜんぶ ちがう。 */
    mark:
      `<path d="M43 12h14" fill="none" stroke="${MARK_KOUSEI}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M36 79h28M36 84h20" fill="none" stroke="${MARK_KOUSEI}" stroke-width="3.4" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[28, 38, 5.2], [44, 38, 5.2]],
    mouth: [36, 50],
    cheek: [[19, 49], [51, 49]],
    sproutAt: [50, 4],
    /* ★あしを x30・x70 に したら、下の 段（x27〜73）の まうしろに
       入って なかまの姿で まったく 見えなかった。
       x20・x80 に ひろげて 段の 外へ 出した。 */
    feet: [20, 80],
    feetY: 90,
    drop: 3,
  },

  /* q19 かん字（のこりの かん字）
     － たいこ（たるがた）の 体に、いろいろな かたちが 8つ */
  nokori5moya: {
    color: "#C29589",
    soft: "#DEC3BC",
    topBefore: "",
    /* ★輪かくは **たいこ（たるがた）**。上べりと 下べりは
       x24〜76 で まっすぐ、左右の へりが 外へ ふくらんで
       y48 で x10〜90 まで ひろがる。
       よこはばが 52 → 80 → 52 と 変わるので、
       48pxでも「よこが ふくらんで いる」が 見える。
       ★のこり4もや（4年こくご・#93BEB7・**八かくけい**。かどを
       4つ 切って ななめの へりが 4本）とは、
       ①へりが ななめの **直線**では なく **そった 曲線**
       ②上べり・下べりが 52 しか なく、八かくけい（上べり 48・
         よこ 88）より ずっと すぼまって 見える
       ③かたちの かずが **8つ**（のこり4もやは 7つ）で、
         しかも **たて2れつ よこ4つ の きちんとした 2段**に
         ならぶ（のこり4もやは 上4つ・下3つ の ばらばら）
       ④色が うすい みどり青（h170）→ くすんだ あか（h13）で
         ΔE 34.8 の 4つでちがう。
       ★のこり3もや（3年こくご・#0B5C00・まっくらな **角丸四角**＋
       クリームの かたち 6つ）とは、
       ①輪かくが 角丸四角では なく たいこ（へりが ふくらむ）
       ②かたちが 6つでは なく **8つ**
       ③体が まっくら（L18）→ 明るい（L65）で、
         しるしの 色が クリーム ↔ こい色 で ちょうど 逆
       の 3つでちがう。 */
    body: `<path d="M24 10H76Q104 48 76 86H24Q-4 48 24 10Z" fill="#C29589" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★かたちは **8つ**。上の れつ（y48〜62）が
       まる・四角・▲・◇、下の れつ（y66〜80）が
       十字・たてぼう・▼・よこぼう。
       **たてぼうと よこぼうを 両方 入れた**ので、のこり4もやの
       7つ（よこぼうだけ・ドームが ある）とは 中身も ちがう。
       ★はじめ 10こ 入れたら 48pxで ただの あみ目に 見えたので
       8つに して すきまを 作った。
       ★たいこは 上下で すぼまるので、下の れつは x21〜80 の
       中に おさめた（はじめ x16 から 置いたら そった へりから
       はみ出した）。 */
    mark:
      `<circle cx="20" cy="55" r="7" fill="${MARK_NOKORI}"/>` +
      `<rect x="32" y="48" width="14" height="14" fill="${MARK_NOKORI}"/>` +
      `<path d="M57 48 64 62H50Z" fill="${MARK_NOKORI}"/>` +
      `<path d="M78 48 86 55 78 62 70 55Z" fill="${MARK_NOKORI}"/>` +
      `<path d="M27 66v14M20 73h14" fill="none" stroke="${MARK_NOKORI}" stroke-width="5" stroke-linecap="round"/>` +
      `<rect x="40" y="66" width="7" height="14" rx="3.5" fill="${MARK_NOKORI}"/>` +
      `<path d="M51 66H65L58 80Z" fill="${MARK_NOKORI}"/>` +
      `<rect x="66" y="70" width="14" height="7" rx="3.5" fill="${MARK_NOKORI}"/>`,
    topAfter: "",
    eyes: [[41, 28, 5.2], [59, 28, 5.2]],
    mouth: [50, 39],
    cheek: [[24, 38], [76, 38]],
    sproutAt: [50, 10],
    feet: [36, 64],
    feetY: 90,
    drop: 2,
  },

  /* q20 どんな 人かを 想ぞうする
     － 人の形が 3まい かさなる（うしろの 2まいは こい ピンク） */
  jinbutsuzoumoya: {
    color: "#F1DADF",
    soft: "#F8ECEF",
    /* ★うしろの 層 2まいを **先に** 描く。
       左うえ（−14,−2）と 右した（＋14,＋6）に ずらして あり、
       どちらも こい ピンク（#D3A9B6）。まん中の 1まいだけが
       体の 色（#F1DADF）で、そこに 顔が ある。
       「同じ 人が 3重に ぼやけて 見える」＝ 想ぞう。
       ★ずれを ±14 に したのは、頭が **半分 かくれる** ように
       するため。はじめ ±24 に したら、48pxで「3びきの
       小さい もやが ならんで いる」に 見えて 1体に 見えなかった。
       ★じんぶつ4もや（4年こくご・#7EA081・おなじ 大きさの
       **まるが 2つ** 左右に ならび、8pxの すきまが あく。
       顔が 2つ・目が 4つ・口が 2つ・あいだに こい たて線）とは、
       ①まるでは なく **頭＋かたの ある 人の形**
       ②かずが 3まい
       ③すきまが なく **重なって いる**
       ④顔は **1つ**（目は 2つ・口は 1つ）
       ⑤色が くすんだ 緑（L56）→ うすい ピンク（L90・ΔE 37.2）
       の 5つでちがう。
       ★れつもや（1年さんすう・#B07FC9・ちいさい体 4つが 手を
       つないで よこに ならぶ）とは、手を つないで いないし、
       かずも 3まいで、しかも 上下にも ずれて いる ところでちがう。
       ★たとえもや（5年こくご q09〜q15・#1F62FF・かどを ななめに
       切った 板＋おなじ かたちの うすい 影が 1まい）とは、
       ①板では なく **人の形**
       ②影が 1まいでは なく **2まい**（ぜんぶで 3まい）
       ③ずれが 右うえ だけでは なく **左うえと 右した の 両方**
       の 3つでちがう。 */
    topBefore:
      `<path d="M22 54Q22 40 36 40Q50 40 50 54V78H22Z" fill="${ZOU_BACK}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>` +
      `<circle cx="36" cy="26" r="13" fill="${ZOU_BACK}" stroke="${INK}" stroke-width="2.8"/>` +
      `<path d="M50 62Q50 48 64 48Q78 48 78 62V86H50Z" fill="${ZOU_BACK}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>` +
      `<circle cx="64" cy="34" r="13" fill="${ZOU_BACK}" stroke="${INK}" stroke-width="2.8"/>`,
    body:
      `<path d="M33 58Q33 42 50 42Q67 42 67 58V82H33Z" fill="#F1DADF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="50" cy="28" r="15" fill="#F1DADF" stroke="${INK}" stroke-width="3"/>`,
    /* ★おなかの しるしは 1本だけ。
       3まい 重なって いる ところが もう もように なって いる ので、
       たくさん 入れると 48pxで ただの ごちゃごちゃに 見えた。
       「？」の かわりの ひとふで（上が まるく 下が まっすぐ）。 */
    mark: `<path d="M44 62q0-7 6-7 6 0 6 6 0 5-6 7v4" fill="none" stroke="${MARK_HANASHI}" stroke-width="3.6" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[43, 25, 5], [57, 25, 5]],
    mouth: [50, 36],
    cheek: [[37, 34], [63, 34]],
    sproutAt: [50, 14],
    feet: [30, 70],
    feetY: 91,
    drop: 2,
  },

  /* q21 伝記を 読む
     － 上が Λ に もり上がった 本の 上に、顔の ある 人の形が 1つ 立つ */
  denkimoya: {
    color: "#ECFE90",
    soft: "#F4FEC6",
    /* ★人を **先に** 描いて、本を あとに かさねる。
       こうすると 本の 上べりの 線が 人の あしの 前に 来て、
       「本の 上に 立って いる」に 見える。
       ★顔は **人**に ある。ここが いちばん 大きな ちがい。
       ものがたり4もや・ものがたり3もや・ばめんもや（ひらいた本）は
       ぜんぶ **本に 顔が ある**。 */
    topBefore:
      `<path d="M36 54Q36 38 50 38Q64 38 64 54V70H36Z" fill="#ECFE90" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="50" cy="20" r="15" fill="#ECFE90" stroke="${INK}" stroke-width="3"/>`,
    /* ★本の 上べりは **Λ（まん中が もり上がる）**。
       ★ものがたり4もや（4年こくご・#60908C・ひらいた本。
       上べりは **V**（まん中が へこむ）・下べりは まっすぐ。
       本から クリームの **ふきだしが 2つ** 立ち上がる）とは、
       ①上べりが V では なく **Λ**（上下 さかさま）
       ②上に 立つのは ふきだしでは なく **人の形 1つ**
       ③顔が 本では なく 人に ある
       ④色が くすんだ 緑青（L47）→ きみどり（L78・ΔE 38.9）
       の 4つでちがう。
       ★ものがたり3もや（3年こくご・#9BC695・ひらいた本。
       上べりも 下べりも V。本の 外・上に こい緑の **とがった 山**と
       クリームの **まるい つき**が うかぶ。顔は とじ目を またいで
       本の まん中）とは、
       ①上べりが Λ
       ②上に あるのは 山と つきでは なく **人の形 1つ**（頭が まるく、
         下に かたと 胴が ある ので「山」には 見えない）
       ③顔が 人に ある
       ④下べりが V では なく まっすぐ（かど rx6）の 4つでちがう。
       ★ばめんもや（2年こくご・#6B4523・ひらいた本の 体。
       左の ページが 顔）とは、顔が 本では なく 上に 立つ 人に
       ある ところと、色が こい茶 → きみどり（ΔE 58.3）でちがう。
       ★おはなしもや（1年こくご・#A892D8・ふきだし）とは
       シルエットが まるごと ちがう。 */
    body: `<path d="M4 74 50 56 96 74V80Q96 86 90 86H10Q4 86 4 80Z" fill="#ECFE90" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★ページの 線は 上べりの かたむきに そって 1本ずつ（左・右）。
       ★はじめ 左右 2本ずつ（ぜんぶで 4本）入れたら、
       48pxで ただの こい しましまに 見えて、本の へりと
       混ざった。1本ずつに すると 本の かたちが のこった。 */
    mark: `<path d="M12 79 40 68M88 79 60 68" fill="none" stroke="${MARK_DENKI}" stroke-width="3.6" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[43, 18, 5], [57, 18, 5]],
    mouth: [50, 28],
    cheek: [[37, 27], [63, 27]],
    sproutAt: [50, 6],
    feet: [30, 70],
    feetY: 91,
    drop: 2,
  },

  /* q22 5年の まとめ
     － 旗。左に たての ぼう、右に うねる はた。7体で いちばん 大きい */
  shime5jpmoya: {
    color: "#FED4A9",
    soft: "#FEE7D2",
    /* ★ぼうは 体より **先に** 描く。はたが ぼうの 上に かさなるので
       「ぼうに はたが ついて いる」に 見える。
       ぼうは こい色（#6B3209）。うすい あんず色の はたの 上で
       いちばん はっきり 出る（コントラスト比 7.3）。 */
    topBefore: `<rect x="2" y="4" width="11" height="92" rx="5.5" fill="${MARK_SHIME}" stroke="${INK}" stroke-width="2.5"/>`,
    /* ★大きさは x2〜98・y4〜96（96×92）で、この 7体で いちばん 大きい。
       （5年さんすうの しめ5もや も 96×92 なので、
         「ぜんぶで いちばん」とは 言わない。かたちで 分ける）
       ★シルエットは **旗**。まだ だれも つかって いない。
       まとめキャラ 8体は まる／まる／V／門／ひょうたん／盾／
       とんがり板／3段の台 で、9体めの この子だけが 旗。
       ★はたは よこ 1本の うねる 帯（あつさ 52）。上べりは
       「山 → たに」、下べりも 同じ はこびなので、
       どこを 切っても あつさが 52 で そろう（＝はたが はためく）。
       よこはばは ずっと 85 で、たての いちが
       x13で y24〜76 → x35で y15〜67 → x79で y32〜84 と うねる。
       ★はじめ 上べりだけ うねらせて 下べりを まっすぐに したら、
       48pxで「上が デコボコの 板」に 見えて、たすもや（1年・上が
       デコボコ4つ）や すがたもや（2年・上べりが 雲の デコボコ）と
       かぶった。下べりも 同じ はこびで うねらせると、
       帯ぜんたいが ななめに うねって「旗」に 見えた。
       ★おともや（2年こくご・#FF6A13・ふとい リボンが 左から 右へ
       うねる）とは、
       ①左に **たての ぼう**が ある（おともやに ぼうは ない）
       ②うねりが 1山 1たにで、リボンのように 4回 上下しない
       ③色が あざやかな だいだい（L54）→ うすい あんず（L83）
       の 3つでちがう。
       ★みせもや（2年こくご・#1B2A6B・のれん。**よこの 木の ぼうが
       上に** あって 布が 下がる）とは、ぼうが **たて**で、
       しかも 左に ある ところでちがう。
       ★ふね系（かたもや・ほばしらと 白い ほ）とは、下に ふねの
       どうが なく、ぼうが 上へ つき出さない ところでちがう。 */
    body: `<path d="M13 24Q35 6 57 24Q79 42 98 20V72Q79 94 57 76Q35 58 13 76Z" fill="#FED4A9" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは **こい色の 四角 5つ**（5年の 5）が はたの 中を
       よこに 1れつ。はたの うねりに そって y が 54／50／62／66／66 と
       上下するので、「はたが はためいて いる」も いっしょに 見える。
       ★まとめもやは 輪＋記号 4つ、そつもやは もじ 4つ、
       しあげもやは 道具の わく 3つ、たびだちもやは 矢＋よこ線、
       しめもやは たてぼう 3本、しめ3もやは Λ 2本、
       しめ4もやは「4」の 3本線、しめ4こくごもやは ◇ 1つ、
       しめ5もやは 五かくけいの わく 1つ なので、
       **かぞえられる 四角 5つ**は この子だけ。
       ★はじめ まん中の 四角を y58 に 置いたら、口（y54）の
       4px 下に 来て、48pxで「口が 2つ」に 見えた。y62 まで
       下げて 口から はなした。
       ★はじめ 四角を 7×7 に したら 48pxで 3.4px に なって
       点に 見えた。9×9 に すると 四角だと わかった。 */
    mark:
      `<rect x="18" y="54" width="9" height="9" fill="${MARK_SHIME}"/>` +
      `<rect x="34" y="50" width="9" height="9" fill="${MARK_SHIME}"/>` +
      `<rect x="50" y="62" width="9" height="9" fill="${MARK_SHIME}"/>` +
      `<rect x="66" y="66" width="9" height="9" fill="${MARK_SHIME}"/>` +
      `<rect x="82" y="66" width="9" height="9" fill="${MARK_SHIME}"/>`,
    topAfter: "",
    eyes: [[40, 42, 5.6], [56, 42, 5.6]],
    mouth: [48, 54],
    cheek: [[30, 52], [64, 52]],
    /* ★はっぱの めは はたの 上べり（x50 で y19）から 出す。
       y4 から 出すと 100×100 の 外に はみ出して 切れる。 */
    sproutAt: [50, 19],
    feet: [30, 70],
    feetY: 92,
    drop: 3,
  },
};

/* ---------- 組み立て（これまでのファイルと 同じ） ---------- */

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
   5年 こくご q16〜q22 の もやもや 7体（これで 5年こくごが そろう）
   ============================================================ */
export const MOYA_ART_Q3 = {
  kurashi5moya: {
    name: "くらし5もや",
    unit: "q16",
    note: "かん字（くらしと きまり）。のきが 左右に 14ずつ はみ出す 家。屋根は よこ92 の さんかくで そこが 顔、かべは よこ64。かべに こい ゆかの 線 1本と こい とびらが 1つ",
    svg: normalArt(PARTS.kurashi5moya),
    friendSvg: friendArt(PARTS.kurashi5moya),
    color: PARTS.kurashi5moya.color,
  },
  hanashiai5moya: {
    name: "はなしあい5もや",
    unit: "q17",
    note: "話し合って 考えを 広げる。しっぽの ある ふきだしが 2つ、ななめに かさなって まん中で 重なる。顔は 左の ふきだし、右の ふきだしには こい よこ線が 2本",
    svg: normalArt(PARTS.hanashiai5moya),
    friendSvg: friendArt(PARTS.hanashiai5moya),
    color: PARTS.hanashiai5moya.color,
  },
  kousei5moya: {
    name: "こうせい5もや",
    unit: "q18",
    note: "文章の 組み立てを 考えて 書く。大きさの ちがう 3段（28×16／72×40／46×14）が 8pxの 細い 首で たてに つながる。まん中の 大きい 段が 顔で、その 右に 四角い あなが あいて わくに なる",
    svg: normalArt(PARTS.kousei5moya),
    friendSvg: friendArt(PARTS.kousei5moya),
    color: PARTS.kousei5moya.color,
  },
  nokori5moya: {
    name: "のこり5もや",
    unit: "q19",
    note: "かん字（のこりの かん字）。たいこ（たるがた）の 体。上べりと 下べりは まっすぐで、左右の へりが 外へ ふくらむ。中に こい色の かたちが 8つ（まる・四角・▲・◇／十字・たてぼう・▼・よこぼう）",
    svg: normalArt(PARTS.nokori5moya),
    friendSvg: friendArt(PARTS.nokori5moya),
    color: PARTS.nokori5moya.color,
  },
  jinbutsuzoumoya: {
    name: "じんぶつぞうもや",
    unit: "q20",
    note: "どんな 人かを 想ぞうする。人の形が 3まい かさなる。左うえと 右したの 2まいは こい ピンクの 層、まん中の 1まいだけが 体の 色で 顔が ある。おなかに こい ひとふでの しるし",
    svg: normalArt(PARTS.jinbutsuzoumoya),
    friendSvg: friendArt(PARTS.jinbutsuzoumoya),
    color: PARTS.jinbutsuzoumoya.color,
  },
  denkimoya: {
    name: "でんきもや",
    unit: "q21",
    note: "伝記を 読む。上べりが Λ に もり上がった ひらいた 本。その 上に 人の形が 1つ 立ち、顔は 本では なく 人に ある。本に こい ページ線が 左右 1本ずつ",
    svg: normalArt(PARTS.denkimoya),
    friendSvg: friendArt(PARTS.denkimoya),
    color: PARTS.denkimoya.color,
  },
  shime5jpmoya: {
    name: "しめ5こくごもや",
    unit: "q22",
    note: "5年の まとめ。旗。左に こい色の たての ぼう、右に うねる はた（あつさ 52 の 帯が 1山1たに うねる）。はたの 中に こい色の 四角が 5つ よこ一れつ。96×92 で この 7体で いちばん 大きい",
    svg: normalArt(PARTS.shime5jpmoya),
    friendSvg: friendArt(PARTS.shime5jpmoya),
    color: PARTS.shime5jpmoya.color,
  },
};

export const MOYA_ORDER_Q3 = [
  "kurashi5moya",
  "hanashiai5moya",
  "kousei5moya",
  "nokori5moya",
  "jinbutsuzoumoya",
  "denkimoya",
  "shime5jpmoya",
];

export const MOYA_NAMES_Q3 = Object.fromEntries(
  MOYA_ORDER_Q3.map((id) => [id, MOYA_ART_Q3[id].name]),
);

/* こくごの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtQ3(id, mood = "normal", size = 100) {
  const a = MOYA_ART_Q3[id] || MOYA_ART_Q3.kurashi5moya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
