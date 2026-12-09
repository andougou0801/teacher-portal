// 保存と読み込み。端末の中（localStorage）だけ。どこにも送らない。
// ★キーの名前は変えない。形を変えるときは新しいキーを作り、古いキーから読んで移す。
import { dayKey, dayDiff, toast } from "./util.js";
import { MAT_ORDER, DEFAULT_MINUTES, BUILDINGS } from "./content.js";

const K_META = "sg:meta";
const K_SETTINGS = "sg:settings";
const K_TEACHER = "sg:teacher";
export const MAX_SLOTS = 6;
const SCHEMA = 1;

let warnedWrite = false;

function readRaw(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    if (!warnedWrite) {
      warnedWrite = true;
      toast("きろくを ほぞんできません。せんせいを よんでね", 4000);
    }
    return false;
  }
}

/** 読み込みは必ず try/catch と形の検査を通す。おかしければ退避して初期値で起動する。 */
function readJSON(key, fallback, check) {
  const raw = readRaw(key);
  if (raw == null) return structuredClone(fallback);
  try {
    const value = JSON.parse(raw);
    if (check && !check(value)) throw new Error("形が ちがう");
    return value;
  } catch {
    // こわれたデータは 1件だけ とっておく（ためこむと 端末の ようりょうを 食べるため）
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k.startsWith("sg:broken:")) localStorage.removeItem(k);
      }
    } catch {
      /* 消せなくても つづける */
    }
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    writeRaw(`sg:broken:${stamp}:${key}`, raw);
    return structuredClone(fallback);
  }
}

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

/* ================= 既定の形 ================= */
const DEF_META = { schemaVersion: SCHEMA, slots: [] };
// ★音は はじめ オフ。教室で30台が いっせいに 鳴ると、先生の しじが とおらなくなるため。
//   家で つかうときは、はじめの画面の スピーカーボタンで すぐ つけられる。
const DEF_SETTINGS = { sound: false, speech: true, autoSpeak: false, textSize: 1 };
// ★classTimerDay＝じゅぎょうタイマーを 押した 日（決定199）。
//   これが きょうでない ときは classTimer を 読まない。
//   前は 押しっぱなしで、研究授業で 45ふんに した 端末が **つぎの日も 45ふん**
//   だった。「おわると もとに もどります」と 書いて あるのに 戻って いなかった。
const DEF_TEACHER = {
  pin: "",
  minutes: DEFAULT_MINUTES,
  classTimer: 0,
  classTimerDay: "",
  unlockLevel: 0,
};

function defProfile(no, faceIndex, grade = 1) {
  // ★grade＝その子が いま 何年生か。先生が せんせいモードで きめる。
  //   学年は「どこから はじめるか」だけを きめる（決定60）。
  //   前の学年を やり直させない。
  return { no, face: faceIndex, grade, created: dayKey(), titles: [] };
}

function defProgress() {
  return {
    materials: { ki: 0, ishi: 0, glass: 0, nendo: 0 },
    buildings: {},
    friends: [],
    wears: [],
    wearing: "",
    unlockedUnits: ["u01"],
    // ★せんせいが「ここまで ひらく」と きめた 単元の 数。**教科ごと**に 持つ。
    //   むかしは 1つ しか なく、しかも `srs.js` が `subject === "math"` の
    //   ときだけ 見て いたので、**こくごには 一切 きかなかった**（決定194）。
    //   数は その子の 学年の 中の 番号（1〜22）。
    teacherUnlock: 0,
    teacherUnlockJp: 0,
    weapons: [],
    weapon: "kinobo",
    // ★「はなまる」＝その単元を 1回ぜんぶ 正解した しるし（単元id → true）。
    //   新しい おき場所を 作らず progress の 中に 入れる。
    //   top-level の キーを ふやすと save / openSlot / deleteSlot / exportJSON の
    //   4か所を そろえて 直す ことに なり、1か所 わすれると 消える。
    hanamaru: {},
    // ★「この単元を 1回 合格した」しるし（単元id → true）。
    //   つぎの 単元を ひらく 条件の ひとつ（決定185）。
    passed: {},
    // ★まちがえた **その問題**の ひかえ（決定186）。
    //   [{ u: 単元id, i: 問題id, s: スキルid }]、ふるい ものから 100件まで。
    //   おなじ 問題に あたって 正解したら ここから 消えて、fixed が 1 ふえる。
    wrongs: [],
    // いままでに「まちがい → 正解」に した 数。**へらない**。
    fixed: 0,
    // ★ざいりょうを「その単元の たてもの 1棟ぶん」で はらった きろく（決定191）。
    //   単元id → 0:まだ / 1:はんぶん はらった / 2:ぜんぶ はらった。
    //   「passed」では だめ。openSlot が ひらいている 単元を ぜんぶ
    //   「合格ずみ」に 書きかえて しまう ので、はらった かどうかが 分からない。
    matPaid: {},
  };
}

