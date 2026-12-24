// 児童向けツールごとの「さいしょの画面」の 中身（色・題字・絵）。
// 絵は ぜんぶ ここで かいた オリジナルの SVG。既存の キャラクターや 写真は 使わない。外部の 画像・フォントも 読まない。

const INK = "#1b2a5c";
const S = (w = 4, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const n1 = (v) => Math.round(v * 10) / 10;

/** にこにこ顔（目・口・ほっぺ） */
function face(cx, cy, k = 1, o = {}) {
  const eye = o.eye || INK;
  const cheek = o.cheek || "#ff8fab";
  return (
    `<circle cx="${n1(cx - 9 * k)}" cy="${n1(cy)}" r="${n1(3.4 * k)}" fill="${eye}"/>` +
    `<circle cx="${n1(cx + 9 * k)}" cy="${n1(cy)}" r="${n1(3.4 * k)}" fill="${eye}"/>` +
    `<path d="M${n1(cx - 6 * k)} ${n1(cy + 7 * k)}Q${n1(cx)} ${n1(cy + 13 * k)} ${n1(cx + 6 * k)} ${n1(cy + 7 * k)}" fill="none" stroke="${eye}" stroke-width="${n1(2.6 * k)}" stroke-linecap="round"/>` +
    `<circle cx="${n1(cx - 16 * k)}" cy="${n1(cy + 7 * k)}" r="${n1(4 * k)}" fill="${cheek}" opacity="0.7"/>` +
    `<circle cx="${n1(cx + 16 * k)}" cy="${n1(cy + 7 * k)}" r="${n1(4 * k)}" fill="${cheek}" opacity="0.7"/>`
  );
}
const txt = (x, y, size, s, fill = INK) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" text-anchor="middle" fill="${fill}">${s}</text>`;
const art = (w, h, b) => ({ vb: [w, h], b });

/* ---------- 筆算マスター：ノート・えんぴつ・けしゴム・はなまる ---------- */
const hissanNote = art(
  240,
  230,
  `<g transform="rotate(-5 120 115)"><rect x="22" y="16" width="196" height="200" rx="14" fill="#fff" ${S()}/>` +
    `<path d="M66 20V212M110 20V212M154 20V212M198 20V212M26 60H214M26 104H214M26 192H214" fill="none" stroke="#cfe3ff" stroke-width="2"/>` +
    `<path d="M40 148H206" fill="none" ${S(5)}/>` +
    txt(132, 52, 22, "1", "#ff3b5c") +
    txt(132, 96, 42, "4") + txt(176, 96, 42, "7") +
    txt(88, 140, 42, "+") + txt(132, 140, 42, "3") + txt(176, 140, 42, "8") +
    txt(132, 186, 42, "8", "#ff3b5c") + txt(176, 186, 42, "5", "#ff3b5c") +
    `</g>`
);
const pencil = art(
  100,
  170,
  `<rect x="30" y="10" width="40" height="22" rx="8" fill="#ff8fab" ${S()}/><rect x="30" y="28" width="40" height="10" fill="#c9d3e6" ${S()}/>` +
    `<rect x="30" y="38" width="40" height="88" fill="#ffd23b" ${S()}/><path d="M30 126H70L50 162Z" fill="#f6d7ad" ${S()}/><path d="M44 151H56L50 162Z" fill="${INK}"/>` +
    face(50, 80)
);
const eraser = art(
  120,
  100,
  `<rect x="10" y="26" width="100" height="64" rx="14" fill="#fff" ${S()}/>` +
    `<path d="M24 26H58V90H24A14 14 0 0 1 10 76V40A14 14 0 0 1 24 26Z" fill="#4d9bff" ${S()}/><path d="M34 30V86" fill="none" stroke="#fff" stroke-width="5"/>` +
    face(84, 56, 0.8)
);
const hanamaru = (() => {
  let b = "";
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    b += `<circle cx="${n1(60 + 40 * Math.cos(a))}" cy="${n1(60 + 40 * Math.sin(a))}" r="15" fill="#fff" stroke="#ff3b5c" stroke-width="5"/>`;
  }
  b += `<circle cx="60" cy="60" r="38" fill="#fff" stroke="#ff3b5c" stroke-width="5"/>`;
  b += `<path d="M60 60a5 5 0 1 1 5 5a11 11 0 1 1 -11 -11a17 17 0 1 1 17 17a23 23 0 1 1 -23 -23" fill="none" stroke="#ff3b5c" stroke-width="5" stroke-linecap="round"/>`;
  return art(120, 120, b);
})();

/* ---------- さわってわかる算数：ゆび・図形 ---------- */
const hand = art(
  200,
  230,
  `<circle cx="101" cy="36" r="32" fill="none" stroke="#fff" stroke-width="5" opacity="0.55"/><circle cx="101" cy="36" r="19" fill="none" stroke="#fff" stroke-width="5" opacity="0.9"/>` +
    `<rect x="118" y="96" width="26" height="60" rx="13" fill="#ffd9b0" ${S()}/><rect x="140" y="106" width="24" height="54" rx="12" fill="#ffd9b0" ${S()}/>` +
    `<rect x="40" y="118" width="30" height="62" rx="15" transform="rotate(-24 55 150)" fill="#ffd9b0" ${S()}/>` +
    `<rect x="62" y="112" width="100" height="92" rx="28" fill="#ffd9b0" ${S()}/>` +
    `<rect x="84" y="30" width="34" height="112" rx="17" fill="#ffd9b0" ${S()}/><rect x="88" y="112" width="26" height="34" fill="#ffd9b0"/>` +
    `<rect x="66" y="196" width="92" height="30" rx="8" fill="#fff" ${S()}/>`
);
const sankaku = art(120, 110, `<path d="M60 10L112 100H8Z" fill="#ffa53b" ${S()}/>` + face(60, 72));
const maru = art(110, 110, `<circle cx="55" cy="55" r="46" fill="#ff7fa8" ${S()}/>` + face(55, 56, 1, { cheek: "#fff" }));
const heikou = art(140, 100, `<path d="M40 14H132L100 90H8Z" fill="#7ddc6f" ${S()}/>` + face(70, 50));

