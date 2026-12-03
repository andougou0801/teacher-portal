/* ============================================================
   ことばのまち ／ 4年 こくご t09〜t15 の もやもや 7体
   ------------------------------------------------------------
   ・決まりは これまでの ファイル（moya-art.js／moya-art-jp*.js／
     moya-art-m*.js／moya-art-g2*.js／moya-art-w*.js／moya-art-x*.js／
     moya-art-y*.js／moya-art-z*.js）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     <g> / transform / filter / mask / gradient は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【色の こと：ここは 正直に 書いておく】
     しじは「色あい 200〜250・彩度 25〜55 の にごった 青〜青むらさき」
     「どの 既存色からも ΔE 25 以上」だった。
     moya-art*.js の 色を ぜんぶ CIELab に なおして しらべた
     （しらべ はじめた ときは 147体。ほかの 絵係の z1／t1／t3 が
      そろった さいごに もう一度 測って 170体。
      ★この さいごの ひと測りで、じょうほうもやの はじめの 色
      #373154 が t3 の しめ4こくごもや #4D3960 と ΔE 7.6 しか
      はなれて いない ことが 分かったので、#2C3B58 に 取りかえた
      （しめ4こくごもや まで ΔE 14.8 に なった）。
      ほかの 6色は 2回とも 同じ 最小ΔE だった）ところ、
     ★この はんいでは ΔE 25 は どう 置いても 作れない。
       h200〜250・s25〜55・L を 1きざみで ぜんぶ（約 2万 とおり）
       しらべて、既存147色への 最小ΔE が いちばん 大きい 点を さがしても
       23.1（くらい ほう）、まん中あたりの 明度では 15〜17 しか なかった。
       この はんいには すでに 35色 入って いる（kurisagemoya h253 l59／
       jikanmoya h220 l44／kukumoya h207 l55／baimoya h243 l40／
       nakamamoya h208 l78／junbanmoya h207 l64／gaimoya h217 l57／
       machimoya h207 l50／tsunagimoya h232 l48／hyakumoya h221 l68／
       tsukaimoya h204 l32／tsunagi2moya h222 l53／shizen2moya h219 l53／
       misemoya h229 l26／jitenmoya h211 l27／manabi3moya h211 l54／
       danrakumoya h232 l48／kosoadomoya h210 l89／kazumoya h206 l70／
       hikimoya h213 l72／kasamoya h229 l76／matomarimoya h264 l38 …）。
     ★そもそも 既存147色 どうしの「いちばん近い となりとの ΔE」は
       中央値が 15.3、いちばん 近い 組は 3.2（daremoya と その となり）。
       147色の 集まり 自体が ΔE 25 で ならんで いない。
     ★なので この ファイルは「はんいの 中で 最小ΔE を 最大に する」
       やりかたで 7色を えらび、実測値を そのまま 下に 書いた。
       足りない ぶんは **明度を 7段に ちらす**ことと、
       **見分けを ぜんぶ 形で つける**ことで うめて ある。
       （色は さいごの 手がかり。48pxの 見分けは 形で 決まる）

       kojimoya        #2A3892（h232 s55 l37）最小ΔE 15.7（baimoya #332EA0）
       youyaku4moya    #B5BBE8（h233 s52 l81）最小ΔE 12.9（kasamoya #9AA8E8）
       kimochi4moya    #9398BE（h232 s25 l66）最小ΔE 15.3（kasamoya #9AA8E8）
       keitai4moya     #576794（h224 s26 l46）最小ΔE 17.2（jitenmoya #174373）
       haiku4moya      #6153C1（h248 s47 l54）最小ΔE 16.1（baimoya #332EA0）
       jouhoumoya      #2C3B58（h220 s33 l26）最小ΔE 13.0（jitenmoya #174373）
       hanashiai4moya  #101032（h239 s52 l13）最小ΔE 22.1（shime4jpmoya #4D3960）
       → 明度は 13／26／37／46／54／66／81。7体が ぜんぶ ちがう 段に いる。
         48pxで いちばん 効く「明るさの 段ちがい」は これで 作って ある。
       → 7体どうしの ΔE は いちばん 近い 組が 12.9（kimochi4moya ↔
         youyaku4moya）。この 2体は 明度が 66 と 81（15ちがい）で、
         しかも 形が「まるい顔＋中に 小さい顔」↔「よこ線 3本＋短い線」で
         まるごと ちがう。

   ・【すでに ある 147体と ぶつかりそうな ところ（自分で しらべた）】
     147体の note を ぜんぶ 読んで、自分の 7体に 形が にて いる ものを
     ひろった。下の 1体ずつの めもに「どこが どう ちがうか」を 書いた。
       まきもの系   … kotowazamoya（3年・よこ長の まきもの）／
                      mukashimoya（1年・よこに ひらいた まきもの）
       しぼる系     … youyakumoya（3年・じょうご）／daijimoya（虫めがね）/
                      matomarimoya（上が ひろい 台形の かご）
       顔だけ系     … kimochi3moya（3年・r41の まんまる＋まゆ2本）／
                      kimochimoya（3年・たてに うねる 帯）／
                      asobimoya（まるい体 2つが ななめに かさなる）
       おじぎ系     … keitai3moya（3年・ふとい く形）／teineimoya／
                      teinei2moya
       たんざく系   … tankamoya（3年・上が とがった たて長 1まい）／
                      meetorumoya（上下が とがった たて長）／
                      teepumoya（よこ長の 帯 2本）
       てんびん系   … kuraberu3moya（3年・かたむいた はり＋ぶら下がる
                      皿 2まい）／kurabemoya（はり＋ぶら下がる 玉 2つ）／
                      kuramoya2
       なかま系     … nakamamoya（玉 3つが よこに よりそう）／
                      ichimoya（ちいさい体 4つが 手を つないで よこ一れつ）／
                      nakama4moya（t1・まん中が ぬけた 大きな 輪の
                      あなの 中に こい 丸 3つ）
       ★さいごに z1／t1／t3 が そろって から もう一度 見なおして、
         つぎの 3つが あたらしく 近いと 分かった。1体ずつの めもに
         どこが ちがうかを 書いた。
       たて2つ系   … setsumei4moya（t1・うすい ベージュ #EFDED2 明度88・
                      たて長の 紙が 2まい よこに ならび、あいだの
                      すきまに こい たて線が 1本）
                      → じぶんの kojimoya と haiku4moya が ここ。
       3だん系     … danraku4moya（t1・茶 #886644 明度40・おなじ
                      大きさの 四角い ブロック 3つが たてに ならび、
                      あいだを ほそい つなぎで つなぐ。顔は 上）
                      → じぶんの youyaku4moya が ここ。
       まる2つ系   … jinbutsu4moya（t3・おなじ まるが 2つ 左右に）
                      → じぶんの kimochi4moya は まるが 1つなので
                        ぶつからない。

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";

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

/* クリーム色の しるし。これまでの ファイルと 同じ。 */
const CREAM = "#FFF4E2";