/**
 * ざいりょうの はらいずみ（決定191）を ふるい きろくに 足す。
 * **もう 建てた たてもの**の 単元は はらいずみ（2）に する。
 * まだ 建てて いない 単元は わざと 空。1問1個の したたりが
 * なく なった ぶん、つぎに 合格した ときに 追いつける。
 */
function seedMatPaid(p) {
  if (isObj(p.matPaid)) return;
  p.matPaid = {};
  for (const [id, info] of Object.entries(p.buildings || {})) {
    if (!info?.built) continue;
    const b = BUILDINGS.find((x) => x.id === id);
    if (b) p.matPaid[b.unit] = 2;
  }
}

export function newToday() {
  return defToday();
}

function defToday() {
  return {
    day: dayKey(),
    sec: 0,
    items: 0,
    ok: 0,
    mats: 0,
    stages: {},
    breakDone: false,
    newSkills: [],
    hardest: null,
    finished: false,
    built: [],
    pendingConfirm: [],
  };
}

/** この端末ぜんたいの「きょう つかった時間」。枠（子ども）をまたいで数える。 */
const K_DAY = "sg:day";

export function deviceDay() {
  const v = readJSON(K_DAY, { d: dayKey(), sec: 0 }, isObj);
  if (v.d === dayKey()) return v;
  // ★記録のほうが 先の日づけ＝時計を まえに もどされた、ということ。
  //   その場合は 0 に もどさず、そのまま 数えつづける。
  if (dayDiff(dayKey(), v.d) < 0) return v;
  return { d: dayKey(), sec: 0 };
}

export function bumpDeviceDay(sec = 1) {
  const v = deviceDay();
  v.sec = (v.sec | 0) + sec;
  writeRaw(K_DAY, JSON.stringify(v));
  return v.sec;
}

/* ================= いま開いている子のデータ ================= */
export const state = {
  slot: 0,
  profile: null,
  progress: null,
  srs: null,
  days: null,
  today: null,
  settings: readJSON(K_SETTINGS, DEF_SETTINGS, isObj),
  teacher: readJSON(K_TEACHER, DEF_TEACHER, isObj),
};

export function meta() {
  return readJSON(K_META, DEF_META, (v) => isObj(v) && Array.isArray(v.slots));
}

export function listSlots() {
  return meta().slots.filter((s) => s && typeof s.slot === "number");
}

function saveMeta(m) {
  writeRaw(K_META, JSON.stringify(m));
}

const pk = (slot, name) => `sg:p${slot}:${name}`;

export function createSlot(no, faceIndex, grade = 1) {
  const m = meta();
  if (m.slots.length >= MAX_SLOTS) return 0;
  const used = new Set(m.slots.map((s) => s.slot));
  let slot = 1;
  while (used.has(slot)) slot++;
  m.schemaVersion = SCHEMA;
  m.slots.push({ slot, no, face: faceIndex, updated: dayKey() });
  saveMeta(m);
  writeRaw(pk(slot, "profile"), JSON.stringify(defProfile(no, faceIndex, grade)));
  // ★2年いじょうから はじめる 子には **下の 学年ぶんの ぶきを 先に わたす**（決定61・183）。
  //   ぶきの 表（WEAPONS）は rpg.js に あり、rpg.js は この store.js を
  //   読みこんで いる。ここで rpg.js を 読むと **まるい 読みこみ**に なるので、
  //   わたすのは よび出しがわ（screens/start.js）で やる。
  //   ここでは `grade` を profile に 入れる ところまで。
  const prog = defProgress();
  writeRaw(pk(slot, "progress"), JSON.stringify(prog));
  writeRaw(pk(slot, "srs"), JSON.stringify({}));
  writeRaw(pk(slot, "days"), JSON.stringify([]));
  writeRaw(pk(slot, "today"), JSON.stringify(defToday()));
  return slot;
}

