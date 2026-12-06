/* ============================================================
   ことばのまち ／ 6年 こくご s09〜s15 の もやもや 7体
   ------------------------------------------------------------
   ・決まりは これまでの 30ファイル（moya-art.js／moya-art-jp*.js／
     moya-art-m*.js／moya-art-g2*.js／moya-art-w*.js／moya-art-x*.js／
     moya-art-y*.js／moya-art-z*.js／moya-art-t*.js／moya-art-p*.js／
     moya-art-q*.js）と まったく 同じ。
     100×100、<path> <circle> <ellipse> <rect> だけ、輪郭 #2B2A28 の 2.5〜3、
     filter / mask / gradient / <g> / transform は つかわない。
     ぜんぶ 自分で 考えた かたち。実在の キャラクターや 有名ゲームの
     てきには 似せていない。
     こわい顔には しない（目は まるく、口は まっすぐか にっこり。
     やられる役なので、かわいそうに 見える 顔にも しない）。

   ・【体の色は まとめ役が 先に 計算して 配った 44色の うちの 7色】
     1つも 変えて いない。いまある 221体と 6年の ほかの 37体に 対して
     最小 ΔE 14.2 が 確保されて いる、と 知らされて いる。
     **しるしの 色だけ** 自分で えらんだ（下の「コントラスト」を 見る）。

   ・【コントラスト比を 実際に 計算した（WCAG の 相対輝度）】
       kankeizukemoya    #C1F25F（L*89.7）× クリーム #FFF4E2 … **1.20**
                         → クリームは 消える。こい こけ色 #1F3300 に して
                           **10.53**。
       zukankeimoya      #9F49CA（L*47.5）× クリーム #FFF4E2 … 4.51（ぎりぎり）
                         → 白 #FFFFFF に して **4.91**。
       shizen6moya       #C24E00（L*48.2）× クリーム #FFF4E2 … **4.40 で 足りない**
                         → 白 #FFFFFF に して **4.79**。
       hanashikouseimoya #C266FF（L*60.1）× クリーム #FFF4E2 … **2.91 で 足りない**
                         → こい すみれ色 #260A3E に して **5.55**。
       shiryoumoya       #6352FF（L*46.9）× クリーム #FFF4E2 … **4.61** でよい。
       kikikatamoya      #A63C30（L*40.5）× クリーム #FFF4E2 … **5.83** でよい。
       mijikakumoya      #A200FF（L*45.5）× クリーム #FFF4E2 … **4.85** でよい。
     ★わたされた めもには「#C1F25F だけ こい しるし」と 書いて あったが、
       じっさいに 計算すると **#C266FF（2.91）と #C24E00（4.40）も
       クリームでは 4.5に とどかなかった**。2体 ふやして なおした。

   ・【むらさきが 3体 ある（#9F49CA・#C266FF・#A200FF）。
      48pxでは 色では 分かれないので、シルエットの 向きで 分けた】
       zukankeimoya      … **ななめに ちらばる 4つの かたまり**
                           （大きい 四角 1つ＋小さい 四角 3つを ぼうで むすぶ）
                           ＝ななめ・星座がた・すきまが たくさん
       hanashikouseimoya … **下で 合わさって 上へ ひろがる おうぎ**
                           （ふだ 3まい。上が ひろく 下が せまい）
                           ＝たて・上ひろがり
       mijikakumoya      … **左から 右へ 3だん せまく なる よこの くさび**
                           ＝よこ・右へ すぼまる
     ★48×48 に 焼いて 6ばいに 伸ばして ならべて 見た。
       「ちらばり」「上ひろがり」「よこのくさび」は 色を 消して
       白黒に しても 3つに 分かれた。

   ・【いまある 221体で ぶつかりかけた 相手と、どう 変えたか】
     （ぜんぶ 221体の note を 書き出して、同じ 主題・同じ シルエットを
       さがして 当たった 相手だけ 書く）
       ★zuhyoumoya（5年こくご q15・あかるい 緑 #2EFF74・上べりが
         左ひくく 右高い 2段の 段。ひくい 左に ちいさい 表（ます 4つ）、
         高い 右に ちいさい ぼうグラフ（ぼう 3本））
         ↔ zukankeimoya（6年 s10・図で 言葉の 関係を あらわす）
         この 2体は **主題が いちばん 近い**（どちらも「図」）。
         ①zuhyoumoya は **1つの よこ長の かたまり**で、中に 表と
           グラフの もようが 入って いる。
           zukankeimoya は **4つに 分かれた かたまりが ぼうで
           つながって いる**。すきまから 背景が 見えるので、
           48pxでも シルエットの 数が ちがう（1つ ↔ 4つ）。
         ②zuhyoumoya は 上べりに 段が あるが 左右に 手足は 出ない。
           zukankeimoya は **ななめ 3方向へ ぼうが のびる**。
         ③もようが「表＋ぼうグラフ」↔「白い 玉 1つずつ」。
           ます目も ぼうも 1本も つかって いない。
         ④色が あかるい 緑（L*89）↔ むらさき（L*47.5）で 明度 42ちがう。
       ★kankei5moya（5年こくご q08・こい むらさき #7F0099・大きさの
         ちがう まるが 2つ、18px はなれて ふとい 橋と ほそい 弧で
         つながる）↔ kankeizukemoya（6年 s09）と zukankeimoya（s10）
         ①kankeizukemoya は まるが **3つ**で、3本の ぼうが
           **三角に 閉じる**。まん中に 三角の あなが あいて 背景が
           見える（kankei5moya は 2つを つなぐだけで あなは ない）。
         ②つなぎが 2本（橋と 弧）↔ 3本（ぜんぶ まっすぐ）。
         ③色が こい むらさき ↔ いちばん あかるい きみどり（#C1F25F）で
           明度が 33 → 90。ならべると「くらい 2つ」と「あかるい 三角」。
         ④zukankeimoya の ほうは まるでは なく **四角**で、
           小さいのが 3つ ななめに ちらばる。
       ★nakama4moya（4年こくご・#D4B3A0・まん中が ぬけた 大きな 輪。
         あなの 中に おなじ 大きさの こい 丸が 3つ 三角に）
         ↔ kankeizukemoya
         ①外の 輪かくが **まる ↔ 三角**。48pxで いちばん 効く ちがい。
         ②まるが 3つ とも **輪の 中の もよう** ↔ まるが 3つ とも
           **体そのもの**（ぼうで つながって いる）。
         ③色が うすい ベージュ ↔ あかるい きみどり。
       ★hanashiai4moya（4年こくご t15・#101032・丸が 4つ わの形に
         **はなれて** ならび、まん中が あな。輪は 描いて いない）
         ↔ kankeizukemoya
         ①かずが 4つ ↔ **3つ**。
         ②hanashiai4moya は つなぎが **1本も ない**（丸が うかんで
           いる）。こちらは **ふとい ぼう 3本**で むすばれて
           ひとつづきに なる。
         ③色が ほとんど 黒（L*11）↔ L*90。いちばん くらい子と
           いちばん あかるい子。
       ★kousei5moya（5年こくご q18・うすい むらさき #B5A7C8・大きさの
         ちがう 3段 28×16／72×40／46×14 が 8pxの 細い 首で **たてに**
         つながる。まん中の 段に 四角い あな）
         ↔ hanashikouseimoya（6年 s12・話の 組み立てを 考えて 話す）
         ここが **2ばんめに あぶない**（どちらも「組み立て」）。
         ①kousei5moya は **たてに 3段 つみ上がる**。
           hanashikouseimoya は **下の 1点から 上へ ひらく おうぎ**で、
           3まいの ふだが **ななめに ひろがる**。
           48pxで「たての つみ木」と「ひらいた せんす」に 分かれる。
         ②kousei5moya は 下へ 行くほど 首で くびれるので よこはばが
           28→72→46 と ゆれる。こちらは **上が いちばん ひろく
           （x6〜86）、下が いちばん せまい（x37〜63）**で、
           よこはばが まっすぐ ひろがる。
         ③あなが ない（ふだの あいだの すきまから 背景が 見える）。
         ④色が うすい むらさき（L*69）↔ あざやかな むらさき（L*60・
           彩度100）。
       ★danraku4moya（4年こくご t07・#886644・まったく おなじ 四角い
         ブロック 3つが たてに ならび 12pxの 首で つながる）／
         danrakumoya（3年こくご y07・#1430E0・まったく おなじ 38×21 が
         3つ 9pxの すきまで たてに ならぶ）／
         shime4jpmoya（4年の まとめ・#543F69・たてに 3段 96→68→40）
         ↔ hanashikouseimoya
         3体 とも **たてづみ**。こちらは **ななめの おうぎ**で、
         しかも **右の ふだだけ みじかい**（左右 非対しょう）。
         たてに つみ上がった子は 1体も「ななめ」に なって いない。
       ★goujunmoya（5年こくご q04・#604D00・高さの ちがう ふだ 3まい
         56・68・48 が 10pxずつ はなれて **まっすぐ 立つ**。まん中の
         ふだに クリームの わと 上むきの 矢じるし。顔は 左の ふだ）
         ↔ hanashikouseimoya
         ①3まい とも **まっすぐ 立って いる** ↔ **下で 合わさって
           ななめに ひらく**。ふだの 下の はしが 1か所に 集まるので
           シルエットが 三角に なる。
         ②顔が 左の ふだ ↔ **まん中の ふだ**。
         ③矢じるしも わも ない。しるしは こい すみれ色の 線だけ
           （左に 1本・右に 2本）。
         ④色が くらい からし色（L*31）↔ あざやかな むらさき（L*60）。
       ★tsukaiwakemoya（3年さんすう x21・まっ赤 #FF3333・二また。
         下の 胴から ふとい うでが 左うえと 右うえへ のびる。
         先が まるい）↔ hanashikouseimoya
         48pxで いちど「ななめの うで 2本」に 見えたので ここも 見た。
         ①tsukaiwakemoya の うでは **まるい 先の ふとい 線**
           （stroke-linecap="round"）。こちらは **かどの ある
           四かくけいの ふだ**で 先が まっすぐ 切れて いる。
         ②tsukaiwakemoya は 左右 おなじ 長さ・おなじ 角度。
           こちらは **右だけ みじかい**。
         ③tsukaiwakemoya は うでの 先に × と ÷ が あり、顔は 下の
           小さい 胴。こちらは 顔が **まん中の 長い ふだ**。
         ④色が まっ赤（色あい 0）↔ むらさき（色あい 276）。
       ★shirabemoya（1年さんすう u08・#F09FB5・高さの ちがう ぼう 3本
         **そのものが 体**。左に 目もりの線）／
         hyoumoya（2年 v01・#3E9E8A・ます目の 体から たての ぼう 3本が
         上へ はみ出す）／bougurafumoya（3年 x07・#D768E8・左の 柱から
         右へ うでが 3本）／obigurafumoya（5年 p18・#FF00A2・帯＋円）
         ↔ shiryoumoya（6年 s13・資料を つかって 発表する）
         ★「資料」を ぼうグラフで 描くと この 4体 ぜんぶと ぶつかる。
           そこで **ぼうを 1本も つかわなかった**。
         ①shiryoumoya は **たて長の 板 1まい**で、しるしは
           **クリームの 円グラフ（まる＋はんけい 2本）だけ**。
           ぼうも ます目も ない。
         ②板の 左うえへ **ふとい さしぼうが のびて、先に 玉が つく**。
           この「体から 出た うで＋玉」は 4体の どれにも ない。
         ③obigurafumoya は 円が **体の 下はんぶん そのもの**。
           こちらは 円は **おなかの 中の 小さい しるし**（r13）で、
           体の かたちは 四角。
       ★inyoumoya（3年こくご y19・#D8E3D3・たて長の うすい 紙が 体。
         左うえに 「、右したに 」 が 紙の **外へ はみ出して** つく）
         ↔ shiryoumoya
         ①はみ出す ものが **ふとい うで 1本と 玉**（体と 同じ色・
           輪かく つき＝シルエットの 一部）↔ ちいさい かぎかっこ 2つ
           （クリーム・点対しょうに 2か所）。
         ②inyoumoya は 左うえと 右したの **2か所**。こちらは
           **左うえ 1か所だけ**（左右 非対しょう）。
         ③おなかに 円グラフが ある。
         ④色が ほとんど 白い 若草色（L*89）↔ こい あおむらさき（L*47）。
       ★manabi4moya（4年こくご t06・#AB9349・開いた ノートに えんぴつが
         ななめに のり、さきが 右うえの 角から 外へ とび出す）
         ↔ shiryoumoya
         ①とび出すのが **右うえ ↔ 左うえ**で 向きが 反対。
         ②えんぴつは **体の 上を よこぎって いる**（体の 中も 通る）。
           こちらの うでは **体の へりから 生えて 外へ 出るだけ**で、
           体の 中を 通らない。
         ③ノートの おり目の たて線が ない。
       ★kikimoya（2年こくご w15・こい みずいろ #00A8C4・たて長の
         大きな 耳が 右に 1つ はみ出し、中に 白い 三日月の うず。
         左から 音の 波が 3本 きて いる）
         ↔ kikikatamoya（6年 s14・ねらいを 考えて 聞く）
         ★「聞く」で いちばん あぶない 相手。**耳も 音の 波も
           1つも つかわなかった。**
         ①kikikatamoya は **うけとめる おわん**（上べりが ひろく
           へこみ、下が まるい）。耳の ような とび出しは ない。
         ②上に **ことばの 玉が 3つ うかぶ**（大きさが ちがい、
           まん中の 1つだけ クリームの 点＝えらんだ ねらい）。
           kikimoya の 音の 波は **左から** くる 弧 3本で、
           こちらは **上から** くる 玉 3つ。線 ↔ 玉。
         ③三日月の うずは ない。クリームは **ふちの 帯 1本**だけ。
         ④色が こい みずいろ（色あい 189）↔ こい れんが（色あい 6）で
           ほぼ 正はんたい。
       ★hanashiai5moya（5年こくご q17・うすい 水色 #C2F0F9・しっぽの
         ある ふきだしが 2つ ななめに かさなる）／hougenmoya（q14・
         ふきだし 3つ）／daremoya（1年・ふきだしの 体）
         ↔ kikikatamoya／hanashikouseimoya
         ふきだしは **1つも つかって いない**。kikikatamoya は
         おわん、hanashikouseimoya は ふだの おうぎ。
         しっぽ（ふきだしの とがり）が どちらにも ない。
       ★shizen5moya（5年こくご q01・こい 黄緑 #4D7703・たいらな そこの
         山（ドーム）。中に クリームの 等高線の 輪が 3重）
         ↔ shizen6moya（6年 s11・かん字を よむ（しぜんと もの））
         ★名まえが いちばん 近い 相手（しぜん5 ↔ しぜん6）。
         ①shizen5moya は **上が まるく 下が たいらな ドーム**。
           shizen6moya は **どんぐり**で、上に **左右へ はみ出す
           ぼうしの かさ**が あり、**下は 1点に とがる**。
           上下が きっちり 反対（たいら ↔ とがり、まる ↔ かさ）。
         ②shizen5moya は クリームの 輪が 3重（まるい もよう）。
           こちらは 白い **たての ひっかき 3本**（かさの もよう）だけ。
           まるい もようは 1つも ない。
         ③色が こい 黄緑（色あい 76）↔ だいだい茶（色あい 24）。
       ★shizen4moya（4年 t01・平らな 大地＋クリームの よこじま 3本）／
         shizen3moya（3年 y01・とがった 山＋波の 下べり）／
         shizenmoya（1年・2だんの もみの木）／shizen2moya（2年・空と
         山なみ）↔ shizen6moya
         4体 とも **山か 大地（下が ひろく 上が とがる／たいら）**。
         どんぐりは **上が ひろく（かさ x12〜88）下が とがる**ので、
         48pxの シルエットで さかさまに 見える。
       ★matomarimoya（2年こくご・#55239E・上が ひろい 台形の かご。
         ふちから 小さい 玉が 4つ 顔を 出す）↔ shizen6moya
         ①どちらも 上が ひろいが、matomarimoya は **玉が 4つ
           のぞいて いる**。どんぐりに 玉は ない。
         ②どんぐりは **下が 1点に とがる**（かごの そこは たいら）。
         ③かさと みの あいだに **はっきりした よこの 輪かく線**が
           1本 ある（かごには ない）。
       ★kanjimoya（1年こくご j12・#CF5F57・四角い はんこの 体、頭に
         四角い つまみ）↔ shizen6moya
         頭の つまみは **四角で 体より ずっと せまい**。
         どんぐりの かさは **体より 左右へ 8ずつ ひろい まるい かさ**。
       ★youyakumoya（3年こくご y17・こい 緑 #476F39・じょうご。
         大きな ▽ の下に ほそい くび、その下に ちいさい はこ。
         ▽の 中の クリームの よこ線が 60→44→28 と だんだん みじかく）
         ↔ mijikakumoya（6年 s15・みじかく 書く・くわしく 書く）
         ★主題が ほとんど 同じ（どちらも「みじかく」）。
         ①youyakumoya は **たて**（上が ひろく 下が せまい ▽＋くび）。
           mijikakumoya は **よこ**（左が ひろく 右が せまい 3だん）。
           90ど ちがう ので 48pxで すぐ 分かれる。
         ②youyakumoya は くびで いちど ほそく なって また ひろがる
           （3つの ぶぶんが たてに ならぶ）。こちらは
           **だんだん せまく なる だけ**で もどらない。
         ③クリームの よこ線が だんだん みじかく なる もようは
           つかって いない（しるしは 2本 → 点 1つ）。
         ④顔が 下の ちいさい はこ ↔ **左の いちばん 大きい だん**。
       ★youyaku4moya（4年こくご t10・#B5BBE8・おなじ 長さの よこ線
         3本が はなれて ならび、その下に みじかい線 1本。
         じょうごの かたちには して いない）↔ mijikakumoya
         ①youyaku4moya は **線が ばらばらに うく**（4つの かたまり）。
           こちらは **ひとつづきの かたまり**。
         ②こちらは だんが 3つで、たても よこも ちがう。
       ★teepumoya（2年さんすう v18・あかむらさき #A32FA0・よこ長の 帯が
         2本。上は みじかくて うすい色、下は 長くて こい色）
         ↔ mijikakumoya
         ★「みじかい／長い」を よこ帯 2本で 出すと ここと ぶつかるので、
           **帯 2本は つかわず、ひとつづきの 3だんの くさび**に した。
         ①かたまりが 2つ ↔ **1つ**（つながって いる）。
         ②上下に ならぶ ↔ **左から 右へ ならぶ**。
         ③色あいが ほぼ 同じ むらさき（305 ↔ 278）なので、
           **形で ぜんぶ 分ける**しか ない。ので そう した。
       ★shousuuwari5moya（5年さんすう・#0374BA・左の 小さい はこから
         右の 大きい はこへ **ひろがる**）↔ mijikakumoya
         ①かずが 2つ ↔ **3だん**。
         ②向きが **ひろがる ↔ すぼまる**（反対）。
         ③色が あお ↔ むらさき。
       ★kokoro5moya（5年こくご・#9F0421・まんまるの 体の 中に
         クリームの 大きな うず 1まき半）↔ kikikatamoya
         はじめ kikikatamoya を「まと（まる＋クリームの 輪 2本＋点）」に
         して いたが、48pxに 焼いたら **うずと 輪が ほとんど 同じに
         見えた**（どちらも「まるの 中の まるい 線」）。しかも
         shizen5moya の 等高線 3重とも かぶった。やめて
         **おわん＋上の 玉 3つ**に 作りなおした。
       ★hikimoya（1年さんすう・#A9B6C6・まるい体の 右がわが まるく
         かけて いる）↔ kikikatamoya
         おわんの へこみは **上べりの まん中**（ひろく あさい）。
         hikimoya の 欠けは **右がわ**（まるい かじりあと）。
       ★manmoya（2年さんすう・#2E6B4F・四角い体に 白い ＋ の くぎり線で
         へやが 4つ）↔ kikikatamoya
         はじめ kikikatamoya を「四角＋クリームの 十字の ねらい線」に
         して いたが、manmoya と **ほとんど 同じ もよう**に なるので
         やめた（上の とおり おわんに した）。

   ・なかまの姿（friendSvg）の 見分けかたも これまでと 同じ4点：
       ①もやのつぶで浮く → かげの上に あし2本で立つ
       ②白目＋黒目 → とじた にこにこ目
       ③口が まっすぐ → にっこり
       ④頭に はっぱの め ＋ ほお ＋ きらきら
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

/* かんけいづけもや だけが つかう しるしの 色。
   体 #C1F25F は 221体の 中でも とくに あかるい（L*89.7）ので、
   クリーム #FFF4E2 では コントラスト比 **1.20**＝48pxで まるごと
   消える。zuhyoumoya（5年・L*89）が こい緑を つかったのと 同じ 考えで、
   こちらは もっと こい こけ色（比 **10.53**）に して ある。 */
