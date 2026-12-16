// ぶきの 絵。ぜんぶ 自分で 描く（SVG）。画像ファイルは 置かない。
//
// ★265本の ぶきに 1枚ずつ 手で 描くのは むり なので、**名前の さいごの ことば**
//   （ふで・かぎ・すず・はしら …）で 形を きめ、学年と 教科で 色を かえる。
//   「あいうえおのかぎ」と「ほしぞらのかぎ」は 同じ かぎの 形で 色が ちがう。
// ★有名な ゲームの 武器に 似せない。学用品・道具・楽器の 形を もとに した、
//   丸みの ある オリジナルの 形。
// ★どれも 100×100 の 箱の 中。線は 1色（墨色）、ぬりは 2色まで。
import { unitMeta } from "./data.js";

const INK = "#2B2A28";
const WOOD = "#C98B4A";
const WOOD_D = "#9A6430";
const METAL = "#D5D9DF";
const METAL_D = "#9AA3AE";

// 学年ごとの さし色（さんすう＝青〜緑系、こくご＝赤〜むらさき系）
const MATH = ["#4C9A6A", "#3C8DBC", "#2F6FB3", "#1F8A8A", "#5A6FD1", "#2E5E9E"];
const JP = ["#E0674F", "#D9533F", "#C94C7A", "#B84A9A", "#A2449A", "#8E3F8E"];

function palette(weapon) {
  const u = weapon?.unit ? unitMeta(weapon.unit) : null;
  const grade = Math.min(6, Math.max(1, u?.grade || 1));
  const jp = u?.subject === "japanese";
  const a = (jp ? JP : MATH)[grade - 1];
  return { a, b: jp ? "#FFE3DA" : "#DCEFFF", ink: INK };
}

/** 名前に ふくまれる ことば → 形。長い ことばから 先に 当てる。2文字 以下は 名前の さいごだけ 見る。 */
const SHAPES = [
  ["ことばづえ", "tsue"], ["たからづえ", "tsue"], ["つえ", "tsue"],
  ["そろばんだま", "tama"], ["おおだま", "tama"],
  ["すなどけい", "sunadokei"], ["とけい", "tokei"], ["こよみ", "koyomi"],
  ["かぜぐるま", "kazaguruma"], ["かなづち", "tsuchi"], ["ハンマー", "tsuchi"], ["つち", "tsuchi"],
  ["さしがね", "sashigane"], ["さしぼう", "sashi"], ["じょうぎ", "sashi"], ["さし", "sashi"],
  ["てんびん", "tenbin"], ["はかり", "hakari"],
  ["ランタン", "lantern"], ["ともしび", "lantern"],
  ["まきもの", "makimono"], ["コンパス", "compass"], ["ブレード", "ken"], ["けん", "ken"],
  ["レンズ", "lens"], ["ルーペ", "lens"], ["かがみ", "kagami"],
  ["はしら", "hashira"], ["はしご", "hashigo"], ["はさみ", "hasami"], ["はし", "hashi"],
  ["くさり", "kusari"], ["くみき", "hako"], ["はこ", "hako"], ["ます", "masu"],
  ["リボン", "ribbon"], ["おび", "ribbon"], ["ふりこ", "furiko"], ["おもり", "omori"],
  ["たいこ", "taiko"], ["ふえ", "fue"], ["すず", "suzu"], ["りん", "rin"],
  ["ふだ", "fuda"], ["しおり", "shiori"], ["タイル", "ita"], ["いた", "ita"],
  ["ふで", "fude"], ["かぎ", "kagi"], ["かご", "kago"], ["こま", "koma"],
  ["やり", "yari"], ["ゆみ", "yumi"], ["や", "ya"], ["いと", "ito"], ["なわ", "nawa"],
  ["つばさ", "tsubasa"], ["ほし", "hoshi"], ["たて", "tate"], ["おうぎ", "ougi"],
  ["わく", "waku"], ["かた", "waku"], ["ふるい", "furui"], ["さじ", "saji"],
  ["こて", "kote"], ["びん", "bin"], ["たがね", "tagane"], ["はり", "hari"],
  ["さお", "bou"], ["ぼう", "bou"], ["かんな", "kanna"], ["おの", "ono"],
];

