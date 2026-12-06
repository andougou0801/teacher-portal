/* ============================================================
   かずのまち ／ 6年 さんすう 3学期の もやもや 7体（r16〜r22）
   ------------------------------------------------------------
   ・決まりは これまでの ファイル（moya-art.js ／ moya-art-jp.js ／
     moya-art-m2.js ／ moya-art-m3.js ／ moya-art-g2*.js ／
     moya-art-w*.js ／ moya-art-x*.js ／ moya-art-y*.js ／
     moya-art-z*.js ／ moya-art-p*.js ／ moya-art-q*.js ／
     moya-art-t*.js）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform / use は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【体の色は まとめ役が 先に 計算して 配った もの。1つも 変えていない】
       hirei6moya        #394700（h72  s100 L14）
       hireitsukaimoya   #0034C2（h224 s100 L38）
       hanhireimoya      #998F00（h56  s100 L30）
       daihyouchimoya    #EBE58E（h56  s70  L74）
       dosuumoya         #5D5928（h55  s40  L26）
       baaimoya          #FF8F9E（h352 s100 L78）
       shime6moya        #B24C75（h336 s40  L50）
     いまある 221体と 6年の ほかの 37体に 対して、いちばん 近い 相手との
     ΔE が 14.2 いじょう に なるように えらばれて いる。
     しるしの 色だけ 自分で きめた（下の「しるしの 色」を 見る）。

   ・【しるしの 色と コントラスト比（ぜんぶ 自分で 計算した）】
       hirei6moya       体 #394700 × しるし #FFF4E2 …… 9.30
       hireitsukaimoya  体 #0034C2 × しるし #FFF4E2 …… 8.50
       hanhireimoya     体 #998F00 × しるし #1A1300 …… 5.53
                        （#998F00 は クリームだと 3.07 しか なくて 消える。
                          いちばん こい こげ茶に した）
       daihyouchimoya   体 #EBE58E × しるし #3A2E00 …… 10.27
                        （#EBE58E は クリームだと 1.20。まったく 見えない。
                          こい うぐいす茶に した）
       dosuumoya        体 #5D5928 × しるし #FFF4E2 …… 6.59
       baaimoya         体 #FF8F9E × しるし #4A0A1A …… 7.17
                        （うすい ピンクなので クリームは 1.99 で 消える。
                          こい ワインに した）
       shime6moya       体 #B24C75 × しるし #FFF4E2 …… 4.61
     7体 ぜんぶ 4.5 いじょう。

   ・【48pxで 何で 見分けるか（形 → もよう → 色 の 順）】
       hirei6moya      形 … たて長の 体に **よこ長の あなが 2つ**（はしご）
                       もよう … クリームの よこ線 2本（あなと 同じ 間かく）
                       色 … いちばん くらい オリーブ（L14）
       hireitsukaimoya 形 … **Z字**（上の 帯・下の 帯・あいだを ななめの 帯）
                       もよう … ななめの 帯に クリームの 玉 1つ、
                                下の 帯に クリームの よこ線 2本
                       色 … こい 青
       hanhireimoya    形 … **すな時計**（上下に 平らな ふた、まん中が
                             はば12まで しぼられる）
                       もよう … 下に こい すなの 三角、くびれから 落ちる すじ
                       色 … こい 黄土
       daihyouchimoya  形 … **王かん**（上べりに とがりが 3つ、まん中が
                             いちばん 高い）
                       もよう … こい 玉 3つ（まん中だけ 大きい）
                       色 … いちばん あかるい クリーム黄（L74）
       dosuumoya       形 … **下に よこ長の 台、その上に まるい つぶが
                             4れつ（1・3・2・1）**
                       もよう … つぶの 中の クリームの 玉（2れつめだけ 大きい）
                       色 … くすんだ オリーブ（彩度40）
       baaimoya        形 … **上に まる 1つ、下へ 2→4 に 分かれる 木**
                       もよう … 4つの 先が こい ワインの 玉
                       色 … うすい ピンク（L78）
       shime6moya      形 … **かぎ**（上に かどが 6つの 頭、下に ほそい あし、
                             あしの 右に 出っぱりが 2つ）
                       もよう … クリームの わ（かぎあな）
                       色 … くすんだ ばら色

   ・【比例の 3体を どう 描き分けたか】
       r16 hirei6moya（比例）         … **たて長** の はしご。あなが 2つ。
       r17 hireitsukaimoya（比例を つかって）… **Z字**。よこ長の 帯が 2本。
       r18 hanhireimoya（反比例）     … **すな時計**。まん中が くびれる。
     3つとも「たて長・Z・くびれ」で シルエットの かたまり方が ちがうので、
     48pxでも グラフの 中の 線を 見なくても 分かれる。
     ★はじめ 3体 ぜんぶを「じく＋線」の グラフで 作ろうと したが、
       48pxに 焼いたら **3つとも ただの ななめの すじ**に なって
       まったく 見分けが つかなかった。グラフは やめて、
       「はしご・Z・すな時計」の **もの の かたち**に 置きかえた。

   ・【hireimoya（5年・比例・#D459AD）との ちがい】
       hireimoya は 「左下の すみに こい色の L（じく）、そこから 右上へ
       **ふとい ななめの 直線 そのものが 体**。線の 上に クリームの 玉 3つ、
       顔は 線の 左下」。
       hirei6moya は、
         ①ななめの ものが **1つも ない**（たても よこも 直角だけ）
         ②じく（L）が ない
         ③**体に あなが 2つ あいて いて 背景が ぬける**
           （hireimoya は ぬける ところが ない）
         ④シルエットが たて長の 角丸（64×84）↔ あちらは ななめの 帯
         ⑤色が あざやかな もも色（h325 s59 L59）→ いちばん くらい
           オリーブ（h72 s100 L14）で、明度が 45 ちがう。
           ならべると「あかるい ななめの すじ」と「くらい たての はしご」。

   ・【グラフ・データの 既存キャラと ぶつからない ための めも】
       obigurafumoya（5年・帯グラフ円グラフ・#FF00A2・上が よこ長の 帯、
         下が 円）… daihyouchimoya は 円が なく、上べりが とがり 3つ。
       bougurafumoya（3年・#?・よこむきの ぼうグラフ。左に ふとい たての
         柱、右へ 長さの ちがう うでが 3本、右べりが ギザギザ）
         … dosuumoya は **うでが 1本も ない**。つぶが まるい。
       heikinmoya（5年・平均・#5FBF65・すきまなく くっついた 柱 4本の
         上べりが でこぼこ、よこに 1本の 線）
         … dosuumoya は 柱では なく **はなれた まるい つぶ**で、
           下に 台が あり、よこの 線は ない。
       shirabemoya（1年・かずしらべ・#F09FB5・高さの ちがう ぼう 3本が
         体、左に 目もり）… dosuumoya は つぶが まるく、台が ある。
       hyoumoya（2年・ひょうとグラフ・#3E9E8A・ます目の 四角から ぼうが
         3本 上へ はみ出す）… dosuumoya は ます目が なく、つぶが 7つ。
       zuhyoumoya（5年国語・#2EFF74・上べりが 左ひくく 右高い 2段）
         … daihyouchimoya は 上べりが とがり 3つ。
       oregraph（4年・折れ線グラフ・よこに 大きい 角丸四角を ギザギザの
         線が 1本 横切る）… この 7体に ギザギザの 線は 1本も ない。
       ★とくに 「すきまなく ならんだ 柱」は heikinmoya が もう 使って
         いるので、柱状グラフの dosuumoya では **わざと 柱を やめて
         まるい つぶ（ドットプロット）**に した。

   ・【shime6moya と まとめキャラ 10体の ちがい】
     shime6moya は **小学校ぜんぶの さいごの まとめ**なので、
     10体の 形を ぜんぶ 見て、どれとも ちがう シルエットに した。
     かぎ ＝「上に かどが 6つの 頭、下に ほそい あし 1本、あしの 右だけに
     出っぱりが 2つ（上が 長く 下が みじかい）」。
     ★10体には 「下へ ほそく のびる あし」が 1つも ない。これが
       48pxでの いちばんの 見分けに なる。
       ①matomemoya（1年さんすう・#F2C14E・まる r33＋よこに 玉の 手 2つ）
         … まるでは なく 六角形の 頭で、**下に ほそい あしが 1本**
           のびる。よこの 手が ない。明度も 63→50。
       ②sotsumoya（1年こくご・#4FB3D9・まる r30＋白い もじ 4つ）
         … まるでは なく、下に あしが ある。しるしは もじでは なく
           **わ（かぎあな）1つ**。色が みずいろ（h197）→ ばら色（h336）。
       ③shiagemoya（2年さんすう・#8C7A1F・角丸四角 88×72・上べりの
         まん中に V の きりこみ）
         … 上べりは **まっすぐ**で きりこみが ない。下に あしが のびる。
           へこむのでは なく **出っぱる** ところが 反対。
       ④tabidachimoya（2年こくご・#D11A32・門。かさ木 2だん＋はしら 2本＋
         下に くぐれる あな）
         … 下に あなが なく、**下は ほそい あしが 1本だけ**（2本では ない）。
           上の かさ木も ない。
       ⑤shimemoya（3年さんすう・#633003・まん中が くびれた つつみ＋
         クリームの おび）
         … まん中が くびれて いない（頭から あしへ **かくっと 細く なる**）。
           おびが まわって いない。
       ⑥shime3moya（3年こくご・#52EB00・上べりが まっすぐで 下が
         1点に とがる 盾 96×88）
         … 下が **1点に とがらない**。下は はば14の まっすぐな あしで、
           その 右に 四角い 出っぱりが 2つ ある。
       ⑦shime4moya（4年さんすう・#AF0D4E・角丸の 板の 下べりから
         とんがりが 4つ 下へ）
         … 下に 出る ものが **4つの とんがりでは なく 1本の あし**。
           出っぱりは 下では なく **あしの 右よこ**に 2つ。
       ⑧shime4jpmoya（4年こくご・#543F69・たてに 重なった 3段の 台。
         下へ かくかくと せまく なる）
         … 段が 3つでは なく、頭と あしの **2つだけ**。しかも 左右
           対しょうに せまく ならず、**右だけに 出っぱり**が ある。
       ⑨shime5moya（5年さんすう・#33023C・上が 1点に とがり 下が
         平らな 五角形 96×92・クリームの 五角形の わく）
         … 上が **とがらず 平らな へり**で、かどは 5つでは なく **6つ**。
           しるしも 五角形では なく **まるい わ**。下に あしが ある。
       ⑩shime5jpmoya（5年こくご・#FED4A9・旗。左に たての ぼう、
         右に うねる はた）
         … ぼうは 左では なく **まん中の 下**で、しかも 体の 色と
           同じ（別の こい色の ぼうでは ない）。うねりが 1つも ない。
       （まとめキャラ 11体の ならび ＝ まる／まる／V の 四角／門／
         ひょうたん／盾／とんがり板／3段の台／五角形／旗／**かぎ**。
         明度も 63／58／34／46／20／58／36／33／9／83／**50** で
         ちらばって いる）

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
   ============================================================ */

