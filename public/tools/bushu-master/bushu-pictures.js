/* =========================================================
   部首マスター：成り立ちの絵（すべてこのツールのために作ったオリジナル）

   直し方
   - 1つの部首につき2コマ。f1＝もとの物の絵、f2＝絵が字の形に近づく途中（イメージ図）
     3コマ目（今の部首の形）は、漢字の形データから自動で作るので、ここには書かない
   - f1 / f2 は <svg viewBox="0 0 200 150"> の中身だけを書く（横200・たて150のます目）
   - 使える部品は path, circle, ellipse, rect, line, polyline, polygon, g だけ
   - 色は直接書かず、class で決める
       ln＝すみの線  la＝仲間の色の線  thin＝細い線  dash＝点線
       soft＝仲間のうすい色の面  cream＝クリーム色の面  inkfill＝すみの面  acfill＝仲間の色の面
   - f2 では、今の部首の画（かく）にあたる線を class="ln"（thin なし）でかいている
   - c1 / c2 は絵の下の説明（10字まで）。a1 / a2 は読み上げ用の説明
   - ac / soft は、位置の仲間（へん・つくり…）ごとの色。id は bushu-data.js と同じにする
   - 顔やキャラクターはかかない。色の面には必ず輪郭の線をつける（白黒印刷でも分かるように）
   - f2 は「イメージ図」。昔の文字を写したものではない
   ========================================================= */
window.BUSHU_PICTURES = {

/* ---------- へん ---------- */
ninben: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<ellipse class="soft" cx="98" cy="134" rx="54" ry="8"/>' +
     '<circle class="cream" cx="106" cy="28" r="13"/>' +
     '<circle class="ln" cx="106" cy="28" r="13"/>' +
     '<path class="ln" d="M104 42 C99 60 98 78 100 96"/>' +
     '<path class="ln" d="M102 52 C90 62 80 74 72 90"/>' +
     '<path class="ln" d="M100 96 C96 110 92 122 88 134"/>' +
     '<path class="ln" d="M100 96 C105 110 109 122 112 134"/>' +
     '<path class="ln thin dash" d="M26 134 L74 134 M126 134 L176 134"/>' +
     '<path class="la thin" d="M40 134 L44 123 M47 134 L47 121 M54 134 L51 123"/>' +
     '<path class="la thin" d="M150 134 L154 123 M157 134 L157 121 M164 134 L161 123"/>',
  c1:'立っている人', a1:'横から見た、立っている人のすがた',
  f2:'<path class="soft" d="M70 18 C104 8 142 30 138 74 C136 112 120 140 88 140 C58 140 46 108 52 76 C56 52 54 26 70 18 Z"/>' +
     '<path class="ln" d="M114 20 C102 44 86 62 62 78"/>' +
     '<path class="ln" d="M92 54 L92 136"/>' +
     '<circle class="la thin dash" cx="122" cy="16" r="8"/>' +
     '<path class="la thin dash" d="M108 82 L120 136"/>',
  c2:'うでと体が2本の線に', a2:'人のうでがななめの線、体とあしがたての線になったイメージ図' },

sanzui: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="soft" d="M62 8 C40 48 92 82 60 142 L142 142 C172 82 120 48 142 8 Z"/>' +
     '<path class="ln" d="M62 8 C40 48 92 82 60 142"/>' +
     '<path class="ln" d="M142 8 C120 48 172 82 142 142"/>' +
     '<path class="la" d="M92 28 C82 52 110 72 99 98"/>' +
     '<path class="la" d="M114 44 C106 66 130 86 119 116"/>' +
     '<path class="la thin" d="M84 104 C80 114 86 122 82 132"/>' +
     '<path class="la thin" d="M108 14 C104 22 108 28 105 34"/>' +
     '<path class="ln thin" d="M24 112 L28 101 M31 112 L31 99 M38 112 L35 101"/>' +
     '<path class="ln thin" d="M164 60 L168 49 M171 60 L171 47 M178 60 L175 49"/>' +
     '<path class="la thin" d="M34 46 C28 56 28 63 34 63 C40 63 40 56 34 46 Z"/>' +
     '<path class="la thin" d="M176 100 C170 110 170 117 176 117 C182 117 182 110 176 100 Z"/>',
  c1:'流れる水', a1:'草のはえた岸のあいだを流れる川',
  f2:'<path class="soft" d="M58 22 C96 10 150 30 146 72 C144 110 110 140 70 136 C40 132 36 96 46 70 C52 52 44 32 58 22 Z"/>' +
     '<path class="ln" d="M74 34 C84 36 92 42 98 52"/>' +
     '<path class="ln" d="M64 68 C74 70 82 76 88 86"/>' +
     '<path class="ln" d="M60 124 C80 120 104 104 122 80"/>' +
     '<path class="la thin dash" d="M112 40 C106 58 124 74 118 94"/>' +
     '<path class="la thin" d="M150 108 C145 116 145 122 150 122 C155 122 155 116 150 108 Z"/>',
  c2:'流れが3本の線に', a2:'水の流れが、点2つとはね上げる線1本にまとまったイメージ図' },

tehen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<ellipse class="soft" cx="104" cy="84" rx="66" ry="62"/>' +
     '<path class="cream" d="M70 100 L62 52 C60 44 71 41 74 49 L82 80 L82 30 C82 21 94 21 94 30 L96 78 L102 26 C103 17 115 18 114 27 L110 80 L122 40 C125 32 136 36 133 44 L124 92 L142 76 C149 70 157 78 151 85 L128 112 C124 128 112 136 98 136 C82 136 72 124 70 100 Z"/>' +
     '<path class="ln" d="M70 100 L62 52 C60 44 71 41 74 49 L82 80 L82 30 C82 21 94 21 94 30 L96 78 L102 26 C103 17 115 18 114 27 L110 80 L122 40 C125 32 136 36 133 44 L124 92 L142 76 C149 70 157 78 151 85 L128 112 C124 128 112 136 98 136 C82 136 72 124 70 100 Z"/>' +
     '<path class="la thin" d="M82 104 C92 98 106 100 116 110"/>' +
     '<path class="la thin" d="M90 118 C98 114 106 116 112 122"/>' +
     '<path class="ln" d="M84 134 L82 146 M114 133 L117 146"/>',
  c1:'ひらいた手', a1:'5本の指をひらいた手',
  f2:'<path class="soft" d="M66 30 C96 14 140 28 140 70 C140 108 124 138 96 138 C66 138 54 104 58 74 C60 56 54 40 66 30 Z"/>' +
     '<path class="ln" d="M62 52 L134 52"/>' +
     '<path class="ln" d="M100 18 L100 126 C100 136 92 134 82 128"/>' +
     '<path class="ln" d="M60 102 C84 96 110 86 136 72"/>' +
     '<path class="la thin dash" d="M80 22 L82 42 M120 22 L118 42"/>',
  c2:'指とうでが3本の線に', a2:'指が横の線とななめの線、うでがたての線になったイメージ図' },

