// セーブコード（むかしのゲームの「ふっかつのじゅもん」のようなもの）。
// 端末がかわったとき、これだけで進みぐあいをもどせる。
// ・入れるのは進みぐあいだけ。なまえ・まちがいの記録は入れない
// ・読みまちがえにくい32文字（I L O U を使わない）
// ・さいごの1文字はチェック文字（打ちまちがいに気づけるように）
// ・小1には打てないので、使うのは先生か おうちの人
import { state, save, myGrade, setMyGrade } from "./store.js";
import { BUILDINGS, MAT_ORDER } from "./content.js";
import { allSkills } from "./data.js";
import { WEAPONS } from "./weapons.js";
import { refreshUnlocks, unitProgress } from "./srs.js";
import { dayKey, addDays } from "./util.js";

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // I L O U を入れない
const VERSION = 2;

class BitWriter {
  constructor() {
    this.bits = [];
  }
  put(value, width) {
    const v = Math.max(0, Math.min(value | 0, (1 << width) - 1));
    for (let i = width - 1; i >= 0; i--) this.bits.push((v >> i) & 1);
  }
  bytes() {
    const out = [];
    for (let i = 0; i < this.bits.length; i += 8) {
      let b = 0;
      for (let k = 0; k < 8; k++) b = (b << 1) | (this.bits[i + k] || 0);
      out.push(b);
    }
    return out;
  }
}

class BitReader {
  constructor(bytes) {
    this.bits = [];
    for (const b of bytes) for (let i = 7; i >= 0; i--) this.bits.push((b >> i) & 1);
    this.pos = 0;
  }
  get(width) {
    let v = 0;
    for (let i = 0; i < width; i++) v = (v << 1) | (this.bits[this.pos++] || 0);
    return v;
  }
}

function crc8(bytes) {
  let crc = 0;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = crc & 0x80 ? ((crc << 1) ^ 0x07) & 0xff : (crc << 1) & 0xff;
  }
  return crc;
}

function toBase32(bytes) {
  const w = new BitWriter();
  for (const b of bytes) w.put(b, 8);
  let out = "";
  for (let i = 0; i < w.bits.length; i += 5) {
    let v = 0;
    for (let k = 0; k < 5; k++) v = (v << 1) | (w.bits[i + k] || 0);
    out += ALPHABET[v];
  }
  return out;
}

function fromBase32(text) {
  const bits = [];
  for (const ch of text) {
    const v = ALPHABET.indexOf(ch);
    if (v < 0) continue;
    for (let i = 4; i >= 0; i--) bits.push((v >> i) & 1);
  }
  const bytes = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    let b = 0;
    for (let k = 0; k < 8; k++) b = (b << 1) | bits[i + k];
    bytes.push(b);
  }
  return bytes;
}

/** 打ちまちがえやすい文字を直す（小文字・O→0 など） */
function normalize(text) {
  return String(text)
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1")
    .replace(/U/g, "V");
}

/**
 * 入れる もの / 入れない もの（ばん2）。
 *
 * ★ばん1 は **ほとんど もどせて いなかった**。
 *   ・`w.put(Math.min(63, skills.length), 6)` と 書いて いたので 数が **63 固定**。
 *     793スキルぶん 書いて いるのに 読むのは 63個 だけ。`allUnits()` は
 *     マニフェスト順で **国語1年が 先頭** なので、もどるのは
 *     **国語1年の はじめの ぶんだけ。算数は 1問も もどらなかった。**
 *   ・`unlockedUnits` と `passed` が 入って いなかった。新しい 端末では
 *     `passed` が 空 なので、ひらいた 道が ぜんぶ 消えて、
 *     1単元ずつ 合格し直す ことに なって いた。
 *   ・`matPaid`（ざいりょうを はらった きろく）も 入って いない のに
 *     たてものは「建てた」に して いた。→ **建って いる たてものの
 *     ざいりょうを、つぎの 合格で もう一度 もらえた**（決定191 の 事故の 再発）。
 *   ・はなまる・ぶき・なおした もんだいの 数も 入って いなかった。
 *
 * ★ばん2 で 入れる もの（これだけで 続きから 遊べる）
 *   学年・顔・ばんごう・先生の 単元ひらき・みにつけるもの・ざいりょう・
 *   なおした もんだいの 数・いま つけて いる ぶき・
 *   単元ごとの「建てた／合格した／はなまる」・スキルごとの 段
 *
 * ★ばん2 で 入れない もの（**計算で 出せる** ので 入れない）
 *   ・なかま …… すすみぐあい 0.5 いじょうで もらえる（battle.js:579）
 *   ・ぶきの 持ちもの …… すすみぐあい 1.0 で もらえる（rpg.js:85）
 *   ・ひらいて いる 単元 …… `passed` と 段から `refreshUnlocks()` が 組み直す
 *   ・`matPaid` …… 建てた か 合格した なら「ぜんぶ はらった」。
 *     少し 多めに 見て おく（はらい忘れより **二重に はらう** ほうが わるい）
 *
 * ★スキルの 段は **すかすかに 書く**（0 の スキルが ほとんど なので）。
 *   793ビットの「0かどうか」の しるし ＋ 0でない ぶんだけ 3ビット。
 *   1年生の子で 2074ビット（＝519文字）。ぜんぶ 3ビットで 書くと 744文字。
 *
 * ★ばん1 の コードも 読める ように のこして ある（もどる のは 少しだけ だが、
 *   「この コードは つかえません」と 突き返すより ましなので）。
 */