const MOSS = "#1F3300";

/* はなしこうせいもや だけが つかう しるしの 色。
   体 #C266FF は クリームでは 比 2.91 しか 出ない（4.5に 足りない）。
   こい すみれ色に すると 比 **5.55**。
   ★ずかんけいもや・みじかくもや（同じ むらさき）は クリーム・白なので、
     しるしの 色でも 3体が 分かれる。 */
const VIOLET_INK = "#260A3E";

/* ---------- 7体のパーツ表 ---------- */
/* topBefore … 体より先に描く／body … 体／mark … しるし／topAfter … 体より後に描く */

const PARTS = {
  /* s09 じょうほうを 関係づける
     － まるい ふしが 3つ、ふとい ぼう 3本で 三角に むすばれる。
       まん中に 三角の あなが あいて 背景が 見える */
  kankeizukemoya: {
    color: "#C1F25F",
    soft: "#DCF5A8",
    /* ★ぼうは おともや・つかいわけもやと 同じ やりかたで、
       **1本の 線を 2回 ストロークして** 作って いる
       （すみ色 15 の 上に 体の色 9）。
       ★ぼうは ふし（body）より **先に** 描く。あとに 描くと
       ぼうの 輪かくが ふしの 上に のって、ふしが しずんで 見えた。
       ★ぼうを 太さ 13 に したら、48pxで まん中の あなが つぶれて
       「ただの 三角の 板」に 見えた。9 まで ほそく すると
       あなが はっきり あいた（あなの 内接円は 半けい 7.8。
       48pxでは 7.5px ほどの すきま）。 */
    topBefore:
      `<path d="M50 25 23 70M50 25 77 70M23 70H77" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M50 25 23 70M50 25 77 70M23 70H77" fill="none" stroke="#C1F25F" stroke-width="9" stroke-linecap="round"/>`,
    /* ★上の ふしだけ 大きい（r17）。ここが 顔。
       下の 2つは おなじ r14。
       ★kankei5moya（5年・まる 2つ）とは かずが 3つ、
       nakama4moya（輪の 中に 丸 3つ）とは 外の 輪かくが 三角、
       hanashiai4moya（丸 4つ・つなぎ なし）とは かずと ぼうでちがう。 */
    body:
      `<circle cx="50" cy="25" r="17" fill="#C1F25F" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="23" cy="70" r="14" fill="#C1F25F" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="77" cy="70" r="14" fill="#C1F25F" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは 下の 2つの ふしの 中だけ。左が ○、右が □。
       「ちがう じょうほう 2つを むすぶ」の しるし。
       おなじ しるしを 2つに したら ただの 点に 見えたので、
       左右で かたちを 変えた。
       ★色は こい こけ色（上の MOSS を 見る）。 */
    mark:
      `<circle cx="23" cy="70" r="6" fill="${MOSS}"/>` +
      `<rect x="71" y="64" width="12" height="12" rx="2" fill="${MOSS}"/>`,
    topAfter: "",
    eyes: [[43, 22, 5.2], [57, 22, 5.2]],
    mouth: [50, 33],
    cheek: [[35, 31], [65, 31]],
    /* ★はっぱの めは y8（ふしの 上べり）だと 100×100の 外へ 出て
       切れる。y16 から 出すと ちょうど おさまる（しめもやと 同じ）。 */
    sproutAt: [50, 16],
    feet: [34, 66],
    feetY: 90,
    drop: 2,
  },

  /* s10 図で 言葉の 関係を あらわす
     － 大きい 四角 1つと 小さい 四角 3つが、ななめ 3方向の ぼうで
       つながった「ことばの 地図」。小さい 四角に 白い 玉が 1つずつ */
  zukankeimoya: {
    color: "#9F49CA",
    soft: "#CFA3E2",
    /* ★ぼうは すみ色 13 ＋ 体の色 7 の 2回ストローク。
       小さい 四角より 先に 描くので、ぼうの はしは 四角の うしろに
       かくれて「さしこまれて いる」に 見える。
       ★3方向は **左うえ・右うえ・右した**。左したには 出さない。
       左右 対しょうに したら、48pxで houimoya（2年・4方向に とがる）と
       おなじ 星に 見えたので、1方向 わざと あけて ある。 */
    topBefore:
      `<path d="M36 40 16 25M66 39 84 19M70 60 87 65" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M36 40 16 25M66 39 84 19M70 60 87 65" fill="none" stroke="#9F49CA" stroke-width="7" stroke-linecap="round"/>`,
    /* ★大きい 四角（38×38）が 顔。小さい 四角は 18・16・18 で
       わざと 大きさを ちがえた（おなじに したら もように 見えた）。
       ★zuhyoumoya（5年・図表）とは、あちらが「1つの よこ長の
       かたまり＋中の 表と グラフ」、こちらが「4つの かたまりが
       ぼうで つながる」でちがう。ます目も ぼうグラフも ない。 */
    body:
      `<rect x="32" y="34" width="38" height="38" rx="8" fill="#9F49CA" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="6" y="14" width="18" height="18" rx="4" fill="#9F49CA" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="76" y="10" width="16" height="16" rx="4" fill="#9F49CA" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="78" y="56" width="18" height="18" rx="4" fill="#9F49CA" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは 小さい 四角の 中の 白い 玉 1つずつ。
       クリーム #FFF4E2 では 比 4.51（ぎりぎり）なので 白 #FFFFFF
       （比 4.91）に した。
       ★玉を r3 に したら 48pxで 消えたので 4.2 に した。 */
    mark:
      `<circle cx="15" cy="23" r="4.2" fill="#FFFFFF"/>` +
      `<circle cx="84" cy="18" r="4" fill="#FFFFFF"/>` +
      `<circle cx="87" cy="65" r="4.2" fill="#FFFFFF"/>`,
    topAfter: "",
    eyes: [[43, 48, 5], [59, 48, 5]],
    mouth: [51, 59],
    cheek: [[35, 58], [67, 58]],
    sproutAt: [51, 34],
    feet: [40, 62],
    feetY: 82,
  },

  /* s11 かん字を よむ（しぜんと もの）
     － どんぐり。体より 左右へ はみ出す まるい かさが 上に あり、
       みは 下で 1点に とがる。かさに 白い たての ひっかき 3本 */
  shizen6moya: {
    color: "#C24E00",
    soft: "#DFA678",
    /* ★じくは かさより 先に 描く。あとに 描くと じくの 輪かくが
       かさの 上に のって、じくが かさの 前に 出て 見えた。 */
    topBefore: `<rect x="46" y="7" width="8" height="12" rx="3" fill="#C24E00" stroke="${INK}" stroke-width="2.5"/>`,
    /* ★みを **先に**、かさを **あとに** 描く。こうすると あいだの
       輪かくが 1本に なって「かさが みに かぶって いる」に 見える。
       ★みは 下が 1点（50,82）に とがる。はじめ まるい たまごに
       したら、48pxで ikimoya（2年・たまご＋耳）と 見分けが
       つかなかった。とがらせると「どんぐり」に なった。
       ★かさは x12〜88（はば76）、みは いちばん ひろい ところが
       x20〜80（はば60）。**左右へ 8ずつ はみ出す**のが 48pxで
       いちばん 効く（かごの matomarimoya は 玉が のぞくが、
       こちらは のぞく ものが ない）。
       ★はじめ かさの 高さを 16（y24〜40）に したら、48pxで
       ただの「ふとい 線」に 見えた。24（y16〜40）に すると
       かさと して 読めた。 */
    body:
      `<path d="M20 40C20 62 34 74 50 82C66 74 80 62 80 40Z" fill="#C24E00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M12 40Q12 16 50 16Q88 16 88 40Z" fill="#C24E00" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★かさの もようは 白い たての ひっかき 3本。
       クリームでは 比 4.40（4.5に 足りない）ので 白（比 4.79）。
       ★shizen5moya（5年・ドーム＋等高線の 輪 3重）と まるい もようが
       かぶるので、**まるい もようは 1つも おかなかった**。 */
    mark: `<path d="M34 24v12M50 21v15M66 24v12" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[41, 54, 5.2], [59, 54, 5.2]],
    mouth: [50, 65],
    cheek: [[28, 63], [72, 63]],
    /* ★はっぱの めは じくの よこから。どんぐりから めが 出て いる
       ように 見える。y18 より 上に すると 外へ 切れる。 */
    sproutAt: [50, 19],
    feet: [38, 62],
    feetY: 90,
    drop: 2,
  },

  /* s12 話の 組み立てを 考えて 話す
     － ふだ 3まいが 下の 1点で 合わさり、上へ ひらいた おうぎ。
       右の ふだだけ みじかい。しるしは こい すみれ色の 線 */
  hanashikouseimoya: {
    color: "#C266FF",
    soft: "#E0B8F7",
    /* ★左と 右の ふだを **先に** 描き、まん中の ふだを あとに
       かさねる。こうすると まん中の ふだが 手まえに 出て、
       そこに ある 顔が 48pxでも はっきり のこる。
       ★ひらきは 左右 42ど。はじめ 36どに したら、まん中の ふだの
       よこ（x37〜63）から 出る すきまが 2pxしか なく、48pxで
       「ふとい 1まい」に 見えた。42どに すると すきまが 8〜9px に
       なって 3まいに 分かれた。
       ★ふだは 4つの かどを 自分で 計算した 四かくけい（transform は
       つかわない）。左は 長さ54、右は 長さ42。**右だけ みじかく**
       して 左右 非対しょうに して ある（kousei5moya・danraku 系・
       goujunmoya は どれも 左右 そろって いる）。 */
    topBefore:
      `<path d="M58 67 23 28 7 43 42 81Z" fill="#C266FF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M42 67 69 37 85 52 58 81Z" fill="#C266FF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★まん中の ふだは y20〜70 で **わざと みじかい**。
       はじめ y22〜82 に したら、左右の ふだの 下の はしを
       まるごと かくして しまい、48pxで「たてぼう＋ななめの うで
       2本」に 見えた（おうぎに ならなかった）。
       みじかく すると 左右の ふだの 下の かどが y81 まで 出て、
       3まいが **下の 1点で 合わさる**のが シルエットに 出た。 */
    body: `<rect x="37" y="20" width="26" height="50" rx="5" fill="#C266FF" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは **ふだの 外に 出て いる ところだけ**に 置く。
       まん中の ふだの 下に かくれる ところに 書いたら 見えなかった。
       左の ふだに 1本、右の ふだに 2本。ふだの むきに そって
       ななめに 引いて あるので、「3まいが ちがう 向きに ひらいて
       いる」が 48pxでも 読める。
       ★色は こい すみれ色（上の VIOLET_INK を 見る。クリームでは
       比 2.91 で 消えた）。 */
    mark:
      `<path d="M15 49 26 38" fill="none" stroke="${VIOLET_INK}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<path d="M70 41 81 51M64 48 75 57" fill="none" stroke="${VIOLET_INK}" stroke-width="4.2" stroke-linecap="round"/>`,
    topAfter: "",
    eyes: [[44, 38, 4.8], [56, 38, 4.8]],
    mouth: [50, 49],
    cheek: [[40, 48], [60, 48]],
    sproutAt: [50, 20],
    feet: [40, 62],
    feetY: 90,
    drop: 2,
  },

  /* s13 資料を つかって 発表する
     － たて長の 資料の 板。左うえへ ふとい さしぼうが のび、先に 玉。
       おなかに クリームの 円グラフ（まる＋はんけい 2本） */
  shiryoumoya: {
    color: "#6352FF",
    soft: "#AFA6F2",
    /* ★うでは すみ色 16 ＋ 体の色 10 の 2回ストローク。
       体より 先に 描くので、うでの ねもとは 板の うしろに 入って
       「板から 生えて いる」に 見える。
       ★先の 玉（r7.5）が 大事。はじめ うでだけに したら、48pxで
       manabi4moya（ノートに ななめの えんぴつ）の えんぴつと
       おなじに 見えた。玉を つけると「さしぼう／手」に なった。
       ★向きは **左うえ**。manabi4moya の えんぴつは 右うえへ 出る。
       ★うでは 板の 中を 通らない（えんぴつは 体を よこぎる）。 */
    topBefore:
      `<path d="M31 44 13 23" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>` +
      `<path d="M31 44 13 23" fill="none" stroke="#6352FF" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="11" cy="20" r="7.5" fill="#6352FF" stroke="${INK}" stroke-width="2.8"/>`,
    body: `<rect x="26" y="20" width="50" height="64" rx="10" fill="#6352FF" stroke="${INK}" stroke-width="3"/>`,
    /* ★しるしは クリームの 円グラフ 1つだけ。
       ★ぼうグラフに したら shirabemoya（1年）・hyoumoya（2年）・
       bougurafumoya（3年）・zuhyoumoya（5年）の 4体と ぶつかるので、
       **たての ぼうを 1本も つかわなかった**。
       ★円を r9 に したら 48pxで ただの 白い 玉に 見えた。
       ★はじめ 中に すみ色の **はんけいを 2本**（たてと ななめ）
       引いて いたが、48pxに 焼いたら **とけいの はり**に 見え、
       tokeimoya（1年・かどの まるい 四角＋おなかに とけいの はり）と
       ほとんど 同じ もように なった。線では なく
       **1きれを まるごと ぬりつぶす**（3分の1の おうぎ）に すると、
       とけいでは なく 円グラフに 読めた。
       ★つぎに 円を r13 で **おなかの まん中（cx51）**に おいたら、
       48pxで「目が 2つ＋大きく あいた 口」の 顔に 見えて しまい、
       おどろいた 顔の キャラクターに なった。
       **r10 に して 右下（cx60 cy68）に よせ、左に 文字の 線を
       2本** 入れると、左右 非対しょうに なって 顔に 見えなく なり、
       「グラフと 文字が のった 資料」に 読めた。 */
    mark:
      `<path d="M32 62h12M32 72h10" fill="none" stroke="#FFF4E2" stroke-width="4.2" stroke-linecap="round"/>` +
      `<circle cx="60" cy="68" r="10" fill="#FFF4E2" stroke="${INK}" stroke-width="2.6"/>` +
      `<path d="M60 68V58A10 10 0 0 1 68.7 73Z" fill="${INK}"/>`,
    topAfter: "",
    eyes: [[41, 36, 5.2], [59, 36, 5.2]],
    mouth: [50, 47],
    cheek: [[31, 46], [69, 46]],
    sproutAt: [51, 20],
    feet: [38, 62],
    feetY: 90,
    drop: 2,
  },

  /* s14 ねらいを 考えて 聞く
     － うけとめる おわん（上べりが ひろく へこみ、下が まるい）。
       上に ことばの 玉が 3つ うかび、まん中の 1つだけ クリームの 点 */
  kikikatamoya: {
    color: "#A63C30",
    soft: "#D39C92",
    /* ★玉は 3つ とも 大きさが ちがう（r7／r8.5／r6.5）。
       おなじに したら 48pxで ただの もように 見えた。
       ★左から くる 弧（音の 波）は つかわない。kikimoya（2年）が
       「右に 大きい 耳 ＋ 左から 音の 波 3本」なので、
       こちらは **上から 玉が 3つ**。線 ↔ 玉 で 分けた。
       ★玉は おわんの 上べり（y48）から 20px 以上 はなす。
       はじめ y34 に おいたら 目（y62）と ならんで しまい、
       48pxで「目が 多い」に 見えた。 */
    topBefore:
      `<circle cx="26" cy="22" r="7" fill="#A63C30" stroke="${INK}" stroke-width="2.8"/>` +
      `<circle cx="50" cy="16" r="8.5" fill="#A63C30" stroke="${INK}" stroke-width="2.8"/>` +
      `<circle cx="74" cy="24" r="6.5" fill="#A63C30" stroke="${INK}" stroke-width="2.8"/>`,
    /* ★おわんは **上べりの まん中が ひろく あさく へこむ**。
       はじめ 上べりを まっすぐに したら、ただの「下が まるい
       四角」に 見えて うけとめて いる ことが 分からなかった。
       へこみを 8px（y40 → y48）つけると「あいて いる」に 見えた。
       ★hikimoya（1年・まるい体の **右がわ**が まるく 欠ける）とは、
       欠けが **上べりの まん中**で、しかも ひろくて あさいでちがう。
       ★shiagemoya（2年・上べりの まん中に 大きな V の きりこみ）
       とは、きりこみが V（とがる）↔ ゆるい 弧（まるい）でちがう。 */
    body:
      `<path d="M14 40Q32 49 50 49Q68 49 86 40V54Q86 80 50 84Q14 80 14 54Z" fill="#A63C30" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは ①ふちの 帯 1本（おわんの 口）②まん中の 玉の 中の
       点（えらんだ ねらい）の 2つだけ。
       ★ふちの 帯は x18〜82 の はしまで 引く。みじかく すると
       48pxで「まゆ毛 1本」に 見えた。はしまで 引くと「口（ふち）」に
       見える。
       ★クリームは 体（L*40.5）に 対して 比 5.83。 */
    mark:
      `<path d="M18 42Q33 50 50 50Q67 50 82 42" fill="none" stroke="#FFF4E2" stroke-width="4.5" stroke-linecap="round"/>` +
      `<circle cx="50" cy="16" r="3.8" fill="#FFF4E2"/>`,
    topAfter: "",
    eyes: [[41, 62, 5.2], [59, 62, 5.2]],
    mouth: [50, 73],
    cheek: [[26, 71], [74, 71]],
    /* ★はっぱの めは おわんの ふちの まん中（y49）から。
       おわんから 出て いる ように 見える。上の 玉（y7〜25）とは
       ぶつからない。 */
    sproutAt: [50, 49],
    feet: [36, 64],
    feetY: 90,
    drop: 2,
  },

  /* s15 みじかく 書く・くわしく 書く
     － 左から 右へ 3だん せまく なる、ひとつづきの よこの くさび。
       顔は 左の いちばん 大きい だん。しるしは 2本 → 点 1つ */
  mijikakumoya: {
    color: "#A200FF",
    soft: "#D186F2",
    topBefore: "",
    /* ★ひとつづきの 1本の path。だんは 36×56 → 26×32 → 18×16。
       よこも たても いっしょに 小さく なるので、48pxでも
       「だんだん みじかく なる」が 読める。
       ★youyakumoya（3年・じょうご）は **たて**に すぼまる。
       こちらは **よこ**に すぼまる。90ど ちがう。
       ★teepumoya（2年・よこ帯 2本。上みじかく 下ながい）とは、
       かたまりが **1つ**で つながって いる ところでちがう。
       ★はじめ 3だんめを たて 12 に したら、48pxで ただの
       「右へ 出た ひげ」に 見えた。16 に すると だんに 見えた。
       ★右の はしは まるく（rx6）。shikakumoya（3年）が「かどを
       まるめる」を しるしに して いるのと 同じで、ここも
       とがらせない（とがらせると hayasamoya と ぶつかる）。 */
    body:
      `<path d="M22 22H52V34H78V42H90Q96 42 96 50Q96 58 90 58H78V66H52V78H22` +
      `Q16 78 16 72V28Q16 22 22 22Z" fill="#A200FF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    /* ★しるしは 2だんめに クリームの よこ線 2本、3だんめに 点 1つ。
       「ことばが 2本 → 1つ と へって いく」。
       ★youyakumoya の「60→44→28 と みじかく なる よこ線」とは、
       線の 長さでは なく **数**が へる ところでちがう。
       ★点を r3 に したら 48pxで 消えたので 4 に した。 */
    mark:
      `<path d="M58 45h14M58 55h14" fill="none" stroke="#FFF4E2" stroke-width="4.5" stroke-linecap="round"/>` +
      `<circle cx="86" cy="50" r="4" fill="#FFF4E2"/>`,
    topAfter: "",
    eyes: [[27, 42, 5], [41, 42, 5]],
    mouth: [34, 53],
    cheek: [[21, 52], [47, 52]],
    sproutAt: [34, 22],
    /* ★あしは 左の だん（x16〜52）の 下に 2本。右の だんの 下は
       y58・y66 で 高いので、そこに あしを 置くと ういて 見えた。 */
    feet: [26, 44],
    feetY: 86,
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
   6年 こくご s09〜s15 の もやもや 7体
   ============================================================ */
export const MOYA_ART_S2 = {
  kankeizukemoya: {
    name: "かんけいづけもや",
    unit: "s09",
    note: "じょうほうを 関係づける。まるい ふしが 3つ、ふとい ぼう 3本で 三角に むすばれる。まん中に 三角の あなが あいて 背景が 見える。下の ふしに こい ○ と □",
    svg: normalArt(PARTS.kankeizukemoya),
    friendSvg: friendArt(PARTS.kankeizukemoya),
    color: PARTS.kankeizukemoya.color,
  },
  zukankeimoya: {
    name: "ずかんけいもや",
    unit: "s10",
    note: "図で 言葉の 関係を あらわす。大きい 四角 1つと 小さい 四角 3つが、左うえ・右うえ・右したの ぼうで つながる ことばの 地図。小さい 四角に 白い 玉が 1つずつ",
    svg: normalArt(PARTS.zukankeimoya),
    friendSvg: friendArt(PARTS.zukankeimoya),
    color: PARTS.zukankeimoya.color,
  },
  shizen6moya: {
    name: "しぜん6もや",
    unit: "s11",
    note: "かん字を よむ（しぜんと もの）。どんぐり。体より 左右へ 8ずつ はみ出す まるい かさが 上に あり、みは 下で 1点に とがる。かさに 白い たての ひっかき 3本",
    svg: normalArt(PARTS.shizen6moya),
    friendSvg: friendArt(PARTS.shizen6moya),
    color: PARTS.shizen6moya.color,
  },
  hanashikouseimoya: {
    name: "はなしこうせいもや",
    unit: "s12",
    note: "話の 組み立てを 考えて 話す。ふだ 3まいが 下の 1点で 合わさり、上へ ひらいた おうぎ。右の ふだだけ みじかい。顔は まん中の ふだ。しるしは 左に 1本・右に 2本",
    svg: normalArt(PARTS.hanashikouseimoya),
    friendSvg: friendArt(PARTS.hanashikouseimoya),
    color: PARTS.hanashikouseimoya.color,
  },
  shiryoumoya: {
    name: "しりょうもや",
    unit: "s13",
    note: "資料を つかって 発表する。たて長の 資料の 板。左うえへ ふとい さしぼうが のび、先に 玉が つく。おなかに クリームの 円グラフ（まる＋はんけい 2本）。ぼうグラフは つかって いない",
    svg: normalArt(PARTS.shiryoumoya),
    friendSvg: friendArt(PARTS.shiryoumoya),
    color: PARTS.shiryoumoya.color,
  },
  kikikatamoya: {
    name: "ききかたもや",
    unit: "s14",
    note: "ねらいを 考えて 聞く。うけとめる おわん。上べりの まん中が ひろく あさく へこむ。上に ことばの 玉が 3つ うかび、まん中の 1つだけ クリームの 点。耳も 音の 波も ない",
    svg: normalArt(PARTS.kikikatamoya),
    friendSvg: friendArt(PARTS.kikikatamoya),
    color: PARTS.kikikatamoya.color,
  },
  mijikakumoya: {
    name: "みじかくもや",
    unit: "s15",
    note: "みじかく 書く・くわしく 書く。左から 右へ 3だん せまく なる、ひとつづきの よこの くさび（36×56 → 26×32 → 18×16）。顔は 左の いちばん 大きい だん。しるしは 2本 → 点 1つ",
    svg: normalArt(PARTS.mijikakumoya),
    friendSvg: friendArt(PARTS.mijikakumoya),
    color: PARTS.mijikakumoya.color,
  },
};

export const MOYA_ORDER_S2 = [
  "kankeizukemoya",
  "zukankeimoya",
  "shizen6moya",
  "hanashikouseimoya",
  "shiryoumoya",
  "kikikatamoya",
  "mijikakumoya",
];

export const MOYA_NAMES_S2 = Object.fromEntries(
  MOYA_ORDER_S2.map((id) => [id, MOYA_ART_S2[id].name]),
);

/* こくごの moyaArt(id, mood, size) と 同じ使い方 */
export function moyaArtS2(id, mood = "normal", size = 100) {
  const a = MOYA_ART_S2[id] || MOYA_ART_S2.kankeizukemoya;
  const inner = mood === "friend" ? a.friendSvg : a.svg;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}