kihen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="cream" d="M92 66 C94 90 92 108 85 122 L115 122 C108 108 106 90 108 66 Z"/>' +
     '<path class="soft" d="M52 62 C36 58 36 36 54 34 C56 18 82 12 94 24 C106 10 136 14 140 32 C160 34 164 58 146 64 C140 78 116 80 100 70 C86 80 60 78 52 62 Z"/>' +
     '<path class="la" d="M52 62 C36 58 36 36 54 34 C56 18 82 12 94 24 C106 10 136 14 140 32 C160 34 164 58 146 64 C140 78 116 80 100 70 C86 80 60 78 52 62 Z"/>' +
     '<path class="ln" d="M92 76 C94 94 92 108 85 122"/>' +
     '<path class="ln" d="M108 76 C106 94 108 108 115 122"/>' +
     '<path class="ln thin" d="M100 74 L100 46 M100 62 L82 44 M100 56 L120 38"/>' +
     '<path class="ln thin dash" d="M24 122 L80 122 M120 122 L176 122"/>' +
     '<path class="ln" d="M86 122 C78 132 66 136 52 138"/>' +
     '<path class="ln" d="M114 122 C122 132 134 136 148 138"/>' +
     '<path class="ln" d="M100 124 L100 142"/>',
  c1:'えだと根のある木', a1:'えだを広げ、土の下に根をはった1本の木',
  f2:'<path class="soft" d="M58 50 C46 46 44 30 56 28 C66 28 68 42 58 50 Z M142 50 C132 44 134 28 144 28 C156 30 154 46 142 50 Z"/>' +
     '<path class="la thin" d="M58 50 C46 46 44 30 56 28 C66 28 68 42 58 50 Z M142 50 C132 44 134 28 144 28 C156 30 154 46 142 50 Z"/>' +
     '<path class="ln" d="M56 54 L144 54"/>' +
     '<path class="ln" d="M100 18 L100 138"/>' +
     '<path class="ln" d="M97 60 C90 86 76 106 54 122"/>' +
     '<path class="ln" d="M108 74 C116 82 124 90 132 100"/>' +
     '<path class="ln thin dash" d="M26 112 L52 112 M140 112 L174 112"/>',
  c2:'みき・えだ・根の線に', a2:'えだが横の線、みきがたての線、根がななめの線と点になったイメージ図' },

gonben: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<ellipse class="soft" cx="100" cy="114" rx="44" ry="24"/>' +
     '<ellipse class="ln" cx="100" cy="114" rx="44" ry="24"/>' +
     '<ellipse class="cream" cx="100" cy="114" rx="28" ry="11"/>' +
     '<ellipse class="ln thin" cx="100" cy="114" rx="28" ry="11"/>' +
     '<path class="la" d="M72 78 C86 70 114 70 128 78"/>' +
     '<path class="la" d="M60 58 C80 46 120 46 140 58"/>' +
     '<path class="la" d="M50 38 C76 22 124 22 150 38"/>' +
     '<path class="la thin" d="M100 20 L100 10 M84 22 L80 13 M116 22 L120 13"/>',
  c1:'口と、出ることば', a1:'ひらいた口と、そこから上へ広がっていくことばの線',
  f2:'<rect class="soft" x="72" y="100" width="56" height="34" rx="3"/>' +
     '<path class="ln" d="M92 14 L106 24"/>' +
     '<path class="ln" d="M50 42 L150 42"/>' +
     '<path class="ln" d="M70 61 L130 61"/>' +
     '<path class="ln" d="M70 80 L130 80"/>' +
     '<path class="ln" d="M72 100 L72 134"/>' +
     '<path class="ln" d="M72 100 L128 100 L128 134"/>' +
     '<path class="ln" d="M72 134 L128 134"/>',
  c2:'ことばの線と口の形', a2:'ことばが点と横の線に、口が四角になったイメージ図' },

itohen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="soft" d="M100 14 C68 28 68 56 100 68 C132 56 132 28 100 14 Z M100 68 C72 80 72 104 100 114 C128 104 128 80 100 68 Z"/>' +
     '<path class="la" d="M100 14 C68 28 68 56 100 68 C132 56 132 28 100 14 Z"/>' +
     '<path class="la" d="M100 68 C72 80 72 104 100 114 C128 104 128 80 100 68 Z"/>' +
     '<path class="la thin" d="M100 22 C82 32 82 52 100 62 M100 22 C118 32 118 52 100 62"/>' +
     '<path class="la thin" d="M100 76 C86 84 86 100 100 108 M100 76 C114 84 114 100 100 108"/>' +
     '<path class="ln" d="M90 64 L110 72"/>' +
     '<path class="ln" d="M100 114 L100 142"/>' +
     '<path class="ln" d="M98 116 C92 126 86 134 78 140"/>' +
     '<path class="ln" d="M102 116 C108 126 114 134 122 140"/>',
  c1:'糸のたば', a1:'ねじってたばねた糸。下に糸の先が3本出ている',
  f2:'<path class="soft" d="M100 10 C64 26 58 70 100 84 C142 70 136 26 100 10 Z"/>' +
     '<path class="ln" d="M106 14 L82 38 L106 50"/>' +
     '<path class="ln" d="M114 40 L74 78 L124 72"/>' +
     '<path class="ln" d="M118 60 L128 78"/>' +
     '<path class="ln" d="M100 80 L100 140"/>' +
     '<path class="ln" d="M82 104 L68 128"/>' +
     '<path class="ln" d="M118 104 L132 126"/>',
  c2:'たばと糸の先が線に', a2:'糸のたばがおれた線2本と点に、糸の先がたての線と左右の点になったイメージ図' },

hihen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<circle class="soft" cx="100" cy="75" r="46"/>' +
     '<path class="la" d="M100 10 L100 22 M100 128 L100 140 M35 75 L47 75 M153 75 L165 75"/>' +
     '<path class="la" d="M54 29 L62 37 M138 113 L146 121 M146 29 L138 37 M62 113 L54 121"/>' +
     '<circle class="cream" cx="100" cy="75" r="30"/>' +
     '<circle class="ln" cx="100" cy="75" r="30"/>' +
     '<circle class="inkfill" cx="100" cy="75" r="5"/>',
  c1:'まるい太陽', a1:'光を出している、まるい太陽。まん中に点がある',
  f2:'<rect class="cream" x="70" y="26" width="60" height="100" rx="3"/>' +
     '<path class="ln" d="M70 26 L70 126"/>' +
     '<path class="ln" d="M70 26 L130 26 L130 126"/>' +
     '<path class="ln" d="M70 76 L130 76"/>' +
     '<path class="ln" d="M70 126 L130 126"/>' +
     '<path class="la thin dash" d="M100 6 L100 16 M100 136 L100 146 M40 76 L56 76 M144 76 L160 76"/>',
  c2:'まるが四角、点が線に', a2:'太陽のまるが四角に、まん中の点が横の線になったイメージ図' },

tsuchihen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="soft" d="M18 124 L182 124 L182 144 L18 144 Z"/>' +
     '<path class="cream" d="M56 124 C62 86 82 60 100 60 C118 60 138 86 144 124 Z"/>' +
     '<path class="ln" d="M56 124 C62 86 82 60 100 60 C118 60 138 86 144 124"/>' +
     '<path class="ln" d="M18 124 L182 124"/>' +
     '<path class="la" d="M100 60 L100 36"/>' +
     '<path class="la thin" d="M100 46 C92 44 87 38 87 30 M100 46 C108 44 113 38 113 30"/>' +
     '<path class="ln thin" d="M80 100 L86 100 M108 88 L114 88 M96 110 L102 110 M118 108 L124 108"/>' +
     '<circle class="ln thin" cx="40" cy="134" r="3"/>' +
     '<circle class="ln thin" cx="160" cy="135" r="3"/>',
  c1:'もり上がった土', a1:'地面からもり上がった土のかたまり。てっぺんに小さな芽',
  f2:'<path class="soft" d="M56 124 C62 86 82 60 100 60 C118 60 138 86 144 124 Z"/>' +
     '<path class="la thin dash" d="M56 124 C62 86 82 60 100 60 C118 60 138 86 144 124"/>' +
     '<path class="ln" d="M68 74 L132 74"/>' +
     '<path class="ln" d="M100 30 L100 124"/>' +
     '<path class="ln" d="M36 124 L164 124"/>',
  c2:'土の山が3本の線に', a2:'土の山が横の線とたての線に、地面が長い横の線になったイメージ図' },

