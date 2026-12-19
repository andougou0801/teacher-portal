// ちず。きょう行ける ところは3つだけ（えらぶのは 子ども）。
// ★なにが もらえるかは 先に見せる（運ではないから 予告できる）。
import { $, el, clear, dayKey } from "../util.js";
import { moya, icon, hanamaru } from "../icons.js";
import { MATERIALS, BUILDINGS } from "../content.js";
import { state, myGrade } from "../store.js";
import { unitMeta, availableSubjects } from "../data.js";
import { strandPath } from "../strands.js";
import { todaySubject, subjectOfUnit, townName, forcedSubject, canSwitchSubject } from "../subject.js";
import { isDebug } from "../debug.js";
import { dueSkills, focusUnit, focusKind, unitProgress, unitKeep, wrongCount, MASTER_STAGE } from "../srs.js";
import { weaponForUnit } from "../rpg.js";
import { weaponArt } from "../weapon-art.js";
import * as session from "../session.js";
import { go } from "../app.js";
import { sfx } from "../audio.js";

/**
 * その単元を やると もらえる ざいりょう。
 * ★**たてものの ざいりょうから そのまま 作る。**手で 書いた 表に して いたら、
 *   82単元の うち **66単元が 書きもれて いた**。書きもれた 単元は
 *   `|| "ki"` に おちるので、**ちずでは「き」と 予告するのに、
 *   じっさいに もらえるのは べつの ざいりょう**に なって いた
 *   （2026-12-03 に 気づいた。u06 は 表が glass、たてものは nendo で、
 *     ぜんぶ 解いても ゼロのいずみが たてられない 状態だった）。
 *   たてものの ざいりょうから 引けば、**単元を やれば その たてものが たつ**が
 *   かならず 成り立ち、単元を ふやしても 書きもれない。
 */
const REWARD_BY_UNIT = Object.fromEntries(BUILDINGS.map((b) => [b.unit, b.mat]));

/**
 * 単元1つの ぐあいを あらわす 1行。
 * ★100% に なった あとも「100% すすんだ」と 出しつづけると、
 *   そこから 先が **ある ことに 気づけない**。100% から さきは
 *   「わすれない」（段5。決定193）を 出す。
 */
/**
 * その単元の ぶきが **まだ もらえて いない** なら、その ぶき（決定208）。
 * もう もって いる／ぶきの ない 単元は null。
 */
function weaponToEarn(id) {
  const w = weaponForUnit(id);
  if (!w || (state.progress.weapons || []).includes(w.id)) return null;
  return w;
}

/**
 * きょう もう一度 やっても「ばっちり」に ちかづかない 単元か（決定208）。
 * ★スキルの 段は **1日に 1段**しか 上がらない（srs.js answer）。
 *   まだ ばっちりで ない スキルが ぜんぶ きょう 1段 上がって いたら、
 *   きょう ここを もう一度 やっても すすまない。それを だまって えらばせると、
 *   「ぶきの ために がんばったのに 何も かわらない」に なる。
 */
function waitsForTomorrow(id) {
  const skills = unitMeta(id)?.skills || [];
  const today = dayKey();
  const left = skills.filter((s) => (state.srs[s.id]?.stage || 0) < MASTER_STAGE);
  return left.length > 0 && left.every((s) => state.srs[s.id]?.stageDay === today);
}

/** ぶきの 予告（名前は 出さない＝決定197。かげ絵で 見せる） */
function weaponHint(id) {
  const w = weaponToEarn(id);
  if (!w) return "";
  const msg = waitsForTomorrow(id)
    ? "あした また やると、ぶきに ちかづくよ"
    : "ぜんぶ ばっちりに すると、ぶきが もらえる";
  return `<span class="sc-weapon"><span class="sc-wp-art">${weaponArt(w, 34)}</span><span>${msg}</span></span>`;
}

function unitLine(id) {
  const p = unitProgress(id);
  if (p < 1) return `${Math.round(p * 100)}% すすんだ`;
  const k = Math.round(unitKeep(id) * 100);
  return k >= 100 ? "わすれない に なった" : `ばっちり。わすれない ${k}%`;
}

