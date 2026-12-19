// ステージの けっか と きょうの まとめ。
// ★点数・正答率・順位は 出さない。「できるようになったこと」で見せる。
import { $, el, clear, toast } from "../util.js";
import { moya, MOYA_NAMES, hanamaru, face } from "../icons.js";
import { weaponArt } from "../weapon-art.js";
import { MATERIALS } from "../content.js";
import { state, save } from "../store.js";
import { skillMeta, unitMeta } from "../data.js";
import { buildableList } from "./town.js";
import * as session from "../session.js";
import { refreshUnlocks, openNextUnit, unitProgress, unitKeep } from "../srs.js";
import { sfx } from "../audio.js";
import { go } from "../app.js";

export function enterResult(params = {}) {
  const wrap = $("#result-wrap");
  clear(wrap);
  sfx.levelup();

  // ★合格ラインに とどかなかった 回を「クリア！」とは 言わない。
  //   かと いって「ふごうかく」「できなかった」とも 言わない（禁止ことば）。
  //   やった ことは 本当なので「おつかれさま！」で ねぎらう。
  wrap.appendChild(
    el("h2", "", `${params.title || "ぼうけん"} ${params.pass === false ? "おつかれさま！" : "クリア！"}`),
  );

  const mon = el("div", "friend-pop");
  mon.innerHTML = moya(params.monster || "kazumoya", params.newFriend ? "friend" : "sad", 140);
  wrap.appendChild(mon);

  if (params.newFriend) {
    const name = MOYA_NAMES[unitMeta(params.newFriend)?.monster] || "もやもや";
    wrap.appendChild(el("div", "", `${name}が なかまに なった！`));
    wrap.appendChild(el("p", "note", "まちで いっしょに くらすよ"));
  } else if (params.correctCount > 0) {
    wrap.appendChild(el("div", "", `${params.correctCount} もん できた`));
  } else {
    // ★「0 もん できた」とは 出さない。
    //   点でも 正答率でも ないが、0を 見せられるのは いちばん きつい。
    //   さいごまで やった ことは 本当なので、そこを 言う。
    wrap.appendChild(el("div", "", "さいごまで やりきったね"));
  }

  // ★しゅぎょうの 手ごたえ（決定186）。
  //   「まえに まちがえた その問題」に 正解した 数。0の ときは 何も 言わない。
  if (params.fixedNow > 0) {
    const fix = el("div", "fix-get");
    fix.innerHTML = `<div class="fx-name">${params.fixedNow}もん なおした！</div>
      <div class="fx-note">まえに つまずいた もんだいが できるように なったよ</div>`;
    wrap.appendChild(fix);
  }

  // ★合格ライン（本人の お願い①）。
  //   ★ことばは **たし算で 言う**。「あと2もん」は 出さない。
  //     のこりを つきつけるのは design.md で きんじて いる 寸止め。
  //   ★pass が null の 回（ふくしゅう・れんしゅう・まるつけ4問未満）は 何も 出さない。
  // はなまるが 出る 回は この1行を 出さない（合格は 言わなくても わかる）
  if (params.pass === true && !params.hanamaru) {
    wrap.appendChild(el("p", "pass-line", `${params.need}もん できたから つぎへ いけるよ`));
  } else if (params.pass === false) {
    const box = el("div", "card pass-box");
    box.appendChild(el("div", "pass-line", `${params.need}もん できたら つぎの ばしょが ひらくよ`));
    box.appendChild(el("p", "note", "もういちど やってみよう。とけた ぶんは のこって いるよ"));
    wrap.appendChild(box);
  }

  // ★はなまる（1問も まちがえずに おわらせた 回）。
  //   ・ごほうびは ない。ざいりょうも ぶきも ふえない（決定29）。
  //   ・取れなかった ときは **なにも 言わない**。「あと1問で はなまる」も 出さない。
  //     のこり1問を つきつけるのは、design.md で きんじて いる 寸止め。
  if (params.hanamaru) {
    const box = el("div", "hana-get");
    box.innerHTML = `${hanamaru(96)}
      <div class="hg-name">はなまる！</div>
      <div class="hg-note">${
        params.hanamaruFirst
          ? "ちずの この ばしょに はなまるが ついたよ"
          : "ぜんぶ じぶんで できた しるし"
      }</div>`;
    wrap.appendChild(box);
  }

  // もらった もの（決定207）。ぶき：単元を ぜんぶ ばっちり／みにつけるもの：ばっちりの 数が とどいた
  const gotBox = giftBox(params.newWeapons || [], params.newWears || []);
  if (gotBox) {
    wrap.appendChild(gotBox);
    sfx.levelup();
  }

  const gains = el("div", "gain-list");
  const got = params.gained || {};
  const keys = Object.keys(got);
  if (keys.length) {
    for (const m of keys) {
      const chip = el("div", "gain-chip");
      chip.innerHTML = `<span style="display:inline-block;width:18px;height:18px;border-radius:5px;background:${MATERIALS[m].color}"></span>${MATERIALS[m].name} +${got[m]}`;
      gains.appendChild(chip);
    }
    // ★ざいりょうが 何の ぶんか を 言う（決定191）。
    //   数だけ 出すと「たくさん もらえる 回／もらえない 回」に 見えて、
    //   どうすれば もらえるのかが 子どもに わからない。
    if (params.paidNow) {
      gains.appendChild(
        el("div", "note", params.pass === true
          ? "この たてものの ぶんが そろったよ。まちで たてられる"
          : "この たてものの はんぶん。つぎに 合格したら そろうよ"),
      );
    }
  } else {
    // ★むかしは ここが いつでも「れんしゅうだから」だった。
    //   1日12個の 上限に あたった だけの 回にも そう 出て いて、**うそ**だった。
    //   いまは ざいりょうが 単元ばらいなので、出ない 回は つぎの 3つ。
    gains.appendChild(
      el("div", "note", session.isOver()
        ? "きょうの ぶんは おわり。ここまでの ぶんは ちゃんと のこって いるよ"
        : keepLine(params.unitId)),
    );
  }
  wrap.appendChild(gains);

  const row = el("div", "row");
  // とどかなかった ときだけ「もういちど」を 先に 出す
  if (params.pass === false && params.unitId && !session.isOver()) {
    const again = el("button", "btn btn-main", "もういちど");
    again.type = "button";
    again.addEventListener("click", () => {
      go("battle", { mode: "unit", unitId: params.unitId, kind: "free" });
    });
    row.appendChild(again);
  }
  const next = el("button", params.pass === false ? "btn" : "btn btn-main", "つぎへ");
  next.type = "button";
  next.addEventListener("click", () => {
    const stages = Object.keys(state.today.stages || {}).length;
    if (session.isOver() || stages >= 3) go("summary");
    else go("map");
  });
  row.appendChild(next);
  wrap.appendChild(row);

  // ★せんせい用の にげ道。**あんしょうばんごうは きかない。**
  //   じゅぎょう中に 1台ずつ 4けたを 入れて まわる 時間は ない。
  //   ここを 押しても ひらくのは **つぎの ばしょだけ**。ざいりょうも ぶきも
  //   なかまも はなまるも ふえないので、子どもが 押しても 得は しない。
  if (params.pass === false && params.unitId) {
    const pass = el("button", "btn-teacher-pass", "せんせい：このまま つぎへ すすめる");
    pass.type = "button";
    pass.addEventListener("click", () => {
      state.progress.passed = state.progress.passed || {};
      state.progress.passed[params.unitId] = true;
      save("progress");
      refreshUnlocks();
      // ★条件を 見ない 開放も ためす。`refreshUnlocks()` だけでは
      //   すすみぐあいが たりない 子で **何も ひらかない のに**
      //   「ひらきました」と 出て いた（決定193）。
      const opened = openNextUnit(params.unitId);
      pass.disabled = true;
      toast(
        opened ? "つぎの ばしょが ひらきました" : "つぎの ばしょは もう ひらいて います",
        3000,
      );
    });
    wrap.appendChild(pass);
  }
}

