/* ============================================================
   かずのまち ／ 2年 こくご 2学期の もやもや 8体
   ------------------------------------------------------------
   ・決まりは これまでの 10ファイル（moya-art.js／moya-art-jp.js／
     moya-art-m2.js／moya-art-m3.js／moya-art-jp2.js／moya-art-jp3.js／
     moya-art-g2.js／moya-art-g2b.js／moya-art-g2c.js／moya-art-w1.js）と
     まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【すでに ある 75体の かたち（ざっと）】
       まんまる／ひらたい楕円3つ／ふたこぶ／デコボコ4つ／欠けた丸／ドーナツ／
       よこ長カプセル／ぼう3本／さんかく／角丸四角＋ベル耳2つ＋白い とけい／
       コップ＋とって／よこ広たまご＋リボン／たて長たまご＋はねの尾／ふだ3枚＋ひも／
       大きい楕円＋子分／三つ葉／丸＋てんの尾／玉3つ よこ／ふきだし／かいだん3だん／
       玉3つを ぼうに 通す／しずく＋矢／かたむいた板＋矢／つぶ12こ そのものが 体／
       矢じるし／たて長角丸＋つぶ12こ／たて2本の はしら＋帯／よこ長の 帯＋テープ図の ます／
       ちいさい体4つが 手つなぎ／ひしがた4まいの いろいた／大きい まる＋輪＋記号／
       10かくけい（左右に とがり）／たて長の ふで／ふね＋ほ／四角い はんこ＋つまみ／
       もみの木／たまご＋かさねた手／ドーム＋レンズ／ひらいた 本（左ページが 顔）／
       スカイライン／まるい体2つが ななめに かさなる／角丸ブロック2つ＋ぼう／
       てんびん＋玉2つ／まきもの／まる＋もじ／ます目＋ぼう3本／たて2だん＋よこ線／
       I がた／たて長の ものさし／よこ長の 楕円＋くぎり線／ます＋水面／
       角丸＋やじるし2本／ちいさい まる＋はぐるま／とけいの 文字ばん＋はり2本／
       しかく＋さんかく／とがった 正方形／ちいさい頭＋よこ長おなか／ます目の ひょう／
       よこ長 六かくけい／こい緑の 角丸四角＋白い ＋／たて3だん／たてむきの ↕／
       よこ長の 帯 2本／まるの 3分の2＋うく きれ／立体の はこ／四角 3まい ななめ／
       大きい四角＋V の きりこみ／紙3まい＋おり返し／道具箱＋左へ 出る 引き出し／
       T字（ト）／たまご＋とがり耳2つ＋まきじっぽ／まる＋こい四角／
       台形の かご＋玉4つ／たて長レモン＋ひくいオリーブ／額ぶち

   ・【自分は こう変えた（かぶらせない ための めも）】
       gakumoya     … 黒板。よこ長の まっ黒い 板（72×52）の 下べりに、
                      板より ずっと ひろい うすい色の チョーク台
                      （88×12・左右へ 8ずつ はみ出す）が ついている。
                      台の 上に 白い チョークが 1本 ころがって いる。
                      板の 上はんぶんに 白い チョークの 字（よこ線2本）と ＋。
                      ★かんじもや（1年の かんじ・赤の 四角い はんこ・
                      頭に 四角い つまみ・白い 二重わく）とは、
                      ①上に つまみが なく、下に 板より ひろい 台が ある
                      ②白い しるしが わくでは なく 字（よこ線）と ＋
                      ③色が 赤 → ほとんど 黒 の 3つでちがう。
                      ★もじもや（たて長たまご＋はねの尾・だいだい）とは
                      シルエットが まる → 四角で ぜんぜん ちがう。
                      ★まんもや（こい緑の 角丸四角 82×68＋白い ＋で へや4つ）
                      とは、①下に はみ出す 台が ある（まんもやは 角丸1まい）
                      ②中が ＋で 4つに 分かれて いない
                      ③色が こい緑 → くすんだ すみ色（彩度10）でちがう。
                      ★つかいもや（道具箱・こい はいあお・引き出しが 左へ）
                      とは、はみ出しが 左だけ → 左右 両方で、
                      色も こい はいあお（彩度35）→ ほぼ 無彩色（彩度10）。
       kagimoya     … かぎかっこ「」 そのもの。ふとい L が 2つ、
                      180どだけ 回して ななめに 向かいあう。
                      左上の L（「）に 顔が あり、右下の L（」）には
                      白い よこ線が 2本（かっこの 中の ことば）。
                      2つは どこでも くっついて いない（12の すきま）。
                      ★てんまるもや（1年の 、と。と「」・うすい もも色・
                      まるい体＋てんの しっぽ・白い 小さな「」が 体の
                      左右に 1つずつ）とは、
                      ①「」が「しるし」では なく **体そのもの**（まるが ない）
                      ②体が 2つに 分かれて いる
                      ③色が うすい もも色 → あざやかな エメラルド でちがう。
                      ★かた2もや（T字・ぜんぶ 直角・あざやか むらさき）とは、
                      かどが 2つ あって 点対しょうに なって いる ところ
                      （T字は 左右対しょう）と、色でちがう。
       shizen2moya  … 空と 大地。上べりが 雲の デコボコ、まん中から 下に
                      こい緑の 山なみ（とがり2つ）が かさなり、その すそが
                      体より 左右へ 6ずつ 広がる。空に 白い 星が 1つ。
                      ★しぜんもや（1年の かんじ・しぜん・もみの木の
                      2だん三角・みどり #6FA85A）とは、
                      ①とがりが 上では なく 下はんぶん（上は 雲で まるい）
                      ②体が 空（青）と 山（緑）の 2色
                      ③白い 星が ある（しぜんもやは「川」と「人」の 線）
                      ④色が みどり → あざやかな 青 の 4つでちがう。
                      ★ばめんもや（額ぶち・茶の わくの 中に 空と おか）とは
                      四角い わくが なく、空が そのまま 体の かたち。
                      ★たすもや（デコボコ4つ）とは 下に 山と すそが ある。
       teinei2moya  … ふかい おじぎ。まるい あたま（r18）が 左下に
                      ぶら下がり、そこから よこ棒（せなか）が 右へ のび、
                      右はしで 下へ 曲がって あし（26×34）に なる。
                      あたまの 前（下）に 両手を そろえた ふくらみが 1つ。
                      ＝あたまが ひくい・せなかが よこ・あしが たて。
                      ★ていねいもや（1年の ていねいな ことば・うすい もも色
                      #F2A8C4・たまごを ななめに して、おなかの 前で
                      手を 2本 ななめに かさねる）とは、
                      ①シルエットが ななめの たまご 1つ →
                        まるい あたま＋カギがたの 体（2つの ぶぶん）
                      ②手が 2本の ななめの ふだ → 1つの 丸い ふくらみ
                      ③色が うすい もも色（明度80）→ こい すもも色（明度30）
                      の 3つでちがう。48pxでは「うすいピンクの ななめたまご」と
                      「こい むらさきの カギがた＋ひくい あたま」で
                      まったく ちがって 見える。
                      ★かた2もや（T字・直角）とは かどが まるく、
                      あしが まん中では なく 右に ある（左右 非対しょう）。
       tsunagi2moya … くさりの 輪が 2つ。左は たて長の 輪（21×29）、
                      右は よこ長の 輪（24×18）で、むきが たがいちがい。
                      どちらも **まん中が あいて いる**（fill-rule evenodd）。
                      顔は 左の 輪の 上の ふとい おびに ぜんぶ のせ、
                      あなは その 下に くる。
                      ★つなぎもや（1年の しゅごと じゅつご・こい あいいろ
                      #4F5BA6・おなじ 大きさの 角丸ブロック2つ＋あいだの
                      ふとい ぼう＋白い 輪）とは、
                      ①2つとも まん中に あなが ある（ブロックは つまって いる）
                      ②あいだに ぼうが なく、輪が じかに 組みあって いる
                      ③たてと よこで むきが ちがう
                      ④色が こい あいいろ → 無彩色の 鉄いろ の 4つでちがう。
                      ★くみもや（2年1学期・まる＋こい四角・あかむらさき）とは
                      あなが 2つ ある ところと 色でちがう。
                      ★ぜろもや（ドーナツ・うすい きなり色・あなは 1つで
                      まん中）とは、あなが 2つで 大きさも むきも ちがう。
       ugokimoya    … 走って いる。ななめ（右うえむき）に かたむいた
                      カプセル。あたまは 右うえ、しっぽは 左下。
                      左に 動きの 線が 3本（長さ 18・14・9 と みじかく なる）。
                      体の 中に 白い ななめの 線が 2本。
                      ★ばいもや（おなじ四角 3まいが 右下へ ななめに ずれる・
                      こい あいいろ #332EA0）とは、
                      ①1つの ほそ長い カプセル（3まいでは ない）
                      ②かたむきが 右「うえ」（ばいもやは 右下）
                      ③左に 動きの 線が 3本 出て いる
                      ④色が こい あいいろ → あざやかな ばら色 の 4つでちがう。
                      ★ていねいもや（ななめの たまご・うすい もも色）とは、
                      かたむく むきが ぎゃく（あたまが 右うえ ↔ 左下）で、
                      動きの 線が あり、色が ずっと こい。
                      ★さかもや（かたむいた板＋矢・朱色）とは、板では なく
                      まるい カプセルで、矢じるしが なく よこ線 3本。
       kikimoya     … 大きな 耳。右に たて長の 耳（14×19の 楕円）が
                      体から はみ出し、その中に 白い 三日月（耳の うず）が
                      ある。左から 音の 波が 3本（弧）きて いる。
                      左右 非対しょう。
                      ★おはなしもや（ひらいた 本・むらさき）とは
                      本の かたちが なく、まるい 体に 耳が 1つ。
                      ★だれもや（ふきだし・山ぶき色・大きい 目 r9・
                      口が ぱっくり あく）とは、
                      ①ふきだしの しっぽでは なく まるい 耳が 右に 出る
                      ②左に 弧が 3本 ある
                      ③目が ふつうの 大きさ（r5）
                      ④色が 山ぶき色 → こい みずいろ の 4つでちがう。
                      ★とけいもや（角丸四角＋まるい ベル耳が 上に 2つ）とは
                      耳が 1つで、上では なく 右に ある。
       daijimoya    … 虫めがね。むらさきの ふとい わく（r26）の 中に
                      うすい ガラス（r20）。左下に ふとい えが 1本。
                      ガラスの 中に こい 四角が 1つ（14×14・大きい）、
                      わくの 外の 左下に おなじ 四角の 小さいの（7×7）。
                      ＝中だけ 大きく 見える。
                      ★さがしもや（1年の だいじな ことばを さがす・
                      山ぶき色 #D9A94E・下が まっすぐな ドームの 体・
                      右下に 二重の レンズが 1つ・顔は ドームの上）とは、
                      ①体そのものが レンズ（ドームが ない）
                      ②左下に ふとい えが ついて いる
                      ③中が うすい ガラス色で 顔は その 上に ある
                      ④色が 山ぶき色 → あざやかな むらさき の 4つでちがう。
                      ★くふうもや（ちいさい まる＋右うえに はぐるま・茶）
                      とは、はみ出すものが 右うえの はぐるま → 左下の え。
                      ★まとめもや／そつもや（大きい まる＋しるし）とは
                      中が 2色（わくと ガラス）で、えが ある。

   ・色は 既存75体の 色あいを ぜんぶ HSLに なおして しらべ、
     あいて いる ところを えらんだ。
     （既存は 明度28〜80・彩度12〜92 の あいだに ぜんぶ 入って いた）
       gakumoya     #33303C（h250 s10 l21。**既存で いちばん くらいのは
                    明度28（#6B4523・#12757E）**。しかも 既存で 彩度が
                    いちばん ひくいのは 12（#6E6257・明度39）で、
                    こんなに くらくて 無彩色に 近い 色は 1つも なかった。
                    48pxでは「ほとんど 黒い 1体」で すぐ 分かる）
       kagimoya     #14C97E（h157 s82 l44。h142〜h168の 既存は
                    #8FD3A8 s44／#6DBE8E s38／#3E9E8A s44／#5EC0A8 s44 で
                    **彩度が ぜんぶ 45より 下**。こんなに あざやかな
                    エメラルドは なかった）
       shizen2moya  #2E6BE0（h218 s75 l53。h217〜h221の 既存は
                    #3A5FA8 s49／#5B86C9 s50／#7C9BE0 s62。彩度75は
                    いちばん あざやか。山は #3C7A3A のこい緑）
       teinei2moya  #6B2B5E（h313 s43 l30。h300〜h320の 既存は
                    #8E5E86 l46／#A32FA0 l41／#A8508F l49／#E79FD8 l76 で
                    **ぜんぶ 明度41以上**。こんなに こい すもも色は なかった）
       tsunagi2moya #7E838F（h222 s7 l53。既存で 彩度20より 下は
                    #6E6257 s12／#6B8396 s17／#8E5E86 s20／#A9B6C6 s20 の
                    4つだけで、彩度7は いちばん 無彩色。くさり＝鉄の 色）
       ugokimoya    #F0247A（h335 s87 l54。h328〜h345の 既存は
                    #C4287A s66／#E8679B s74／#F2A8C4 s74／#F09FB5 s73。
                    彩度87は いちばん あざやか。くみもや #C4287A（l46）
                    よりも あかるい）
       kikimoya     #00A8C4（h192 s100 l38。h185〜h197の 既存は
                    #12757E s75 l28／#4FA6B8 s43 l52／#5FB8C9 s50 l58／
                    #4FC2D9 s64 l58／#4FB3D9 s64 l58。彩度100は
                    いちばん あざやかで、明度38は その 中の どれとも
                    かさならない）
       daijimoya    #8A4FE8（h263 s77 l61。h253〜h264の 既存は
                    #7E6BC4 s43 l59／#A892D8 s47 l71／#B49BE0 s53 l74／
                    #55239E s64 l38。明度60あたりで 彩度77の むらさきは
                    なかった。ガラスは #E4D4FA、えは #5E2EA8）

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";

/* ---------- 共通のパーツ（これまでの10ファイルと 同じもの） ---------- */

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