export function openSlot(slot) {
  state.slot = slot;
  state.profile = readJSON(pk(slot, "profile"), defProfile(1, 0), isObj);
  state.progress = readJSON(pk(slot, "progress"), defProgress(), isObj);
  state.srs = readJSON(pk(slot, "srs"), {}, isObj);
  state.days = readJSON(pk(slot, "days"), [], Array.isArray);
  state.today = readJSON(pk(slot, "today"), defToday(), isObj);

  // 形のたしかめ（足りないものは足す。既にあるものは消さない）
  const p = state.progress;
  if (!isObj(p.materials)) p.materials = { ki: 0, ishi: 0, glass: 0, nendo: 0 };
  for (const m of MAT_ORDER) if (typeof p.materials[m] !== "number") p.materials[m] = 0;
  if (!isObj(p.buildings)) p.buildings = {};
  if (!Array.isArray(p.friends)) p.friends = [];
  if (!Array.isArray(p.wears)) p.wears = [];
  if (!Array.isArray(p.weapons)) p.weapons = [];
  if (!isObj(p.hanamaru)) p.hanamaru = {};
  // ★合格の しるしを あとから 足した。いま あそんで いる 子の
  //   **すでに ひらいて いる 単元**は ぜんぶ 合格ずみに して おく。
  //   そうしないと、きのうまで すすめて いた 子の 道が きゅうに とじて 見える。
  if (!isObj(p.passed)) {
    p.passed = {};
    for (const id of p.unlockedUnits || []) p.passed[id] = true;
  }
  if (!Array.isArray(p.wrongs)) p.wrongs = [];
  if (typeof p.fixed !== "number") p.fixed = 0;
  // ★ざいりょうの はらい方を 変えた（決定191）。いま あそんで いる 子は
  //   **もう 建てた たてもの**の ぶんを はらいずみに する。
  //   そうしないと もう 建って いる 単元で もう一度 1棟ぶん もらえる。
  //   まだ 建てて いない 単元は わざと 空に して おく。1問1個の
  //   したたりが なく なる ぶん、つぎに 合格した ときに 追いつける。
  seedMatPaid(p);
  if (typeof p.weapon !== "string") p.weapon = "kinobo";
  if (!Array.isArray(p.unlockedUnits) || !p.unlockedUnits.length) p.unlockedUnits = ["u01"];
  if (!Array.isArray(state.profile.titles)) state.profile.titles = [];

  if (!Array.isArray(state.today.pendingConfirm)) state.today.pendingConfirm = [];

  // 日がかわっていたら、きのうの分をまとめて days に入れる
  const today = dayKey();
  // ★端末の時計を まえに もどした場合（1日を やり直そうとした場合）は、
  //   その日は つかいきった あつかいにする。
  if (state.today.day && dayDiff(today, state.today.day) < 0) {
    state.today = defToday();
    state.today.sec = 24 * 3600;
    saveNow();
    return;
  }
  if (state.today.day !== today) {
    if (state.today.items > 0) {
      state.days.push({
        d: state.today.day,
        items: state.today.items,
        ok: state.today.ok,
        newSkills: state.today.newSkills || [],
      });
      if (state.days.length > 60) state.days = state.days.slice(-60);
    }
    state.today = defToday();
  }
  saveNow();
}

/* ================= 書き込み（1秒まとめ） ================= */
let timer = 0;
const dirty = new Set();

export function save(...what) {
  (what.length ? what : ["profile", "progress", "srs", "days", "today"]).forEach((w) => dirty.add(w));
  clearTimeout(timer);
  timer = setTimeout(saveNow, 1000);
}

export function saveNow() {
  clearTimeout(timer);
  if (!state.slot) {
    writeRaw(K_SETTINGS, JSON.stringify(state.settings));
    writeRaw(K_TEACHER, JSON.stringify(state.teacher));
    dirty.clear();
    return;
  }
  const all = dirty.size ? [...dirty] : ["profile", "progress", "srs", "days", "today"];
  for (const name of all) {
    const value = state[name];
    if (value == null) continue;
    writeRaw(pk(state.slot, name), JSON.stringify(value));
  }
  writeRaw(K_SETTINGS, JSON.stringify(state.settings));
  writeRaw(K_TEACHER, JSON.stringify(state.teacher));
  const m = meta();
  const row = m.slots.find((s) => s.slot === state.slot);
  if (row) {
    row.updated = dayKey();
    row.no = state.profile.no;
    row.face = state.profile.face;
    saveMeta(m);
  }
  dirty.clear();
}