/**
 * 「きょうの しごと」の 下の 1行。**なぜ この単元なのか**を 書く。
 * ★`focusUnit()` は、ひらいて いる 単元が ぜんぶ 100% に なると
 *   日づけで 順ぐりに **すでに 100% の 単元**を 出す。
 *   いままで 理由を 出して いなかったので、子どもには
 *   「なぜか 前に やった ところに もどされた」と しか 見えなかった。
 */
function focusSub(id) {
  const kind = focusKind(subjectOfUnit(id));
  if (kind === "keep") return `たしかめる 日・${unitLine(id)}`;
  if (kind === "back") return `もどって しあげる 日・${unitLine(id)}`;
  return `きょうの しごと・${unitLine(id)}`;
}

/**
 * その単元に はなまるが ついているか。
 * ★ついて いない 単元には **なにも 出さない**（からの わくを 作らない）。
 *   「まだ ない」が ならぶと、取れて いない ことを かぞえる 画面に なる。
 * ★「あと1問で はなまる」も 出さない（design.md の 寸止め きんし）。
 */
function hasHanamaru(unitId) {
  return !!state.progress.hanamaru?.[unitId];
}

/** 単元の えに はなまるを かさねる（よこ幅を つかわない ので 字が おれない） */
function withHanamaru(iconHtml, unitId) {
  if (!unitId || !hasHanamaru(unitId)) return iconHtml;
  return `${iconHtml}<span class="sc-hana">${hanamaru(44)}<span class="visually-hidden">はなまる</span></span>`;
}