/**
 * ざいりょうが もう 出ない 単元で 出す 1行。
 * ★「ここからは ちからが のびる」だけ だと、**どこへ のびるのかが
 *   見えない**。100% から さきに「わすれない」（段5。決定193）が
 *   ある ことを ここで 言う。
 */
function keepLine(unitId) {
  if (!unitId) return "この たてものの ぶんは もう そろって いるよ";
  const k = Math.round(unitKeep(unitId) * 100);
  if (unitProgress(unitId) < 1) return "この たてものの ぶんは もう そろって いるよ";
  if (k >= 100) return "ここは「わすれない」に なったよ。ちからが のびる";
  return `ここは ばっちり。くりかえすと「わすれない」に なるよ（いま ${k}%）`;
}

/** 画面から はなれる出口。紙でやる3もん（答えは書かない） */
function paperThree() {
  const seed = (state.today.items || 0) % 5;
  const sets = [
    "3 + 4 ／ 2 + 6 ／ 10 - 4",
    "5 + 2 ／ 7 - 3 ／ 10 は 6と いくつ",
    "4 + 5 ／ 9 - 2 ／ 10 は 3と いくつ",
    "2 + 7 ／ 8 - 5 ／ 6 は 2と いくつ",
    "6 + 3 ／ 10 - 7 ／ 5 は 1と いくつ",
  ];
  return sets[seed];
}