const WEARS_ORDER = ["hat", "ribbon", "glasses", "scarf", "badge", "mantle", "crown", "stick"];

export function makeCode() {
  const w = new BitWriter();
  const p = state.progress;
  const skills = allSkills();
  w.put(VERSION, 4);
  w.put(myGrade(), 3);
  w.put(state.profile?.face || 0, 3);
  w.put(state.profile?.no || 1, 6);
  // ★4ビットだと 15 までしか 入らず、16いじょうは **黙って 15に なって いた**。
  //   いまは その子の 学年の 中の 番号（1〜22）なので 5ビットで 足りる。
  w.put(p.teacherUnlock || 0, 5);
  w.put(p.teacherUnlockJp || 0, 5);
  for (const id of WEARS_ORDER) w.put((p.wears || []).includes(id) ? 1 : 0, 1);
  // ★7ビット（127どまり）だと、ざいりょうを ためた子の 数が 黙って へる。
  for (const m of MAT_ORDER) w.put(Math.min(1023, p.materials?.[m] || 0), 10);
  w.put(Math.min(4095, p.fixed || 0), 12);
  const wi = WEAPONS.findIndex((x) => x.id === (p.weapon || "kinobo"));
  w.put(wi < 0 ? 0 : wi, 9);
  for (const b of BUILDINGS) w.put(p.buildings?.[b.id]?.built ? 1 : 0, 1);
  for (const b of BUILDINGS) w.put(p.passed?.[b.unit] ? 1 : 0, 1);
  for (const b of BUILDINGS) w.put(p.hanamaru?.[b.unit] ? 1 : 0, 1);
  const stages = skills.map((s) => Math.min(5, state.srs?.[s.id]?.stage || 0));
  for (const st of stages) w.put(st > 0 ? 1 : 0, 1);
  for (const st of stages) if (st > 0) w.put(st, 3);
  const bytes = w.bytes();
  bytes.push(crc8(bytes));
  const code = toBase32(bytes);
  return code.match(/.{1,4}/g).join("-");
}

export function readCode(text) {
  const clean = normalize(text);
  if (clean.length < 8) throw new Error("コードが みじかすぎます");
  const bytes = fromBase32(clean);
  if (bytes.length < 2) throw new Error("コードが よめません");
  const check = bytes.pop();
  if (crc8(bytes) !== check) throw new Error("コードが ちがうようです。もう一度 たしかめてね");
  const r = new BitReader(bytes);
  const ver = r.get(4);
  if (ver === 1) return readV1(r);
  if (ver !== VERSION) throw new Error("この コードは あたらしい ばんごうです");

  const grade = r.get(3);
  const face = r.get(3);
  const no = r.get(6);
  const teacherUnlock = r.get(5);
  const teacherUnlockJp = r.get(5);
  const wears = WEARS_ORDER.map(() => r.get(1));
  const mats = MAT_ORDER.map(() => r.get(10));
  const fixed = r.get(12);
  const weaponIdx = r.get(9);
  const built = BUILDINGS.map(() => r.get(1));
  const passed = BUILDINGS.map(() => r.get(1));
  const hana = BUILDINGS.map(() => r.get(1));
  const skills = allSkills();
  const flags = skills.map(() => r.get(1));
  const stages = flags.map((f) => (f ? r.get(3) : 0));

  const p = state.progress;
  state.profile.face = face;
  state.profile.no = no || state.profile.no;
  if (grade >= 1 && grade <= 6) setMyGrade(grade);
  p.teacherUnlock = teacherUnlock;
  p.teacherUnlockJp = teacherUnlockJp;
  p.wears = WEARS_ORDER.filter((id, i) => wears[i]);
  p.wearing = p.wears[p.wears.length - 1] || "";
  MAT_ORDER.forEach((m, i) => {
    p.materials[m] = mats[i];
  });
  p.fixed = fixed;
  p.weapon = WEAPONS[weaponIdx]?.id || "kinobo";

  // ★段は **入れかえる**（今ある ものと 混ぜない）。
  //   混ぜると、前に この枠を つかって いた子の 段が のこる。
  const srs = {};
  const today = dayKey();
  skills.forEach((s, i) => {
    const stage = stages[i];
    if (!stage) return;
    srs[s.id] = {
      lv: Math.max(1, Math.min(5, stage + 1)),
      stage,
      // ★「つぎに出す日」を 空のままに しない。空だと 復習に 一度も 出てこなくなる。
      due: addDays(today, 1),
      // ★0から はじめる（決定200）。前は seen も ok も stage×2 で、
      //   **正答率100%を でっち上げて** いた。せんせいモードの つまずき一覧は
      //   seen>=3 かつ ok/seen<0.6 で 出すので、引きついだ 子は
      //   どれだけ まちがえても **二度と 出てこなかった**。
      //   コードは 段しか 運べない。正答の ぐあいは 運べないので、
      //   「まだ 見て いない」に して、この端末で 数え直す。
      seen: 0,
      ok: 0,
      last5: 0,
      first: today,
      upDay: "",
      stageDay: "",
      downDay: "",
    };
  });
  state.srs = srs;

  p.buildings = {};
  BUILDINGS.forEach((b, i) => {
    if (built[i]) p.buildings[b.id] = { built: true, color: 0, anim: true };
  });
  p.passed = {};
  BUILDINGS.forEach((b, i) => {
    if (passed[i]) p.passed[b.unit] = true;
  });
  p.hanamaru = {};
  BUILDINGS.forEach((b, i) => {
    if (hana[i]) p.hanamaru[b.unit] = true;
  });
  deriveRest(p);
  save();
  return { no, face };
}