/* ---------- ことわざ・四字熟語ランド：かんらん車・だるま・ねこと小判・ふうせん ---------- */
const wheel = (() => {
  const col = ["#ff5a7a", "#ffd23b", "#4dc4ff", "#7ddc6f"];
  let b = `<path d="M110 110L58 234M110 110L162 234M44 234H176" fill="none" ${S(6)}/>`;
  b += `<circle cx="110" cy="110" r="84" fill="none" stroke="#fff" stroke-width="10"/><circle cx="110" cy="110" r="84" fill="none" ${S(4)}/>`;
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + 0.2;
    b += `<path d="M110 110L${n1(110 + 84 * Math.cos(a))} ${n1(110 + 84 * Math.sin(a))}" fill="none" ${S(3)}/>`;
  }
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + 0.2;
    b += `<rect x="${n1(110 + 84 * Math.cos(a) - 14)}" y="${n1(110 + 84 * Math.sin(a) - 6)}" width="28" height="24" rx="7" fill="${col[i % 4]}" ${S(3)}/>`;
  }
  b += `<circle cx="110" cy="110" r="16" fill="#ffd23b" ${S()}/>`;
  return art(220, 240, b);
})();
const daruma = art(
  110,
  120,
  `<ellipse cx="55" cy="66" rx="46" ry="48" fill="#e83a3a" ${S()}/><ellipse cx="55" cy="52" rx="30" ry="24" fill="#ffe9c9" ${S(3)}/>` +
    `<path d="M33 42Q41 35 49 42M61 42Q69 35 77 42" fill="none" ${S(3)}/>` +
    face(55, 54, 0.9) +
    txt(55, 102, 22, "福", "#ffd23b")
);
const neko = art(
  120,
  124,
  `<path d="M22 44L24 8L52 28ZM98 44L96 8L68 28Z" fill="#ffb347" ${S()}/><circle cx="60" cy="54" r="40" fill="#ffb347" ${S()}/>` +
    face(60, 52) +
    `<path d="M14 56H30M90 56H106M16 66L30 62M104 66L90 62" fill="none" ${S(2.4)}/>` +
    `<ellipse cx="60" cy="102" rx="32" ry="17" fill="#ffd23b" ${S()}/><path d="M44 98H76M44 106H76" fill="none" stroke="#b8860b" stroke-width="3" stroke-linecap="round"/>`
);
const fuusen = art(
  90,
  140,
  `<path d="M45 98Q38 118 48 136" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="45" cy="50" rx="36" ry="44" fill="#4dc4ff" ${S()}/><path d="M39 93H51L45 101Z" fill="#4dc4ff" ${S(3)}/>` +
    face(45, 50)
);

/* ---------- 部首マスター：部首の ふだ・ふで・すみ ---------- */
const bushuFuda = art(
  220,
  232,
  `<rect x="16" y="12" width="86" height="86" rx="16" fill="#4dc4ff" ${S()}/>` + txt(59, 78, 62, "氵", "#fff") +
    `<rect x="118" y="12" width="86" height="86" rx="16" fill="#fff" ${S()}/>` + txt(161, 78, 62, "毎") +
    `<path d="M110 104V124M97 114L110 128L123 114" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<rect x="44" y="134" width="132" height="94" rx="18" fill="#ffd23b" ${S()}/>` + txt(110, 208, 76, "海")
);
const fude = art(
  90,
  180,
  `<rect x="29" y="8" width="32" height="96" rx="8" fill="#c8793a" ${S()}/><rect x="26" y="98" width="38" height="16" rx="4" fill="#ffd23b" ${S()}/>` +
    `<path d="M28 114Q21 150 45 174Q69 150 62 114Z" fill="#2b2b3a" ${S()}/>` +
    face(45, 54, 0.72, { eye: "#fff", cheek: "#ffd0a8" })
);
const sumi = art(
  100,
  120,
  `<path d="M50 8Q88 60 88 80A38 38 0 0 1 12 80Q12 60 50 8Z" fill="#2b2b3a" ${S()}/>` +
    `<path d="M32 62Q36 46 46 36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>` +
    face(50, 80, 1, { eye: "#fff" })
);
const kamiKi = art(
  110,
  120,
  `<g transform="rotate(6 55 60)"><rect x="14" y="12" width="82" height="98" rx="6" fill="#fff" ${S()}/>` + txt(55, 84, 62, "木") + `</g>`
);

/* ---------- 百人一首：かるた・もみじ・月・せんす ---------- */
const karuta = (() => {
  const card = (a, ch) =>
    `<g transform="rotate(${a} 115 222)"><rect x="70" y="50" width="90" height="132" rx="8" fill="#fffaf0" ${S()}/>` +
    `<rect x="79" y="59" width="72" height="114" rx="4" fill="none" stroke="#2e9a63" stroke-width="4"/>` +
    txt(115, 137, 58, ch) + `</g>`;
  return art(230, 220, card(-24, "あ") + card(24, "の") + card(0, "き"));
})();
const momiji = art(
  110,
  116,
  `<path d="M55 94V112" fill="none" stroke="#8a4b1c" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M55 6L63 30L84 20L78 46L104 50L84 66L92 90L66 82L55 98L44 82L18 90L26 66L6 50L32 46L26 20L47 30Z" fill="#ff6a3d" ${S()}/>` +
    face(55, 56, 0.9, { cheek: "#ffd23b" })
);
const tsuki = art(
  110,
  110,
  `<circle cx="55" cy="55" r="44" fill="#ffe27a" ${S()}/><circle cx="34" cy="34" r="6" fill="#f5cf52"/><circle cx="78" cy="80" r="8" fill="#f5cf52"/>` + face(55, 56)
);
const sensu = art(
  150,
  104,
  `<path d="M75 96L8 45A84 84 0 0 1 142 45Z" fill="#fff" ${S()}/><circle cx="75" cy="44" r="15" fill="#e83a3a"/>` +
    `<path d="M75 96L33 23M75 96L75 12M75 96L117 23" fill="none" stroke="${INK}" stroke-width="2" opacity="0.45"/><circle cx="75" cy="92" r="6" fill="#ffd23b" ${S(3)}/>`
);