onnahen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<ellipse class="soft" cx="108" cy="130" rx="58" ry="9"/>' +
     '<ellipse class="la thin" cx="108" cy="130" rx="58" ry="9"/>' +
     '<path class="cream" d="M96 44 C82 66 80 98 84 124 L148 124 C144 110 130 102 116 100 C118 78 112 58 104 44 Z"/>' +
     '<path class="ln" d="M96 44 C82 66 80 98 84 124 L148 124 C144 110 130 102 116 100 C118 78 112 58 104 44"/>' +
     '<circle class="cream" cx="100" cy="30" r="12"/>' +
     '<circle class="ln" cx="100" cy="30" r="12"/>' +
     '<path class="ln thin" d="M98 58 C104 76 112 88 128 98"/>' +
     '<path class="ln thin" d="M92 112 C108 108 126 110 140 118"/>',
  c1:'すわっている人', a1:'しきものの上に、ひざをおってすわっている人のおだやかなすがた',
  f2:'<path class="soft" d="M70 22 C104 10 140 30 140 72 C140 112 122 138 92 138 C62 138 50 106 56 76 C58 54 56 30 70 22 Z"/>' +
     '<path class="ln" d="M96 16 C90 44 78 68 62 86 C84 96 110 110 134 128"/>' +
     '<path class="ln" d="M126 32 C120 72 102 108 60 130"/>' +
     '<path class="ln" d="M40 58 L160 58"/>',
  c2:'うでと体が3本の線に', a2:'すわった人の体とうでが、交わる3本の線になったイメージ図' },

gyouninben: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="soft" d="M104 8 L136 8 L136 142 L104 142 L104 92 L18 92 L18 58 L104 58 Z"/>' +
     '<path class="ln" d="M104 8 L104 58 L18 58"/>' +
     '<path class="ln" d="M18 92 L104 92 L104 142"/>' +
     '<path class="ln thin dash" d="M136 8 L136 58 L186 58"/>' +
     '<path class="ln thin dash" d="M186 92 L136 92 L136 142"/>' +
     '<path class="la thin dash" d="M120 14 L120 138 M24 75 L100 75"/>' +
     '<g class="inkfill"><ellipse cx="40" cy="70" rx="7" ry="4"/><ellipse cx="62" cy="80" rx="7" ry="4"/><ellipse cx="84" cy="70" rx="7" ry="4"/></g>' +
     '<path class="la thin" d="M40 40 L44 29 M47 40 L47 27 M54 40 L51 29"/>' +
     '<path class="la thin" d="M52 126 L56 115 M59 126 L59 113 M66 126 L63 115"/>',
  c1:'十字路の左半分', a1:'道が交わる十字路。左半分をこくかいてあり、道に足あとがある',
  f2:'<path class="soft" d="M72 16 C104 6 140 28 138 72 C136 112 122 140 92 140 C62 140 50 106 54 76 C56 52 58 24 72 16 Z"/>' +
     '<path class="ln" d="M122 18 C108 36 92 48 68 58"/>' +
     '<path class="ln" d="M126 54 C110 74 90 90 60 102"/>' +
     '<path class="ln" d="M100 82 L100 138"/>' +
     '<path class="ln thin dash" d="M150 20 L150 138"/>',
  c2:'道が3本の線に', a2:'十字路の左半分が、ななめの線2本とたての線になったイメージ図' },

kozatohen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="soft" d="M52 30 L92 30 L92 62 L128 62 L128 96 L164 96 L164 130 L52 130 Z"/>' +
     '<path class="ln" d="M52 130 L52 30 L92 30 L92 62 L128 62 L128 96 L164 96 L164 130"/>' +
     '<path class="ln" d="M22 130 L182 130"/>' +
     '<path class="la thin" d="M62 30 L65 20 M70 30 L70 18 M78 30 L76 20"/>' +
     '<path class="la thin" d="M102 62 L105 52 M110 62 L110 50 M118 62 L116 52"/>' +
     '<path class="la thin" d="M138 96 L141 86 M146 96 L146 84 M154 96 L152 86"/>' +
     '<path class="ln thin dash" d="M62 82 L82 82 M66 108 L116 108"/>',
  c1:'だんだんのおか', a1:'土が3だんにもり上がった、おか。だんの上に草がはえている',
  f2:'<path class="soft" d="M64 26 L110 26 C104 40 96 50 88 58 C112 62 122 76 116 90 C112 98 102 102 64 100 Z"/>' +
     '<path class="ln" d="M64 26 L112 26 C106 40 98 50 88 58 C112 62 124 76 118 90 C114 100 102 104 88 100"/>' +
     '<path class="ln" d="M64 26 L64 138"/>' +
     '<path class="ln thin dash" d="M30 138 L170 138"/>',
  c2:'だんがふくらみに', a2:'おかのだんだんが2つのふくらみに、がけがたての線になったイメージ図' },

kanehen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<path class="soft" d="M22 130 C50 98 76 52 100 24 C124 52 150 98 178 130 Z"/>' +
     '<path class="ln" d="M22 130 C50 98 76 52 100 24 C124 52 150 98 178 130"/>' +
     '<path class="ln" d="M14 130 L186 130"/>' +
     '<path class="ln thin dash" d="M72 80 L128 80 M54 104 L146 104"/>' +
     '<polygon class="acfill" points="78,108 85,117 78,126 71,117"/>' +
     '<polygon class="acfill" points="122,108 129,117 122,126 115,117"/>' +
     '<polygon class="acfill" points="100,56 106,64 100,72 94,64"/>' +
     '<path class="la thin" d="M64 108 L58 104 M92 108 L98 104 M108 108 L102 104 M136 108 L142 104"/>' +
     '<path class="la thin" d="M86 56 L80 52 M114 56 L120 52 M100 46 L100 40"/>',
  c1:'土の中で光るつぶ', a1:'山の形にもり上がった土の中で、きらきら光るつぶ',
  f2:'<path class="soft" d="M36 72 C62 60 84 40 100 18 C116 40 138 60 164 72 L152 132 L48 132 Z"/>' +
     '<path class="ln" d="M100 16 C84 40 62 58 36 70"/>' +
     '<path class="ln" d="M100 16 C116 40 138 58 164 70"/>' +
     '<path class="ln" d="M74 64 L126 64"/>' +
     '<path class="ln" d="M62 88 L138 88"/>' +
     '<path class="ln" d="M100 64 L100 132"/>' +
     '<path class="ln" d="M72 100 L80 116"/>' +
     '<path class="ln" d="M128 100 L120 116"/>' +
     '<path class="ln" d="M48 132 L152 132"/>',
  c2:'山と土、つぶが点に', a2:'土の山がやねの形の線に、光るつぶが左右2つの点になったイメージ図' },

nogihen: { ac:'#3C6E9E', soft:'#D6E6F4',
  f1:'<ellipse class="soft" cx="98" cy="138" rx="60" ry="8"/>' +
     '<path class="ln" d="M96 138 C96 100 98 66 104 46 C110 24 132 20 144 36 C150 46 150 58 146 70"/>' +
     '<path class="la" d="M97 112 C82 98 68 90 50 88"/>' +
     '<path class="la" d="M98 94 C112 84 124 82 138 86"/>' +
     '<path class="la" d="M97 126 C112 118 126 116 140 122"/>' +
     '<g class="cream"><ellipse cx="128" cy="24" rx="5" ry="7"/><ellipse cx="143" cy="30" rx="5" ry="7"/><ellipse cx="153" cy="44" rx="5" ry="7"/><ellipse cx="154" cy="60" rx="5" ry="7"/><ellipse cx="148" cy="76" rx="5" ry="7"/></g>' +
     '<g class="la thin"><ellipse cx="128" cy="24" rx="5" ry="7"/><ellipse cx="143" cy="30" rx="5" ry="7"/><ellipse cx="153" cy="44" rx="5" ry="7"/><ellipse cx="154" cy="60" rx="5" ry="7"/><ellipse cx="148" cy="76" rx="5" ry="7"/></g>' +
     '<path class="ln thin dash" d="M30 138 L170 138"/>',
  c1:'ほがたれたイネ', a1:'みのって、ほが重くたれたイネ。葉が左右にのびている',
  f2:'<g class="cream"><ellipse cx="140" cy="16" rx="5" ry="7"/><ellipse cx="152" cy="28" rx="5" ry="7"/></g>' +
     '<g class="la thin"><ellipse cx="140" cy="16" rx="5" ry="7"/><ellipse cx="152" cy="28" rx="5" ry="7"/></g>' +
     '<path class="ln" d="M132 22 C116 32 96 38 72 40"/>' +
     '<path class="ln" d="M48 64 L152 64"/>' +
     '<path class="ln" d="M100 36 L100 138"/>' +
     '<path class="ln" d="M97 68 C88 92 72 110 48 122"/>' +
     '<path class="ln" d="M103 68 C112 92 128 110 152 122"/>',
  c2:'ほ・葉・くきが線に', a2:'たれたほが上のななめの線に、葉とくきが横・たて・ななめの線になったイメージ図' },