/* 白い 5つの とがりの 星（しぜん2もや だけが つかう）。
   きらきら（sparkle・8つの とがり・山ぶき色）とは とがりの 数も 色も
   ちがうので、48pxでも「星」と「きらきら」が 混ざらない。 */
function star5(x, y, r) {
  const n = (v) => Number(v.toFixed(1));
  let d = "";
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const a = (-90 + i * 36) * (Math.PI / 180);
    d += `${i === 0 ? "M" : "L"}${n(x + rad * Math.cos(a))} ${n(y + rad * Math.sin(a))}`;
  }
  return `<path d="${d}Z" fill="#FFF4E2" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
}

/* ---------- 8体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* w09 かん字を よむ（学校と べんきょう）
     － 黒板。板より ひろい チョーク台が 下べりに ついて いて、
       左右へ はみ出す。台の上に 白い チョークが 1本 */
  gakumoya: {
    color: "#33303C",
    soft: "#9C98A8",
    topBefore: "",
    body: `<rect x="14" y="18" width="72" height="52" rx="3" fill="#33303C" stroke="${INK}" stroke-width="3"/>`,
    /* ★チョークの 字は はじめ 顔の 下に 書いたが、48pxで 口と くっついて
       「あごひげ」に 見えたので、顔より 上（目の 10px 上）に 上げた。
       ★右の ＋ は さんすうの じゅぎょうの しるし。よこ線だけ 3本に すると
       まんもやの 白い くぎり線に 近づいたので、たてと よこを 組んだ。 */
    mark:
      `<path d="M22 26h26M22 33h18" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M62 25v12M56 31h12" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>`,
    /* ★台を 板と おなじ はばに すると 48pxで ただの 角丸四角に 見えた。
       左右へ 8ずつ はみ出させると、シルエットが 下だけ ひろい「凸」に
       なって、かんじもや（はんこ）や まんもや（角丸1まい）と 分かれる。 */
    topAfter:
      `<rect x="6" y="70" width="88" height="12" rx="3" fill="#B9A68C" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="16" y="73" width="15" height="6" rx="3" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>`,
    eyes: [[38, 46, 5.2], [62, 46, 5.2]],
    mouth: [50, 57],
    cheek: [[26, 56], [74, 56]],
    sproutAt: [50, 18],
    feet: [38, 62],
    feetY: 92,
    drop: 3,
  },

  /* w10 かぎ「」と 文の きまり
     － かぎかっこ そのもの。ふとい L が 2つ、点対しょうに 向かいあう。
       左上の L（「）に 顔、右下の L（」）に 白い よこ線 2本 */
  kagimoya: {
    color: "#14C97E",
    soft: "#8FE8BF",
    /* ★「 は「上の よこ棒＋その 左はしから 下へ のびる たて棒」。
       」 は それを 180ど 回したもの。2つを 12だけ はなして おくと、
       48pxでも すきまが はっきり のこって「2つの かっこ」に 見える。
       くっつけたら 1つの ジグザグに 見えて 失敗した。 */
    topBefore: `<path d="M92 74H46V48H66V14H92Z" fill="#14C97E" stroke="${INK}" stroke-width="3" stroke-linejoin="miter"/>`,
    body: `<path d="M8 14H54V40H34V74H8Z" fill="#14C97E" stroke="${INK}" stroke-width="3" stroke-linejoin="miter"/>`,
    /* ★白い しるしは「かっこの 中の ことば」。「の よこ棒の 右はんぶんと、
       」の よこ棒の 中に 入れた。目の すぐ よこに 入れると 48pxで
       目が 4つに 見えたので、顔より 右へ 6px 以上 はなした。 */
    mark:
      `<path d="M38 33h14" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M50 57h30M50 66h20" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>`,
    eyes: [[15, 27, 4.6], [27, 27, 4.6]],
    mouth: [21, 41],
    cheek: [[12, 40], [30, 40]],
    sproutAt: [21, 14],
    feet: [26, 66],
    feetY: 88,
  },

  /* w11 かん字を よむ（しぜんと いろ）
     － 空と 大地。上べりが 雲の デコボコ、下に こい緑の 山なみが
       かさなって すそが 左右へ ひろがる。空に 白い 星が 1つ */
  shizen2moya: {
    color: "#2E6BE0",
    soft: "#A8C0F2",
    topBefore: "",
    body: `<path d="M12 44Q9 25 28 26Q33 9 51 15Q71 11 75 29Q89 33 86 48L86 68L12 68Z" fill="#2E6BE0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    mark: "",
    /* ★山は 体より あとに 描く。先に 描くと 空の 青が 上に のって
       山の 輪郭が 消えた。すそを 体より 左右へ 6ずつ 出して いるので、
       48pxの シルエットが「上は まるく 下は ひろい」に なる。
       ★星は はじめ 目と おなじ 高さ（y36）に おいたら 48pxで
       「目が 3つ」に 見えたので 左下の 空へ 下げた。さらに mark に
       おいたら 山に かくれて しまったので、山の あとに 描いて いる。
       とがりは 5つ。きらきら（8つ・山ぶき色）と 数も 色も ちがう。 */
    topAfter:
      `<path d="M6 82 30 48 48 68 68 46 94 82Z" fill="#3C7A3A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      star5(22, 45, 8.5),
    eyes: [[41, 36, 5], [60, 36, 5]],
    mouth: [50, 47],
    cheek: [[31, 45], [70, 45]],
    sproutAt: [50, 13],
    feet: [34, 64],
    feetY: 92,
    drop: 3,
  },

  /* w12 ていねいな いいかたと ふつうの いいかた
     － おじぎ。ぜんぶ まるい かどの Γ（ガンマ）。左のはしが あたまで、
       右で 下へ 曲がって あしに なる。あたまの 下に そろえた 両手 */
  teinei2moya: {
    color: "#6B2B5E",
    soft: "#B07FA0",
    /* ★はじめ あたまを よこ棒の 左はしに そのまま つけたら、
       あたまと せなかが おなじ 高さに なって「おじぎ」に 見えず、
       ただの カギがたに なった。
       あたまを **せなかより 下に ぶら下げる**と、
       「あたまが ひくい・せなかが よこ・あしが たて」＝ふかい おじぎに なる。
       あたまは 体より 先に 描いて、よこ棒で つけ根を かくす。 */
    topBefore: `<circle cx="28" cy="50" r="18" fill="#6B2B5E" stroke="${INK}" stroke-width="3"/>`,
    /* ★ていねいもや（1年）は「ななめの たまご」。ななめを つかわずに
       おじぎを 見せる ために、体を 90どに 折りまげた。
       ★かた2もや（T字）と かぶらない ように、かどを まるくして、
       あしを まん中では なく 右に よせた（左右 非対しょう）。 */
    body: `<path d="M30 22H70Q80 22 80 32V70Q80 78 72 78H62Q54 78 54 70V44H30Z" fill="#6B2B5E" stroke="${INK}" stroke-width="3"/>`,
    mark:
      `<path d="M46 30h26M46 38h16" fill="none" stroke="#FFF4E2" stroke-width="3.2" stroke-linecap="round"/>` +
      `<path d="M60 58h14" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>`,
    /* ★両手は ていねいもやの「ななめの ふだ 2まい」とは 別に なる ように、
       まるい ふくらみ 1つに して、下がった あたまの 前へ 出した。 */
    topAfter: `<rect x="13" y="63" width="22" height="10" rx="5" fill="#6B2B5E" stroke="${INK}" stroke-width="2.5"/>`,
    eyes: [[22, 46, 4.6], [35, 46, 4.6]],
    mouth: [28, 57],
    cheek: [[15, 56], [41, 54]],
    sproutAt: [44, 22],
    feet: [26, 68],
    feetY: 90,
    drop: 2,
  },

  /* w13 つなぎことば
     － くさりの 輪が 2つ。左は たて長、右は よこ長で むきが
       たがいちがい。どちらも まん中が あいて いる */
  tsunagi2moya: {
    color: "#7E838F",
    soft: "#C4C8D0",
    /* ★あなは ぜろもやと おなじ やりかた（1本の path に 外がわと
       内がわを 書いて fill-rule="evenodd"）。<mask> は つかわない。
       ★右の 輪を 先に 描くので、左の 輪が 手まえに 来て
       「組みあって いる」ように 見える。 */
    topBefore: `<path d="M44 56a24 18 0 1 0 48 0a24 18 0 1 0-48 0zM54 56a14 9 0 1 0 28 0a14 9 0 1 0-28 0z" fill="#7E838F" fill-rule="evenodd" stroke="${INK}" stroke-width="3"/>`,
    /* ★はじめ あなを 輪の まん中に して、目を その 左右に おいたら
       （ぜろもやと おなじ おきかた）、48pxで あなが「大きく あいた 口」に
       見えて、本当の 口が あごの 線に なった。
       あなを 下に よせて、顔を ぜんぶ 上の おびに のせると なおった。 */
    body: `<path d="M10 45a21 29 0 1 0 42 0a21 29 0 1 0-42 0zM23 53a8 11 0 1 0 16 0a8 11 0 1 0-16 0z" fill="#7E838F" fill-rule="evenodd" stroke="${INK}" stroke-width="3"/>`,
    /* ★白い よこ線は 右の 輪の 上と 下の おびだけに 入れた。
       左の 輪にも 入れたら、口の すぐ下に なって「あご」に 見えた。 */
    mark: `<path d="M58 44h20M58 70h20" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>`,
    eyes: [[24, 27, 4.6], [38, 27, 4.6]],
    mouth: [31, 36],
    cheek: [[16, 37], [46, 37]],
    sproutAt: [31, 16],
    feet: [30, 66],
    feetY: 90,
    drop: 2,
  },

  /* w14 かん字を よむ（うごきと ようす）
     － 走って いる。右うえむきに かたむいた カプセル。
       左に 動きの 線が 3本、体の中に 白い ななめ線 2本 */
  ugokimoya: {
    color: "#F0247A",
    soft: "#F7A0C4",
    /* ★動きの 線は はじめ 体と おなじ ななめに したら、48pxで
       体の 輪郭と 見分けが つかなかった。**よこ線**に して 長さを
       18・14・9 と みじかく して いくと「うしろに 流れて いる」に なった。 */
    topBefore:
      `<path d="M6 34h18M5 48h14M6 62h9" fill="none" stroke="#B8135C" stroke-width="5" stroke-linecap="round"/>`,
    /* ★かたむきは 右「うえ」。ばいもや（右下へ ずれる 四角 3まい）と
       ていねいもや（あたまが 左下の ななめたまご）の どちらとも
       ぎゃくむきに なる。transform は つかえないので、半円の キャップを
       A（弧）で 2つ 書いて カプセルに して いる。 */
    body: `<path d="M50.4 20.2A18 18 0 0 1 77.6 43.8L51.6 73.8A18 18 0 0 1 24.4 50.2Z" fill="#F0247A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    mark: `<path d="M40 58 52 44M32 50 44 36" fill="none" stroke="#FFF4E2" stroke-width="3.4" stroke-linecap="round"/>`,
    eyes: [[57, 31, 4.6], [71, 31, 4.6]],
    mouth: [64, 42],
    cheek: [[50, 41], [77, 38]],
    sproutAt: [68, 18],
    feet: [44, 60],
    feetY: 88,
  },

  /* w15 よく 聞いて こたえる
     － 大きな 耳が 右に 1つ はみ出す。中に うすい色の 耳の あな。
       左から 音の 波が 3本 きて いる（左右 非対しょう） */
  kikimoya: {
    color: "#00A8C4",
    soft: "#8FDCE8",
    /* ★耳を 体より 先に 描いて、体で つけ根を かくす。あとに 描くと
       つけ根の 線が 体の 上に のって「おまんじゅう」に 見えた。
       ★とけいもやの 耳は 上に 2つ。こちらは 右に 1つ だけ。 */
    topBefore: `<ellipse cx="80" cy="44" rx="14" ry="19" fill="#00A8C4" stroke="${INK}" stroke-width="3"/>`,
    /* ★体を 右へ ずらして 小さく した（r23→r22・cx46→49）。
       左の あきが 23→27に なり、音の 波 3本の あいだが あいて、
       48pxで 1つの 黒い かたまりに 見えなく なった。 */
    body: `<circle cx="49" cy="52" r="22" fill="#00A8C4" stroke="${INK}" stroke-width="3"/>`,
    /* ★音の 波は 3本の 弧。だれもや（ふきだし）の しっぽは 1つで 下むき
       なので、左に 3本 ならぶ ここが はっきり ちがう。 */
    /* ★耳の あなを たて長の 楕円に したら、48pxで「大きい 目」に 見えて
       目が 3つの 顔に なった。右が ひらいた 三日月（耳の うず）に すると
       目には 見えなく なった。耳の 外がわも まるでは なく たて長の
       楕円に して、耳らしさを 出して いる。 */
    mark:
      `<path d="M86 32q-14 2-14 12t12 12q-7-5-7-12t9-12z" fill="#FFF4E2" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<path d="M18 47Q26 52 18 57M10 41Q19 52 10 63M2 35Q11 52 2 69" fill="none" stroke="#006B7A" stroke-width="4" stroke-linecap="round"/>`,
    eyes: [[41, 46, 5], [57, 46, 5]],
    mouth: [49, 58],
    cheek: [[33, 57], [65, 56]],
    sproutAt: [49, 30],
    feet: [40, 60],
    feetY: 90,
    drop: 2,
  },

  /* w16 だいじな ことばを 見つける
     － 虫めがね。ふとい わくの 中に うすい ガラス、左下に ふとい え。
       ガラスの 中の 四角は 大きく、わくの 外の 同じ 四角は 小さい */
  daijimoya: {
    color: "#8A4FE8",
    soft: "#C9AEF5",
    /* ★え（にぎる ところ）は 線を 2本 かさねて 作る。ふとい すみ色の
       線の 上に すこし ほそい 本体色の 線を 重ねると、輪郭つきの
       ぼうに 見える（transform も rect の 回転も つかえないので）。
       ★えを 下へ のばしすぎると もやのつぶ（27,89）と ぶつかったので、
       (24,72) で とめて ある。 */
    topBefore:
      `<path d="M44 54 24 72" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>` +
      `<path d="M44 54 24 72" fill="none" stroke="#5E2EA8" stroke-width="12" stroke-linecap="round"/>`,
    body:
      `<circle cx="56" cy="42" r="26" fill="#8A4FE8" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="56" cy="42" r="20" fill="#E4D4FA" stroke="${INK}" stroke-width="2.5"/>`,
    /* ★「中だけ 大きく 見える」を しるしで 見せる。おなじ 四角を
       ガラスの 中（14×14）と わくの 外（7×7）に 1つずつ おいた。
       顔の 上や 下に おいたら まゆ毛／あごひげに 見えたので、
       顔を 左へ よせて 四角は 右に おいて ある。 */
    mark:
      `<rect x="61" y="34" width="13" height="13" rx="2.5" fill="#4A2A82" stroke="${INK}" stroke-width="2"/>` +
      `<rect x="10" y="52" width="7" height="7" rx="1.5" fill="#4A2A82" stroke="${INK}" stroke-width="1.8"/>`,
    eyes: [[40, 40, 4.6], [52, 40, 4.6]],
    mouth: [46, 50],
    cheek: [[36, 50], [58, 54]],
    sproutAt: [56, 16],
    feet: [40, 60],
    feetY: 90,
    drop: 3,
  },
};

/* ---------- 組み立て（これまでの10ファイルと 同じ） ---------- */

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
   2年 こくご 2学期の もやもや 8体
   ============================================================ */
export const MOYA_ART_W2 = {
  gakumoya: {
    name: "がくもや",
    unit: "w09",
    note: "かん字を よむ（学校と べんきょう）。黒板。板より ひろい チョーク台が 下べりに ついて 左右へ はみ出す。台の上に 白い チョークが 1本",
    svg: normalArt(PARTS.gakumoya),
    friendSvg: friendArt(PARTS.gakumoya),
    color: PARTS.gakumoya.color,
  },
  kagimoya: {
    name: "かぎもや",
    unit: "w10",
    note: "かぎ「」と 文の きまり。かぎかっこ そのもの。ふとい L が 2つ、点対しょうに 向かいあう。左上の L に 顔、右下の L に 白い よこ線が 2本",
    svg: normalArt(PARTS.kagimoya),
    friendSvg: friendArt(PARTS.kagimoya),
    color: PARTS.kagimoya.color,
  },
  shizen2moya: {
    name: "しぜん2もや",
    unit: "w11",
    note: "かん字を よむ（しぜんと いろ）。空と 大地。上べりが 雲の デコボコ、下に こい緑の 山なみが かさなって すそが 左右へ ひろがる。空に 白い 星が 1つ",
    svg: normalArt(PARTS.shizen2moya),
    friendSvg: friendArt(PARTS.shizen2moya),
    color: PARTS.shizen2moya.color,
  },
  teinei2moya: {
    name: "ていねい2もや",
    unit: "w12",
    note: "ていねいな いいかた。ふかい おじぎ。まるい あたまが 左下に ぶら下がり、せなかが よこに のびて 右で 下へ 曲がり あしに なる。あたまの 前に そろえた 両手",
    svg: normalArt(PARTS.teinei2moya),
    friendSvg: friendArt(PARTS.teinei2moya),
    color: PARTS.teinei2moya.color,
  },
  tsunagi2moya: {
    name: "つなぎ2もや",
    unit: "w13",
    note: "つなぎことば。くさりの 輪が 2つ。左は たて長、右は よこ長で むきが たがいちがい。どちらも まん中が あいて いる",
    svg: normalArt(PARTS.tsunagi2moya),
    friendSvg: friendArt(PARTS.tsunagi2moya),
    color: PARTS.tsunagi2moya.color,
  },
  ugokimoya: {
    name: "うごきもや",
    unit: "w14",
    note: "かん字を よむ（うごきと ようす）。走って いる。右うえむきに かたむいた カプセル。左に 動きの 線が 3本、体の中に 白い ななめ線が 2本",
    svg: normalArt(PARTS.ugokimoya),
    friendSvg: friendArt(PARTS.ugokimoya),
    color: PARTS.ugokimoya.color,
  },
  kikimoya: {
    name: "ききもや",
    unit: "w15",
    note: "よく 聞いて こたえる。たて長の 大きな 耳が 右に 1つ はみ出し、中に 白い 三日月の うずが ある。左から 音の 波が 3本 きて いる",
    svg: normalArt(PARTS.kikimoya),
    friendSvg: friendArt(PARTS.kikimoya),
    color: PARTS.kikimoya.color,
  },
  daijimoya: {
    name: "だいじもや",
    unit: "w16",
    note: "だいじな ことばを 見つける。虫めがね。ふとい わくの 中に うすい ガラス、左下に ふとい え。ガラスの 中の 四角は 大きく、わくの 外の おなじ 四角は 小さい",
    svg: normalArt(PARTS.daijimoya),
    friendSvg: friendArt(PARTS.daijimoya),
    color: PARTS.daijimoya.color,
  },
};

export const MOYA_ORDER_W2 = [
  "gakumoya",
  "kagimoya",
  "shizen2moya",
  "teinei2moya",
  "tsunagi2moya",
  "ugokimoya",
  "kikimoya",
  "daijimoya",
];

export const MOYA_NAMES_W2 = Object.fromEntries(
  MOYA_ORDER_W2.map((id) => [id, MOYA_ART_W2[id].name]),
);

/* さんすうの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtW2(id, mood = "normal", size = 100) {
  const a = MOYA_ART_W2[id] || MOYA_ART_W2.gakumoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