/* ようやく4もや だけが つかう しるしの 色。
   体が 明度81 と うすいので、クリームの しるしは 48pxで 消えて しまう。
   にけにけもや（明度89・こい ワイン #8A2233）、せつめいもや（明度86・
   すみあお #2E4A63）、いんようもや（明度86・こい緑 #2E4A12）と 同じ 考えで、
   こちらは おなじ 青むらさき がわの いちばん こい すみ色に して ある。 */
const YOU_MARK = "#20265C";

/* じょうほうもや だけが つかう、紙の 上の もじの 色。
   クリームの 紙（明度95）の 上に のせるので、体と 同じ こい色。 */
const PAPER_LINE = "#2C3B58";

/* ---------- 7体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* t09 ことわざと こじせいご
     － 古い まきものが 2本。どちらも たてむき（たて長）に 立って
       ならぶ。左が 高くて そこが 顔、右は ひくくて ほそい */
  kojimoya: {
    color: "#2A3892",
    soft: "#8E97D1",
    topBefore: "",
    /* ★ことわざもや（3年・y10・うすい ライラック #E3CBF6）は
       **よこ長の まきもの 1本**（体は 72×26 の よこ帯）で、
       まるまった はしが 左うえ（cx23 cy31）と 右した（cx78 cy72）に
       **ななめの Z**に ならぶ。
       こちらは まるごと 向きを かえて、**たて長の まきものを 2本**
       よこに ならべた。48pxの シルエットで くらべると
       「よこ 1本の 帯（ねて いる）」↔「たて 2本の はしら（立って いる）」
       で、ぱっと 見た かたちが 90度 ちがう。
       ★むかしもや（1年・よこに ひらいた まきもの・左下と 右上の
       はしが くるんと まるまる）とも、同じ 理由で 向きが ちがう。
       ★たびだちもや（2年の まとめ・門・はしら 2本）とは、
       上に かさ木（よこに わたる 屋根）が ない ところでちがう。
       こちらの 2本は てっぺんが つながって いない。
       ★2本の 高さを わざと そろえなかった（左 y18〜82・右 y32〜72）。
       そろえると「門」や「はしら 2本」に 見えて しまう。
       ★★じぶんの はいく4もや（たんざく 2まい）と かぶらない ように
       ここを 作りなおした。はじめ まきものを ただの
       「たて長の 四角 2つ＋クリームの よこ線」に したら、
       48pxで はいく4もや（たんざく 2まい）と ほとんど 同じに 見えた。
       なおした ところは 2つ：
       ①まるまった はし（楕円）を **体より ずっと 太く** した
         （左は 体 26 に たいして はしが 40、右は 体 18 に たいして
         はしが 30）。シルエットが 上と 下で ふくらむ
         「糸まき」の かたちに なり、まっすぐな たんざくと
         ぱっと 見て 分かれる。
       ②体の クリームの よこ線（もじ）を **ぜんぶ やめた**。
         まきものは まいて あって もじが 見えない、という 理屈。
         クリームは 4つの はしの「紙の はし」の 線だけ。
         これで「おなかに よこ線が ならぶ」のは はいく4もや だけに なる。
       ★せつめい4もや（t1・うすい ベージュ #EFDED2・たて長の 紙 2まい）
       とは、
       ①上と 下の はしが 体より 太く ふくらむ（あちらは まっすぐな
         角丸の 四角 2まい）
       ②あいだの すきまに なにも ない（あちらは こい たて線が 1本
         通って いる）
       ③明度が 88 → 37 で まっ反対 の 3つでちがう。 */
    body:
      `<rect x="19" y="18" width="26" height="64" rx="3" fill="#2A3892" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="62" y="32" width="18" height="40" rx="3" fill="#2A3892" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★まるまった はしは **体より あとに** 描く。先に 描くと
       体の 輪郭が 上に のって、はしが 体の うしろに 沈んで 見えた。
       ★はしは よこ長の 楕円（まきものを よこから 見た かたち）。
       上と 下の 両方に つける ので、48pxでも「たてに 立って いる
       まきもの」に 見える。
       ★楕円の 中の クリームの 線は「まいて ある 紙の はし」。
       4つ ぜんぶに 入れた。 */
    topAfter:
      `<ellipse cx="32" cy="18" rx="20" ry="8.5" fill="#2A3892" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="32" cy="82" rx="20" ry="8.5" fill="#2A3892" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="71" cy="32" rx="15" ry="7" fill="#2A3892" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="71" cy="72" rx="15" ry="7" fill="#2A3892" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M25 18h14M25 82h14" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M66 32h10M66 72h10" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round"/>`,
    eyes: [[25, 40, 4.6], [39, 40, 4.6]],
    mouth: [32, 51],
    cheek: [[22, 50], [42, 50]],
    sproutAt: [32, 12],
    /* ★あしは 2本とも 左の（大きい ほうの）まきものの 下。
       はじめ x62 にも 出したら、右の まきものは 下の はしが y79 で
       高い ので、あしだけが ぽつんと はなれて うかんで 見えた。 */
    feet: [24, 44],
    feetY: 93,
    drop: 3,
  },

  /* t10 ようやくする
     － おなじ 長さの よこ線が 3本、その下に 1本だけの 短い線。
       短い線が 顔。じょうごの かたちには して いない */
  youyaku4moya: {
    color: "#B5BBE8",
    soft: "#DCDFF4",
    topBefore: "",
    /* ★ようやくもや（3年・y11・こい緑 #476F39）は **じょうご**。
       上が 大きな ▽（8,11 → 92,11 → 60,48 → 40,48 の ベタの 三角）、
       その下に よこ18 の ほそい くび（18×18）、さらに 下に
       角丸の はこ（56×26）。中の クリームの よこ線は 体の 中に あって
       60 → 44 → 28 と みじかく なる。
       つまり あちらの 上はんぶんは **ふさがった 三角の 面**。
       こちらは しじ どおり **線だけの 見せ方**に した：
       ①上は 三角では なく、**はなれた よこ線 3本**。
         あいだが 8px あいて いて 背景が すけるので、48pxの
         シルエットが「しましま」に なる（あちらは ベタの ▽）。
       ②よこ線 3本は **ぜんぶ おなじ 長さ（80）**。
         わざと みじかく して いかない。長さが だんだん へると
         じょうごの かたちに 見えて しまうから。
         「しぼられる」のは **さいごの 1回だけ**（80 → 44）。
       ③くびが ない（くびれた ほそい 四角は ひとつも ない）。
       ★だいじもや（虫めがね・ふとい わく＋左下の え）とは、
       まるい わくが ひとつも ない ところでちがう。
       ★まとまりもや（上が ひろい 台形の かご＋ふちの 玉 4つ）とは、
       ①台形の 面が ない（線 3本）
       ②玉が ない の 2つでちがう。
       ★線の 高さは 9、あいだは 8。はじめ 高さ12・あいだ5 に したら
       48pxで くっついて「ふとい 1まいの 板」に 見えた。
       あいだを 8 まで ひろげて、やっと 3本が 数えられた。
       ★だんらく4もや（t1・茶 #886644 明度40・おなじ 大きさの
       四角い ブロックが 3つ たてに ならび、あいだを ほそい つなぎで
       つなぐ。顔は いちばん 上）とは、
       ①1つ1つの かたちが ちがう（こちらは 80×9 の **ほそい 線**、
         あちらは 52×22 の **ずんぐりした ブロック**）
       ②かずが 4つ（3本の 線＋下の 短い 線）。あちらは 3つ
       ③あいだに つなぎが ない（あちらは つなぎの 四角が 2つ ある）
       ④顔が **いちばん 下**（あちらは いちばん 上）
       ⑤明度が 40 → 81 の 5つでちがう。 */
    body:
      `<rect x="10" y="8" width="80" height="9" rx="4.5" fill="#B5BBE8" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="10" y="25" width="80" height="9" rx="4.5" fill="#B5BBE8" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="10" y="42" width="80" height="9" rx="4.5" fill="#B5BBE8" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="28" y="58" width="44" height="30" rx="14" fill="#B5BBE8" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは 1本だけ。すみ色（#20265C）で、短い線の 中の 下に。
       クリームに したら 48pxで きれいに 消えた。
       「3本 ある 上」と「1本に なった 下」の 対比を 1本で 言う。 */
    mark: `<path d="M41 81h18" fill="none" stroke="${YOU_MARK}" stroke-width="4.5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[40, 68, 5], [60, 68, 5]],
    mouth: [50, 77],
    cheek: [[33, 76], [67, 76]],
    sproutAt: [50, 58],
    feet: [38, 62],
    feetY: 92,
    drop: 4,
  },

  /* t11 かん字（気もちと うごき）
     － まるい顔の 中に、小さな顔が もう 1つ（右下より）。
       まゆは ない */
  kimochi4moya: {
    color: "#9398BE",
    soft: "#C9CCE2",
    topBefore: "",
    /* ★きもち3もや（3年・y15・あざやかな 若みどり #AFFF8A）は
       **まんまる r41**で、**まゆが ふとい 2本**、目が r9.5 で
       いちばん 大きく、体の 中は **無地**。
       ★まゆを もつのは きもち3もや だけ という 決まりなので、
       こちらは まゆを 1本も つけて いない。
       ★こちらの 決め手は **顔の 中に 小さな顔が もう 1つ**。
       クリームの まる（r13）を 右下より（cx66 cy64）に 置いて、
       中に こい 点 2つと にっこりの 口を 入れた。
       48pxでは 点と 口は つぶれるが、**クリームの まるい しみ**が
       はっきり のこる（26px → 48pxでは 約6px）。
       きもち3もやの おなかは まっさらなので、
       「中に うすい まるが ある／ない」で 分かれる。
       ★体は まんまるでは なく **よこに ひろい 楕円（80×72）**に した。
       きもち3もやは 直径82の 正円なので、ならべると
       「まる」↔「よこに つぶれた たまご」で 輪かくが ちがう。
       ★目は r5.4（きもち3もやは r9.5）。目の 大きさでも 分かれる。
       ★きもちもや（3年・y13・みずいろ #A2F6EF・**たてに うねる 帯**）
       とは、輪かくが「うねる たて帯」↔「よこ長の 楕円」で
       まるごと ちがう。
       ★あそびもや（1年・まるい体 2つが ななめに かさなり、
       白い 輪が つながる）とは、
       ①小さい ほうが 体の **中に すっぽり 入って いる**
         （かさなって はみ出して いない。シルエットは 楕円 1つ）
       ②小さい ほうに **顔が ある**（白い 輪では ない）
       ③大きさの 比が 40:13 で ぜんぜん ちがう の 3つでちがう。 */
    body: `<ellipse cx="50" cy="46" rx="40" ry="36" fill="#9398BE" stroke="${INK}" stroke-width="3"/>`,
    mark: "",
    /* ★小さい顔は **体より あとに** 描く。先に 描くと 体で かくれた。
       ★いちは cx66 cy64。はじめ cx62 cy50 に したら、
       外の 口（y46）と かさなって「口が 2つ」に 見えた。
       右下へ ずらして 顔から はなした。これで 左右 非対しょうにも なる。
       ★中の 点は r2.5。2 に したら 48pxで 消えた。 */
    topAfter:
      `<circle cx="66" cy="64" r="13" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="61" cy="61" r="2.5" fill="${INK}"/>` +
      `<circle cx="71" cy="61" r="2.5" fill="${INK}"/>` +
      `<path d="M61 68q5 4 10 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
    eyes: [[40, 34, 5.4], [60, 34, 5.4]],
    mouth: [50, 46],
    cheek: [[24, 45], [76, 45]],
    sproutAt: [50, 16],
    feet: [38, 62],
    feetY: 90,
    drop: 2,
  },

  /* t12 けいたいと じょうたい
     － 体が 上下 2つに 分かれ、下だけ 角が とがる。
       上は まるい カプセル、下は 角ばって 下の かどが とがる */
  keitai4moya: {
    color: "#576794",
    soft: "#A8B2CE",
    topBefore: "",
    /* ★けいたい3もや（3年・y13・あざやかな 赤むらさき #CE0AFF）は
       **ふとい く形（>）1つ**。ストロークを かさねて 作った
       「上の うで（26,24 → 72,46）＋下の うで（72,46 → 34,76）」で、
       **おじぎして いる** かたち。
       ★ていねいもや（2年・ななめの 体＋かさねた 手）も、
       ていねい2もや（3年・まるい あたまが 左下に ぶら下がる 深い
       おじぎ）も **おじぎ**。
       ★なので こちらは おじぎを やめて、まっすぐ 立った
       **上下 2つに はなれた 体**だけで あらわした。
       ①体が **2つに 分かれて いる**（あいだが y51〜58 の 7px
         あいて、背景が すける）。おじぎの 3体は どれも
         ひとつづきの 体。
       ②上は まるい カプセル（52×40・rx20）、
         下は **角ばった 台形で、下の かど 2つが とがって 外へ
         とび出す**（x12 と x88 の 先が 点）。
         48pxでも「上が まるくて 下が とがって いる」が わかる。
       ③シルエットが ななめでは なく **左右 対しょうで まっすぐ**。
       ★ちょっかくもや（2年・とがった 正方形＋白い 直角の しるしが
       4すみ）の しるしは まねして いない（かどに しるしを 置かない）。
       ★まとまりもや（上が ひろい 台形）とは、
       こちらの 台形は **下が ひろい**（上26〜下 とがり）ので
       向きが 上下 反対。
       ★はじめ あいだを 4px に したら 48pxで くっついて 1つの
       体に 見えた。7px まで ひろげたら はっきり 2つに なった。 */
    body:
      `<rect x="24" y="10" width="52" height="41" rx="20" fill="#576794" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M18 58H82V78L88 88H12L18 78Z" fill="#576794" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★下の 体に クリームの たてぼう 2本（けいたい／じょうたい の 2つ）。
       しめもや（たてぼう 3本）とは かずが ちがう。
       かどには 置かない（ちょっかくもやの しるしと かぶるため）。 */
    mark: `<path d="M38 66v14M62 66v14" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[41, 26, 5.2], [59, 26, 5.2]],
    mouth: [50, 38],
    cheek: [[30, 37], [70, 37]],
    sproutAt: [50, 14],
    feet: [38, 62],
    feetY: 92,
    drop: 3,
  },

  /* t13 短歌と はいく
     － たんざくが 2まい。上べりは そろって いて、長さが ちがう。
       長い ほうが 顔 */
  haiku4moya: {
    color: "#6153C1",
    soft: "#B4ABE2",
    topBefore: "",
    /* ★たんかもや（3年・y14・あざやかな ピンク #FF57B6）は
       **たんざく 1まい**。はば36 の たて長で、**上だけが 三角に
       とがり**（50,6 → 68,25 → 68,88 → 32,88 → 32,25）、
       下べりは まっすぐ。おなかに クリームの よこ線 3本。
       ★こちらの 決め手は しじ どおり **2まい・長さが ちがう**。
       ①まいすうが 2（たんかもやは 1）。48pxでも たての すきま
         （x46〜56 の 10px）が 見えて 2まいに なる。
       ②どちらも **上べりが まっすぐ**（とがって いない）。
         たんかもやは 上が 三角。
       ③長さが ちがう（左 y8〜88 の 80、右 y8〜60 の 52）。
         上べりを そろえて 下べりを そろえない ので、
         48pxでも「かた上がりの 2まい」に 見える。
       ④もじの 本数も ちがう（左 3本・右 2本）。
         5・7・5 と 5・7・5・7・7 の「長さの ちがい」の しるし。
       ★めーとるもや（上下 **両方**が 三角に とがる たて長 1本・
       両べりに 白い めもり）とは、
       とがりが ひとつも ない／2まい ある／めもりが ない でちがう。
       ★てーぷもや（よこ長の 帯 2本）とは 向きが たて↔よこ で 反対。
       ★はじめ すきまを 6px に したら 48pxで 1まいの ふとい 板に
       見えた。10px まで ひろげて やっと 2まいに なった。
       ★せつめい4もや（t1・うすい ベージュ #EFDED2・たて長の 紙 2まい）
       とは、
       ①2まいの 長さが はっきり ちがう（80 と 52。あちらは 72 と 64
         で ほとんど おなじ）
       ②あいだの すきまに なにも ない（あちらは こい たて線が 1本）
       ③おなかの よこ線が クリームで 左 3本・右 2本
         （あちらの 線は こい色で 左 1本・右 2本）
       ④明度が 88 → 54 の 4つでちがう。 */
    body:
      `<rect x="18" y="8" width="28" height="80" rx="4" fill="#6153C1" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="56" y="8" width="24" height="52" rx="4" fill="#6153C1" stroke="${INK}" stroke-width="3"/>`,
    mark:
      `<path d="M25 52h16M25 64h16M25 76h16" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M61 28h14M61 42h14" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[26, 28, 4.8], [40, 28, 4.8]],
    mouth: [33, 39],
    cheek: [[23, 38], [43, 38]],
    sproutAt: [32, 14],
    feet: [32, 62],
    feetY: 92,
    drop: 3,
  },

  /* t14 じょうほうの くらべ方
     － てんびん。はりは まっすぐで、皿が 2つ **上に のって** いる。
       皿の 上に クリームの 紙（左が 高く 右が ひくい） */
  jouhoumoya: {
    color: "#2C3B58",
    soft: "#8E9AB4",
    /* ★くらべる3もや（3年・y14・こい 青むらさき #3A00AD）は
       **かたむいた はり**（8,26 → 92,40）の 両はしから
       **ひらたい 台形の 皿が 2まい ぶら下がる**。皿の 高さが
       ちがって（左 y40 右 y54）、体は ほそい たて長（28×50）。
       ★くらべもや（1年・はりから 大きさ ちがいの 玉 2つが
       ぶら下がる）も「ぶら下がる」かたち。
       ★なので こちらは「ぶら下げ」を やめた：
       ①はりが **まっすぐ 水平**（かたむいて いない）。
       ②皿が はりの **上に のって いる**（下に ぶら下がって
         いない）。48pxでは「ななめの 棒から ぶら下がる」↔
         「まっすぐな 棒の 上に のる」で 向きが 正反対に 見える。
       ③皿の 上に **クリームの 紙**が のって いる。
         これが この子の 決め手なので、48pxで 消えない 大きさに した。
         左の 紙 22×24（48pxで 約 10.6×11.5px）、
         右の 紙 22×12（約 10.6×5.8px）。
         はじめ 紙を 16×10／16×6 に したら 48pxで 皿と まざって
         ただの 出っぱりに 見えた。たてに 2ばい 大きく して、
         左右の 高さを 2ばい ちがえたら、
         「クリームの かたまりが 2つ、高さが ちがう」と はっきり 見えた。
       ④体が ほそい たて長では なく、**よこに ふとい 角丸**
         （40×36）。くらべる3もやの 体（28×50）と 縦横が 反対。
       ★紙の 上の もじは 体と 同じ こい色。クリームの 上なので
       48pxでも すこし のこる（左 2本・右 1本 ＝ じょうほうの 多さ）。 */
    topBefore:
      `<rect x="6" y="42" width="88" height="9" rx="4.5" fill="#2C3B58" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M10 36H40L35 42H15Z" fill="#2C3B58" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M60 36H90L85 42H65Z" fill="#2C3B58" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="14" y="12" width="22" height="24" rx="2" fill="${CREAM}" stroke="${INK}" stroke-width="2.8"/>` +
      `<rect x="66" y="24" width="22" height="12" rx="2" fill="${CREAM}" stroke="${INK}" stroke-width="2.8"/>`,
    body: `<rect x="30" y="50" width="40" height="36" rx="12" fill="#2C3B58" stroke="${INK}" stroke-width="3"/>`,
    mark:
      `<path d="M19 20h12M19 28h8" fill="none" stroke="${PAPER_LINE}" stroke-width="2.8" stroke-linecap="round"/>` +
      `<path d="M71 30h12" fill="none" stroke="${PAPER_LINE}" stroke-width="2.8" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[41, 64, 5], [59, 64, 5]],
    mouth: [50, 75],
    cheek: [[34, 74], [66, 74]],
    /* ★はっぱの めは はりの まん中（y42）から。
       左右の 紙の あいだ（x36〜66）が あいて いるので ちょうど おさまる。 */
    sproutAt: [50, 42],
    feet: [38, 62],
    feetY: 92,
    drop: 3,
  },

  /* t15 話し合いの しかた
     － 丸が 4つ、わの 形（円周の 上）に ならぶ。まん中は あな。
       輪は 描かない。左の 丸だけ 大きくて そこが 顔 */
  hanashiai4moya: {
    color: "#101032",
    soft: "#7E7E9E",
    topBefore: "",
    /* ★なかまもや（1年・みずいろ #9CC9F0・ピンク・みず色・みどりの
       **玉 3つが よこに よりそう**。玉どうしは くっついて いて、
       わきの 2人にも 顔が ある）とは、
       ①かずが 4つ（3つでは ない）
       ②ならび方が **よこ一れつでは なく わの 形**（上・右・下・左）
       ③4つが **はなれて いて、まん中に あなが ある**
         （なかまもやは くっついて いて あなが ない）。
         あなは 直径 約26（48pxで 約12.5px）なので、
         48pxの シルエットが「ぐるりと ならんだ つぶ」に 見える。
       ④明度が 78 → 13。いちばん うすい みずいろ ↔ いちばん こい
         すみ色 で 正反対 の 4つでちがう。
       ★いちもや（1年・ちいさい体 4つが **手を つないで よこ一れつ**・
       顔は 左から 2ばんめ）とは、
       ①ならび方が わの 形（よこ一れつでは ない）
       ②手（つなぐ もの）が ひとつも ない
       ③顔が 大きい 丸 1つだけ（左）の 3つでちがう。
       ★なかま4もや（べつの 絵係が 同時に 作って いる。
       **大きい 輪の あなの 中に 小さい 丸 3つ**）とは、
       ①しじ どおり **輪を 描いて いない**。まわりを かこむ 線も
         ベタの ドーナツも ない。あるのは 丸 4つ だけ。
       ②丸が 4つ（3つでは ない）
       ③丸が 「中」に 入って いるのでは なく、**丸 そのものが
         わの 上に ならんで いる** の 3つでちがう。
       ★4つの あいだは いちばん せまい ところで 12.8px。
       はじめ 丸を r16 に したら あいだが 5px しか なくて、
       48pxで となりと くっついて「ギザギザの 輪」に 見えた。
       r13（顔だけ r17）に ちぢめて、やっと 4つが 数えられた。
       ★顔の 丸だけ 大きい（r17）ので 左右 非対しょうに なる。 */
    body:
      `<circle cx="52" cy="24" r="13" fill="#101032" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="82" cy="50" r="13" fill="#101032" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="52" cy="76" r="13" fill="#101032" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="18" cy="50" r="17" fill="#101032" stroke="${INK}" stroke-width="3"/>`,
    /* ★顔の ない 3つに クリームの よこ線を 1本ずつ（話して いる 口）。
       3本 数えられる ので「自分＋3人で 話し合い」に 見える。
       体が いちばん こい（明度13）ので クリームは よく のこる。 */
    mark:
      `<path d="M46 24h12M76 50h12M46 76h12" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[12, 47, 4.4], [24, 47, 4.4]],
    mouth: [18, 58],
    cheek: [[5, 57], [31, 57]],
    sproutAt: [18, 33],
    feet: [32, 60],
    feetY: 92,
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
   4年 こくご t09〜t15 の もやもや 7体
   ============================================================ */
