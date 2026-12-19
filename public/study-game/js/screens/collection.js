// じぶん（アバター）・ずかん・きろく。
// ★「れんぞく○日」は 出さない。くらべるのは きのうの じぶんだけ。
import { $, el, clear } from "../util.js";
import { face, moya, MOYA_NAMES, building } from "../icons.js";
import { BUILDINGS, WEARS, TITLES, POWERS, starsFor } from "../content.js";
import { state, save, myGrade } from "../store.js";
import { units, unitMeta, skillMeta, availableSubjects, allUnits } from "../data.js";
import { masteredByPower, masteredCount, isMastered, totalByPower, isKept } from "../srs.js";
import { WEAPONS, equipped, atk, level, nextWeapon, fixedBonus, pruneUnearnedWeapons } from "../rpg.js";
import { weaponArt } from "../weapon-art.js";
import { sfx } from "../audio.js";
import { go } from "../app.js";

export function enterAvatar() {
  pruneUnearnedWeapons(); // 決定204
  if (!state.slot) {
    go("start");
    return;
  }
  const body = $("#avatar-body");
  clear(body);
  const p = state.progress;
  // 「あたらしい」の しるし（決定207）。この 画面で 1回 見たら 消す
  const fresh = new Set(p.newItems || []);
  if (fresh.size) {
    p.newItems = [];
    save("progress");
  }
  const newTag = (key) => (fresh.has(key) ? `<span class="new-tag">あたらしい</span>` : "");

  const faceBox = el("div", "avatar-face");
  faceBox.innerHTML = face(state.profile.face, p.wearing, 160);
  body.appendChild(faceBox);
  body.appendChild(el("div", "", `${state.profile.no}ばん`));

  const titles = state.profile.titles || [];
  if (titles.length) {
    const t = TITLES.find((x) => x.id === titles[titles.length - 1]);
    if (t) body.appendChild(el("div", "", `しょうごう：${t.name}`));
  }

  // ちから（星5つ。中の かずは 見せない）
  const powers = el("div", "powers card");
  for (const key of Object.keys(POWERS)) {
    const total = totalByPower(key);
    // その学期に 1つも スキルが ない力は 出さない
    // （ずっと ☆☆☆☆☆ のままだと「のびない」と 思わせてしまう）
    if (total === 0) continue;
    const n = masteredByPower(key);
    const stars = starsFor(n, total);
    const row = el("div", "power-row");
    row.innerHTML = `<span class="p-name">${POWERS[key]}</span><span class="stars">${"★".repeat(
      stars,
    )}${"☆".repeat(5 - stars)}</span>`;
    powers.appendChild(row);
  }
  body.appendChild(powers);
  body.appendChild(
    el("p", "note", "ちからは「ばっちり おぼえた」が ふえると のびるよ"),
  );
  // ★「ばっちり」の 上の 段（わすれない＝段5。決定193）。
  //   地図の % は 段2 が 天井 なので、2回 行けば 100% に なる。
  //   その さきが ある ことを ここでも 言う。
  //   ★0 の ときは 出さない。ずっと「0こ」だと「のびない」と
  //     思わせて しまう（決定183 で ★に ついて 直したのと 同じ 理由）。
  //   ★分母は 出さない。学年ぜんたいの のこりを 子どもに つきつけない。
  const keptN = myGradeUnits().filter((u) => isKept(u.unitId)).length;
  if (keptN > 0) {
    body.appendChild(
      el("p", "note", `「わすれない」に なった ところ：${keptN}こ。日を あけて やると ふえるよ`),
    );
  }

  // ぶき（単元を ぜんぶ ばっちりに すると 1本 もらえる）
  body.appendChild(el("h3", "", "ぶき"));
  const now = equipped();
  const atkCard = el("div", "card kv");
  const fb = fixedBonus();
  // ★「なおした もんだい」が こうげきりょくに なって いる ことを 見せる（決定191）。
  //   出さないと、くりかえし やった ぶんが どこにも 見えない。
  // ★ぶきは 名前だけで なく 絵で 見せる（決定204）
  atkCard.innerHTML = `<span class="atk-art">${weaponArt(now, 64)}</span><span>いまの ぶき：<b>${now.name}</b><br>こうげきりょく：<b>${atk()}</b>　レベル：<b>${level()}</b>${
    fb > 0 ? `<br>そのうち <b>+${fb}</b> は、まちがいを なおした ぶん` : ""
  }</span>`;
  body.appendChild(atkCard);
  const wgrid = el("div", "wear-grid");
  // ★ならべるのは **もって いる ぶき ＋ つぎの 1本だけ**（決定201）。
  //
  //   ぶきは 264本 ある（決定192）。ぜんぶ ならべると 3年の子の 画面に
  //   220本の わくが ならぶ ので、まず その子の 学年の 44本に しぼった（決定183）。
  //   つぎに まだ もって いない ぶきの 名前を かくした（決定197）。
  //   それでも **44個の「？？？」が ならんだ 棚**が のこり、
  //   これは 決定183 で 問題に した「取れて いない わくを かぞえる 画面」と
  //   同じ 形だった。埋めたく なる 空らんが 44個、いつでも 見えて いる。
  //
  //   棚を たたんで、見せるのは「つぎの 1本」だけに する。
  //   おどろきは のこり、「あと40個 ある」という 圧は 消える。
  const nx = nextWeapon();
  const mine = myGradeWeapons(p).filter(
    (w) => w.id === "kinobo" || (p.weapons || []).includes(w.id),
  );
  for (const w of mine) {
    const cell = el("button", "zukan-cell");
    cell.type = "button";
    cell.setAttribute("aria-pressed", String(now.id === w.id));
    cell.innerHTML = `${newTag(`w:${w.id}`)}${weaponArt(w, 56)}<span>${w.name}</span>`;
    cell.addEventListener("click", () => {
      p.weapon = w.id;
      save("progress");
      sfx.tap();
      enterAvatar();
    });
    wgrid.appendChild(cell);
  }
  if (nx) {
    // ★名前は 出さない（決定197）。下の 単元の 中みは のこす。
    //   かくすと こんどは「運で もらえる もの」に 見えて しまう（決定192）。
    const cell = el("div", "zukan-cell is-locked");
    cell.innerHTML = `<span class="w-mark w-q">？？？</span><span class="w-sub">${nx.weapon.note}</span>`;
    wgrid.appendChild(cell);
  }
  body.appendChild(wgrid);
  if (nx) {
    body.appendChild(
      el(
        "p",
        "note",
        `${nx.weapon.note}を ぜんぶ ばっちりに すると、つぎの ぶきが もらえるよ（いま ${Math.round(nx.progress * 100)}%）`,
      ),
    );
  }

  // みにつけるもの（見た目だけ。学習の じゃまを しない）
  body.appendChild(el("h3", "", "みにつけるもの"));
  const grid = el("div", "wear-grid");
  const mastered = masteredCount();
  for (const w of WEARS) {
    const has = (p.wears || []).includes(w.id);
    const btn = el("button", `zukan-cell${has ? "" : " is-locked"}`);
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(p.wearing === w.id));
    btn.innerHTML = `${newTag(`x:${w.id}`)}${face(state.profile.face, w.id, 56)}<span>${has ? w.name : `あと ${Math.max(0, w.need - mastered)}`}</span>`;
    if (has) {
      btn.addEventListener("click", () => {
        p.wearing = p.wearing === w.id ? "" : w.id;
        save("progress");
        sfx.tap();
        enterAvatar();
      });
    }
    grid.appendChild(btn);
  }
  body.appendChild(grid);
}