/* ---------- つくり ---------- */
oogai: { ac:'#D9772F', soft:'#FBE3CF',
  f1:'<circle class="soft" cx="102" cy="48" r="40"/>' +
     '<circle class="cream" cx="102" cy="48" r="29"/>' +
     '<circle class="ln" cx="102" cy="48" r="29"/>' +
     '<path class="la" d="M76 20 C88 8 116 8 128 20"/>' +
     '<path class="ln" d="M100 77 C96 92 95 104 97 114"/>' +
     '<path class="ln" d="M99 86 C110 92 118 98 126 100"/>' +
     '<path class="ln" d="M97 114 C88 122 78 130 68 140"/>' +
     '<path class="ln" d="M97 114 C108 122 118 130 128 140"/>' +
     '<path class="ln thin dash" d="M30 140 L60 140 M136 140 L172 140"/>',
  c1:'大きな頭の人', a1:'頭を大きくかいた人を横から見たすがた。顔はかいていない',
  f2:'<rect class="cream" x="70" y="38" width="60" height="70" rx="3"/>' +
     '<path class="ln" d="M54 16 L146 16"/>' +
     '<path class="ln" d="M102 16 L90 38"/>' +
     '<path class="ln" d="M70 38 L70 108"/>' +
     '<path class="ln" d="M70 38 L130 38 L130 108"/>' +
     '<path class="ln" d="M70 61 L130 61"/>' +
     '<path class="ln" d="M70 84 L130 84"/>' +
     '<path class="ln" d="M70 108 L130 108"/>' +
     '<path class="ln" d="M86 114 L60 138"/>' +
     '<path class="ln" d="M114 114 L140 136"/>',
  c2:'頭が四角、足が2本に', a2:'大きな頭が四角い形に、体と足が下の2本の線になったイメージ図' },

rittou: { ac:'#D9772F', soft:'#FBE3CF',
  f1:'<ellipse class="soft" cx="100" cy="138" rx="56" ry="7"/>' +
     '<rect class="cream" x="58" y="52" width="16" height="58" rx="5"/>' +
     '<rect class="ln" x="58" y="52" width="16" height="58" rx="5"/>' +
     '<path class="ln thin" d="M58 66 L74 66 M58 96 L74 96"/>' +
     '<path class="cream" d="M112 16 C128 34 132 70 128 98 L112 98 Z"/>' +
     '<path class="ln" d="M112 16 C128 34 132 70 128 98 L112 98 Z"/>' +
     '<path class="la thin" d="M119 34 C123 54 124 74 122 92"/>' +
     '<path class="ln" d="M104 98 L136 98"/>' +
     '<rect class="soft" x="113" y="100" width="14" height="36" rx="4"/>' +
     '<rect class="la" x="113" y="100" width="14" height="36" rx="4"/>',
  c1:'立てた刀とさや', a1:'切る道具の刀を立てたところ。左に、刀を入れるさやがある',
  f2:'<path class="soft" d="M112 16 C128 34 132 70 128 98 L128 132 L112 132 Z"/>' +
     '<path class="ln" d="M70 44 L70 102"/>' +
     '<path class="ln" d="M120 16 L120 126 C120 136 112 134 102 126"/>' +
     '<path class="la thin dash" d="M58 44 L58 102 M82 44 L82 102"/>',
  c2:'さやと刀が2本の線に', a2:'さやがみじかいたての線、刀が先のはねた長いたての線になったイメージ図' },

oozato: { ac:'#D9772F', soft:'#FBE3CF',
  f1:'<ellipse class="soft" cx="100" cy="76" rx="78" ry="56"/>' +
     '<path class="ln" d="M88 132 C42 130 22 104 22 76 C22 44 56 20 100 20 C144 20 178 44 178 76 C178 104 158 130 112 132"/>' +
     '<path class="ln thin" d="M30 52 L40 58 M52 30 L58 40 M148 30 L142 40 M170 52 L160 58 M26 96 L37 92 M174 96 L163 92"/>' +
     '<path class="cream" d="M52 70 L52 88 L76 88 L76 70 Z M90 48 L90 64 L112 64 L112 48 Z M124 76 L124 94 L148 94 L148 76 Z"/>' +
     '<path class="ln" d="M46 72 L64 56 L82 72 M52 70 L52 88 L76 88 L76 70"/>' +
     '<path class="ln" d="M84 50 L101 35 L118 50 M90 48 L90 64 L112 64 L112 48"/>' +
     '<path class="ln" d="M118 78 L136 62 L154 78 M124 76 L124 94 L148 94 L148 76"/>' +
     '<path class="la thin dash" d="M100 104 L100 146"/>',
  c1:'かこいのある村', a1:'ぐるりとかこいのある村。中に家が3けんあり、下に出入り口がある',
  f2:'<path class="soft" d="M72 22 L118 22 C112 38 104 48 96 56 C120 60 130 74 124 88 C120 98 108 102 72 100 Z"/>' +
     '<path class="la thin" d="M82 42 L92 32 L102 42"/>' +
     '<path class="ln" d="M72 22 L120 22 C114 38 106 48 96 56 C120 60 132 74 126 90 C122 100 110 104 96 100"/>' +
     '<path class="ln" d="M72 22 L72 138"/>',
  c2:'かこいがふくらみに', a2:'村のかこいが2つのふくらみに、村へつづく道がたての線になったイメージ図' },

nobun: { ac:'#D9772F', soft:'#FBE3CF',
  f1:'<path class="ln" d="M104 132 L84 20"/>' +
     '<path class="soft" d="M85 24 L136 38 L90 58 Z"/>' +
     '<path class="la" d="M85 24 L136 38 L90 58"/>' +
     '<path class="cream" d="M82 92 C82 78 112 76 118 90 C122 104 114 118 100 118 C88 118 80 106 82 92 Z"/>' +
     '<path class="ln" d="M82 92 C82 78 112 76 118 90 C122 104 114 118 100 118 C88 118 80 106 82 92 Z"/>' +
     '<path class="ln thin" d="M92 86 L95 110 M102 84 L105 112"/>' +
     '<path class="ln" d="M114 112 L150 144 M96 118 L124 146"/>' +
     '<path class="la thin" d="M146 26 C152 34 152 46 146 54 M156 20 C165 32 165 48 156 60"/>',
  c1:'道具を持つ手', a1:'小さなはたのついたぼうを持った手。はたをふって合図している',
  f2:'<path class="soft" d="M60 26 C92 10 142 22 146 66 C150 110 126 140 92 138 C58 136 46 104 52 74 C54 56 48 36 60 26 Z"/>' +
     '<path class="ln" d="M92 14 C84 32 72 46 54 58"/>' +
     '<path class="ln" d="M84 42 L148 42"/>' +
     '<path class="ln" d="M124 44 C114 84 92 114 52 134"/>' +
     '<path class="ln" d="M82 72 C100 98 124 120 152 134"/>',
  c2:'ぼうと手が4本の線に', a2:'ぼうが上の2本の線に、手とうでが下で交わる2本の線になったイメージ図' },