/* ---------- 都道府県：たからの地図・たからばこ・コンパス・ピン ---------- */
const chizu = art(
  240,
  210,
  `<g transform="rotate(-6 120 105)"><rect x="30" y="24" width="180" height="160" fill="#f6e2b3" ${S()}/>` +
    `<rect x="16" y="18" width="26" height="172" rx="13" fill="#e0c07a" ${S()}/><rect x="198" y="18" width="26" height="172" rx="13" fill="#e0c07a" ${S()}/>` +
    `<path d="M66 70Q82 46 104 60Q122 72 108 92Q92 106 74 96Q58 86 66 70Z" fill="#7ddc6f" stroke="#2e9a63" stroke-width="3"/>` +
    `<path d="M130 44Q150 36 162 50Q170 64 152 70Q134 72 128 60Q124 50 130 44Z" fill="#7ddc6f" stroke="#2e9a63" stroke-width="3"/>` +
    `<path d="M88 84Q132 118 118 138T168 150" fill="none" stroke="#b5651d" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>` +
    `<path d="M158 140L180 162M180 140L158 162" fill="none" stroke="#e83a3a" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M60 150l6 -12l6 12M76 156l5 -10l5 10" fill="none" stroke="#8a6a3a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`
);
const takara = art(
  150,
  126,
  `<path d="M20 62Q20 12 75 12Q130 12 130 62Z" fill="#a8641f" ${S()}/><path d="M34 60Q36 28 75 26Q114 28 116 60Z" fill="#7a4513"/>` +
    `<ellipse cx="75" cy="60" rx="52" ry="17" fill="#ffd23b" ${S()}/>` +
    `<circle cx="52" cy="50" r="10" fill="#ffe27a" ${S(3)}/><circle cx="78" cy="44" r="11" fill="#ffe27a" ${S(3)}/><circle cx="100" cy="52" r="9" fill="#ffe27a" ${S(3)}/>` +
    `<rect x="16" y="62" width="118" height="56" rx="8" fill="#c8793a" ${S()}/><path d="M16 86H134" fill="none" ${S()}/>` +
    `<rect x="64" y="76" width="22" height="24" rx="5" fill="#ffd23b" ${S(3)}/>` +
    `<path d="M128 8l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3l8 -3zM14 24l2 6l6 2l-6 2l-2 6l-2 -6l-6 -2l6 -2z" fill="#fff"/>`
);
const compass = art(
  110,
  110,
  `<circle cx="55" cy="55" r="46" fill="#ffd23b" ${S()}/><circle cx="55" cy="55" r="35" fill="#fff" ${S()}/>` +
    `<g transform="rotate(24 55 55)"><path d="M55 24L64 55H46Z" fill="#e83a3a" ${S(3)}/><path d="M55 86L64 55H46Z" fill="#c9d3e6" ${S(3)}/></g><circle cx="55" cy="55" r="5" fill="${INK}"/>`
);
const pin = art(
  90,
  130,
  `<path d="M45 124Q10 76 10 48A35 35 0 0 1 80 48Q80 76 45 124Z" fill="#ff5a7a" ${S()}/><circle cx="45" cy="48" r="22" fill="#fff" ${S(3)}/>` + face(45, 46, 0.7)
);

/* ---------- 漢字れんしゅう：海の 中（もじの すいぞくかん） ---------- */
const kaisou = art(
  200,
  220,
  `<path d="M40 218Q18 172 44 132Q66 96 40 50" fill="none" stroke="#2e9a63" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M86 218Q108 178 86 142Q68 110 90 82" fill="none" stroke="#43c97a" stroke-width="14" stroke-linecap="round"/>` +
    `<path d="M150 218V150M150 184Q124 172 122 138M150 172Q176 160 180 124M150 152Q140 128 150 104" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M150 218V150M150 184Q124 172 122 138M150 172Q176 160 180 124M150 152Q140 128 150 104" fill="none" stroke="#ff7fa8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`
);
const sakana = (c, c2, stripe) =>
  art(
    130,
    90,
    `<path d="M96 45L124 20V70Z" fill="${c2}" ${S()}/><ellipse cx="58" cy="45" rx="48" ry="32" fill="${c}" ${S()}/>` +
      (stripe ? `<path d="M64 16Q72 45 64 74M84 22Q90 45 84 68" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` : "") +
      `<path d="M52 60Q62 76 74 62" fill="${c2}" ${S(3)}/>` +
      `<circle cx="34" cy="38" r="9" fill="#fff" ${S(3)}/><circle cx="32" cy="38" r="4" fill="${INK}"/>` +
      `<path d="M20 55Q28 61 36 55" fill="none" ${S(2.6)}/>`
  );
const tako = art(
  120,
  122,
  `<path d="M26 78Q14 104 30 112M48 86Q42 110 56 114M72 86Q78 110 64 114M94 78Q106 104 90 112" fill="none" stroke="${INK}" stroke-width="21" stroke-linecap="round"/>` +
    `<path d="M26 78Q14 104 30 112M48 86Q42 110 56 114M72 86Q78 110 64 114M94 78Q106 104 90 112" fill="none" stroke="#ff7fa8" stroke-width="13" stroke-linecap="round"/>` +
    `<ellipse cx="60" cy="52" rx="42" ry="40" fill="#ff7fa8" ${S()}/>` +
    face(60, 56, 1, { cheek: "#fff" })
);