export function enterSummary() {
  const wrap = $("#summary-wrap");
  clear(wrap);
  const over = session.isOver();
  if (over) sfx.goal();
  wrap.appendChild(el("h2", "", over ? "きょうは おしまい" : "きょうの まとめ"));

  // できるようになったこと（動詞で、3つまで）
  const list = el("ul", "can-do card");
  const names = (state.today.newSkills || [])
    .map((id) => skillMeta(id)?.name)
    .filter(Boolean)
    .slice(0, 3);
  if (names.length) {
    names.forEach((n) => list.appendChild(el("li", "", `${n} が じぶんで できた`)));
  } else {
    list.appendChild(el("li", "", `${state.today.ok || 0} もん できた`));
    list.appendChild(el("li", "", "つづけると「ばっちり」に なるよ"));
  }
  wrap.appendChild(list);

  // きょう いちばん むずかしかった もんだい（できたしょうこ）
  if (state.today.hardest?.text) {
    const proof = el("div", "proof");
    proof.textContent = state.today.hardest.text;
    wrap.appendChild(el("p", "note", "きょう いちばん がんばった もんだい"));
    wrap.appendChild(proof);
  }

  // まちの かわったところ
  const built = state.today.built || [];
  if (built.length) {
    wrap.appendChild(el("div", "", `まちに ${built.length}つ たてた`));
  }

  // あしたの よこく（止めるのではなく、つぎを 見せて おわる）
  const nextB = buildableList()[0];
  if (nextB) {
    const need = Math.max(0, nextB.cost - nextB.have);
    wrap.appendChild(
      el(
        "p",
        "tomorrow",
        need === 0
          ? `あしたは ${nextB.name}を たてられるよ`
          : `あしたは ${nextB.name}まで ${MATERIALS[nextB.mat].name} あと ${need}`,
      ),
    );
  } else {
    wrap.appendChild(el("p", "tomorrow", "あしたは あたらしい ところへ いけるよ"));
  }

  if (over) {
    wrap.appendChild(
      el("p", "note", "きょうは ここまで。つづきは あしたね。"),
    );
    const paper = el("div", "card");
    paper.appendChild(el("div", "", "もっと やりたい子は、かみで この3もんを やってみよう"));
    const three = el("div", "proof", paperThree());
    paper.appendChild(three);
    wrap.appendChild(paper);
    const close = el("button", "btn btn-main", "とじる");
    close.type = "button";
    close.addEventListener("click", () => {
      sfx.close();
      go("town");
    });
    wrap.appendChild(close);
  } else {
    const back = el("button", "btn btn-main", "まちへ");
    back.type = "button";
    back.addEventListener("click", () => go("town"));
    wrap.appendChild(back);
  }
}

/**
 * もらった ぶき・みにつけるものの 知らせ（決定207）。
 * まちで あとから わたした ときにも つかう ので export する。
 */
export function giftBox(weapons, wears) {
  if (!weapons.length && !wears.length) return null;
  const box = el("div", "weapon-get");
  let html = "";
  for (const w of weapons) {
    html += `<div class="wg-item"><div class="wg-art">${weaponArt(w, 96)}</div>
      <div class="wg-name">ぶき「${w.name}」を てにいれた！</div>
      <div class="wg-note">${w.note}を ぜんぶ おぼえた しるし</div></div>`;
  }
  for (const x of wears) {
    html += `<div class="wg-item"><div class="wg-art">${face(state.profile.face, x.id, 96)}</div>
      <div class="wg-name">みにつけるもの「${x.name}」が ふえた！</div>
      <div class="wg-note">「ばっちり」が ${x.need}こに なった しるし</div></div>`;
  }
  html += `<div class="wg-where">「じぶん」の がめんで つけかえられるよ</div>`;
  box.innerHTML = html;
  return box;
}