export function enter() {
  if (!state.slot) {
    go("start");
    return;
  }
  const body = $("#map-body");
  clear(body);

  // ★おわって いたら、ここで 止める（決定201）。
  //   前は「ここからは れんしゅう」と 書いて、いくらでも 入れて いた。
  if (session.isOver()) {
    const note = el("div", "card");
    note.innerHTML =
      "<b>きょうの ぶんは おわりました。</b><br>よく がんばったね。きょうは ここまで。あしたも まってるよ。";
    body.appendChild(note);
    const back = el("button", "btn btn-main", "まちへ もどる");
    back.type = "button";
    back.addEventListener("click", () => go("town"));
    body.appendChild(back);
    return;
  }

  // きょうの教科（じどうで 交互。せんせいモードで 片方に 固定できる）
  // ★この関数の 下のほうで open を べつの いみで つかっている。
  //   同じ名前に すると アプリ ぜんたいが 止まる（const の 二重宣言）。
  // ★学年を わたす。わたさないと **ぜんぶの 学年**の 教科が 出て しまい、
  //   3年の子に（まだ 1単元も ない）ことばのまちが 出る。
  const openSubjects = availableSubjects(myGrade());
  // ちずは いつも「いま 見ている まち」に あわせる
  const picked = forcedSubject();
  const keep = picked && openSubjects.includes(picked) && (isDebug() || canSwitchSubject(openSubjects));
  const subject = keep ? picked : todaySubject(openSubjects);
  const due = dueSkills();
  const focus = focusUnit(subject);
  const done = state.today.stages || {};

  // ★「きょうは さんすうの ひ」とは 書かない。
  //   自分で となりの まちへ 行けるので、日づけの話を すると ちぐはぐに なる。
  //   いま どこに いるかを 出す。
  if (openSubjects.length > 1) {
    const head = el("div", "card kv");
    head.innerHTML = `ここは <b>${townName(subject)}</b>`;
    body.appendChild(head);
  }

  // ① ふくしゅう
  // ★まちがえた 問題が ある 日は、期限の 来た スキルが 0でも ここを 出す。
  //   そうしないと「なおしたい 問題が あるのに 行ける ところが ない」日が できる。
  const wrongs = wrongCount();
  if (due.length > 0 || wrongs > 0) {
    body.appendChild(
      stageCard({
        key: "review",
        title: "もういちどの もり",
        // ★「まちがえた 数」を そのまま 出さない（へらす ための 数に なる）。
        //   まえに つまずいた ものに **会いに いく** 言い方に する。
        sub: wrongs > 0
          ? "まえに つまずいた もんだいに もういちど"
          : `もういちど やる もんだい ${due.length}もん`,
        iconHtml: moya("osaraimoya", "normal", 64),
        reward: "nendo",
        done: !!done.review,
        onGo: () => go("battle", { mode: "review" }),
      }),
    );
  }

  // ② きょうの しごと
  const fm = unitMeta(focus);
  if (fm) {
    body.appendChild(
      stageCard({
        key: `focus:${focus}`,
        // ★「きょうの しごと：」を 題から はずした。
        //   392px では「きょうの しご／と：かけ算の／きまり」で **4行**に なり、
        //   ちずが 1画面に おさまらなく なって いた。
        //   いま 何を するかは 下の 1行で 分かる。
        title: fm.title,
        sub: focusSub(focus),
        iconHtml: withHanamaru(moya(fm.monster, "normal", 64), focus),
        reward: REWARD_BY_UNIT[focus] || "ki",
        done: !!done[`focus:${focus}`],
        onGo: () => go("battle", { mode: "unit", unitId: focus, kind: "focus" }),
      }),
    );
    // ★単元の つながり（決定187）。きょうの しごとの すぐ下に 置く。
    //   すじが ない 単元（〇年の まとめ・国語）では 出さない。
    const path = strandPath(focus);
    if (path) body.appendChild(strandCard(path));
  }

  // ③ えらんで ぼうけん（ひらいている単元から じぶんで えらぶ）
  const open = (state.progress.unlockedUnits || [])
    .filter((u) => u !== focus && subjectOfUnit(u) === subject);
  if (open.length) {
    const card = el("button", "stage-card");
    card.type = "button";
    // ★ぶきが もらえる ところが あれば、ここで 先に 知らせる（決定208）。
    //   ふくしゅうに 足を はこぶ 理由に なる。
    const earnable = open.some((u) => weaponToEarn(u));
    card.innerHTML = `
      <span class="sc-icon">${icon("car", 64)}</span>
      <span class="sc-main">
        <span class="sc-title">えらんで ぼうけん</span>
        <span class="sc-sub">${earnable ? "いった ところを もういちど。ぶきが もらえる ところも あるよ" : "いった ところを もういちど。ざいりょうを えらべる"}</span>
      </span>`;
    card.addEventListener("click", () => openPicker(open));
    body.appendChild(card);
  }

  const back = el("p", "note", "ぜんぶ いかなくても だいじょうぶ。1つでも おわったら きろくに のこるよ。");
  body.appendChild(back);
}

/**
 * ならんだ 4つの 題が「おなじ ことば（ちがう ところ）」の かたちの ときだけ、
 * **かっこの 中だけ**に する。
 *
 * ★かん字の すじは 32単元 ぜんぶが「かん字を よむ（…）」なので、
 *   そのままだと 同じ 行が 4つ ならんで、つながりが 読めない。
 *   「かけ算の ひっ算（2けた×1けた）」が 3つ ならぶ ところも おなじ。
 * ★けずるのは **ぜんぶの 題が「（」で わかれて「）」で おわる**ときだけ。
 *   それ以外で けずると「かたかなを よむ」が「を よむ」に なって しまう
 *   （「かたかな」が そろって いる だけで、ことばの 切れ目では ない）。
 */
function shortLabels(titles) {
  if (titles.length < 2) return titles;
  if (!titles.every((t) => t.endsWith("）"))) return titles;
  const min = Math.min(...titles.map((t) => t.length));
  let head = 0;
  while (head < min && titles.every((t) => t[head] === titles[0][head])) head++;
  if (head < 4 || titles[0][head - 1] !== "（") return titles;
  const cut = titles.map((t) => t.slice(head, t.length - 1).trim());
  return cut.every((t) => t.length >= 2) ? cut : titles;
}