/**
 * その子の 学年の 単元（さんすうと こくご 両方）。
 * ★`units()` は 引数なしだと **さんすうの 全学年**を 返す。
 *   ずかんで それを つかって いたので、取れない わくが 110こ ならび、
 *   こくごの なかまは 1体も 出なかった（決定183）。
 */
function myGradeUnits() {
  const g = myGrade();
  const out = [];
  for (const subject of availableSubjects(g)) out.push(...units(subject, g));
  return out;
}

/**
 * ずかんに ならべる たてもの。
 * その子の 学年の もの ＋ **すでに 建てた もの**（前の 学年の 記録は のこす）。
 */
function myGradeBuildings(p) {
  const g = myGrade();
  return BUILDINGS.filter(
    (b) => (unitMeta(b.unit)?.grade || 1) === g || p.buildings?.[b.id]?.built,
  );
}

/**
 * ぶきの わく。その子の 学年の もの ＋ **すでに もって いる もの**
 * （前の 学年で とった ぶきは のこす。きのぼうは いつでも ある）。
 */
function myGradeWeapons(p) {
  const mine = new Set(myGradeUnits().map((u) => u.unitId));
  const have = new Set(p.weapons || []);
  return WEAPONS.filter((w) => !w.unit || mine.has(w.unit) || have.has(w.id));
}