/* ---------- かんむり ---------- */
kusakanmuri: { ac:'#5E9A3A', soft:'#DDEDD0',
  f1:'<path class="cream" d="M20 108 L180 108 L180 140 L20 140 Z"/>' +
     '<path class="ln" d="M20 108 L180 108"/>' +
     '<path class="soft" d="M68 72 C54 68 48 54 50 42 C62 46 68 60 68 72 Z M68 72 C82 68 88 54 86 42 C74 46 68 60 68 72 Z M132 72 C118 68 112 54 114 42 C126 46 132 60 132 72 Z M132 72 C146 68 152 54 150 42 C138 46 132 60 132 72 Z"/>' +
     '<path class="la" d="M68 72 C54 68 48 54 50 42 C62 46 68 60 68 72 Z M68 72 C82 68 88 54 86 42 C74 46 68 60 68 72 Z"/>' +
     '<path class="la" d="M132 72 C118 68 112 54 114 42 C126 46 132 60 132 72 Z M132 72 C146 68 152 54 150 42 C138 46 132 60 132 72 Z"/>' +
     '<path class="ln" d="M68 72 L68 108"/>' +
     '<path class="ln" d="M132 72 L132 108"/>' +
     '<path class="ln thin" d="M40 122 L46 122 M92 126 L98 126 M156 120 L162 120 M112 132 L118 132"/>' +
     '<path class="ln thin dash" d="M68 112 L68 130 M132 112 L132 130"/>',
  c1:'草の芽が2本', a1:'地面から出た草の芽が2本ならんでいる',
  f2:'<path class="soft" d="M72 46 C62 42 58 30 62 22 C70 26 74 36 72 46 Z M72 46 C82 42 86 30 82 22 C74 26 70 36 72 46 Z M128 46 C118 42 114 30 118 22 C126 26 130 36 128 46 Z M128 46 C138 42 142 30 138 22 C130 26 126 36 128 46 Z"/>' +
     '<path class="la thin" d="M72 46 C62 42 58 30 62 22 C70 26 74 36 72 46 Z M72 46 C82 42 86 30 82 22 C74 26 70 36 72 46 Z M128 46 C118 42 114 30 118 22 C126 26 130 36 128 46 Z M128 46 C138 42 142 30 138 22 C130 26 126 36 128 46 Z"/>' +
     '<path class="ln" d="M36 80 L164 80"/>' +
     '<path class="ln" d="M72 50 L72 112"/>' +
     '<path class="ln" d="M128 50 L128 112"/>',
  c2:'地面と芽が3本の線に', a2:'地面が横の線に、2本の芽がみじかいたての線2本になったイメージ図' },

ukanmuri: { ac:'#5E9A3A', soft:'#DDEDD0',
  f1:'<path class="cream" d="M48 78 L48 134 L152 134 L152 78 Z"/>' +
     '<path class="soft" d="M28 80 L100 28 L172 80 Z"/>' +
     '<path class="ln" d="M28 80 L100 28 L172 80"/>' +
     '<path class="ln" d="M100 28 L100 12"/>' +
     '<path class="ln" d="M48 80 L48 134 L152 134 L152 80"/>' +
     '<path class="ln thin" d="M40 80 L160 80"/>' +
     '<rect class="la" x="88" y="100" width="24" height="34" rx="2"/>' +
     '<rect class="la thin" x="122" y="96" width="18" height="16" rx="2"/>' +
     '<path class="ln thin dash" d="M16 134 L44 134 M156 134 L184 134"/>',
  c1:'家のやね', a1:'三角のやねがある家。やねのてっぺんにかざりが立っている',
  f2:'<path class="soft" d="M40 56 L100 34 L160 56 L160 84 L40 84 Z"/>' +
     '<path class="ln" d="M100 14 L100 34"/>' +
     '<path class="ln" d="M40 56 L40 84"/>' +
     '<path class="ln" d="M40 56 L160 56 L148 82"/>' +
     '<path class="ln thin dash" d="M52 96 L52 136 L148 136 L148 96"/>',
  c2:'やねが3本の線に', a2:'やねのかざりが上の点に、やねが横の線と左右のはしの線になったイメージ図' },

takekanmuri: { ac:'#5E9A3A', soft:'#DDEDD0',
  f1:'<rect class="soft" x="60" y="14" width="13" height="128" rx="4"/>' +
     '<rect class="la" x="60" y="14" width="13" height="128" rx="4"/>' +
     '<rect class="soft" x="126" y="14" width="13" height="128" rx="4"/>' +
     '<rect class="la" x="126" y="14" width="13" height="128" rx="4"/>' +
     '<path class="ln thin" d="M60 44 L73 44 M60 80 L73 80 M60 114 L73 114 M126 44 L139 44 M126 80 L139 80 M126 114 L139 114"/>' +
     '<path class="cream" d="M60 44 C46 46 36 58 34 74 C48 70 58 58 60 44 Z M73 44 C87 46 97 58 99 74 C85 70 75 58 73 44 Z M126 44 C112 46 104 58 102 74 C114 70 124 58 126 44 Z M139 44 C153 46 163 58 165 74 C151 70 141 58 139 44 Z"/>' +
     '<path class="ln" d="M60 44 C46 46 36 58 34 74 C48 70 58 58 60 44 Z M73 44 C87 46 97 58 99 74 C85 70 75 58 73 44 Z"/>' +
     '<path class="ln" d="M126 44 C112 46 104 58 102 74 C114 70 124 58 126 44 Z M139 44 C153 46 163 58 165 74 C151 70 141 58 139 44 Z"/>' +
     '<path class="ln thin dash" d="M22 142 L54 142 M80 142 L120 142 M146 142 L178 142"/>',
  c1:'葉のたれた竹2本', a1:'ふしのある竹が2本ならび、葉が左右にたれている',
  f2:'<path class="soft" d="M66 84 L78 84 L78 138 L66 138 Z M130 84 L142 84 L142 138 L130 138 Z"/>' +
     '<path class="la thin dash" d="M66 84 L66 138 M78 84 L78 138 M130 84 L130 138 M142 84 L142 138"/>' +
     '<path class="ln" d="M64 26 C60 42 52 56 38 68"/>' +
     '<path class="ln" d="M58 50 L94 50"/>' +
     '<path class="ln" d="M72 52 L78 76"/>' +
     '<path class="ln" d="M128 26 C124 42 116 56 102 68"/>' +
     '<path class="ln" d="M122 50 L162 50"/>' +
     '<path class="ln" d="M136 52 L142 76"/>',
  c2:'葉とふしが線に', a2:'たれた葉がななめの線に、ふしが横の線に、みきが点になった、同じ形が2つならぶイメージ図' },