/* ---------- 歴史人物：おしろ・すなどけい・はにわ・まきもの ---------- */
const shiro = art(
  220,
  232,
  `<path d="M28 228L50 170H170L192 228Z" fill="#9aa6ba" ${S()}/><path d="M60 198H100M120 198H164M44 214H84M104 214H150" fill="none" stroke="${INK}" stroke-width="2" opacity="0.5"/>` +
    `<rect x="92" y="34" width="36" height="24" fill="#fff" ${S()}/><rect x="76" y="78" width="68" height="30" fill="#fff" ${S()}/><rect x="56" y="130" width="108" height="42" fill="#fff" ${S()}/>` +
    `<path d="M36 134Q60 124 70 104H150Q160 124 184 134Z" fill="#3b4a6b" ${S()}/>` +
    `<path d="M58 82Q80 72 88 54H132Q140 72 162 82Z" fill="#3b4a6b" ${S()}/>` +
    `<path d="M78 40Q100 30 110 10Q120 30 142 40Z" fill="#3b4a6b" ${S()}/>` +
    `<rect x="84" y="144" width="12" height="16" fill="${INK}"/><rect x="124" y="144" width="12" height="16" fill="${INK}"/><rect x="104" y="86" width="12" height="14" fill="${INK}"/>` +
    `<circle cx="92" cy="12" r="5" fill="#ffd23b" ${S(2)}/><circle cx="128" cy="12" r="5" fill="#ffd23b" ${S(2)}/>`
);
const sunadokei = art(
  100,
  130,
  `<path d="M24 22H76Q76 50 56 65Q76 80 76 108H24Q24 80 44 65Q24 50 24 22Z" fill="#e8f6ff" ${S()}/>` +
    `<path d="M32 36H68Q64 50 50 58Q36 50 32 36Z" fill="#ffd23b"/><path d="M30 106Q34 88 50 84Q66 88 70 106Z" fill="#ffd23b"/><path d="M50 58V84" fill="none" stroke="#ffd23b" stroke-width="3"/>` +
    `<rect x="14" y="8" width="72" height="14" rx="6" fill="#c8793a" ${S()}/><rect x="14" y="108" width="72" height="14" rx="6" fill="#c8793a" ${S()}/>`
);
const haniwa = art(
  110,
  140,
  `<path d="M34 80Q10 72 14 46" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M34 80Q10 72 14 46" fill="none" stroke="#d98a52" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M76 84Q100 92 96 118" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M76 84Q100 92 96 118" fill="none" stroke="#d98a52" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M32 136V72Q32 60 44 58H66Q78 60 78 72V136Z" fill="#d98a52" ${S()}/><path d="M32 100H78" fill="none" ${S(3)}/>` +
    `<ellipse cx="55" cy="38" rx="27" ry="30" fill="#d98a52" ${S()}/>` +
    `<ellipse cx="45" cy="34" rx="5" ry="7" fill="${INK}"/><ellipse cx="65" cy="34" rx="5" ry="7" fill="${INK}"/><ellipse cx="55" cy="52" rx="6" ry="5" fill="${INK}"/>`
);
const makimono = art(
  120,
  110,
  `<rect x="20" y="24" width="80" height="66" fill="#fff6dc" ${S()}/><rect x="8" y="14" width="104" height="18" rx="9" fill="#e83a3a" ${S()}/><rect x="8" y="82" width="104" height="18" rx="9" fill="#e83a3a" ${S()}/>` +
    face(60, 54, 0.9)
);

/* ---------- タイピング：キーボード・ことばのまちの たてもの ---------- */
const keyboard = (() => {
  let b = `<g transform="rotate(-6 130 95)"><rect x="8" y="36" width="244" height="128" rx="16" fill="#27348f" ${S()}/>`;
  const key = (x, y, w, fill, ch) =>
    `<rect x="${x}" y="${y}" width="${w}" height="28" rx="7" fill="${fill}" ${S(3)}/>` + (ch ? txt(x + w / 2, y + 22, 20, ch) : "");
  for (let i = 0; i < 7; i++) b += key(20 + i * 32, 48, 26, "#fff");
  for (let i = 0; i < 7; i++) b += key(26 + i * 32, 84, 26, i === 2 ? "#ffd23b" : i === 5 ? "#ff8fab" : "#fff", i === 2 ? "F" : i === 5 ? "J" : "");
  b += key(20, 120, 40, "#fff") + key(66, 120, 128, "#7ddc6f") + key(200, 120, 40, "#fff");
  return art(260, 190, b + `</g>`);
})();
const ie = art(
  110,
  110,
  `<path d="M8 54L55 10L102 54Z" fill="#ff5a7a" ${S()}/><rect x="20" y="54" width="70" height="50" fill="#fff6dc" ${S()}/>` +
    `<rect x="46" y="78" width="18" height="26" rx="4" fill="#c8793a" ${S(3)}/>` + face(55, 62, 0.7)
);
const biru = art(
  90,
  140,
  `<rect x="14" y="14" width="62" height="120" rx="6" fill="#4dc4ff" ${S()}/>` +
    `<rect x="24" y="66" width="16" height="14" rx="2" fill="#ffe27a" ${S(2.4)}/><rect x="50" y="66" width="16" height="14" rx="2" fill="#ffe27a" ${S(2.4)}/>` +
    `<rect x="24" y="90" width="16" height="14" rx="2" fill="#ffe27a" ${S(2.4)}/><rect x="50" y="90" width="16" height="14" rx="2" fill="#ffe27a" ${S(2.4)}/>` +
    `<rect x="37" y="114" width="16" height="20" rx="3" fill="#fff" ${S(2.4)}/>` + face(45, 38, 0.8, { cheek: "#fff" })
);
const ki = art(100, 130, `<rect x="42" y="84" width="16" height="42" rx="4" fill="#c8793a" ${S()}/><circle cx="50" cy="52" r="40" fill="#7ddc6f" ${S()}/>` + face(50, 54));

/* ---------- 分度器・星・ロケット・わくせい ----------
   角度マスターは 2026-12-24 に「星空の図形マスター」に なり、ツール自身が タイトル画面を 持つので、ここの テーマは 外した。
   星は ほかの テーマで 使っている。分度器・ロケット・わくせいは 部品として 残してある */
const bundoki = (() => {
  let b = `<path d="M12 172A108 108 0 0 1 228 172Z" fill="#ffe27a" ${S()}/><path d="M58 172A62 62 0 0 1 182 172Z" fill="#fff7c9"/>`;
  b += `<path d="M120 172H196A76 76 0 0 0 158 106.2Z" fill="#ff7fa8"/>`;
  for (let dg = 10; dg < 180; dg += 10) {
    const a = (dg * Math.PI) / 180;
    const r2 = dg % 30 === 0 ? 86 : 95;
    b += `<path d="M${n1(120 + 106 * Math.cos(a))} ${n1(172 - 106 * Math.sin(a))}L${n1(120 + r2 * Math.cos(a))} ${n1(172 - r2 * Math.sin(a))}" fill="none" stroke="${INK}" stroke-width="${dg % 30 === 0 ? 3 : 2}" stroke-linecap="round"/>`;
  }
  b += `<path d="M120 172L174 78.5M120 172H228" fill="none" ${S()}/><circle cx="120" cy="172" r="6" fill="${INK}"/>` + txt(168, 158, 24, "60°");
  return art(240, 190, b);
})();
const hoshi = (() => {
  let p = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / 5;
    const r = i % 2 === 0 ? 50 : 23;
    p += (i ? "L" : "M") + n1(55 + r * Math.cos(a)) + " " + n1(58 + r * Math.sin(a));
  }
  return art(110, 112, `<path d="${p}Z" fill="#ffe27a" ${S()}/>` + face(55, 60, 0.8));
})();
const rocket = art(
  90,
  150,
  `<path d="M30 100H60L52 142L45 124L38 142Z" fill="#ffa53b" ${S(3)}/>` +
    `<path d="M20 82L4 118H26ZM70 82L86 118H64Z" fill="#ff5a7a" ${S()}/><path d="M45 6Q76 40 70 102H20Q14 40 45 6Z" fill="#fff" ${S()}/>` +
    `<circle cx="45" cy="52" r="15" fill="#4dc4ff" ${S()}/>`
);
const wakusei = art(
  130,
  100,
  `<ellipse cx="65" cy="54" rx="60" ry="14" fill="none" stroke="#ffe27a" stroke-width="7" transform="rotate(-14 65 54)"/>` +
    `<circle cx="65" cy="50" r="34" fill="#ff9f6b" ${S()}/>` + face(65, 48, 0.9, { cheek: "#fff" })
);