/**
 * 「つながり」の カード。まえ2つ・いま・つぎ1つ だけ。
 * ★押せない。ここから 前の 学年へ 行かせる ための ものでは ない（決定60）。
 * ★学年を かならず 書く。おなじ 題の 単元が 学年を またいで ある ため
 *   （2年と3年の「かけ算の きまり」、3年と4年の「小数の たし算・ひき算」など）、
 *   題だけだと 同じ ものが 2回 ならんで 見える。
 * ★「あと〇単元」は 出さない。すじ ぜんたいの 長さも 見せない。
 */
function strandCard(path) {
  const card = el("div", "card strand");
  card.appendChild(el("div", "st-head", `つながり：${path.name}`));
  const rows = [...path.before, path.now, ...(path.next ? [path.next] : [])];
  const labels = shortLabels(rows.map((u) => u.title));
  const list = el("ol", "st-list");
  const row = (u, i, kind, tag) => {
    const li = el("li", `st-${kind}`);
    li.innerHTML = `<span class="st-g">${u.grade}年</span><span class="st-t">${labels[i]}</span>${
      tag ? `<span class="st-tag">${tag}</span>` : ""
    }`;
    return li;
  };
  let i = 0;
  for (const u of path.before) list.appendChild(row(u, i++, "before", ""));
  list.appendChild(row(path.now, i++, "now", "いま"));
  if (path.next) list.appendChild(row(path.next, i++, "next", "つぎ"));
  card.appendChild(list);
  // ★「ここまで やって きた」とは 書かない。3年から はじめた 子は
  //   1年・2年の 単元を この ゲームでは やって いない（うそに なる）。
  card.appendChild(
    el("p", "note", "いま やって いる ことは、ここから つづいて いるよ"),
  );
  return card;
}

function stageCard({ title, sub, iconHtml, reward, done, onGo }) {
  const card = el("button", `stage-card${done ? " is-done" : ""}`);
  card.type = "button";
  card.innerHTML = `
    <span class="sc-icon">${iconHtml}</span>
    <span class="sc-main">
      <span class="sc-title">${title}</span>
      <span class="sc-sub">${sub}</span>
    </span>
    <span class="sc-reward"><i style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${MATERIALS[reward].color}"></i>${MATERIALS[reward].name}</span>`;
  card.addEventListener("click", () => {
    sfx.tap();
    onGo();
  });
  return card;
}

function openPicker(openUnits) {
  const overlay = $("#overlay");
  overlay.hidden = false;
  clear(overlay);
  const sheet = el("div", "sheet");
  sheet.innerHTML = "<h3>どこへ いく？</h3>";
  // ★ならびは「きょう やると ぶきに ちかづく ところ」→「あした やると ちかづく ところ」→ そのほか（決定208）。
  //   おなじ なかでは ひらいた じゅんの まま。
  const rank = (id) => (!weaponToEarn(id) ? 2 : waitsForTomorrow(id) ? 1 : 0);
  const sorted = openUnits.map((id, i) => ({ id, i })).sort((a, b) => rank(a.id) - rank(b.id) || a.i - b.i);
  for (const { id } of sorted) {
    const m = unitMeta(id);
    if (!m) continue;
    const btn = el("button", "stage-card");
    btn.type = "button";
    btn.style.marginBottom = "10px";
    btn.innerHTML = `
      <span class="sc-icon">${withHanamaru(moya(m.monster, "normal", 56), id)}</span>
      <span class="sc-main"><span class="sc-title">${m.title}</span>
      <span class="sc-sub">${unitLine(id)}</span>${weaponHint(id)}</span>
      <span class="sc-reward"><i style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${MATERIALS[REWARD_BY_UNIT[id] || "ki"].color}"></i>${MATERIALS[REWARD_BY_UNIT[id] || "ki"].name}</span>`;
    btn.addEventListener("click", () => {
      overlay.hidden = true;
      go("battle", { mode: "unit", unitId: id, kind: "free" });
    });
    sheet.appendChild(btn);
  }
  const close = el("button", "btn", "とじる");
  close.type = "button";
  close.addEventListener("click", () => {
    overlay.hidden = true;
  });
  sheet.appendChild(close);
  overlay.appendChild(sheet);
}

export { REWARD_BY_UNIT };