/**
 * 計算で 出せる ぶんを 組み直す。
 * ★`friends`・`weapons`・`matPaid`・`unlockedUnits` は コードに 入れない。
 *   入れると 264ビットずつ ふえる のに、段と `passed` から ぴったり 出せる。
 */
function deriveRest(p) {
  p.friends = [];
  p.weapons = [];
  p.matPaid = {};
  for (const b of BUILDINGS) {
    const prog = unitProgress(b.unit);
    if (prog >= 0.5) p.friends.push(b.unit);
    if (prog >= 1) {
      const w = WEAPONS.find((x) => x.unit === b.unit);
      if (w) p.weapons.push(w.id);
    }
    // ★建てた か 合格した なら「1棟ぶん ぜんぶ はらった」。
    //   はんぶんの ところは 分からない ので **はらった ことに する**。
    //   もらい忘れ（たてもの1棟ぶん）より、二重に もらえる ほうが わるい。
    if (p.buildings?.[b.id]?.built || p.passed?.[b.unit]) p.matPaid[b.unit] = 2;
    else if (prog > 0) p.matPaid[b.unit] = 1;
  }
  if (!p.weapons.includes(p.weapon) && p.weapon !== "kinobo") p.weapon = "kinobo";
  // ★ひらいて いる 単元は `passed` と 段から 組み直す。
  //   のこって いる ふるい ものは すてる（枠を 上書きして いるため）。
  p.unlockedUnits = [];
  refreshUnlocks();
}

/**
 * ばん1 の コード。もどるのは **国語1年の はじめの 63スキルぶん**だけ。
 * 新しく 作る ことは もう ない（`VERSION` は 2）。読む ためだけに のこす。
 */
function readV1(r) {
  const face = r.get(3);
  const no = r.get(6);
  const p = state.progress;
  const built = BUILDINGS.map(() => r.get(1));
  const friends = BUILDINGS.map(() => r.get(1));
  const wears = WEARS_ORDER.map(() => r.get(1));
  const mats = MAT_ORDER.map(() => r.get(7));
  p.teacherUnlock = r.get(4);
  const n = r.get(6);
  const skills = allSkills();
  const stages = [];
  for (let i = 0; i < n; i++) stages.push(r.get(3));

  state.profile.face = face;
  state.profile.no = no || state.profile.no;
  p.buildings = {};
  BUILDINGS.forEach((b, i) => {
    if (built[i]) p.buildings[b.id] = { built: true, color: 0, anim: true };
  });
  p.wears = WEARS_ORDER.filter((id, i) => wears[i]);
  p.wearing = p.wears[p.wears.length - 1] || "";
  MAT_ORDER.forEach((m, i) => {
    p.materials[m] = mats[i];
  });
  const today = dayKey();
  const srs = {};
  skills.forEach((s, i) => {
    const stage = stages[i];
    if (i >= stages.length || !stage) return;
    srs[s.id] = {
      lv: Math.max(1, Math.min(5, stage + 1)),
      stage,
      due: addDays(today, 1),
      // ★0から はじめる（決定200）。前は seen も ok も stage×2 で、
      //   **正答率100%を でっち上げて** いた。せんせいモードの つまずき一覧は
      //   seen>=3 かつ ok/seen<0.6 で 出すので、引きついだ 子は
      //   どれだけ まちがえても **二度と 出てこなかった**。
      //   コードは 段しか 運べない。正答の ぐあいは 運べないので、
      //   「まだ 見て いない」に して、この端末で 数え直す。
      seen: 0,
      ok: 0,
      last5: 0,
      first: today,
      upDay: "",
      stageDay: "",
      downDay: "",
    };
  });
  state.srs = srs;
  // ★ばん1 は `passed` を 持って いない。すすみぐあいが たりて いる 単元を
  //   「合格ずみ」に して 道を つなぐ（`openSlot` が やって いるのと 同じ）。
  p.passed = {};
  for (const b of BUILDINGS) {
    if (unitProgress(b.unit) >= 0.5) p.passed[b.unit] = true;
  }
  p.friends = BUILDINGS.filter((b, i) => friends[i]).map((b) => b.unit);
  deriveRest(p);
  save();
  return { no, face };
}