/* ---------- 公倍数・公約数：かずの森 ---------- */
const mori = (() => {
  const c = [[110, 84, 66], [62, 122, 46], [158, 122, 46]];
  let b = `<path d="M96 232V150H124V232Z" fill="#b5651d" ${S()}/>`;
  c.forEach(([x, y, r]) => (b += `<circle cx="${x}" cy="${y}" r="${r}" fill="#3fbf6a" ${S()}/>`));
  c.forEach(([x, y, r]) => (b += `<circle cx="${x}" cy="${y}" r="${r - 2}" fill="#3fbf6a"/>`));
  const fr = [[110, 56, "6", "#ff5a7a"], [66, 112, "2", "#ffd23b"], [154, 112, "3", "#ffd23b"], [110, 122, "12", "#ff5a7a"]];
  fr.forEach(([x, y, t, f]) => (b += `<circle cx="${x}" cy="${y}" r="19" fill="${f}" ${S(3)}/>` + txt(x, y + 8, t.length > 1 ? 20 : 24, t, f === "#ffd23b" ? INK : "#fff")));
  return art(220, 236, b);
})();
const donguri = art(
  90,
  120,
  `<path d="M45 26V10" fill="none" ${S(5)}/><path d="M45 114Q12 96 14 56H76Q78 96 45 114Z" fill="#e0a063" ${S()}/><path d="M8 58Q10 28 45 26Q80 28 82 58Z" fill="#8a5a2b" ${S()}/>` + face(45, 76, 0.9)
);
const kinoko = art(
  110,
  116,
  `<rect x="38" y="58" width="34" height="50" rx="14" fill="#fff6dc" ${S()}/><path d="M6 66Q8 12 55 12Q102 12 104 66Z" fill="#ff5a7a" ${S()}/>` +
    `<circle cx="34" cy="40" r="8" fill="#fff"/><circle cx="64" cy="30" r="7" fill="#fff"/><circle cx="84" cy="50" r="6" fill="#fff"/>` + face(55, 84, 0.7)
);
const futaba = art(
  100,
  112,
  `<ellipse cx="50" cy="104" rx="32" ry="7" fill="#8a5a2b" ${S(3)}/><path d="M50 102V58" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M50 102V58" fill="none" stroke="#43c97a" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M50 60Q20 60 14 28Q46 26 50 60Z" fill="#7ddc6f" ${S()}/><path d="M50 60Q80 60 86 28Q54 26 50 60Z" fill="#7ddc6f" ${S()}/>`
);