export function shapeOf(name = "") {
  for (const [word, key] of SHAPES) {
    if (word.length <= 2 ? name.endsWith(word) : name.includes(word)) return key;
  }
  return "dougu";
}

const S = `stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
const handle = (x1, y1, x2, y2) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${WOOD_D}" stroke-width="12" stroke-linecap="round"/>` +
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/>`;

const DRAW = {
  bou: () => handle(22, 80, 78, 20) + `<circle cx="78" cy="20" r="6" fill="${WOOD_D}"/>`,
  tsue: (c) => handle(50, 92, 50, 34) + `<circle cx="50" cy="26" r="14" fill="${c.a}" ${S}/><circle cx="50" cy="26" r="5" fill="${c.b}"/>`,
  fude: (c) => handle(50, 92, 50, 42) + `<path d="M38 42 L62 42 L56 14 Q50 6 44 14 Z" fill="${c.a}" ${S}/><circle cx="50" cy="12" r="3" fill="${c.ink}"/>`,
  kagi: (c) => `<circle cx="34" cy="34" r="18" fill="${c.b}" ${S}/><circle cx="34" cy="34" r="7" fill="${c.a}"/>` +
    `<path d="M46 46 L82 82 M70 70 L78 62 M60 60 L68 52" fill="none" ${S} stroke="${c.a}" stroke-width="8"/><path d="M46 46 L82 82 M70 70 L78 62 M60 60 L68 52" fill="none" ${S}/>`,
  suzu: (c) => `<circle cx="50" cy="56" r="26" fill="${c.a}" ${S}/><path d="M28 56 Q50 64 72 56" fill="none" ${S}/><circle cx="50" cy="74" r="5" fill="${c.ink}"/>` +
    `<path d="M50 30 L50 14 M40 18 Q50 10 60 18" fill="none" ${S}/>`,
  hashi: (c) => handle(26, 86, 62, 14) + handle(40, 90, 76, 18) + `<rect x="68" y="8" width="14" height="14" rx="4" fill="${c.a}" ${S}/>`,
  fuda: (c) => `<rect x="30" y="14" width="40" height="70" rx="6" fill="${c.b}" ${S}/><path d="M38 34 H62 M38 48 H62 M38 62 H54" fill="none" ${S} stroke="${c.a}"/><circle cx="50" cy="22" r="4" fill="${c.a}"/>`,
  kago: (c) => `<path d="M22 44 L32 86 H68 L78 44 Z" fill="${c.a}" ${S}/><path d="M30 58 H70 M34 72 H66" fill="none" ${S} stroke="${c.b}"/><path d="M34 44 Q50 10 66 44" fill="none" ${S}/>`,
  ya: (c) => `<path d="M18 82 L74 26" fill="none" ${S} stroke-width="5"/><path d="M74 26 L84 16 L72 18 L82 28 Z" fill="${c.a}" ${S}/><path d="M18 82 L30 80 M18 82 L20 70" fill="none" ${S} stroke="${c.a}"/>`,
  ito: (c) => `<rect x="32" y="26" width="36" height="48" rx="8" fill="${WOOD}" ${S}/><path d="M32 34 H68 M32 42 H68 M32 50 H68 M32 58 H68 M32 66 H68" fill="none" ${S} stroke="${c.a}"/><path d="M68 70 Q90 76 84 90" fill="none" ${S} stroke="${c.a}"/>`,
  lens: (c) => `<circle cx="42" cy="42" r="24" fill="${c.b}" ${S}/><circle cx="42" cy="42" r="16" fill="none" stroke="${c.a}" stroke-width="3"/><path d="M60 60 L84 84" ${S} stroke-width="10"/><path d="M60 60 L84 84" ${S} stroke="${WOOD}" stroke-width="5"/>`,
  makimono: (c) => `<rect x="22" y="26" width="56" height="48" fill="${c.b}" ${S}/><rect x="14" y="22" width="12" height="56" rx="5" fill="${c.a}" ${S}/><rect x="74" y="22" width="12" height="56" rx="5" fill="${c.a}" ${S}/><path d="M36 42 H64 M36 56 H58" fill="none" ${S}/>`,
  hashira: (c) => `<rect x="36" y="22" width="28" height="58" fill="${c.b}" ${S}/><rect x="28" y="14" width="44" height="10" rx="3" fill="${c.a}" ${S}/><rect x="28" y="78" width="44" height="10" rx="3" fill="${c.a}" ${S}/><path d="M44 30 V72 M56 30 V72" fill="none" stroke="${c.a}" stroke-width="3"/>`,
  kagami: (c) => `<ellipse cx="50" cy="40" rx="24" ry="28" fill="${c.b}" ${S}/><path d="M38 30 Q46 22 54 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + handle(50, 70, 50, 92) + `<ellipse cx="50" cy="40" rx="24" ry="28" fill="none" stroke="${c.a}" stroke-width="3"/>`,
  kusari: (c) => [0, 1, 2, 3].map((i) => `<ellipse cx="${26 + i * 16}" cy="${30 + i * 14}" rx="12" ry="8" transform="rotate(-40 ${26 + i * 16} ${30 + i * 14})" fill="${i % 2 ? c.a : c.b}" ${S}/>`).join(""),
  ken: (c) => `<path d="M50 8 L62 30 L56 72 H44 L38 30 Z" fill="${METAL}" ${S}/><path d="M50 14 V68" stroke="${METAL_D}" stroke-width="3"/><rect x="30" y="70" width="40" height="8" rx="4" fill="${c.a}" ${S}/>` + handle(50, 80, 50, 92),
  hakari: (c) => `<path d="M30 30 Q50 24 70 30 L74 72 Q50 80 26 72 Z" fill="${c.b}" ${S}/><circle cx="50" cy="50" r="14" fill="#fff" ${S}/><path d="M50 50 L58 42" fill="none" ${S} stroke="${c.a}"/><rect x="36" y="76" width="28" height="10" rx="3" fill="${c.a}" ${S}/>`,
  tenbin: (c) => `<path d="M50 18 V80 M22 30 H78 M36 84 H64" fill="none" ${S}/><path d="M12 56 Q22 68 32 56 M68 56 Q78 68 88 56" fill="${c.a}" ${S}/><path d="M22 30 L12 56 M22 30 L32 56 M78 30 L68 56 M78 30 L88 56" fill="none" stroke="${c.a}" stroke-width="3"/>`,
  koma: (c) => `<path d="M24 40 Q50 24 76 40 L50 84 Z" fill="${c.a}" ${S}/><ellipse cx="50" cy="40" rx="26" ry="10" fill="${c.b}" ${S}/><path d="M50 30 V14" fill="none" ${S}/>`,
  taiko: (c) => `<ellipse cx="50" cy="34" rx="30" ry="12" fill="${c.b}" ${S}/><path d="M20 34 V66 Q50 84 80 66 V34" fill="${c.a}" ${S}/><path d="M20 66 Q50 54 80 66" fill="none" ${S}/>` + handle(70, 10, 86, 28),
  ribbon: (c) => `<path d="M50 50 L18 30 L24 70 Z M50 50 L82 30 L76 70 Z" fill="${c.a}" ${S}/><circle cx="50" cy="50" r="9" fill="${c.b}" ${S}/>`,
  yari: (c) => handle(20, 86, 68, 38) + `<path d="M68 38 L86 12 L74 32 Z M68 38 L86 12 L82 30 Z" fill="${METAL}" ${S}/><circle cx="66" cy="40" r="5" fill="${c.a}" ${S}/>`,
  sashi: (c) => `<rect x="14" y="40" width="72" height="20" rx="4" fill="${c.b}" ${S}/><path d="M24 40 V50 M34 40 V46 M44 40 V50 M54 40 V46 M64 40 V50 M74 40 V46" fill="none" ${S} stroke="${c.a}" stroke-width="3"/>`,
  sashigane: (c) => `<path d="M20 20 H80 V36 H36 V84 H20 Z" fill="${c.b}" ${S}/><path d="M44 20 V28 M56 20 V28 M68 20 V28 M28 48 H36 M28 60 H36 M28 72 H36" fill="none" stroke="${c.a}" stroke-width="3"/>`,
  rin: (c) => `<path d="M26 44 Q50 36 74 44 V64 Q50 80 26 64 Z" fill="${c.a}" ${S}/><ellipse cx="50" cy="44" rx="24" ry="8" fill="${c.b}" ${S}/><rect x="22" y="80" width="56" height="8" rx="3" fill="${WOOD}" ${S}/>` + handle(74, 14, 86, 30),
  tsubasa: (c) => `<path d="M50 70 Q26 70 14 40 Q30 46 36 36 Q40 46 50 48 Q60 46 64 36 Q70 46 86 40 Q74 70 50 70 Z" fill="${c.b}" ${S}/><path d="M50 48 V70" fill="none" ${S} stroke="${c.a}"/>`,
  furiko: (c) => `<path d="M30 14 H70 M50 14 V56" fill="none" ${S}/><circle cx="50" cy="68" r="14" fill="${c.a}" ${S}/>`,
  omori: (c) => `<path d="M34 86 L40 44 H60 L66 86 Z" fill="${c.a}" ${S}/><path d="M44 44 V32 Q50 24 56 32 V44" fill="none" ${S}/><text x="50" y="76" font-size="18" text-anchor="middle" fill="${c.b}" font-weight="700">1</text>`,
  sunadokei: (c) => `<path d="M30 16 H70 L52 50 L70 84 H30 L48 50 Z" fill="${c.b}" ${S}/><path d="M38 76 H62 L50 60 Z" fill="${c.a}"/><rect x="26" y="10" width="48" height="8" rx="3" fill="${WOOD}" ${S}/><rect x="26" y="82" width="48" height="8" rx="3" fill="${WOOD}" ${S}/>`,
  tsuchi: (c) => handle(50, 92, 50, 40) + `<rect x="22" y="18" width="56" height="26" rx="6" fill="${c.a}" ${S}/><rect x="30" y="24" width="12" height="14" rx="3" fill="${c.b}"/>`,
  nawa: (c) => `<path d="M22 70 Q20 30 50 30 Q80 30 78 70" fill="none" ${S} stroke="${c.a}" stroke-width="12"/><path d="M22 70 Q20 30 50 30 Q80 30 78 70" fill="none" ${S} stroke-dasharray="6 6"/><circle cx="22" cy="74" r="7" fill="${c.b}" ${S}/><circle cx="78" cy="74" r="7" fill="${c.b}" ${S}/>`,
  compass: (c) => `<path d="M50 20 L30 84 M50 20 L70 84" fill="none" ${S} stroke="${c.a}" stroke-width="7"/><path d="M50 20 L30 84 M50 20 L70 84" fill="none" ${S}/><circle cx="50" cy="18" r="8" fill="${c.b}" ${S}/><path d="M40 56 H60" fill="none" ${S}/>`,
  shiori: (c) => `<path d="M32 12 H68 V88 L50 72 L32 88 Z" fill="${c.a}" ${S}/><path d="M42 30 H58 M42 42 H58" fill="none" ${S} stroke="${c.b}"/>`,
  saji: (c) => `<ellipse cx="34" cy="34" rx="18" ry="22" fill="${c.b}" ${S}/>` + handle(44, 52, 82, 88),
  hasami: (c) => `<circle cx="30" cy="74" r="12" fill="${c.a}" ${S}/><circle cx="70" cy="74" r="12" fill="${c.a}" ${S}/><path d="M38 64 L72 14 M62 64 L28 14" fill="none" ${S} stroke="${METAL}" stroke-width="9"/><path d="M38 64 L72 14 M62 64 L28 14" fill="none" ${S}/>`,
  lantern: (c) => `<path d="M34 30 H66 L72 76 H28 Z" fill="${c.a}" ${S}/><rect x="40" y="40" width="20" height="26" rx="4" fill="#FFE27A" ${S}/><path d="M38 22 Q50 10 62 22 V30 H38 Z" fill="${c.b}" ${S}/><rect x="30" y="76" width="40" height="8" rx="3" fill="${c.b}" ${S}/>`,
  hoshi: (c) => `<path d="M50 12 L60 38 L88 40 L66 58 L74 86 L50 70 L26 86 L34 58 L12 40 L40 38 Z" fill="${c.a}" ${S}/><circle cx="50" cy="52" r="6" fill="${c.b}"/>`,
  tate: (c) => `<path d="M50 12 L84 24 V52 Q84 78 50 90 Q16 78 16 52 V24 Z" fill="${c.a}" ${S}/><path d="M50 26 L68 32 V52 Q68 66 50 74 Q32 66 32 52 V32 Z" fill="${c.b}" ${S}/>`,
  ita: (c) => `<rect x="18" y="26" width="64" height="48" rx="5" fill="${c.b}" ${S}/><path d="M18 50 H82 M50 26 V74" fill="none" ${S} stroke="${c.a}"/>`,
  ougi: (c) => `<path d="M50 84 L14 40 Q50 14 86 40 Z" fill="${c.a}" ${S}/><path d="M50 84 L26 44 M50 84 L50 30 M50 84 L74 44" fill="none" ${S} stroke="${c.b}" stroke-width="3"/><circle cx="50" cy="84" r="5" fill="${c.ink}"/>`,
  waku: (c) => `<rect x="20" y="20" width="60" height="60" rx="6" fill="none" ${S} stroke="${c.a}" stroke-width="12"/><rect x="20" y="20" width="60" height="60" rx="6" fill="none" ${S}/><rect x="32" y="32" width="36" height="36" fill="${c.b}" ${S}/>`,
  fue: (c) => `<rect x="12" y="42" width="76" height="16" rx="8" fill="${c.a}" ${S}/><circle cx="34" cy="50" r="3" fill="${c.b}"/><circle cx="48" cy="50" r="3" fill="${c.b}"/><circle cx="62" cy="50" r="3" fill="${c.b}"/><rect x="76" y="46" width="12" height="8" rx="4" fill="${c.b}"/>`,
  furui: (c) => `<ellipse cx="50" cy="50" rx="34" ry="16" fill="${c.b}" ${S}/><path d="M22 42 H78 M26 50 H74 M30 58 H70 M38 36 V64 M50 34 V66 M62 36 V64" fill="none" stroke="${c.a}" stroke-width="3"/><ellipse cx="50" cy="50" rx="34" ry="16" fill="none" ${S} stroke="${WOOD}" stroke-width="7"/><ellipse cx="50" cy="50" rx="34" ry="16" fill="none" ${S}/>`,
  kote: (c) => `<path d="M18 48 L50 28 L82 48 L50 68 Z" fill="${METAL}" ${S}/>` + handle(50, 44, 50, 80) + `<rect x="42" y="78" width="16" height="12" rx="4" fill="${c.a}" ${S}/>`,
  bin: (c) => `<path d="M40 14 H60 V30 Q74 38 74 54 V84 Q74 90 68 90 H32 Q26 90 26 84 V54 Q26 38 40 30 Z" fill="${c.b}" ${S}/><path d="M34 56 H66 V82 H34 Z" fill="${c.a}"/><rect x="36" y="8" width="28" height="8" rx="3" fill="${WOOD}" ${S}/>`,
  tagane: (c) => `<rect x="42" y="12" width="16" height="48" rx="3" fill="${METAL}" ${S}/><path d="M42 60 H58 L50 86 Z" fill="${METAL_D}" ${S}/><rect x="36" y="8" width="28" height="10" rx="3" fill="${c.a}" ${S}/>`,
  tama: (c) => `<rect x="46" y="10" width="8" height="80" fill="${WOOD}" ${S}/><ellipse cx="50" cy="34" rx="22" ry="12" fill="${c.a}" ${S}/><ellipse cx="50" cy="60" rx="22" ry="12" fill="${c.b}" ${S}/>`,
  hari: (c) => `<path d="M24 76 L76 24" fill="none" ${S} stroke="${METAL}" stroke-width="7"/><path d="M24 76 L76 24" fill="none" ${S}/><ellipse cx="30" cy="70" rx="7" ry="4" transform="rotate(-45 30 70)" fill="${c.b}" ${S}/><path d="M22 84 Q10 70 30 90" fill="none" ${S} stroke="${c.a}"/>`,
  hako: (c) => `<path d="M20 36 L50 22 L80 36 V70 L50 84 L20 70 Z" fill="${c.b}" ${S}/><path d="M20 36 L50 50 L80 36 M50 50 V84" fill="none" ${S}/><path d="M50 50 L80 36 V70 L50 84 Z" fill="${c.a}" opacity=".55"/>`,
  masu: (c) => `<path d="M22 30 H78 L72 82 H28 Z" fill="${c.b}" ${S}/><path d="M22 30 L28 24 H84 L78 30 M84 24 L78 82" fill="none" ${S}/><path d="M34 50 H66" fill="none" ${S} stroke="${c.a}"/>`,
  kazaguruma: (c) => handle(50, 92, 50, 52) + `<path d="M50 50 L50 14 L72 26 Z M50 50 L86 50 L74 72 Z M50 50 L50 86 L28 74 Z M50 50 L14 50 L26 28 Z" fill="${c.a}" ${S}/><circle cx="50" cy="50" r="6" fill="${c.b}" ${S}/>`,
  hashigo: () => `<path d="M30 10 V90 M70 10 V90" fill="none" ${S} stroke="${WOOD}" stroke-width="9"/><path d="M30 10 V90 M70 10 V90 M30 26 H70 M30 44 H70 M30 62 H70 M30 80 H70" fill="none" ${S}/>`,
  koyomi: (c) => `<rect x="20" y="22" width="60" height="62" rx="6" fill="${c.b}" ${S}/><rect x="20" y="22" width="60" height="16" rx="6" fill="${c.a}" ${S}/><path d="M34 14 V30 M66 14 V30" fill="none" ${S}/><path d="M32 52 H44 M50 52 H62 M32 66 H44 M50 66 H62" fill="none" ${S} stroke="${c.a}"/>`,
  tokei: (c) => `<circle cx="50" cy="52" r="32" fill="${c.b}" ${S}/><path d="M50 52 V30 M50 52 L66 60" fill="none" ${S}/><circle cx="50" cy="52" r="3" fill="${c.a}"/><rect x="40" y="10" width="20" height="10" rx="3" fill="${c.a}" ${S}/>`,
  kanna: (c) => `<rect x="14" y="44" width="72" height="26" rx="4" fill="${WOOD}" ${S}/><rect x="40" y="30" width="20" height="26" rx="2" fill="${METAL}" ${S}/><path d="M14 70 H86" fill="none" ${S} stroke="${c.a}"/>`,
  yumi: (c) => `<path d="M30 12 Q84 50 30 88" fill="none" ${S} stroke="${WOOD}" stroke-width="8"/><path d="M30 12 Q84 50 30 88" fill="none" ${S}/><path d="M30 12 L30 88" fill="none" stroke="${c.a}" stroke-width="3"/><path d="M30 50 H72 M72 50 L62 42 M72 50 L62 58" fill="none" ${S}/>`,
  ono: (c) => handle(30, 90, 62, 36) + `<path d="M62 36 Q84 20 86 48 Q78 62 56 56 Z" fill="${METAL}" ${S}/><path d="M60 42 Q74 38 78 50" fill="none" stroke="${c.a}" stroke-width="4" stroke-linecap="round"/>`,
  dougu: (c) => `<path d="M30 30 Q50 18 70 30 L76 84 H24 Z" fill="${c.a}" ${S}/><path d="M34 44 Q50 52 66 44" fill="none" ${S} stroke="${c.b}"/><circle cx="50" cy="66" r="6" fill="${c.b}" ${S}/>`,
};

/**
 * ぶき 1本の 絵（SVG 文字列）。
 * @param {{id:string,name:string,unit:string|null}} weapon
 */
export function weaponArt(weapon, size = 100) {
  const key = weapon?.id === "kinobo" ? "bou" : shapeOf(weapon?.name || "");
  const draw = DRAW[key] || DRAW.dougu;
  const c = palette(weapon);
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" focusable="false">${draw(c)}</svg>`;
}

/** 検査用：形の 名前を 全部 返す */
export const WEAPON_SHAPE_KEYS = Object.keys(DRAW);