/** ぜんぶの 学年の、さんすうと こくご 両方の 単元 */
function bothSubjects() {
  return allUnits();
}
export function enterZukan() {
  if (!state.slot) {
    go("start");
    return;
  }
  const body = $("#zukan-body");
  clear(body);
  const p = state.progress;

  body.appendChild(el("h3", "", "なかま"));
  const friends = el("div", "zukan-grid");
  // ★ここは `units()` を 引数なしで よんで いた（決定183）。
  //   既定が さんすうなので、**さんすうの 全6学年 132体**が ならび、
  //   **こくごの 132体は 1体も 出なかった**。
  //   3年の子には 110わくが ずっと「？？？」の ままで、
  //   しかも 1日おきに 遊ぶ こくごの なかまが 図かんに 1体も いなかった。
  //   → その子の 学年の 両教科（44体）だけに する。
  for (const u of myGradeUnits()) {
    const has = (p.friends || []).includes(u.unitId);
    const cell = el("div", `zukan-cell${has ? "" : " is-locked"}`);
    cell.innerHTML = `${moya(u.monster, has ? "friend" : "normal", 56)}<span>${
      has ? MOYA_NAMES[u.monster] || "なかま" : "？？？"
    }</span>`;
    friends.appendChild(cell);
  }
  body.appendChild(friends);

  body.appendChild(el("h3", "", "たてもの"));
  const builds = el("div", "zukan-grid");
  // ★`BUILDINGS` ぜんぶ（264棟）を ならべて いた（決定183）。
  //   3年の子が 建てられるのは 44棟 なので、**220わくが ずっと「？？？」**。
  //   まち の 画面（town.js）は ちゃんと 学年で しぼって いるのに、
  //   ずかんだけ しぼって いなかった。
  //   ★前の 学年で 建てた ものは のこす（きろくなので 消さない）。
  for (const b of myGradeBuildings(p)) {
    const info = p.buildings[b.id];
    const cell = el("div", `zukan-cell${info?.built ? "" : " is-locked"}`);
    cell.innerHTML = `${building(b.shape, info?.color || 0, 56)}<span>${info?.built ? b.name : "？？？"}</span>`;
    builds.appendChild(cell);
  }
  body.appendChild(builds);

  body.appendChild(el("h3", "", "できるように なったこと"));
  const skills = el("div", "card");
  const done = [];
  // ★ここも さんすうしか 見て いなかった（決定183）。
  //   こくごで「ばっちり」に した ことが 1つも 出て いなかった。
  //   ここは **学年で しぼらない**（前の 学年で できた ことも のこす）。
  for (const u of bothSubjects()) {
    for (const s of u.skills || []) {
      if (isMastered(s.id)) done.push(`${s.name}（${u.title}）`);
    }
  }
  if (done.length) {
    const ul = el("ul", "can-do");
    done.forEach((d) => ul.appendChild(el("li", "", d)));
    skills.appendChild(ul);
  } else {
    skills.appendChild(el("div", "note", "まだ ないよ。ぼうけんに いこう！"));
  }
  body.appendChild(skills);
  body.appendChild(el("p", "note", "とりのこしは いつでも あとから あつめられるよ"));
}