amekanmuri: { ac:'#5E9A3A', soft:'#DDEDD0',
  f1:'<path class="cream" d="M48 66 C28 64 26 40 46 36 C48 16 78 10 90 24 C102 8 136 12 140 32 C164 32 170 62 150 66 Z"/>' +
     '<path class="ln" d="M48 66 C28 64 26 40 46 36 C48 16 78 10 90 24 C102 8 136 12 140 32 C164 32 170 62 150 66 Z"/>' +
     '<path class="soft" d="M66 82 C60 92 60 99 66 99 C72 99 72 92 66 82 Z M100 86 C94 96 94 103 100 103 C106 103 106 96 100 86 Z M134 82 C128 92 128 99 134 99 C140 99 140 92 134 82 Z M82 114 C76 124 76 131 82 131 C88 131 88 124 82 114 Z M118 114 C112 124 112 131 118 131 C124 131 124 124 118 114 Z"/>' +
     '<path class="la" d="M66 82 C60 92 60 99 66 99 C72 99 72 92 66 82 Z M100 86 C94 96 94 103 100 103 C106 103 106 96 100 86 Z M134 82 C128 92 128 99 134 99 C140 99 140 92 134 82 Z"/>' +
     '<path class="la" d="M82 114 C76 124 76 131 82 131 C88 131 88 124 82 114 Z M118 114 C112 124 112 131 118 131 C124 131 124 124 118 114 Z"/>' +
     '<path class="la thin dash" d="M50 110 L44 128 M150 110 L144 128"/>',
  c1:'雲と雨つぶ', a1:'もくもくした雲から、雨のつぶが落ちてくる',
  f2:'<path class="soft" d="M36 46 C40 26 72 16 100 20 C128 16 160 26 164 46 L160 68 L40 68 Z"/>' +
     '<path class="ln" d="M60 20 L140 20"/>' +
     '<path class="ln" d="M36 46 L36 68"/>' +
     '<path class="ln" d="M36 46 L164 46 L156 68"/>' +
     '<path class="ln" d="M100 20 L100 112"/>' +
     '<path class="ln" d="M62 64 L76 72"/>' +
     '<path class="ln" d="M60 90 L76 98"/>' +
     '<path class="ln" d="M124 64 L138 72"/>' +
     '<path class="ln" d="M124 90 L140 98"/>',
  c2:'雲が線、つぶが点に', a2:'雲が上の横の線とおおいの形に、雨つぶが4つの点になったイメージ図' },

/* ---------- あし ---------- */
kokoro: { ac:'#9A6B3A', soft:'#EFE0CC',
  f1:'<path class="soft" d="M100 46 C88 22 52 24 50 58 C48 86 78 110 100 132 C122 110 152 86 150 58 C148 24 112 22 100 46 Z"/>' +
     '<path class="ln" d="M100 46 C88 22 52 24 50 58 C48 86 78 110 100 132 C122 110 152 86 150 58 C148 24 112 22 100 46 Z"/>' +
     '<path class="la" d="M88 32 L84 14 M110 32 L116 12"/>' +
     '<path class="la thin" d="M100 46 C94 72 96 100 100 132"/>' +
     '<path class="la thin" d="M72 56 C68 68 72 82 82 92"/>' +
     '<path class="ln thin" d="M36 50 C30 62 30 76 36 88 M164 50 C170 62 170 76 164 88"/>' +
     '<path class="ln thin" d="M24 56 C20 64 20 74 24 82 M176 56 C180 64 180 74 176 82"/>',
  c1:'しんぞうの形', a1:'どきどき動いている、しんぞうをかんたんにかいた形',
  f2:'<path class="soft" d="M100 58 C92 40 66 42 64 66 C62 88 82 106 100 124 C118 106 138 88 136 66 C134 42 108 40 100 58 Z"/>' +
     '<path class="ln" d="M52 78 C48 92 44 102 36 112"/>' +
     '<path class="ln" d="M72 62 C70 102 82 124 112 124 C126 124 132 116 132 100"/>' +
     '<path class="ln" d="M104 46 L116 64"/>' +
     '<path class="ln" d="M144 66 C152 78 158 88 162 100"/>',
  c2:'ふくろの形と3つの点', a2:'しんぞうのふくろがまがった線に、まわりが3つの点になったイメージ図' },

renga: { ac:'#9A6B3A', soft:'#EFE0CC',
  f1:'<path class="soft" d="M58 108 C46 98 50 82 58 66 C66 82 70 98 58 108 Z M86 108 C70 94 76 66 86 44 C96 66 102 94 86 108 Z M114 108 C98 92 104 62 114 38 C124 62 130 92 114 108 Z M142 108 C130 98 134 82 142 64 C150 82 154 98 142 108 Z"/>' +
     '<path class="la" d="M58 108 C46 98 50 82 58 66 C66 82 70 98 58 108 Z M86 108 C70 94 76 66 86 44 C96 66 102 94 86 108 Z"/>' +
     '<path class="la" d="M114 108 C98 92 104 62 114 38 C124 62 130 92 114 108 Z M142 108 C130 98 134 82 142 64 C150 82 154 98 142 108 Z"/>' +
     '<path class="ln" d="M34 116 L166 134"/>' +
     '<path class="ln" d="M34 134 L166 116"/>' +
     '<path class="ln thin dash" d="M18 140 L182 140"/>' +
     '<circle class="acfill" cx="70" cy="40" r="3"/>' +
     '<circle class="acfill" cx="132" cy="30" r="3"/>' +
     '<circle class="acfill" cx="100" cy="18" r="3"/>',
  c1:'たき火のほのお', a1:'組んだまきの上で、ほのおが4つならんでもえているたき火',
  f2:'<ellipse class="soft" cx="98" cy="100" rx="76" ry="26"/>' +
     '<path class="la thin dash" d="M86 68 C76 58 80 42 86 28 C92 42 96 58 86 68 Z M116 68 C106 58 110 42 116 28 C122 42 126 58 116 68 Z"/>' +
     '<path class="ln" d="M54 86 C50 98 46 106 38 114"/>' +
     '<path class="ln" d="M82 86 L90 110"/>' +
     '<path class="ln" d="M112 86 L120 110"/>' +
     '<path class="ln" d="M142 86 L152 110"/>',
  c2:'ほのおが4つの点に', a2:'4つのほのおが、横にならんだ4つの点になったイメージ図' },

kai: { ac:'#9A6B3A', soft:'#EFE0CC',
  f1:'<ellipse class="soft" cx="100" cy="136" rx="50" ry="7"/>' +
     '<ellipse class="cream" cx="100" cy="66" rx="38" ry="50"/>' +
     '<ellipse class="ln" cx="100" cy="66" rx="38" ry="50"/>' +
     '<path class="ln" d="M100 22 C94 46 106 86 100 110"/>' +
     '<path class="la thin" d="M90 40 L110 40 M88 54 L112 54 M88 68 L114 68 M90 82 L114 82 M92 96 L110 96"/>' +
     '<path class="la thin" d="M72 48 C68 60 68 74 72 86"/>' +
     '<path class="ln" d="M90 114 C84 124 78 132 70 140"/>' +
     '<path class="ln" d="M110 114 C116 124 122 132 130 140"/>',
  c1:'こやす貝', a1:'昔お金として使われた、こやす貝。下に、つなぐひもが2本出ている',
  f2:'<rect class="cream" x="68" y="20" width="64" height="86" rx="3"/>' +
     '<path class="ln" d="M68 20 L68 106"/>' +
     '<path class="ln" d="M68 20 L132 20 L132 106"/>' +
     '<path class="ln" d="M68 49 L132 49"/>' +
     '<path class="ln" d="M68 78 L132 78"/>' +
     '<path class="ln" d="M68 106 L132 106"/>' +
     '<path class="ln" d="M86 112 L60 138"/>' +
     '<path class="ln" d="M114 112 L140 136"/>',
  c2:'貝が四角、ひもが線に', a2:'貝のまるい形が四角に、もようが横の線に、ひもが下の2本の線になったイメージ図' },

