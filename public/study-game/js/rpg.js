// RPGの手ごたえ（第1段：敵のHP・武器・レベル）
//
// ★いちばん大事な決まり
//   もやもやのHP = こうげきりょく × (1体の問題数 + 3)
//   こうげきりょくが 式の両がわに 入っているので、
//   武器を どれだけ 強くしても HPが 同じだけ 上がり、
//   **1体を たおすのに かかる 問題数は かわらない**。
//   （強くなるほど 勉強の量が へる、という さかさまを ふせぐため）
//
// 第2段で入れる予定：けいけんち・MP・必殺技
// 第3段で入れる予定：つえのきたえ・なかまのどうぐ
import { state, save, myGrade } from "./store.js";
import { masteredCount, unitProgress } from "./srs.js";
import { units, availableSubjects, unitMeta } from "./data.js";
export { WEAPONS } from "./weapons.js";
import { WEAPONS } from "./weapons.js";

/** 1体あたりの問題数（学年で決まる。強さでは かわらない） */
export const QUESTIONS_BY_GRADE = { 1: 8, 2: 8, 3: 10, 4: 10, 5: 12, 6: 12 };

/** HPの倍率（問題数 + 3） */
export const HP_MARGIN = 3;

export const weaponById = (id) => WEAPONS.find((w) => w.id === id) || WEAPONS[0];
export const weaponForUnit = (unitId) => WEAPONS.find((w) => w.unit === unitId) || null;

/**
 * レベル＝「ばっちり おぼえた」スキルの数 ＋ 1。
 * 第1段では けいけんちを 作らない（画面に 出す数字を ふやしすぎないため）。
 * 1学期の おわりで だいたい Lv20〜24 になる。
 */
export function level() {
  return 1 + masteredCount();
}

/** いま もっている 武器のうち、つけているもの */
export function equipped() {
  const id = state.progress?.weapon;
  const have = state.progress?.weapons || [];
  if (id && (id === "kinobo" || have.includes(id))) return weaponById(id);
  return WEAPONS[0];
}

/** まちがえた 問題を 直した 数（5つで こうげきりょく +1） */
export function fixedBonus() {
  return Math.floor((state.progress?.fixed || 0) / 5);
}

/**
 * こうげきりょく＝1問で けずれる HPの量。
 *
 * ★「何度も 取りくんだ ぶん」は ここに 出す（決定191）。
 *   ざいりょうは 単元を 1つ 通すたび 1棟ぶんで 止まるので、
 *   おなじ 単元を もう一度 やっても ざいりょうは ふえない。
 *   かわりに「まちがえた 問題を 直した 数」が ここに たまる。
 * ★これを 足しても **1体を たおすのに かかる 問題数は かわらない**。
 *   もやもやの HP ＝ こうげきりょく ×（問題数＋3）なので、
 *   こうげきりょくが 上がれば HPも 同じだけ 上がる（この ファイルの 先頭の きまり）。
 *   強く なるほど 勉強が へる、という さかさまに ならない。
 */
export function atk() {
  return 10 + 2 * (level() - 1) + equipped().atk + fixedBonus();
}

/** その学年の「1体の問題数」 */
export function questionsPerMonster(grade = 1) {
  return QUESTIONS_BY_GRADE[grade] || 8;
}

/** もやもやのHP（問題数が かわらないことの 保証） */
export function monsterHp(questions) {
  return atk() * (questions + HP_MARGIN);
}

/**
 * 単元を ぜんぶ ばっちりに した子に、武器を わたす。
 * わたしたものを 返す（なければ null）。
 */
export function grantWeaponIfCleared(unitId) {
  const w = weaponForUnit(unitId);
  if (!w) return null;
  const p = state.progress;
  p.weapons = p.weapons || [];
  if (p.weapons.includes(w.id)) return null;
  if (unitProgress(unitId) < 1) return null;
  p.weapons.push(w.id);
  // 強いほうを じどうで つける（子どもが まよわないように）
  if (w.atk >= equipped().atk) p.weapon = w.id;
  save("progress");
  return w;
}

/**
 * もらう 条件を みたして いない ぶきを 外す（決定204）。
 * ★むかしの start.js が 2年いじょうの 子に 264本 ぜんぶ わたして いた。
 *   その 子の 記録に のこって いる ぶんを、まちに 入る たびに 片づける。
 * ★「もらって いない」の 見分け方は **その 単元の スキルに 1問も 記録が ない** こと。
 *   ほんとうに もらった ぶきは 単元を ぜんぶ ばっちりに して いるので、
 *   どの スキルにも 記録が ある。段が 下がって unitProgress が 1を 割っても 消さない
 *   （もらった ものを あとから 取り上げるのは 約束やぶり）。
 * @returns {number} 外した 本数
 */
export function pruneUnearnedWeapons() {
  const p = state.progress;
  if (!p || !Array.isArray(p.weapons) || !p.weapons.length) return 0;
  const srs = state.srs || {};
  const keep = p.weapons.filter((id) => {
    const w = weaponById(id);
    if (!w || !w.unit) return id === "kinobo";
    const skills = unitMeta(w.unit)?.skills || [];
    if (!skills.length) return true;
    return skills.some((s) => (srs[s.id]?.seen || 0) > 0);
  });
  const removed = p.weapons.length - keep.length;
  if (!removed) return 0;
  p.weapons = keep;
  if (p.weapon && p.weapon !== "kinobo" && !keep.includes(p.weapon)) {
    // つけて いた ものが 消えたら、もって いる 中で いちばん 強い ものに
    const best = keep.map(weaponById).filter(Boolean).sort((a, b) => b.atk - a.atk)[0];
    p.weapon = best ? best.id : "kinobo";
  }
  save("progress");
  return removed;
}

/** まだ もっていない武器のうち、つぎに もらえるもの（地図の予告に つかう） */
export function nextWeapon() {
  const have = new Set(state.progress?.weapons || []);
  // ★`units()` を 引数なしで よんで いた。きていは **さんすうの 全6学年**なので、
  //   3年の子にも 国語を やって いる子にも「つぎは かずのつえ（1年）」と
  //   出て いた（決定183 と おなじ まちがい）。その子の 学年の 両教科だけ 見る。
  for (const subject of availableSubjects(myGrade())) {
    for (const u of units(subject, myGrade())) {
      const w = weaponForUnit(u.unitId);
      if (w && !have.has(w.id)) return { weapon: w, unitId: u.unitId, progress: unitProgress(u.unitId) };
    }
  }
  return null;
}