export function saveSettings() {
  writeRaw(K_SETTINGS, JSON.stringify(state.settings));
}

export function saveTeacher() {
  writeRaw(K_TEACHER, JSON.stringify(state.teacher));
}

/** せんせいモードだけ：この枠の記録を消す */
export function deleteSlot(slot) {
  const m = meta();
  m.slots = m.slots.filter((s) => s.slot !== slot);
  saveMeta(m);
  for (const name of ["profile", "progress", "srs", "days", "today"]) {
    try {
      localStorage.removeItem(pk(slot, name));
    } catch {
      /* 消せなくても進む */
    }
  }
  if (state.slot === slot) state.slot = 0;
}

/** ほかの枠（子ども）の学習記録を のぞく。せんせいモードの「つまずき一覧」で使う。 */
export function readSlotSrs(slot) {
  return readJSON(pk(slot, "srs"), {}, isObj);
}

/** ほかの枠の すすみ具合を のぞく（せんせいモードの はなまる一覧で使う） */
export function readSlotProgress(slot) {
  return readJSON(pk(slot, "progress"), defProgress(), isObj);
}

/** 書き出し用（先生・保護者が紙に残すため） */
export function exportJSON() {
  return JSON.stringify(
    {
      app: "kazunomachi",
      schemaVersion: SCHEMA,
      exported: new Date().toISOString().slice(0, 10),
      // ★grade を 入れわすれて いたので、**書き出して 読みこむと
      //   3年生が 1年生に 戻って いた**（決定183）。テスト F7 が 通らない 原因。
      profile: {
        no: state.profile?.no,
        face: state.profile?.face,
        grade: state.profile?.grade,
        titles: state.profile?.titles,
      },
      progress: state.progress,
      srs: state.srs,
      days: state.days,
    },
    null,
    1,
  );
}

export function importJSON(text) {
  const data = JSON.parse(text);
  if (!data || data.app !== "kazunomachi" || !isObj(data.progress)) {
    throw new Error("この ファイルは つかえません");
  }
  state.progress = data.progress;
  // ★古い 書き出しには はなまるが ない。ここで 形を そろえる
  //   （openSlot を 通らない 入口なので、ここで やらないと undefined に なる）
  if (!isObj(state.progress.hanamaru)) state.progress.hanamaru = {};
  // ★ふるい 書き出しには 合格の しるしが ない。openSlot と 同じように、
  //   いま ひらいて いる 単元を 合格ずみに して おく（道を とじない）。
  if (!isObj(state.progress.passed)) {
    state.progress.passed = {};
    for (const id of state.progress.unlockedUnits || []) state.progress.passed[id] = true;
  }
  if (!Array.isArray(state.progress.wrongs)) state.progress.wrongs = [];
  if (typeof state.progress.fixed !== "number") state.progress.fixed = 0;
  // ★openSlot と **同じ** 直しかたを する。ここを わすれると、
  //   ふるい ひかえを よみこんだ 子が もう 建てた たてものの ぶんを
  //   もう一度 もらえる（はなまる・合格の しるしで 前に やった 事故）。
  seedMatPaid(state.progress);
  state.srs = isObj(data.srs) ? data.srs : {};
  state.days = Array.isArray(data.days) ? data.days : [];
  if (isObj(data.profile)) {
    state.profile.titles = Array.isArray(data.profile.titles) ? data.profile.titles : [];
    // ★古い 書き出しには grade が ない。その ときは いまの 学年の まま にする。
    const g = data.profile.grade | 0;
    if (g >= 1 && g <= 6) state.profile.grade = g;
  }
  saveNow();
}

/**
 * いま あそんでいる 子の 学年（1〜6）。きめていなければ 1年。
 * ★学年は「どこから はじめるか」だけを きめる（決定60）。
 *   前の学年を やり直させない。
 */
export function myGrade() {
  const g = state.profile?.grade | 0;
  return g >= 1 && g <= 6 ? g : 1;
}

/** その子の 学年を かえる（せんせいモードだけ） */
export function setMyGrade(g) {
  if (!state.profile) return;
  state.profile.grade = Math.min(6, Math.max(1, g | 0));
  save("profile");
}