export const MOYA_ART_T2 = {
  kojimoya: {
    name: "こじもや",
    unit: "t09",
    note: "ことわざと こじせいご。古い まきものが 2本、どちらも たてむきに 立って よこに ならぶ。左が 高くて そこが 顔、右は ひくくて ほそい。上と 下の はしが 体より ずっと 太い 楕円に まるまって、糸まきの かたちに なる",
    svg: normalArt(PARTS.kojimoya),
    friendSvg: friendArt(PARTS.kojimoya),
    color: PARTS.kojimoya.color,
  },
  youyaku4moya: {
    name: "ようやく4もや",
    unit: "t10",
    note: "ようやくする。おなじ 長さの よこ線が 3本 はなれて ならび、その下に 1本だけの 短い線（はば44）が あって そこが 顔。じょうごの かたちには して いない",
    svg: normalArt(PARTS.youyaku4moya),
    friendSvg: friendArt(PARTS.youyaku4moya),
    color: PARTS.youyaku4moya.color,
  },
  kimochi4moya: {
    name: "きもち4もや",
    unit: "t11",
    note: "かん字（気もちと うごき）。よこに ひろい 楕円の 顔の 中に、クリームの 小さな顔が もう 1つ 右下より に ある。まゆは ない",
    svg: normalArt(PARTS.kimochi4moya),
    friendSvg: friendArt(PARTS.kimochi4moya),
    color: PARTS.kimochi4moya.color,
  },
  keitai4moya: {
    name: "けいたい4もや",
    unit: "t12",
    note: "けいたいと じょうたい。体が 上下 2つに はなれて いる。上は まるい カプセル、下は 角ばって 下の かど 2つが 外へ とがる。おじぎは して いない",
    svg: normalArt(PARTS.keitai4moya),
    friendSvg: friendArt(PARTS.keitai4moya),
    color: PARTS.keitai4moya.color,
  },
  haiku4moya: {
    name: "はいく4もや",
    unit: "t13",
    note: "短歌と はいく。たんざくが 2まい。上べりは そろって いて 長さが ちがう（左80・右52）。どちらも 上は とがって いない。もじは 左 3本・右 2本",
    svg: normalArt(PARTS.haiku4moya),
    friendSvg: friendArt(PARTS.haiku4moya),
    color: PARTS.haiku4moya.color,
  },
  jouhoumoya: {
    name: "じょうほうもや",
    unit: "t14",
    note: "じょうほうの くらべ方。てんびん。はりは まっすぐ 水平で、皿が 2つ はりの 上に のって いる。皿の 上に クリームの 紙（左が 高く 右が ひくい）",
    svg: normalArt(PARTS.jouhoumoya),
    friendSvg: friendArt(PARTS.jouhoumoya),
    color: PARTS.jouhoumoya.color,
  },
  hanashiai4moya: {
    name: "はなしあい4もや",
    unit: "t15",
    note: "話し合いの しかた。丸が 4つ、わの 形（上・右・下・左）に はなれて ならび、まん中が あなに なる。輪は 描いて いない。左の 丸だけ 大きくて そこが 顔",
    svg: normalArt(PARTS.hanashiai4moya),
    friendSvg: friendArt(PARTS.hanashiai4moya),
    color: PARTS.hanashiai4moya.color,
  },
};

export const MOYA_ORDER_T2 = [
  "kojimoya",
  "youyaku4moya",
  "kimochi4moya",
  "keitai4moya",
  "haiku4moya",
  "jouhoumoya",
  "hanashiai4moya",
];

export const MOYA_NAMES_T2 = Object.fromEntries(
  MOYA_ORDER_T2.map((id) => [id, MOYA_ART_T2[id].name]),
);

/* さんすう・こくごの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtT2(id, mood = "normal", size = 100) {
  const a = MOYA_ART_T2[id] || MOYA_ART_T2.kojimoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
