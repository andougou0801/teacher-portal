/* ============================================================
   かずのまち ／ 2年 こくご 1学期の もやもや 8体
   ------------------------------------------------------------
   ・決まりは これまでの 9ファイル（moya-art.js／moya-art-jp.js／
     moya-art-m2.js／moya-art-m3.js／moya-art-jp2.js／moya-art-jp3.js／
     moya-art-g2.js／moya-art-g2b.js／moya-art-g2c.js）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【すでに ある 67体の かたち（ざっと）】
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
       大きい四角＋V の きりこみ

   ・【自分は こう変えた（かぶらせない ための めも）】
       tokimoya     … 四角い 紙が 3まい 重なった かたまり。かどは ぜんぶ 四角。
                      上べりに こい色の 帯（こよみの 見出し）が あって、その中に
                      白い みじかい せんが 5本（曜日）。右下の かどが
                      おり返して いる（＝日めくり）。うしろの 2まいは
                      左下へ ずれて いて、左べりと 下べりが だんだんに なる。
                      ★とけいもや（1年の なんじ・うすい きみどり・角丸56×52・
                      上に まるい ベル耳2つ・おなかに 白い とけいの まる）
                      とは、①かどが 四角で ベル耳が ない
                      ②右下に おり返しの さんかくが ある
                      ③まるい しるしが どこにも ない（とけいに 見えない）
                      ④色が うすい きみどり → こい ワインレッド の 4つでちがう。
                      ★じかんもや（2年の 時こくと時間・こい青の まる r30・
                      白い はりが 2本 外に とび出す）とは、
                      まず シルエットが まる → 四角 で ぜんぜん ちがう。
                      ★ばいもや（おなじ四角 3まいが 右下へ 13ずつ ずれる・
                      こい あいいろ）とは、ずれが 4しか なくて 1つの
                      ぶあつい かたまりに 見える ところ、ずれる むきが
                      左下 である ところ、上の 帯が ある ところで ちがう。
       tsukaimoya   … 道具箱。角丸四角（56×58）の まん中に 白い しきり線が
                      1本 あって、下の 引き出しが 左へ ぬけて いる
                      （本体の 左べりより 外へ 出る）。ぬけた 引き出しの 上に、
                      ななめの 白い ふだ（1年の かん字）が 1まい ういている。
                      ★かんじもや（四角い はんこ・赤・上に つまみ・
                      白い 二重わく）とは、①上に つまみが なく
                      ②左へ 引き出しが はみ出す（左右 非対しょう）
                      ③色が 赤 → こい はいあお で ちがう。
                      ★はこもや（立体の はこ・くすんだ 茶）とは
                      面の さかいめが なく、ひらたい ところで ちがう。
       kata2moya    … ぜんぶ 90どの かど。よこ長の 帯（76×30）の 下に
                      ほそい あし（28×34）が 1本 ついた「ト」の かたち。
                      白い しるしも 直角の かぎ（⌐）が 3つ。
                      ★かたもや（1年の かたかな・10かくけい・左右に とがりが
                      出る・みずいろ #4FA6B8・白い まっすぐな せん3本）とは、
                      ①シルエットが 10かくけい → T字（下に あしが 1本）
                      ②とがり（ななめの へん）が 1つも なく ぜんぶ 直角
                      ③白い しるしが せん3本 → 直角の かぎ3つ
                      ④色が みずいろ → あざやかな むらさき の 4つでちがう。
                      48pxでは「T字の むらさき」で すぐ わかる。
       ikimoya      … 生きもの。たまごの 体の 上に とがった 耳が 2つ、
                      右うえに くるりと まいた しっぽ。口の まわりに
                      白い まる口（はな先）と こい はなが ある。
                      ★とけいもや（上に まるい 耳2つ）とは 耳が
                      さんかくに とがって いて、しっぽが ある ところでちがう。
                      ★もじもや（たて長たまご＋はねの尾）とは 体が よこ長で、
                      尾が はねでは なく まきじっぽ。
       kumimoya     … 左は まるい かたまり（r27・本体色）、右は かどが 四角の
                      ブロック（40×44・こい色）。2つが じかに くっついて
                      1つの 体に なって いる。さかいめに 白い たて線。
                      右の ブロックに 白い よこ線が 3本（どうする）。
                      ★つなぎもや（1年の しゅごと じゅつご・こい あいいろ・
                      おなじ 大きさの 角丸ブロックが 2つ・あいだに ふとい ぼうと
                      白い 輪）とは、①2つの かたちが まる と 四角 で ちがう
                      ②あいだに ぼうが なく じかに くっついて いる
                      ③2つの 色が ちがう（まる＝あかむらさき、四角＝こい すもも）
                      ④色が あいいろ → あかむらさき の 4つでちがう。
                      ★あそびもや（まるい体2つが ななめに かさなる・ピンク）
                      とは、2つめが 四角で、よこ ならび で、ずっと こい色。
       matomarimoya … かご。上が ひろい 台形（68×34）で、ふちから 小さい 玉が
                      4つ 顔を 出して いる（＝小さいものが 集まって 1つ）。
                      ふちに 白い よこ線が 1本、玉には 白い つぶが 1つずつ。
                      ★おおかずもや（1年の おおきい かず・うすい緑・つぶ12こが
                      そのまま 体・顔は つぶの まん中・左手に 白い ふだ）とは、
                      ①体が つぶでは なく 台形の かご（下べりが まっすぐ）
                      ②つぶは 上の ふちに 4つ だけ
                      ③色が うすい緑 → こい むらさき で ちがう。
                      ★なかまもや（1年の ことばの なかま・玉3つが よこに
                      よりそう・まん中が 大きい・みずいろ／ピンク／きみどりの
                      3色）とは、①玉が 3つ → 4つで しかも 小さい
                      ②その下に 台形の かごが ある（玉だけでは ない）
                      ③色が 3色の パステル → こい むらさき 1色 で ちがう。
                      ★まとめもや（1年の まとめ・いちばん 大きい まる r33・
                      山ぶき色・＋−○△）とは シルエットが まる → 台形。
       kuramoya2    … 左右で 色も 形も ちがう 2つで 1つの 体。
                      左は 上が まるい たて長（34×58・あざやかな レモン色）で
                      こちらに 顔が ある。右は かどが 四角で ひくい ブロック
                      （38×30・こい オリーブ）。下べりだけが そろって いる。
                      白い しるしは 長さの ちがう 線（左は 長いのが 2本、
                      右は みじかいのが 1本）＝くらべて いる しるし。
                      ★くらべもや（1年の くらべて よむ・オリーブ #9AA83F・
                      上に てんびんの ぼうが よこに わたって いて、その
                      両はしから 大きさ ちがいの 玉が 2つ ぶら下がる）とは、
                      ①上に よこの ぼうが ない（上べりは 左だけ 高い だんだん）
                      ②ぶら下がる まるが なく、2つとも 四角っぽい かたまり
                      ③下べりが そろって いる（てんびんは 下が ばらばら）
                      ④レモン色と こいオリーブの 2色づかい の 4つでちがう。
                      ★かたちもや2（しかく＋さんかく・だいだい）とは
                      さんかくが なく、2つとも よこ ならびで 下が そろう。
       bamenmoya    … 額ぶち。こい 木の色の わく（80×62）の 中に、もう1まい
                      うすい 木の わくが あって、そのまん中に あかるい ばめん
                      （水色の 空・きみどりの おか・山ぶき色の おひさま）が
                      見える。顔は その 空の 上に ある。
                      ★おはなしもや（1年の ばめんと 登場人物・むらさき・
                      ひらいた 本の かたち＝左右の ページが そり返る・
                      顔は 左の ページ・右の ページに 小さい 白い カード）とは、
                      ①シルエットが まっすぐな 四角の わく（本の そりが ない）
                      ②あかるい ばめんが まん中 ぜんたいに ひろがる
                      （右の すみの 小さい カードでは ない）
                      ③顔が ばめんの 中（空の 上）に ある
                      ④色が むらさき → こい 木の 茶 の 4つでちがう。
                      ★まんもや（こい緑の 角丸四角＋白い ＋）とは、
                      中が ＋で 4つに 分かれて いない（空と おかの 2だん）。

   ・色は 既存67体の 色あいを ぜんぶ しらべて（HSLに なおして）、
     あいて いる ところを えらんだ：
       tokimoya     #8E2232（h350 s61 l35。赤は 既存ぜんぶ l48以上なので、
                    こんなに こい ワインレッドは 1つも なかった。
                    いちばん 近い かけもや h351は l57で ずっと あかるい）
       tsukaimoya   #35576E（h204 s35 l32。まちもや h207は s17 l50で
                    ずっと うすい。こんなに こい はいあおは なかった）
       kata2moya    #AE33DB（h284 s70 l53。h283〜h300が あいていた。
                    れつもや h280は s41、ちょっかくもや h277は s30で
                    どちらも くすんで いる）
       ikimoya      #46BA34（h112 s54 l47。h105〜h128が あいていた。
                    ぶんもや h129は l39で もっと くらい）
       kumimoya     #C4287A（h327 s66 l46。h319〜h335が あいていた）
       matomarimoya #55239E（h263 s63 l38。h263〜h276が あいていた）
       kuramoya2    #E8E63A（h59 s79 l57。h53〜h67が あいていた。
                    ものさしもや h46は 山ぶき、くらべもや h68は くすんだ
                    オリーブ。こんなに あざやかな レモン色は なかった。
                    右の ブロックだけ #6E6C12＝おなじ色あいの いちばん こいの）
       bamenmoya    #6B4523（h28 s51 l28。茶は 既存ぜんぶ l39以上。
                    はこもや #6E6257 は l39・s12 の はいちゃ色）

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";

/* ---------- 共通のパーツ（これまでの9ファイルと 同じもの） ---------- */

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