const INK = "#2B2A28";
const CREAM = "#FFF4E2";

/* はんぴれいもや だけが つかう すなの 色。
   体 #998F00（明度30）は クリームだと コントラスト比 3.07 しか なく、
   48pxで しるしが とけて 消えた。いちばん こい こげ茶に すると 5.53。 */
const SAND = "#1A1300";

/* だいひょうちもや だけが つかう 玉（宝石）の 色。
   体 #EBE58E は 明度74 の とても あかるい クリーム黄なので、
   クリームの しるしは 1.20 ＝ まったく 見えない。
   こい うぐいす茶に して 10.27。 */
const JEWEL = "#3A2E00";

/* ばあいもや だけが つかう 枝先の 玉の 色。
   体 #FF8F9E（明度78）は クリームだと 1.99。こい ワインに して 7.17。 */
const WINE = "#4A0A1A";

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

/* ---------- 7体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* r16 比例
     － たて長の 体に よこ長の あなが 2つ（はしご）。
       クリームの よこ線 2本が あなと 同じ 間かくで ならぶ */
  hirei6moya: {
    color: "#394700",
    soft: "#8A9566",
    topBefore: "",
    /* ★あなは fill-rule="evenodd" で くりぬいて いる
       （ぜろもや・しかくもやと 同じ やりかた。mask も filter も つかって
         いない）。
       ★「比例」は「ともなって 同じだけ ふえる」なので、
       **あな 2つ・段 3つが ぜんぶ 同じ 間かく（中心が y43・y71 の 28ずつ）**
       に なって いる。はしごの 段が そろって いる ことが しるしに なる。
       ★はじめ あなを 3つ（高さ 10・段 8）に したら、48pxで 段が 3.8px まで
       細く なって **ただの しましま**に 見え、「ぬけて いる」が
       分からなかった。2つに して あなを 14・段を 12 まで 太らせると、
       48pxで あなが 6.7px・段が 5.8px に なって はっきり ぬけた。
       ★あなの よこ幅は 32（48pxで 15px）。24 では 48pxで ただの 点に
       見えた。
       ★レールの はばは 左右とも 16。ここを 12 に したら クリームの
       よこ線を 置く ところが なくなった。 */
    body:
      `<path d="M28 4H72Q82 4 82 14V78Q82 88 72 88H28Q18 88 18 78V14Q18 4 28 4Z` +
      `M34 36H66V50H34ZM34 62H66V76H34Z" fill-rule="evenodd" fill="#394700" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★はじめ しるしを **クリームの よこ線 2本**（段の まん中）に して
       いた。48pxに 焼いて 5倍に したら、**あな 2つと よこ線 2本が
       ぜんぶ 同じ あかるさの よこじま に 見えて**、
       「あながあいて いる」が 消え、ただの しましまの はこに なった。
       （あなから のぞく 背景は うすい クリーム色なので、
         クリームの しるしと 見分けが つかない。）
       そこで しるしを **まるい 玉 3つ**に して、しかも **右の レール
       だけ**に たてに ならべた。
       ①あな＝四角くて よこ長、しるし＝まるい、で かたちが ちがう
       ②あな＝まん中、しるし＝右べり、で ばしょが ちがう
       ③右だけなので 左右 非対しょうに なる
       ★玉は 3つ とも 同じ 大きさ・同じ 間かく（17）。
       「1・2・3 と 同じだけ ふえる」＝比例。 */
    mark:
      `<circle cx="74" cy="40" r="5.5" fill="${CREAM}"/>` +
      `<circle cx="74" cy="57" r="5.5" fill="${CREAM}"/>` +
      `<circle cx="74" cy="74" r="5.5" fill="${CREAM}"/>`,
    topAfter: "",
    eyes: [[38, 18, 5.4], [62, 18, 5.4]],
    mouth: [50, 29],
    cheek: [[24, 28], [76, 28]],
    sproutAt: [50, 16],
    feet: [34, 66],
    feetY: 92,
    drop: 2,
  },

  /* r17 比例を つかって
     － Z字。上の 帯と 下の 帯を ななめの 帯が つなぐ（たすきがけ）。
       上の 帯が「わかって いる 数」、下の 帯が「出した 答え」 */
  hireitsukaimoya: {
    color: "#0034C2",
    soft: "#8FA8E0",
    topBefore: "",
    /* ★ななめの 帯は **先に** 描いて いる。1本の 線を 2回 ストロークして
       作る（すみ色 28 の 上に 本体色 22）。ひれいもや（5年）と 同じ
       やりかただが、あちらは この ななめの 線 **だけ**が 体。
       こちらは ななめの 帯は つなぎで、体の 本体は **よこ長の 帯 2本**。
       ★上の 帯を 右よせ、下の 帯を 左よせ に したら、48pxで 2本が
       ばらばらに 見えて「はなれた 2ひき」に なった。
       左右 どちらも x10〜90 の **同じ 長さ**に して、ななめで
       つなぐと 1ぴきに まとまった。
       ★あいだの すきま（y34〜56・22px）を 14 に したら 48pxで
       ななめが つぶれて ただの 太い 1本に 見えた。22 で ちょうど
       左うえと 右下に 四角い きりこみが 見えて Z に なった。 */
    body:
      `<path d="M68 28 32 62" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/>` +
      `<path d="M68 28 32 62" fill="none" stroke="#0034C2" stroke-width="22" stroke-linecap="round"/>` +
      `<rect x="10" y="4" width="80" height="30" rx="10" fill="#0034C2" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="10" y="56" width="80" height="30" rx="10" fill="#0034C2" stroke="${INK}" stroke-width="3"/>`,
    /* ★ななめの 帯の まん中に クリームの 玉 1つ（＝比例の きまり）。
       下の 帯に クリームの よこ線 2本（＝出した 答え）。
       「上は 1つ、下は 2つ」で 上下が 入れかわって 見えないので、
       48pxでも どちらが 上か 分かる。
       ★玉を r8 に したら 48pxで ななめの 帯より 太って、帯が
       ちぎれて 見えた。r6 に した。 */
    mark:
      `<circle cx="50" cy="45" r="6" fill="${CREAM}" stroke="${INK}" stroke-width="2.4"/>` +
      `<path d="M28 66h44M28 78h44" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[38, 16, 5.4], [62, 16, 5.4]],
    mouth: [50, 27],
    cheek: [[22, 26], [78, 26]],
    sproutAt: [50, 16],
    feet: [32, 68],
    feetY: 92,
    drop: 2,
  },

  /* r18 反比例
     － すな時計。上下に 平らな ふた、まん中が はば12まで しぼられる。
       上の すなが へると 下の すなが ふえる ＝ 反比例 */
  hanhireimoya: {
    color: "#998F00",
    soft: "#CFC77A",
    topBefore: "",
    /* ★ガラスを 先に、ふたを あとに 描く。こうすると ガラスの 上べりと
       下べりの 線が ふたの うしろに 入って、1つの 体に なる。
       逆に すると ふたの 中に よこ線が 1本 走った。
       ★くびれは x44〜56（はば12）。48pxで 5.8px。
       はじめ はば24 に したら、48pxで しめもや（3年・ひょうたん）と
       同じ「まん中が ちょっと へこんだ たて長」に 見えた。
       12 まで しぼると よこはばが y20で 68 → y45で 12 → y70で 68 と
       なって、はっきり × の かたちに 見えた。
       ★へりは わざと **まっすぐな ななめ**。しめもやの くびれは Q の
       まるい カーブなので、ならべると「かくっと しまる子」と
       「ふんわり しまる子」で 分かれる。
       ★上下の ふた（84×13）は しめもやに ない。ふたが ある ことで
       「入れもの」に 見える。 */
    body:
      `<path d="M18 17 44 45 18 73H82L56 45 82 17Z" fill="#998F00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="8" y="4" width="84" height="13" rx="5" fill="#998F00" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="8" y="73" width="84" height="13" rx="5" fill="#998F00" stroke="${INK}" stroke-width="3"/>`,
    /* ★下に たまった すな（こげ茶の 三角）と、くびれから 落ちる すじ。
       顔は **上の ろうと**に あるので、48pxで「上が あかるく 下が くらい」
       と 見えて、上が へって 下が ふえる ことが 分かる。
       ★すなを くびれの すぐ下（y50）から ひろげたら、48pxで くびれが
       こげ茶で うまって しまい、× が 見えなく なった。
       三角の てっぺんを y54 まで 下げて、くびれは 体の 色の まま
       のこした。 */
    mark:
      `<path d="M50 46v5" fill="none" stroke="${SAND}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M50 54 73 72H27Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    topAfter: "",
    eyes: [[38, 28, 5.4], [62, 28, 5.4]],
    mouth: [50, 38],
    cheek: [[34, 33], [66, 33]],
    sproutAt: [50, 15],
    feet: [34, 66],
    feetY: 92,
    drop: 2,
  },

  /* r19 データの 特ちょうを 調べる（代表値）
     － 王かん。「代表」だから 王かん。上べりの とがりが 3つ ＝
       平均値・中央値・最ひん値 の 3つの 代表値 */
  daihyouchimoya: {
    color: "#EBE58E",
    soft: "#F5F1C4",
    topBefore: "",
    /* ★上べりに とがりが 3つ。まん中（y2）が いちばん 高く、
       左右（y12）は ひくい。
       ★しめ4もや（4年さんすう）は **下べりに とんがり 4つ**なので、
       ならべると「上が とがる子」と「下が とがる子」で ちょうど
       反対に なる。
       ★たすもや（1年・上が デコボコ4つ）・すがたもや（2年・上べりが
       雲の デコボコ）は どちらも **まるい こぶ**。こちらは
       かどの ある とがりなので、48pxでも「ぎざっと とがって いる」
       で 分かれる。
       ★はじめ とがりを 5つに したら、48pxで ただの ギザギザに なって
       数えられなかった。3つ（代表値の 3つ）に して、たにを y44 まで
       ふかく すると 48pxでも 3つ 数えられた。
       ★まん中の とがりだけ 10px 高く して ある。ぜんぶ 同じ 高さに
       したら のこぎりの 刃に 見えた。 */
    body:
      `<path d="M18 86H82Q90 86 90 78V48L78 12 64 42 50 2 36 42 22 12 10 48V78Q10 86 18 86Z"` +
      ` fill="#EBE58E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★こい 玉が 3つ よこ 1れつ。まん中だけ 大きい（r6.5 ↔ r4.5）。
       3つの 代表値で、まん中が 平均値の つもり。
       ★しめもや（たてぼう 3本）・しあげもや（道具の わく 3つ）と
       かぶらない ように、たてでは なく **よこ**に ならべ、
       しかも 大きさを 変えて ある。
       ★クリームで 描いたら コントラスト比 1.20 で まったく 見えなかった
       （体が 明度74）。こい うぐいす茶 #3A2E00（10.27）に した。
       ★はじめ 玉を y55・目を y70 に したら、48pxで 玉 3つと 目 2つの
       すきまが 1.4px しか なく、**まるい ものが 5つ ならんだ 顔**に
       見えた。玉を y54・目を y72 に して すきまを 7px
       （48pxで 3.4px）まで ひろげたら、「上に 玉 3つ、下に 目 2つ」で
       はっきり 分かれた。 */
    mark:
      `<circle cx="28" cy="55" r="4.5" fill="${JEWEL}"/>` +
      `<circle cx="50" cy="54" r="6" fill="${JEWEL}"/>` +
      `<circle cx="72" cy="55" r="4.5" fill="${JEWEL}"/>`,
    topAfter: "",
    /* ★口を y83 に したら、体の 下べりの 輪かく（y86・はば3）と
       くっついて「口が 体の そこに はりついて いる」に 見えた。
       y80 まで 上げて すきまを 3px とった。 */
    eyes: [[38, 70, 5.4], [62, 70, 5.4]],
    mouth: [50, 80],
    cheek: [[22, 79], [78, 79]],
    /* ★はっぱの めは まん中の とがり（上べり y2）から 出す。
       y2 から 出すと 100×100 の 外に はみ出して 切れるので y14 から。 */
    sproutAt: [50, 14],
    feet: [32, 68],
    feetY: 92,
    drop: 1,
  },

  /* r20 ちらばりと 柱状グラフ
     － 下に よこ長の 台、その 上に まるい つぶが 4れつ（1・3・2・1）。
       ドットプロット。柱では ない */
  dosuumoya: {
    color: "#5D5928",
    soft: "#A7A273",
    topBefore: "",
    /* ★★ここが この子の いちばん 大事な ところ。
       柱状グラフを すなおに 「すきまなく ならんだ 柱」で 描いたら、
       heikinmoya（5年・平均・上べりが でこぼこの 柱 4本）と
       48pxで **まったく 同じ シルエット**に なった。
       shirabemoya（1年・ぼう 3本）・hyoumoya（2年・ぼう 3本が 上へ）・
       bougurafumoya（3年・よこむきの ぼう 3本）も あるので、
       「柱」は もう 4体に 使われて いる。
       そこで **柱を やめて まるい つぶ（ドットプロット）**に した。
       48pxで 上べりが **ぼこぼこ（丸の れんぞく）**に なるので、
       平らな 上べりの 柱とは はっきり 分かれる。
       ★つぶは r7.5、れつの あいだは 22。はじめ r8・あいだ20 に したら、
       48pxで すきまが 1.9px しか なくて 4れつが くっつき、
       結局 柱に 見えた。あいだを 22 に して すきまを 7px
       （48pxで 3.4px）に すると、れつが 4つ 数えられた。
       ★つぶの 数は 1・3・2・1 の 7こ。ぜんぶ 同じ 高さに したら
       「ちらばり」に ならないので、2れつめだけ 3だん 高く した。
       ★おおかずもや（2年・まるい つぶ 12こが びっしり かたまって 体）
       とは、①つぶが 7つ ②れつの あいだに すきまが ある
       ③下に よこ長の 台が ある の 3つでちがう。 */
    body:
      `<circle cx="18" cy="57" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="40" cy="57" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="40" cy="42" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="40" cy="27" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="62" cy="57" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="62" cy="42" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="84" cy="57" r="7.5" fill="#5D5928" stroke="${INK}" stroke-width="2.5"/>` +
      `<rect x="6" y="64" width="88" height="24" rx="9" fill="#5D5928" stroke="${INK}" stroke-width="3"/>`,
    /* ★つぶの 中に クリームの 玉。いちばん 多い 2れつめ（x40）だけ
       大きく して ある（r5 ↔ r4）＝ 最ひん値。
       48pxで「2れつめが 明るい」と 分かる。
       ★台の 上に クリームの よこ線（じく）を 1本 入れたら、
       48pxで 目の すぐ上に 来て「まぶた」に 見えたので やめた。 */
    mark:
      `<circle cx="18" cy="57" r="4" fill="${CREAM}"/>` +
      `<circle cx="40" cy="57" r="5" fill="${CREAM}"/>` +
      `<circle cx="40" cy="42" r="5" fill="${CREAM}"/>` +
      `<circle cx="40" cy="27" r="5" fill="${CREAM}"/>` +
      `<circle cx="62" cy="57" r="4" fill="${CREAM}"/>` +
      `<circle cx="62" cy="42" r="4" fill="${CREAM}"/>` +
      `<circle cx="84" cy="57" r="4" fill="${CREAM}"/>`,
    topAfter: "",
    eyes: [[38, 73, 5.2], [62, 73, 5.2]],
    mouth: [50, 83],
    cheek: [[22, 82], [78, 82]],
    /* ★はっぱの めは いちばん 高い つぶ（x40・y27）の 上から。
       x50 から 出すと つぶの ない ところに ういて 見えた。 */
    sproutAt: [40, 22],
    feet: [30, 70],
    feetY: 92,
    drop: 1,
  },

  /* r21 場合の 数
     － じゅけい図。上に まる 1つ、下へ 2本 → 4本に 分かれ、
       4つの 先が こい ワインの 玉（＝4とおり） */
  baaimoya: {
    color: "#FF8F9E",
    soft: "#FFD3DA",
    topBefore: "",
    /* ★枝は すみ色の 太い ストロークの 上に 体色の 細い ストロークを
       かさねて 作って いる（ひれいもや・つかいわけもやと 同じ）。
       すみ色を **ぜんぶ 先に** 描いて から 体色を 描く。
       1本ずつ すみ→体色 の 順に したら、分かれ目（x28・x72）に
       黒い かたまりが できた。
       ★つかいわけもや（3年・Y字・ふとい うでが **上へ** 2本）とは、
       ①枝が **下へ** のびる ②分かれが 2段 ある
       ③先が 4つ（2つでは ない）の 3つでちがう。
       ★わけもや（1年・頭が ふたこぶ）とは、こぶでは なく
       **はっきり はなれた 4本の あし**が 下に ある ところでちがう。
       ★ものとひとのかず（1年・ちいさい体 4つが 手を つなぐ）とは、
       4つが よこに ならぶのでは なく **1つの 頭から 分かれて いる**
       ところでちがう。
       ★はじめ 分かれを 3段（2→4→8）に したら、48pxで 下が
       ただの ギザギザの へりに なって 数えられなかった。
       2段（2→4）に して、先の あいだを 20〜24 あけた。 */
    body:
      `<path d="M50 36 28 54M50 36 72 54" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>` +
      `<path d="M28 54 16 74M28 54 40 74M72 54 60 74M72 54 84 74" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M50 36 28 54M50 36 72 54" fill="none" stroke="#FF8F9E" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M28 54 16 74M28 54 40 74M72 54 60 74M72 54 84 74" fill="none" stroke="#FF8F9E" stroke-width="9" stroke-linecap="round"/>` +
      `<circle cx="50" cy="22" r="16" fill="#FF8F9E" stroke="${INK}" stroke-width="3"/>`,
    /* ★4つの 先に こい ワインの 玉。これが「4とおり」。
       体が うすい ピンク（明度78）なので、クリームでは 1.99 で 消えた。
       ★玉を r6 に したら 48pxで ただの 点に 見えて 枝の 先か どうか
       分からなかった。r8 に すると 48pxで 3.8px に なって、
       「先に 玉が ついて いる」が はっきり した。 */
    mark:
      `<circle cx="16" cy="74" r="8" fill="${WINE}" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="40" cy="74" r="8" fill="${WINE}" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="60" cy="74" r="8" fill="${WINE}" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="84" cy="74" r="8" fill="${WINE}" stroke="${INK}" stroke-width="2.5"/>`,
    topAfter: "",
    eyes: [[42, 19, 5.2], [58, 19, 5.2]],
    mouth: [50, 29],
    cheek: [[36, 28], [64, 28]],
    sproutAt: [50, 16],
    feet: [34, 66],
    feetY: 92,
    drop: 2,
  },

  /* r22 6年の まとめ（小学校ぜんぶの さいご）
     － かぎ。上に かどが 6つの 頭（＝6年）、下に ほそい あし、
       あしの 右に 出っぱりが 2つ。中に クリームの かぎあな */
  shime6moya: {
    color: "#B24C75",
    soft: "#DDA3B9",
    topBefore: "",
    /* ★あしと 出っぱりは **1本の path**で 作って いる。rect を
       3つ ならべたら、つなぎ目に 輪かくの 線が 走って
       「べつの パーツが くっついて いる」に 見えた。
       ★あしは はば14（48pxで 6.7px）。10 に したら 48pxで 消えた。
       ★出っぱりは 右だけ。左右 両方に つけたら「十字」に 見えて
       すいちょくもや（4年・十字）と かぶった。右だけなので
       左右 非対しょうに なる。
       ★出っぱりは 上が 長く（はば23）、下が みじかい（はば11）。
       同じ 長さに したら 48pxで ただの ギザギザに 見えた。
       ★頭は かどが 6つ（6年）。上べりは **平ら**。
       しめ5もや（5年・上が 1点に とがる 五角形）と ちょうど 反対。
       ★頭を まるに したら、まとめもや（1年）・そつもや（1年こくご）
       と ならべた ときに 3体とも「まるい まとめ」に なって
       48pxで 区別が つかなかった。六角形に して かどを 出した。 */
    body:
      `<path d="M43 56H57V60H80V70H57V74H68V84H57V86H43V56Z" fill="#B24C75" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M26 6H74L86 32 74 58H26L14 32Z" fill="#B24C75" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★クリームの わ（かぎあな）1つ。ぬりつぶしでは なく わくなので、
       中から 体の 色が のぞく。
       しめ5もやは 五角形の わく、しめ4こくごもやは ぬりつぶしの ◇、
       しめもやは たてぼう 3本、しめ3もやは Λ 2本、しめ4もやは
       数字の「4」、しあげもやは 道具の わく 3つ、まとめもやは
       輪＋記号 4つ、そつもやは もじ 4つ、たびだちもやは 矢＋よこ線、
       しめ5こくごもやは 四角 5つ。**まるい わ 1つ**は この子だけ。
       ★出っぱりの 中にも クリームの 玉を 1つずつ。104pxで
       「かぎの 歯」に 見える。48pxでは 消えるが、48pxの 見分けは
       シルエット（下へ のびる あし）で ついて いる。
       ★わを r9 に したら 48pxで 口と くっついて「大きく わらった 顔」に
       見えた。r7 に して y48 まで 下げ、口（y36）との すきまを
       5px とった。 */
    mark:
      `<circle cx="50" cy="48" r="7" fill="none" stroke="${CREAM}" stroke-width="4"/>` +
      `<circle cx="70" cy="65" r="3.4" fill="${CREAM}"/>` +
      `<circle cx="63" cy="79" r="3.2" fill="${CREAM}"/>`,
    topAfter: "",
    eyes: [[38, 24, 5.6], [62, 24, 5.6]],
    mouth: [50, 36],
    cheek: [[22, 35], [78, 35]],
    sproutAt: [50, 14],
    feet: [34, 66],
    feetY: 92,
    drop: 1,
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
   6年 さんすう 3学期の もやもや 7体（これで 6年さんすうが そろう）
   ============================================================ */
export const MOYA_ART_R3 = {
  hirei6moya: {
    name: "ひれい6もや",
    unit: "r16",
    note: "比例。たて長の 体に よこ長の あなが 2つ あいた はしご。あなと 段の 間かくが ぜんぶ 同じ。段に クリームの よこ線が 2本、同じ 長さで ならぶ",
    svg: normalArt(PARTS.hirei6moya),
    friendSvg: friendArt(PARTS.hirei6moya),
    color: PARTS.hirei6moya.color,
  },
  hireitsukaimoya: {
    name: "ひれいつかいもや",
    unit: "r17",
    note: "比例を つかって。Z字の体。上の 帯と 下の 帯を ななめの 帯が つなぐ。ななめの まん中に クリームの 玉 1つ、下の 帯に クリームの よこ線 2本",
    svg: normalArt(PARTS.hireitsukaimoya),
    friendSvg: friendArt(PARTS.hireitsukaimoya),
    color: PARTS.hireitsukaimoya.color,
  },
  hanhireimoya: {
    name: "はんぴれいもや",
    unit: "r18",
    note: "反比例。すな時計。上下に 平らな ふたが あり、まん中が はば12まで かくっと しぼられる。顔は 上の ろうと、下に こい すなが たまって いる",
    svg: normalArt(PARTS.hanhireimoya),
    friendSvg: friendArt(PARTS.hanhireimoya),
    color: PARTS.hanhireimoya.color,
  },
  daihyouchimoya: {
    name: "だいひょうちもや",
    unit: "r19",
    note: "データの 特ちょうを 調べる。王かん。上べりに とがりが 3つ（平均値・中央値・最ひん値）、まん中が いちばん 高い。こい 玉が よこに 3つ、まん中だけ 大きい",
    svg: normalArt(PARTS.daihyouchimoya),
    friendSvg: friendArt(PARTS.daihyouchimoya),
    color: PARTS.daihyouchimoya.color,
  },
  dosuumoya: {
    name: "どすうもや",
    unit: "r20",
    note: "ちらばりと 柱状グラフ。下に よこ長の 台、その上に まるい つぶが 4れつ（1こ・3こ・2こ・1こ）。柱では なく つぶ。2れつめの つぶだけ クリームの 玉が 大きい",
    svg: normalArt(PARTS.dosuumoya),
    friendSvg: friendArt(PARTS.dosuumoya),
    color: PARTS.dosuumoya.color,
  },
  baaimoya: {
    name: "ばあいもや",
    unit: "r21",
    note: "場合の 数。じゅけい図。上に まるい 頭 1つ、そこから 下へ 2本、さらに 4本に 分かれる。4つの 先に こい ワインの 玉（＝4とおり）",
    svg: normalArt(PARTS.baaimoya),
    friendSvg: friendArt(PARTS.baaimoya),
    color: PARTS.baaimoya.color,
  },
  shime6moya: {
    name: "しめ6もや",
    unit: "r22",
    note: "6年の まとめ。かぎ。上に かどが 6つの 頭（上べりは 平ら）、下に ほそい あしが 1本 のび、あしの 右に 出っぱりが 2つ。頭に クリームの わ（かぎあな）",
    svg: normalArt(PARTS.shime6moya),
    friendSvg: friendArt(PARTS.shime6moya),
    color: PARTS.shime6moya.color,
  },
};

export const MOYA_ORDER_R3 = [
  "hirei6moya",
  "hireitsukaimoya",
  "hanhireimoya",
  "daihyouchimoya",
  "dosuumoya",
  "baaimoya",
  "shime6moya",
];

export const MOYA_NAMES_R3 = Object.fromEntries(
  MOYA_ORDER_R3.map((id) => [id, MOYA_ART_R3[id].name]),
);

/* さんすうの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtR3(id, mood = "normal", size = 100) {
  const a = MOYA_ART_R3[id] || MOYA_ART_R3.hirei6moya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