/* ---------- たんいマスター：ものさし・計量カップ・牛にゅうパック・おもり ---------- */
const hakaru = (() => {
  let b = `<g transform="rotate(-28 115 110)"><rect x="4" y="86" width="222" height="46" rx="6" fill="#ffd23b" ${S()}/>`;
  for (let i = 0; i <= 14; i++) b += `<path d="M${16 + i * 14} 88V${i % 5 === 0 ? 108 : 99}" fill="none" stroke="${INK}" stroke-width="${i % 5 === 0 ? 3 : 2}" stroke-linecap="round"/>`;
  b += `</g>`;
  b += `<path d="M170 112Q206 112 200 150Q196 172 166 168" fill="none" ${S(7)}/>`;
  b += `<path d="M70 98H170L160 210H80Z" fill="#e8f6ff"/><path d="M75 152H165L160 210H80Z" fill="#4dc4ff"/><path d="M70 98H170L160 210H80Z" fill="none" ${S()}/>`;
  b += `<path d="M146 122H166M150 142H165M146 162H164M150 182H163" fill="none" ${S(3)}/>`;
  return art(230, 220, b);
})();
const pack = art(
  90,
  130,
  `<path d="M16 40L45 10L74 40V122H16Z" fill="#fff"/><rect x="16" y="90" width="58" height="32" fill="#4dc4ff"/><path d="M16 40L45 10L74 40V122H16ZM16 40H74" fill="none" ${S()}/>` +
    txt(45, 114, 20, "1L", "#fff") + face(45, 62, 0.8)
);
const omori = art(
  110,
  110,
  `<rect x="40" y="8" width="30" height="22" rx="8" fill="#8f9bb3" ${S()}/><path d="M24 28H86L102 102H8Z" fill="#aab4c8" ${S()}/>` + txt(55, 94, 20, "1kg", "#fff") + face(55, 54, 0.9)
);
const monosashi = (() => {
  let b = `<rect x="14" y="6" width="42" height="138" rx="6" fill="#7ddc6f" ${S()}/>`;
  for (let i = 0; i < 9; i++) b += `<path d="M56 ${18 + i * 14}H${i % 2 === 0 ? 40 : 46}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  return art(70, 150, b + face(31, 74, 0.6));
})();

/* ---------- とけいマスター：時計台・たいよう・めざまし・月 ---------- */
const tokeidai = art(
  200,
  240,
  `<rect x="60" y="70" width="80" height="166" fill="#fff6dc" ${S()}/><path d="M48 72L100 10L152 72Z" fill="#e83a3a" ${S()}/>` +
    `<circle cx="100" cy="118" r="35" fill="#fff" ${S()}/><path d="M100 90V96M100 140V146M72 118H78M122 118H128" fill="none" ${S(3)}/>` +
    `<path d="M100 118V96M100 118L117 128" fill="none" ${S(5)}/><circle cx="100" cy="118" r="4" fill="#e83a3a"/>` +
    `<path d="M84 236V202Q100 182 116 202V236Z" fill="#c8793a" ${S()}/><rect x="90" y="164" width="20" height="18" rx="3" fill="#4dc4ff" ${S(3)}/>`
);
const taiyou = art(
  120,
  120,
  `<path d="M60 4V20M60 100V116M4 60H20M100 60H116M20 20L32 32M88 88L100 100M100 20L88 32M20 100L32 88" fill="none" stroke="#ffa53b" stroke-width="8" stroke-linecap="round"/>` +
    `<circle cx="60" cy="60" r="34" fill="#ffd23b" ${S()}/>` + face(60, 60)
);
const mezamashi = art(
  120,
  126,
  `<circle cx="30" cy="26" r="16" fill="#ff5a7a" ${S()}/><circle cx="90" cy="26" r="16" fill="#ff5a7a" ${S()}/><path d="M30 108L20 120M90 108L100 120" fill="none" ${S(6)}/>` +
    `<circle cx="60" cy="68" r="46" fill="#4dc4ff" ${S()}/><circle cx="60" cy="68" r="34" fill="#fff" ${S()}/>` +
    `<path d="M60 62V42M60 62L74 54" fill="none" ${S(4)}/>` + face(60, 78, 0.7)
);
const mikazuki = art(
  100,
  110,
  `<path d="M70 12A46 46 0 1 0 92 86A38 38 0 1 1 70 12Z" fill="#ffe27a" ${S()}/>` + face(40, 58, 0.62)
);

/* ---------- 地図記号マスター：まちの 地図・とうだい・虫めがね・かんばん ---------- */
// 地図記号の 形は、ツール本体（地図記号マスター.html）の 記号と 同じ もの（国土地理院の 記号に 合わせて ある）
const KG = {
  gakko: `<path d="M50 8V30M14 33H86M27 38L76 90M73 38L24 90" stroke-width="12"/>`,
  jinja: `<path d="M10 22H90" stroke-width="8"/><path d="M22 42H78"/><path d="M31 22V90M69 22V90" stroke-width="7"/>`,
  jiin: `<path d="M50 16V84M16 50H84M50 16H18M84 50V18M50 84H82M16 50V82" stroke-width="7"/>`,
  yubin: `<circle cx="50" cy="50" r="36" stroke-width="9"/><path d="M17 37H83M30 52H70M50 52V84" stroke-width="8"/>`,
  shobo: `<path d="M21 14A29 30 0 0 0 79 14" stroke-width="8"/><path d="M50 44V90" stroke-width="8"/>`,
  onsen: `<path d="M27 46C10 56 16 80 50 80C84 80 90 56 73 46"/><path d="M38 48C32 40 44 34 38 24M50 48C44 38 56 28 50 12M62 48C56 40 68 34 62 24" stroke-width="4"/>`,
};
const kg = (b, x, y, size, c = "#231815") =>
  `<g transform="translate(${x} ${y}) scale(${n1(size) / 100})" fill="none" stroke="${c}" stroke-width="7" style="color:${c}">${b}</g>`;
const machiChizu = art(
  240,
  210,
  `<g transform="rotate(-5 120 105)"><path d="M18 32L86 18L154 32L222 18V178L154 192L86 178L18 192Z" fill="#fffdf2" ${S()}/>` +
    `<path d="M154 32L222 18V178L154 192Z" fill="#f3ecd2"/><path d="M18 32L86 18V178L18 192Z" fill="#f3ecd2"/>` +
    `<path d="M150 48H206V86H150Z" fill="#bfe8a6"/><path d="M28 44H74V78H28Z" fill="#bfe8a6"/>` +
    `<path d="M196 24Q176 70 198 110T188 184" fill="none" stroke="#6ec3f5" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M20 108L86 96L154 110L220 98" fill="none" stroke="#ffd23b" stroke-width="10"/><path d="M120 26V184" fill="none" stroke="#ffd23b" stroke-width="8"/>` +
    `<path d="M86 18V178M154 32V192" fill="none" stroke="#d8cfae" stroke-width="3"/>` +
    `<path d="M18 32L86 18L154 32L222 18V178L154 192L86 178L18 192Z" fill="none" ${S()}/>` +
    kg(KG.gakko, 34, 42, 34) + kg(KG.jiin, 76, 50, 32) + kg(KG.yubin, 136, 52, 32) +
    kg(KG.jinja, 36, 126, 34) + kg(KG.shobo, 80, 124, 32) + kg(KG.onsen, 134, 126, 36) +
    `</g>`
);
const toudaiKun = art(
  130,
  170,
  `<path d="M65 34L16 14M65 34L114 14M65 40L8 44M65 40L122 44" fill="none" stroke="#fff36b" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M44 68L34 156H96L86 68Z" fill="#fff"/><path d="M41.7 88H88.3L90.6 108H39.4Z" fill="#ff5a7a"/><path d="M37.2 128H92.8L95 148H35Z" fill="#ff5a7a"/>` +
    `<path d="M44 68L34 156H96L86 68Z" fill="none" ${S()}/>` +
    `<rect x="36" y="56" width="58" height="14" rx="5" fill="#3d7bd9" ${S()}/>` +
    `<rect x="48" y="26" width="34" height="32" rx="6" fill="#ffe27a" ${S()}/><path d="M42 28L65 8L88 28Z" fill="#e83a3a" ${S()}/>` +
    `<rect x="22" y="154" width="86" height="12" rx="6" fill="#a8825a" ${S(3)}/>` +
    face(65, 114, 0.9, { cheek: "#ffb3c4" })
);
const mushimegane = art(
  140,
  140,
  `<path d="M88 88L124 124" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M88 88L124 124" fill="none" stroke="#c8793a" stroke-width="15" stroke-linecap="round"/>` +
    `<circle cx="58" cy="58" r="50" fill="${INK}"/><circle cx="58" cy="58" r="45" fill="#ffd23b"/><circle cx="58" cy="58" r="35" fill="#effaff" ${S(3)}/>` +
    kg(KG.gakko, 35, 35, 46) +
    `<path d="M32 44Q38 30 52 28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
);
const kanban = art(
  120,
  160,
  `<rect x="53" y="66" width="14" height="88" rx="5" fill="#c8793a" ${S()}/>` +
    `<path d="M26 156Q40 140 52 156M68 156Q82 142 96 156" fill="none" stroke="#2e9a63" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="10" y="8" width="100" height="74" rx="14" fill="#fff" ${S()}/><rect x="18" y="16" width="84" height="58" rx="8" fill="none" stroke="#ffb000" stroke-width="4"/>` +
    kg(KG.jinja, 36, 20, 48)
);

/* =====================================================================
   ツールごとの 設定
   file  : public/tools から 見た 場所
   bg    : 空の 色（上から下）
   tiles : ふわふわ うかぶ 4つの ふだ [文字, 色]
   sp    : きらきら [しゅるい(star/bubble/fall), 数, 色]
   ground: 下の 丘の 色 2つ
   lines : 題字。k:"w" は 白い 小さめの 行、k:"g" は 金色の 大きな 行。r は ふりがな
   emb   : 題字の 右上で ゆれる しるし
   ===================================================================== */
export const THEMES = [
  {
    id: "hissan", file: "written-calc-master.html", label: "筆算マスター（ひっさんマスター）", snd: "sansu",
    bg: "linear-gradient(#ff9a3d 0%, #ff7a59 46%, #ff5c8a 78%, #ffd36b 100%)",
    tiles: [["＋", "#f08a1c"], ["×", "#3d7bd9"], ["−", "#1fa863"], ["÷", "#8a55d8"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#e86a3a", "#ffb35c"],
    left: hissanNote, right: [pencil, eraser, hanamaru],
    lines: [{ t: "筆算", k: "g", s: 196, w: 400, r: "ひっさん" }, { t: "マスター", k: "g", s: 112 }],
    emb: { a: hanamaru, x: 474, y: 4, h: 96 },
    tag: "スタンプを あつめて、ひっさんの たつじんに なろう！",
  },
  {
    id: "touch", file: "touch-math.html", label: "さわってわかる算数（さんすう）", snd: "sansu",
    bg: "linear-gradient(#22c7b8 0%, #2fa8e8 55%, #5a7df0 100%)",
    tiles: [["△", "#f08a1c"], ["○", "#e0508a"], ["□", "#1fa863"], ["◇", "#8a55d8"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#2f9a55", "#43b866"],
    left: hand, right: [sankaku, maru, heikou],
    lines: [{ t: "さわって わかる", k: "w", s: 64, rot: -3 }, { t: "算数", k: "g", s: 196, w: 400, r: "さんすう" }],
    emb: { a: hoshi, x: 486, y: 96, h: 92 },
    tag: "うごかして、ためして、「なるほど！」を 見つけよう！",
  },
  {
    id: "kotoba", file: "kotoba-land.html", label: "ことわざ・四字熟語（よじじゅくご）ランド",
    bg: "linear-gradient(#ff6fa3 0%, #ff9a6b 48%, #ffd45c 100%)",
    tiles: [["一", "#e0508a"], ["石", "#3d7bd9"], ["二", "#1fa863"], ["鳥", "#8a55d8"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#2f9a55", "#43b866"],
    left: wheel, right: [daruma, neko, fuusen],
    lines: [{ t: "ことわざ・四字熟語", k: "w", s: 60, w: 560, r: { t: "よじじゅくご", x: 475 } }, { t: "ランド", k: "g", s: 190, w: 540 }],
    emb: { a: fuusen, x: 100, y: -56, h: 92, rot: -10 },
    tag: "クイズで ことばの たつじんに なろう！",
  },
  {
    id: "bushu", file: "bushu-master/index.html", label: "部首マスター（ぶしゅマスター）",
    bg: "linear-gradient(#8fe07a 0%, #3fbf78 52%, #1f9a8a 100%)",
    tiles: [["氵", "#3d7bd9"], ["木", "#b5651d"], ["扌", "#e0508a"], ["艹", "#1fa863"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#1f8a5a", "#35ad6a"],
    left: bushuFuda, right: [fude, sumi, kamiKi],
    lines: [{ t: "部首", k: "g", s: 196, w: 400, r: "ぶしゅ" }, { t: "マスター", k: "g", s: 112 }],
    emb: { a: fude, x: 500, y: -6, h: 110 },
    tag: "漢字の「なかま」の しるしを 見つけよう！",
  },
  {
    id: "hyakunin", file: "hyakunin-isshu.html", label: "百人一首（ひゃくにんいっしゅ）",
    bg: "linear-gradient(#141c5c 0%, #4a2a86 46%, #c2416b 82%, #ff9d5c 100%)", ray: "rgba(255,255,255,0.1)",
    tiles: [["春", "#e0508a"], ["夏", "#1fa863"], ["秋", "#e8662a"], ["冬", "#3d7bd9"]],
    sp: [["fall", 14, ["#ff6a3d", "#ffb347", "#ffd23b", "#ff8fab"]], ["star", 12, ["#fff8c0"]]], ground: ["#3a1f5c", "#5a2a6e"],
    left: karuta, right: [momiji, tsuki, sensu],
    lines: [{ t: "おぼえて とろう", k: "w", s: 58, rot: -4 }, { t: "百人一首", k: "g", s: 150, w: 590, r: "ひゃくにんいっしゅ" }],
    emb: { a: momiji, x: 540, y: -6, h: 78 },
    tag: "うたを おぼえて、かるたの 名人に なろう！",
  },
  {
    id: "todofuken", file: "prefecture-master-game.html", label: "日本国土・産業 開拓トレジャーハント（都道府県マスターゲーム）",
    bg: "linear-gradient(#4cc3ff 0%, #38c9c0 55%, #2a9fd6 100%)",
    tiles: [["都", "#e0508a"], ["道", "#f08a1c"], ["府", "#1fa863"], ["県", "#8a55d8"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#e3c06a", "#f6dc8f"],
    left: chizu, right: [takara, compass, pin],
    lines: [{ t: "日本を たんけん！", k: "w", s: 56, rot: -3 }, { t: "トレジャー", k: "g", s: 116, w: 590 }, { t: "ハント", k: "g", s: 150, w: 460 }],
    emb: { a: compass, x: 566, y: -16, h: 80 },
    tag: "47の とどうふけんを めぐって、マップを かんせい させよう！",
  },
  {
    id: "kanji", file: "kanji-practice.html", label: "漢字れんしゅう（かんじれんしゅう）",
    bg: "linear-gradient(#8ae8ff 0%, #36a3ea 48%, #1f5fc0 100%)", ray: "rgba(255,255,255,0.1)",
    tiles: [["あ", "#e0508a"], ["ア", "#f08a1c"], ["字", "#1fa863"], ["山", "#8a55d8"]],
    sp: [["bubble", 18, []]], ground: ["#e6c46e", "#f8e2a0"],
    left: kaisou, right: [sakana("#ffa53b", "#ff7a3d", true), tako, sakana("#ffe27a", "#ffc43b", false)],
    lines: [{ t: "漢字", k: "g", s: 196, w: 400, r: "かんじ" }, { t: "れんしゅう", k: "g", s: 104, w: 540 }],
    emb: { a: sakana("#ff8fab", "#ff5a7a", false), x: 478, y: 22, h: 72 },
    tag: "もじを おぼえて、すいぞくかんを にぎやかに しよう！",
  },
  {
    id: "rekishi", file: "history-quiz.html", label: "歴史人物（れきしじんぶつ）タイムトラベルクイズ",
    bg: "linear-gradient(#2a2380 0%, #6a3ac0 46%, #d45aa8 80%, #ffb07a 100%)",
    tiles: [["昔", "#b5651d"], ["？", "#e0508a"], ["今", "#1fa863"], ["！", "#3d7bd9"]],
    sp: [["star", 26, ["#fff8c0"]]], ground: ["#3b2a7a", "#5a3f9a"],
    left: shiro, right: [haniwa, sunadokei, makimono],
    lines: [{ t: "歴史人物", k: "w", s: 66, r: "れきしじんぶつ" }, { t: "タイムトラベル", k: "g", s: 100, w: 590 }, { t: "クイズ", k: "g", s: 150, w: 460 }],
    emb: { a: sunadokei, x: 520, y: 18, h: 100 },
    tag: "ヒントを 手がかりに、れきしの 人物を 当てよう！",
  },
  {
    id: "typing", file: "typing-practice.html", label: "タイピングれんしゅう",
    bg: "linear-gradient(#2f7af0 0%, #6a55e0 55%, #a35ad8 100%)",
    tiles: [["F", "#f08a1c"], ["J", "#e0508a"], ["あ", "#1fa863"], ["A", "#3d7bd9"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#2f9a55", "#43b866"],
    left: keyboard, right: [ie, biru, ki],
    lines: [{ t: "タイピング", k: "g", s: 120, w: 590 }, { t: "れんしゅう", k: "g", s: 96, w: 500 }],
    emb: { a: hoshi, x: 516, y: -60, h: 80 },
    tag: "キーを うって、ことばの まちを そだてよう！",
  },
  {
    id: "baisuu", file: "lcm-gcd-master.html", label: "公倍数・公約数マスター（こうばいすう・こうやくすうマスター）", snd: "sansu",
    bg: "linear-gradient(#c8f58a 0%, #56c96a 50%, #1f8f6a 100%)",
    tiles: [["2", "#f08a1c"], ["3", "#3d7bd9"], ["6", "#e0508a"], ["12", "#8a55d8", 2]],
    sp: [["star", 22, ["#fffbd0"]]], ground: ["#1f7a4a", "#2f9a55"],
    left: mori, right: [donguri, kinoko, futaba],
    lines: [{ t: "公倍数・公約数", k: "w", s: 70, w: 510, r: "こうばいすう・こうやくすう" }, { t: "マスター", k: "g", s: 142, w: 560 }],
    emb: { a: donguri, x: 572, y: 30, h: 84 },
    tag: "かずの 森を そだてて、ばいすう・やくすうの たつじんに なろう！",
  },
  {
    id: "tani", file: "unit-master.html", label: "たんいマスター", snd: "sansu",
    bg: "linear-gradient(#ffe45c 0%, #ffb23d 50%, #ff8a4a 100%)",
    tiles: [["cm", "#3d7bd9", 2], ["kg", "#e0508a", 2], ["L", "#1fa863"], ["m", "#8a55d8"]],
    sp: [["star", 24, ["#ffffff"]]], ground: ["#e87a2a", "#ffa54a"],
    left: hakaru, right: [pack, omori, monosashi],
    lines: [{ t: "たんい", k: "g", s: 186, w: 540 }, { t: "マスター", k: "g", s: 112 }],
    emb: { a: omori, x: 528, y: -44, h: 78 },
    tag: "ながさ・かさ・おもさ… たんいの たつじんに なろう！",
  },
  {
    id: "tokei", file: "clock-master.html", label: "とけいマスター", snd: "sansu",
    bg: "linear-gradient(#5aa8ff 0%, #8fd0ff 40%, #ffd9a0 78%, #ffb37a 100%)",
    tiles: [["12", "#e0508a", 2], ["3", "#3d7bd9"], ["9", "#1fa863"], ["6", "#f08a1c"]],
    sp: [["star", 22, ["#ffffff"]]], ground: ["#2f9a55", "#43b866"],
    left: tokeidai, right: [taiyou, mezamashi, mikazuki],
    lines: [{ t: "とけい", k: "g", s: 186, w: 540 }, { t: "マスター", k: "g", s: 112 }],
    emb: { a: mezamashi, x: 526, y: -50, h: 84 },
    tag: "とけいを よんで、1日の えにっきを かんせい させよう！",
  },
  {
    id: "chizukigou", file: "map-symbol-master.html", label: "地図記号マスター（ちずきごうマスター）",
    bg: "linear-gradient(#63c8ff 0%, #56cdb0 52%, #2fa56e 100%)",
    tiles: [["地", "#e0508a"], ["図", "#f08a1c"], ["記", "#3d7bd9"], ["号", "#8a55d8"]],
    sp: [["star", 24, ["#fff8c0"]]], ground: ["#8ed06a", "#c9ee96"],
    left: machiChizu, right: [toudaiKun, kanban, pin],
    lines: [{ t: "まちを たんけん！", k: "w", s: 56, rot: -3 }, { t: "地図記号", k: "g", s: 150, w: 560, r: "ちずきごう" }, { t: "マスター", k: "g", s: 128, w: 500 }],
    emb: { a: mushimegane, x: 548, y: -8, h: 96 },
    tag: "きごうを おぼえて、わたしの ちずを かんせい させよう！",
  },
];