/* ---------- 8体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* w01 かん字を よむ（とき）
     － こよみ。四角い 紙が 3まい 重なった かたまり。上べりに こい色の
       見出しの 帯＋白い せん5本。右下の かどが おり返して いる */
  tokimoya: {
    color: "#8E2232",
    soft: "#DE8F9B",
    /* ★うしろの 2まいは わざと 左下へ ずらした。右下は おり返しの
       さんかくを 見せたい 場所なので、両方を 右下に すると ごちゃごちゃに
       なって 48pxで どちらも 消えた。
       ★ずれを 4pxに して「3まいの ぶあつい 1かたまり」に 見せている。
       ばいもや（13pxずれ）は わざと「3つ分」に 見せて いるので ぎゃく。 */
    topBefore:
      `<rect x="10" y="32" width="58" height="50" fill="#6B1824" stroke="${INK}" stroke-width="2.5"/>` +
      `<rect x="14" y="27" width="58" height="54" fill="#7C1E2C" stroke="${INK}" stroke-width="2.5"/>`,
    body:
      `<path d="M18 22H76V66L62 80H18Z" fill="#8E2232" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M18 22H76V37H18Z" fill="#6B1824" stroke="${INK}" stroke-width="2.5"/>`,
    /* ★見出しの 白い せんは はじめ 7本（1しゅうかん）に したが、
       48pxで つぶれて 1本の ふとい 帯に 見えたので 5本に へらした。 */
    mark:
      `<path d="M24 30h6M35 30h6M46 30h6M57 30h6M68 30h4" fill="none" stroke="#FFF4E2" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M22 43h50" fill="none" stroke="#FFF4E2" stroke-width="2.2" stroke-linecap="round"/>`,
    /* ★おり返しの さんかく。紙の かどを 切って、その すぐ内がわに
       うすい色の さんかくを おくと「めくれて いる」ように 見える。
       このしるしは ほかの 67体に ひとつも ない。
       ★はじめ おり返しを y=62から 入れたら、口（y=63）と 高さが
       そろって しまい「口から 何か 出て いる」ように 見えたので、
       おり返しを y=66 まで 下げ、口を y=60 に 上げて 6pxの あきを 作った。 */
    topAfter: `<path d="M76 66H62V80Z" fill="#DE8F9B" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    eyes: [[38, 50, 5.2], [58, 50, 5.2]],
    mouth: [48, 60],
    cheek: [[27, 59], [69, 59]],
    sproutAt: [47, 22],
    feet: [38, 60],
    feetY: 90,
    drop: 2,
  },

  /* w02 1年の かん字を つかう
     － 道具箱。下の 引き出しが 左へ ぬけて いて、その 上に ななめの
       白い ふだ（かん字）が 1まい ういている */
  tsukaimoya: {
    color: "#35576E",
    soft: "#9BB2C4",
    topBefore: "",
    body: `<rect x="24" y="22" width="56" height="58" rx="4" fill="#35576E" stroke="${INK}" stroke-width="3"/>`,
    mark:
      `<path d="M24 54h56" fill="none" stroke="#FFF4E2" stroke-width="2.8"/>` +
      `<circle cx="70" cy="67" r="3.4" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>`,
    /* ★引き出しを 右へ 出すと、きらきら（87,26／84,70）と ぶつかった。
       左へ ぬかすと あいて いるので、左へ はみ出す 形に した。
       これで シルエットが 左右 非対しょうに なり、かんじもや（はんこ）や
       はこもや（立体の はこ）と 48pxでも 見分けが つく。 */
    topAfter:
      `<rect x="6" y="58" width="46" height="18" rx="3" fill="#9BB2C4" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="13" cy="67" r="3.4" fill="#FFF4E2" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M10 42 26 36 29 46 13 52Z" fill="#FFF4E2" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<path d="M14 44 25 41M20 40 21 49" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
    eyes: [[43, 36, 5], [61, 36, 5]],
    mouth: [52, 47],
    cheek: [[33, 46], [71, 46]],
    sproutAt: [52, 22],
    feet: [42, 62],
    feetY: 88,
  },

  /* w03 かたかなで かく ことば
     － ぜんぶ 90どの かど。よこ長の 帯の 下に ほそい あしが 1本の
       「ト」の かたち。白い しるしも 直角の かぎが 3つ */
  kata2moya: {
    color: "#AE33DB",
    soft: "#DFA8F2",
    topBefore: "",
    /* ★かたもや（1年）は 10かくけいで 左右に ななめの とがりが 出る。
       かぶらせない ために ななめの へんを 1つも 使わず、
       ぜんぶ 直角だけで できた T字（＝かたかなの「ト」）に した。
       48pxでは シルエットが「上が よこ長、下に ほそい あし1本」なので
       どの体とも ちがう。 */
    body: `<path d="M12 18H88V48H64V82H36V48H12Z" fill="#AE33DB" stroke="${INK}" stroke-width="3" stroke-linejoin="miter"/>`,
    /* ★白い しるしは かたもやの「まっすぐな せん3本」と ならべて 見ると
       にて いたので、直角に まがった かぎ（⌐）3つに した。
       ★はじめ 帯の 4すみに 白い 小さい 四角を おいたら、48pxで
       「目が 4つ」に 見えたので やめた。 */
    mark:
      `<path d="M19 25v9h8" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linejoin="miter"/>` +
      `<path d="M81 25v9h-8" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linejoin="miter"/>` +
      `<path d="M43 58h14v16" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linejoin="miter"/>`,
    eyes: [[38, 29, 5], [62, 29, 5]],
    mouth: [50, 40],
    cheek: [[27, 39], [73, 39]],
    sproutAt: [50, 18],
    feet: [42, 60],
    feetY: 90,
    drop: 2,
  },

  /* w04 からだと 生きもの
     － 生きもの。たまごの 体＋とがった 耳2つ＋右うえに まいた しっぽ。
       口の まわりに 白い まる口と こい はな */
  ikimoya: {
    color: "#46BA34",
    soft: "#ADE0A2",
    /* ★とけいもやの 耳は まるい（r8の 円）。かぶらせない ために
       さんかくに とがらせ、外へ ねかせた。
       ★しっぽは 体より 先に 描く。あとに すると つけ根の 線が
       体の 上に のって「首の わ」に 見えた（めーとるもやと 同じ）。 */
    topBefore:
      `<path d="M68 62 90 58 95 38 86 36 83 50 66 52Z" fill="#46BA34" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path d="M29 33 14 9 46 23Z" fill="#46BA34" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M71 33 86 9 54 23Z" fill="#46BA34" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M30 30 21 15 40 24Z" fill="#ADE0A2" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M70 30 79 15 60 24Z" fill="#ADE0A2" stroke="${INK}" stroke-width="2"/>`,
    body: `<ellipse cx="50" cy="54" rx="29" ry="26" fill="#46BA34" stroke="${INK}" stroke-width="3"/>`,
    /* ★白い まる口（はな先）を 入れると、口が その上に のって
       「生きものの 顔」に なる。これが もじもや（たて長たまご＋はねの尾）
       との いちばんの ちがい。 */
    mark:
      `<ellipse cx="50" cy="64" rx="13" ry="8.5" fill="#FFF4E2" stroke="${INK}" stroke-width="2.4"/>` +
      `<ellipse cx="50" cy="59" rx="2.8" ry="2.2" fill="${INK}"/>`,
    eyes: [[40, 46, 5], [60, 46, 5]],
    mouth: [50, 66],
    cheek: [[26, 58], [74, 58]],
    sproutAt: [50, 29],
    feet: [40, 60],
    feetY: 88,
  },

  /* w05 しゅごと じゅつご
     － 左は まるい かたまり、右は かどが 四角の こい ブロック。
       2つが じかに くっついて 1つの 体。さかいめに 白い たて線 */
  kumimoya: {
    color: "#C4287A",
    soft: "#EFA0C8",
    /* ★つなぎもや（1年の おなじ 単元）は「おなじ 大きさの 角丸ブロック
       2つ＋あいだの ふとい ぼう」。まるごと かぶるので、
       ①2つの かたちを まる と 四角 に 分け
       ②あいだの ぼうを なくして じかに くっつけ
       ③2つの 色を 変えた（まる＝本体色、四角＝ずっと こい色）。
       これで 48pxでも「左まる・右しかく・2色」で すぐ 分かれる。 */
    topBefore: `<rect x="50" y="28" width="40" height="44" fill="#7E1850" stroke="${INK}" stroke-width="3"/>`,
    body: `<circle cx="34" cy="50" r="27" fill="#C4287A" stroke="${INK}" stroke-width="3"/>`,
    /* ★さかいめの 白い たて線が「2つで 1つ」の しるし。
       右の 四角の 白い よこ線 3本は「どうする」。
       つなぎもやは 右に 白い やじるしが あるので、そこも 変えた。 */
    mark:
      `<path d="M55 31v38" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M63 40h21M63 50h21M63 60h13" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>`,
    eyes: [[26, 44, 5], [42, 44, 5]],
    mouth: [34, 56],
    cheek: [[17, 54], [49, 54]],
    sproutAt: [34, 23],
    feet: [32, 60],
    feetY: 86,
  },

  /* w06 ことばの なかま
     － かご。上が ひろい 台形で、ふちから 小さい 玉が 4つ 顔を 出す。
       ＝小さいものが 集まって 1つに なって いる */
  matomarimoya: {
    color: "#55239E",
    soft: "#BBA0E8",
    /* ★おおかずもや（1年）は つぶ12こ そのものが 体。
       かぶらせない ために「つぶは 上の ふちに 4つ だけ」に して、
       下は 台形の かご（下べりが まっすぐ）に した。
       ★なかまもや（1年の おなじ 単元）は 玉3つが よこに よりそう だけ。
       こちらは 玉の 下に かごが あるので シルエットが ちがう。
       ★台形は 67体に 1つも ない かたち。 */
    topBefore:
      `<circle cx="28" cy="45" r="10" fill="#55239E" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="44" cy="40" r="11" fill="#55239E" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="60" cy="40" r="11" fill="#55239E" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="76" cy="45" r="10" fill="#55239E" stroke="${INK}" stroke-width="2.5"/>`,
    body: `<path d="M16 50H84L73 84H27Z" fill="#55239E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★玉の 白い つぶは はじめ まん中の 2つ だけに したら、
       48pxで「目が 2つ 上にも ある」ように 見えたので 4つ ぜんぶに して、
       高さを ばらばら（45／40／40／45）に した。横一れつの つぶに
       見えて、目には 見えなく なった。 */
    mark:
      `<path d="M19 57h62" fill="none" stroke="#FFF4E2" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="28" cy="41" r="2.8" fill="#FFF4E2"/>` +
      `<circle cx="44" cy="36" r="3" fill="#FFF4E2"/>` +
      `<circle cx="60" cy="36" r="3" fill="#FFF4E2"/>` +
      `<circle cx="76" cy="41" r="2.8" fill="#FFF4E2"/>`,
    eyes: [[41, 65, 5], [59, 65, 5]],
    mouth: [50, 76],
    cheek: [[29, 74], [71, 74]],
    sproutAt: [50, 34],
    feet: [38, 62],
    feetY: 92,
    drop: 4,
  },

  /* w07 じゅんじょと くらべかた
     － 左右で 色も 形も ちがう 2つで 1つの 体。左は 上が まるい たて長の
       レモン色、右は かどが 四角で ひくい こいオリーブ。下べりが そろう */
  kuramoya2: {
    color: "#E8E63A",
    soft: "#F2F08E",
    /* ★くらべもや（1年）は てんびん（上に よこの ぼう＋ぶら下がる 玉2つ）。
       かぶらせない ために 上の ぼうを なくし、2つを 下べりで そろえて
       よこに ならべた。上べりが 左だけ 高い だんだんに なるので、
       48pxの シルエットが てんびんと ぜんぜん ちがう。
       ★2つの 色を 大きく 変えた（あかるい レモン と こい オリーブ）。
       1色だと 48pxで ただの だんだんに 見えて、
       じゅんばんもや（かいだん3だん）に 近づいた。 */
    topBefore: `<rect x="48" y="50" width="38" height="30" fill="#6E6C12" stroke="${INK}" stroke-width="3"/>`,
    body: `<path d="M14 39q0-17 17-17t17 17v41H14Z" fill="#E8E63A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★白い 線の 長さを わざと ちがえた（左は 長いのが 2本、
       右は みじかいのが 1本）。これが「くらべて いる」しるし。 */
    mark:
      `<path d="M19 61h24M19 71h24" fill="none" stroke="#FFF4E2" stroke-width="3.2" stroke-linecap="round"/>` +
      `<path d="M55 65h12" fill="none" stroke="#FFF4E2" stroke-width="3.2" stroke-linecap="round"/>`,
    eyes: [[24, 38, 4.8], [38, 38, 4.8]],
    mouth: [31, 49],
    cheek: [[17, 47], [45, 47]],
    sproutAt: [31, 22],
    feet: [30, 62],
    feetY: 88,
  },

  /* w08 ばめんを 思いうかべて よむ
     － 額ぶち。こい 木の わくの 中に うすい 木の わく、そのまん中に
       あかるい ばめん（空・おか・おひさま）が 見える。顔は 空の 上 */
  bamenmoya: {
    color: "#6B4523",
    soft: "#C4A080",
    topBefore: "",
    /* ★おはなしもや（1年の ばめん）は ひらいた 本（左右の ページが
       そり返る・顔は 左ページ・右ページに 小さい カード）。
       かぶらせない ために ①まっすぐな 四角の わくに して
       ②あかるい ばめんを まん中 ぜんたいに ひろげ
       ③顔を その ばめんの 中（空の 上）に おいた。
       48pxでは「茶の わくの 中が あおと きみどり」で すぐ わかる。
       ★わくを 1まいだけに したら 48pxで ただの 四角に 見えたので、
       うすい 木の わくを 中に もう1まい 入れて「額ぶち」に した。 */
    body:
      `<rect x="10" y="18" width="80" height="62" rx="3" fill="#6B4523" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="17" y="25" width="66" height="48" rx="2" fill="#8A5C33" stroke="${INK}" stroke-width="2"/>`,
    mark:
      `<rect x="23" y="31" width="54" height="36" rx="2" fill="#BCE4F2" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="69" cy="37" r="5.5" fill="#F2B23C" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M23 63Q36 56 49 61Q63 67 77 58V67H23Z" fill="#BFE08A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    eyes: [[37, 42, 4.6], [52, 42, 4.6]],
    mouth: [44, 52],
    cheek: [[30, 50], [59, 50]],
    sproutAt: [50, 18],
    feet: [38, 60],
    feetY: 88,
  },
};

/* ---------- 組み立て（これまでの9ファイルと 同じ） ---------- */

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
   2年 こくご 1学期の もやもや 8体
   ============================================================ */
export const MOYA_ART_W1 = {
  tokimoya: {
    name: "ときもや",
    unit: "w01",
    note: "かん字を よむ（とき）。こよみ。四角い 紙が 3まい 重なった かたまりで、上べりに こい色の 見出しの 帯＋白い せん5本。右下の かどが おり返して いる",
    svg: normalArt(PARTS.tokimoya),
    friendSvg: friendArt(PARTS.tokimoya),
    color: PARTS.tokimoya.color,
  },
  tsukaimoya: {
    name: "つかいもや",
    unit: "w02",
    note: "1年の かん字を つかう。道具箱。下の 引き出しが 左へ ぬけて いて、その 上に ななめの 白い ふだ（かん字）が 1まい ういている",
    svg: normalArt(PARTS.tsukaimoya),
    friendSvg: friendArt(PARTS.tsukaimoya),
    color: PARTS.tsukaimoya.color,
  },
  kata2moya: {
    name: "かた2もや",
    unit: "w03",
    note: "かたかなで かく ことば。ぜんぶ 90どの かどで できた T字（ト）の 体。白い しるしも 直角の かぎが 3つ",
    svg: normalArt(PARTS.kata2moya),
    friendSvg: friendArt(PARTS.kata2moya),
    color: PARTS.kata2moya.color,
  },
  ikimoya: {
    name: "いきもや",
    unit: "w04",
    note: "からだと 生きもの。たまごの 体に とがった 耳が 2つ、右うえに くるりと まいた しっぽ。口の まわりに 白い まる口と こい はな",
    svg: normalArt(PARTS.ikimoya),
    friendSvg: friendArt(PARTS.ikimoya),
    color: PARTS.ikimoya.color,
  },
  kumimoya: {
    name: "くみもや",
    unit: "w05",
    note: "しゅごと じゅつご。左は まるい かたまり、右は かどが 四角の こい ブロック。2つが じかに くっついて 1つの 体。さかいめに 白い たて線",
    svg: normalArt(PARTS.kumimoya),
    friendSvg: friendArt(PARTS.kumimoya),
    color: PARTS.kumimoya.color,
  },
  matomarimoya: {
    name: "まとまりもや",
    unit: "w06",
    note: "ことばの なかま。上が ひろい 台形の かご。ふちから 小さい 玉が 4つ 顔を 出して いる（小さいものが 集まって 1つ）",
    svg: normalArt(PARTS.matomarimoya),
    friendSvg: friendArt(PARTS.matomarimoya),
    color: PARTS.matomarimoya.color,
  },
  kuramoya2: {
    name: "くらべもや2",
    unit: "w07",
    note: "じゅんじょと くらべかた。左は 上が まるい たて長の レモン色、右は かどが 四角で ひくい こいオリーブ。下べりだけが そろって いる",
    svg: normalArt(PARTS.kuramoya2),
    friendSvg: friendArt(PARTS.kuramoya2),
    color: PARTS.kuramoya2.color,
  },
  bamenmoya: {
    name: "ばめんもや",
    unit: "w08",
    note: "ばめんを 思いうかべて よむ。額ぶち。こい 木の わくの 中に うすい 木の わく、そのまん中に あかるい ばめん（空・おか・おひさま）が 見える",
    svg: normalArt(PARTS.bamenmoya),
    friendSvg: friendArt(PARTS.bamenmoya),
    color: PARTS.bamenmoya.color,
  },
};

export const MOYA_ORDER_W1 = [
  "tokimoya",
  "tsukaimoya",
  "kata2moya",
  "ikimoya",
  "kumimoya",
  "matomarimoya",
  "kuramoya2",
  "bamenmoya",
];

export const MOYA_NAMES_W1 = Object.fromEntries(
  MOYA_ORDER_W1.map((id) => [id, MOYA_ART_W1[id].name]),
);

/* さんすうの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtW1(id, mood = "normal", size = 100) {
  const a = MOYA_ART_W1[id] || MOYA_ART_W1.tokimoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