/* ---------- たれ ---------- */
madare: { ac:'#7B5EA7', soft:'#E5DCF2',
  f1:'<path class="soft" d="M34 40 L172 40 L180 54 L26 54 Z"/>' +
     '<path class="ln" d="M34 40 L172 40 L180 54 L26 54 Z"/>' +
     '<path class="ln" d="M100 40 L100 20"/>' +
     '<rect class="cream" x="40" y="54" width="16" height="84"/>' +
     '<path class="ln" d="M40 54 L40 138 M56 54 L56 138"/>' +
     '<path class="ln thin" d="M40 82 L56 82 M40 110 L56 110"/>' +
     '<rect class="la" x="92" y="106" width="32" height="32" rx="2"/>' +
     '<rect class="la thin" x="128" y="118" width="24" height="20" rx="2"/>' +
     '<path class="la thin" d="M92 122 L124 122"/>' +
     '<path class="ln thin dash" d="M20 138 L184 138"/>',
  c1:'かべが片方のやね', a1:'左だけにかべがあり、右はあいている、やねだけの建物。下に荷物がおいてある',
  f2:'<path class="soft" d="M46 40 L160 40 L160 52 L62 52 C62 90 56 118 44 138 L30 138 C44 114 48 84 46 40 Z"/>' +
     '<path class="ln" d="M100 16 L100 38"/>' +
     '<path class="ln" d="M46 42 L160 42"/>' +
     '<path class="ln" d="M52 42 C52 86 48 114 30 138"/>' +
     '<rect class="la thin dash" x="92" y="78" width="60" height="54" rx="4"/>',
  c2:'やねとかべが線に', a2:'やねのかざりが点に、やねが横の線に、かべが左へはらう線になったイメージ図' },

shikabane: { ac:'#7B5EA7', soft:'#E5DCF2',
  f1:'<rect class="soft" x="44" y="20" width="114" height="30" rx="3"/>' +
     '<rect class="ln" x="44" y="20" width="114" height="30" rx="3"/>' +
     '<path class="ln" d="M46 50 L46 138"/>' +
     '<path class="ln thin dash" d="M156 50 L156 138"/>' +
     '<path class="la" d="M62 130 L174 130"/>' +
     '<circle class="cream" cx="80" cy="116" r="9"/>' +
     '<circle class="ln" cx="80" cy="116" r="9"/>' +
     '<path class="cream" d="M94 108 C116 100 148 104 164 126 L94 126 Z"/>' +
     '<path class="la" d="M94 126 L94 108 C116 100 148 104 164 126"/>' +
     '<path class="ln thin" d="M90 120 L94 120"/>' +
     '<path class="la thin" d="M108 112 C120 108 134 110 146 118"/>' +
     '<path class="ln thin dash" d="M20 138 L184 138"/>',
  c1:'休む人の イメージ', a1:'やねの下で、ふとんをかけて横になって休んでいる人',
  f2:'<rect class="soft" x="52" y="24" width="96" height="34"/>' +
     '<path class="ln" d="M52 24 L148 24 L148 58"/>' +
     '<path class="ln" d="M52 58 L148 58"/>' +
     '<path class="ln" d="M52 24 L52 82 C52 108 46 124 32 138"/>' +
     '<circle class="la thin dash" cx="82" cy="118" r="7"/>' +
     '<path class="la thin dash" d="M94 122 L156 122"/>',
  c2:'やねの形の線に', a2:'やねが四角い形に、はしらが左へはらう長い線になったイメージ図。下に休む人のあと' },

yamaidare: { ac:'#7B5EA7', soft:'#E5DCF2',
  f1:'<path class="soft" d="M40 30 L172 30 L178 42 L34 42 Z"/>' +
     '<path class="ln" d="M40 30 L172 30 L178 42 L34 42 Z"/>' +
     '<path class="ln" d="M104 30 L104 14"/>' +
     '<path class="ln" d="M46 42 L46 138"/>' +
     '<path class="ln" d="M70 92 L70 136 M70 118 L170 118 M166 118 L166 136"/>' +
     '<ellipse class="soft" cx="88" cy="111" rx="13" ry="6"/>' +
     '<ellipse class="la thin" cx="88" cy="111" rx="13" ry="6"/>' +
     '<circle class="cream" cx="90" cy="101" r="8"/>' +
     '<circle class="ln" cx="90" cy="101" r="8"/>' +
     '<path class="cream" d="M102 98 C122 90 150 94 166 116 L102 116 Z"/>' +
     '<path class="la" d="M102 116 L102 98 C122 90 150 94 166 116"/>' +
     '<path class="la thin" d="M114 102 C126 98 140 100 152 108"/>' +
     '<path class="ln thin dash" d="M20 138 L184 138"/>',
  c1:'ベッドで休む人', a1:'やねの下のベッドで、ふとんをかけて休んでいる人',
  f2:'<path class="soft" d="M54 38 L164 38 L164 50 L70 50 C70 92 64 120 52 138 L38 138 C52 114 56 84 54 38 Z"/>' +
     '<path class="ln" d="M104 14 L104 34"/>' +
     '<path class="ln" d="M54 38 L164 38"/>' +
     '<path class="ln" d="M60 38 C60 86 56 114 38 138"/>' +
     '<path class="ln" d="M34 62 L46 72"/>' +
     '<path class="ln" d="M28 100 L48 88"/>' +
     '<path class="la thin dash" d="M90 96 L90 132 M90 118 L160 118 M156 118 L156 132"/>',
  c2:'やねとベッドが線に', a2:'やねが点と横の線とはらう線に、立てたベッドのあしが左の2つの点になったイメージ図' },

/* ---------- にょう ---------- */
shinnyou: { ac:'#B0508A', soft:'#F3D9E8',
  f1:'<path class="soft" d="M36 10 L36 98 Q36 138 80 138 L192 138 L192 104 L86 104 Q72 104 72 92 L72 10 Z"/>' +
     '<path class="ln" d="M36 10 L36 98 Q36 138 80 138 L192 138"/>' +
     '<path class="ln" d="M72 10 L72 92 Q72 104 86 104 L192 104"/>' +
     '<g class="inkfill"><ellipse cx="47" cy="28" rx="5" ry="8"/><ellipse cx="61" cy="52" rx="5" ry="8"/><ellipse cx="47" cy="78" rx="5" ry="8"/><ellipse cx="66" cy="110" rx="7" ry="6"/><ellipse cx="102" cy="127" rx="8" ry="5"/><ellipse cx="134" cy="115" rx="8" ry="5"/><ellipse cx="166" cy="127" rx="8" ry="5"/></g>' +
     '<path class="la thin" d="M110 30 L110 74 M110 34 L150 34 L160 44 L150 54 L110 54"/>' +
     '<path class="ln thin" d="M96 74 L100 65 M124 74 L121 65 M132 74 L134 66"/>',
  c1:'道と、歩く足あと', a1:'まがった道と、その上を歩いていく足あと。道しるべが立っている',
  f2:'<path class="soft" d="M34 100 Q56 138 100 138 L190 138 L190 118 L104 118 Q72 118 56 96 Z"/>' +
     '<ellipse class="soft" cx="62" cy="30" rx="12" ry="14"/>' +
     '<path class="ln" d="M54 22 C61 26 66 31 70 38"/>' +
     '<path class="ln" d="M44 62 L76 62 Q72 80 58 96"/>' +
     '<path class="ln" d="M36 102 Q56 130 100 130 L188 130"/>' +
     '<path class="la thin dash" d="M96 30 L112 44 M96 62 L116 62"/>',
  c2:'足は点、道は長い線に', a2:'足あとが点とおれた線に、道が下の長い線になったイメージ図' },