export function enterRecord() {
  if (!state.slot) {
    go("start");
    return;
  }
  const body = $("#record-body");
  clear(body);

  const doneDays = new Set((state.days || []).filter((d) => d.items > 0).map((d) => d.d));
  if ((state.today?.items || 0) > 0) doneDays.add(state.today.day);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();

  body.appendChild(el("h3", "", `${month + 1}がつ`));
  const cal = el("div", "cal card");
  ["にち", "げつ", "か", "すい", "もく", "きん", "ど"].forEach((w) => {
    const h = el("div", "is-pad", w);
    cal.appendChild(h);
  });
  for (let i = 0; i < first.getDay(); i++) cal.appendChild(el("div", "is-pad", ""));
  for (let d = 1; d <= days; d++) {
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    // ★日づけは ぜんぶ 残す（決定201）。
    //   前は あそんだ日の 日づけを ⭐で **置きかえて** いたので、
    //   あそばなかった日だけが 数字で のこり、**穴**に 見えて いた。
    //   ふくしゅうの 間が 14日・30日と あくのは **よく おぼえた しるし**なのに、
    //   いちばん よく 仕上がった子の カレンダーが いちばん 穴だらけに 見える、
    //   という さかさまが おきて いた（design.md「ストリーク表示は 入れない」）。
    //   日づけの 下に 小さく ⭐を そえる だけに する。
    const done = doneDays.has(key);
    const cell = el("div", done ? "is-done" : "");
    cell.appendChild(el("span", "cal-d", String(d)));
    if (done) cell.appendChild(el("span", "cal-star", "⭐"));
    cell.title = String(d);
    cal.appendChild(cell);
  }
  body.appendChild(cal);

  const total = (state.days || []).reduce((a, d) => a + (d.ok || 0), 0) + (state.today?.ok || 0);
  const newTotal = new Set();
  (state.days || []).forEach((d) => (d.newSkills || []).forEach((s) => newTotal.add(s)));
  (state.today?.newSkills || []).forEach((s) => newTotal.add(s));

  const card = el("div", "card kv");
  // ★「なおした もんだい」は **へらない 数**（決定186）。
  //   まちがえた 数は 出さない。出すと 0に する ための 数に なる。
  const fixed = state.progress?.fixed || 0;
  // ★0の あつかいを そろえる（決定200）。「なおした もんだい」は 0の とき
  //   出さないのに、すぐ となりの「できるように なったこと」は 0でも 出て いた。
  //   段が 上がるのは 1日1段なので **はじめの日は かならず 0**。
  //   はじめて ひらいた 子が いちばん さいしょに 見る 数が 0に なって いた。
  card.innerHTML = [
    `いままでに できた もんだい： <b>${total}</b>もん`,
    newTotal.size > 0 ? `できるように なったこと： <b>${newTotal.size}</b>こ` : "",
    fixed > 0 ? `なおした もんだい： <b>${fixed}</b>もん` : "",
  ]
    .filter(Boolean)
    .join("<br>");
  body.appendChild(card);

  if (newTotal.size) {
    const ul = el("ul", "can-do card");
    [...newTotal]
      .map((id) => skillMeta(id)?.name)
      .filter(Boolean)
      .forEach((n) => ul.appendChild(el("li", "", n)));
    body.appendChild(ul);
  }
  body.appendChild(el("p", "note", "きょう できた ぶんは、ここに ⭐ が つくよ"));
}

export { unitMeta };