ennyou: { ac:'#B0508A', soft:'#F3D9E8',
  f1:'<path class="soft" d="M34 18 L98 18 L66 62 L98 62 L62 106 Q84 122 112 122 L190 122 L190 140 L106 140 Q58 140 36 112 L64 78 L35 78 L67 34 L34 34 Z"/>' +
     '<path class="ln" d="M34 18 L98 18 L66 62 L98 62 L62 106 Q84 122 112 122 L190 122"/>' +
     '<path class="ln" d="M34 34 L67 34 L35 78 L64 78 L36 112 Q58 140 106 140 L190 140"/>' +
     '<g class="inkfill"><ellipse cx="50" cy="26" rx="6" ry="4"/><ellipse cx="74" cy="26" rx="6" ry="4"/><ellipse cx="60" cy="70" rx="6" ry="4"/><ellipse cx="80" cy="70" rx="6" ry="4"/><ellipse cx="118" cy="131" rx="6" ry="4"/><ellipse cx="146" cy="131" rx="6" ry="4"/><ellipse cx="174" cy="131" rx="6" ry="4"/></g>' +
     '<path class="la thin" d="M124 60 L128 49 M131 60 L131 47 M138 60 L135 49"/>' +
     '<path class="la thin" d="M150 96 L154 85 M157 96 L157 83 M164 96 L161 85"/>' +
     '<path class="la thin dash" d="M112 34 L150 34 M112 78 L170 78"/>',
  c1:'長くのびる道', a1:'おれまがりながら、先へ長くのびていく道と、歩いていく足あと',
  f2:'<path class="soft" d="M34 100 Q58 140 106 140 L190 140 L190 122 L110 122 Q76 122 54 96 Z"/>' +
     '<path class="ln" d="M42 24 L94 24 L60 66 L92 66 L52 110"/>' +
     '<path class="ln" d="M38 96 Q62 132 108 132 L188 132"/>' +
     '<path class="la thin dash" d="M112 24 L140 24 M110 66 L150 66"/>',
  c2:'道がおれ線と長い線に', a2:'おれまがった道がじぐざぐの線に、先へのびる道が下の長い線になったイメージ図' },

/* ---------- かまえ ---------- */
kunigamae: { ac:'#2F8F8A', soft:'#D2ECEA',
  f1:'<rect class="soft" x="38" y="18" width="124" height="114" rx="5"/>' +
     '<rect class="ln" x="38" y="18" width="124" height="114" rx="5"/>' +
     '<rect class="cream" x="54" y="34" width="92" height="82" rx="2"/>' +
     '<rect class="ln" x="54" y="34" width="92" height="82" rx="2"/>' +
     '<path class="ln thin" d="M70 18 L70 34 M100 18 L100 34 M130 18 L130 34 M70 116 L70 132 M100 116 L100 132 M130 116 L130 132"/>' +
     '<path class="ln thin" d="M38 56 L54 56 M38 94 L54 94 M146 56 L162 56 M146 94 L162 94"/>' +
     '<path class="la" d="M80 78 L100 60 L120 78 M86 76 L86 98 L114 98 L114 76"/>' +
     '<path class="la thin" d="M64 104 L67 95 M70 104 L70 93 M130 104 L133 95 M136 104 L136 93"/>',
  c1:'ぐるりとかこむへい', a1:'家のまわりを四角くぐるりとかこんだ、へいを上から見たところ',
  f2:'<rect class="soft" x="48" y="26" width="104" height="100"/>' +
     '<path class="ln" d="M48 26 L48 126"/>' +
     '<path class="ln" d="M48 26 L152 26 L152 126"/>' +
     '<path class="ln" d="M48 126 L152 126"/>' +
     '<path class="la thin dash" d="M84 80 L100 66 L116 80 M88 80 L88 98 L112 98 L112 80"/>',
  c2:'へいが四角い線に', a2:'ぐるりとかこんだへいが、四角い形の3本の線になったイメージ図' },

mongamae: { ac:'#2F8F8A', soft:'#D2ECEA',
  f1:'<rect class="soft" x="30" y="14" width="12" height="126" rx="3"/>' +
     '<rect class="ln" x="30" y="14" width="12" height="126" rx="3"/>' +
     '<rect class="soft" x="158" y="14" width="12" height="126" rx="3"/>' +
     '<rect class="ln" x="158" y="14" width="12" height="126" rx="3"/>' +
     '<rect class="cream" x="42" y="24" width="48" height="56" rx="2"/>' +
     '<rect class="ln" x="42" y="24" width="48" height="56" rx="2"/>' +
     '<rect class="cream" x="110" y="24" width="48" height="56" rx="2"/>' +
     '<rect class="ln" x="110" y="24" width="48" height="56" rx="2"/>' +
     '<path class="la thin" d="M42 42 L90 42 M42 61 L90 61 M110 42 L158 42 M110 61 L158 61"/>' +
     '<circle class="inkfill" cx="84" cy="52" r="2.5"/>' +
     '<circle class="inkfill" cx="116" cy="52" r="2.5"/>' +
     '<path class="la thin dash" d="M100 92 L100 146"/>' +
     '<path class="ln thin dash" d="M14 140 L26 140 M174 140 L186 140"/>',
  c1:'2まいのとびら', a1:'2本のはしらに、左右にひらくとびらが2まいついた門',
  f2:'<path class="cream" d="M40 20 L84 20 L84 70 L40 70 Z M116 20 L160 20 L160 70 L116 70 Z"/>' +
     '<path class="ln" d="M40 20 L40 138"/>' +
     '<path class="ln" d="M40 20 L84 20 L84 70"/>' +
     '<path class="ln" d="M40 45 L84 45"/>' +
     '<path class="ln" d="M40 70 L84 70"/>' +
     '<path class="ln" d="M116 20 L116 70"/>' +
     '<path class="ln" d="M116 20 L160 20 L160 128 C160 138 152 136 144 130"/>' +
     '<path class="ln" d="M116 45 L160 45"/>' +
     '<path class="ln" d="M116 70 L160 70"/>',
  c2:'とびらとはしらが線に', a2:'2まいのとびらが左右の四角い形に、はしらが長いたての線になったイメージ図' },

gyougamae: { ac:'#2F8F8A', soft:'#D2ECEA',
  f1:'<path class="soft" d="M84 8 L116 8 L116 58 L186 58 L186 92 L116 92 L116 142 L84 142 L84 92 L14 92 L14 58 L84 58 Z"/>' +
     '<path class="ln" d="M84 8 L84 58 L14 58"/>' +
     '<path class="ln" d="M14 92 L84 92 L84 142"/>' +
     '<path class="ln" d="M116 8 L116 58 L186 58"/>' +
     '<path class="ln" d="M186 92 L116 92 L116 142"/>' +
     '<path class="la thin dash" d="M100 12 L100 50 M100 100 L100 138 M20 75 L76 75 M124 75 L180 75"/>' +
     '<g class="inkfill"><ellipse cx="36" cy="68" rx="7" ry="4"/><ellipse cx="58" cy="82" rx="7" ry="4"/><ellipse cx="106" cy="118" rx="4" ry="7"/><ellipse cx="94" cy="28" rx="4" ry="7"/><ellipse cx="150" cy="68" rx="7" ry="4"/></g>' +
     '<path class="la thin" d="M30 38 L46 24 L62 38 M35 36 L35 48 L57 48 L57 36"/>' +
     '<path class="la thin" d="M138 126 L154 112 L170 126 M143 124 L143 136 L165 136 L165 124"/>',
  c1:'道が交わる十字路', a1:'たての道と横の道が交わる十字路。道に足あとがあり、かどに家がある',
  f2:'<path class="soft" d="M90 8 L110 8 L110 62 L186 62 L186 84 L110 84 L110 142 L90 142 L90 84 L14 84 L14 62 L90 62 Z"/>' +
     '<path class="ln" d="M84 18 C74 34 60 46 40 54"/>' +
     '<path class="ln" d="M88 50 C76 70 60 84 36 96"/>' +
     '<path class="ln" d="M66 78 L66 138"/>' +
     '<path class="ln" d="M118 34 L162 34"/>' +
     '<path class="ln" d="M110 66 L170 66"/>' +
     '<path class="ln" d="M142 66 L142 126 C142 136 134 134 124 128"/>',
  c2:'十字路が左右の線に', a2:'十字路の左半分が左の3本の線に、右半分が右の3本の線になったイメージ図' }

};
