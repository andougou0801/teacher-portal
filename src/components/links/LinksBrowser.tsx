"use client";

import { useMemo, useState } from "react";
import {
  GRADES,
  REAL_SUBJECTS,
  SUBJECTS,
  SUBJECT_OTHER,
  officialLinksNote,
  type OfficialLink,
} from "@/lib/officialLinks";

/** まとまりの並び順。サイトに出す順番はここで決める。 */
const CATEGORY_ORDER: OfficialLink["category"][] = [
  "教育委員会・公的機関",
  "学年別の学習サイト",
  "プリント・ドリル",
  "教科の理解を深める",
  "教科書会社の授業サポート",
  "特別支援教育",
  "学級経営・生活指導",
  "毎日の話題（朝の会・帰りの会）",
  "ぬりえ",
  "めいろ・なぞなぞ",
];

/**
 * このページには出さないまとまり。
 * 「忙しい先生のためのページ」の3件は official_links に相乗りしているだけで、
 * 専用ページ側で使っている（006_life_terms.sql）。
 */
const HIDDEN_CATEGORIES = new Set<string>(["忙しい先生のためのページ"]);

type Props = { links: OfficialLink[] };

const ALL = "すべて";

export default function LinksBrowser({ links: allLinks }: Props) {
  const links = useMemo(
    () => allLinks.filter((l) => !HIDDEN_CATEGORIES.has(l.category)),
    [allLinks]
  );
  const [subject, setSubject] = useState<string>(ALL);
  const [grade, setGrade] = useState<string>(ALL);
  const [keyword, setKeyword] = useState("");

  /** 「その他」＝教科が決まっていないサイト */
  const isOther = (l: OfficialLink) =>
    !REAL_SUBJECTS.some((s) => l.subject?.includes(s));

  /** 実際に使われている教科だけをボタンに出す */
  const usedSubjects = useMemo(
    () =>
      SUBJECTS.filter((s) =>
        s === SUBJECT_OTHER
          ? links.some(isOther)
          : links.some((l) => l.subject?.includes(s))
      ),
    [links]
  );

  /** 実際に使われている学年だけをボタンに出す */
  const usedGrades = useMemo(
    () => GRADES.filter((g) => links.some((l) => l.grade?.includes(g))),
    [links]
  );

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return links.filter((l) => {
      if (subject === SUBJECT_OTHER) {
        if (!isOther(l)) return false;
      } else if (subject !== ALL && !l.subject?.includes(subject)) {
        return false;
      }
      if (grade !== ALL && !l.grade?.includes(grade)) return false;
      if (kw) {
        const hay = `${l.name} ${l.description} ${l.whenToUse} ${l.subject ?? ""}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [links, subject, grade, keyword]);

  const isFiltering = subject !== ALL || grade !== ALL || keyword.trim() !== "";

  const groups = useMemo(() => {
    const known = CATEGORY_ORDER.filter((c) =>
      filtered.some((l) => l.category === c)
    );
    // 並び順に入っていないまとまりも落とさずに後ろへ付ける
    const extra = [...new Set(filtered.map((l) => l.category))].filter(
      (c) => !CATEGORY_ORDER.includes(c)
    );
    return [...known, ...extra].map((c) => ({
      category: c,
      items: filtered.filter((l) => l.category === c),
    }));
  }, [filtered]);

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-sm font-bold transition-colors ${
      active
        ? "border-accent bg-accent text-white"
        : "border-line bg-white text-muted hover:border-accent hover:text-accent"
    }`;

  return (
    <>
      <div className="mb-8 rounded-2xl border border-line bg-white p-4">
        <div className="mb-3">
          <div className="mb-1.5 text-sm font-bold text-navy">教科でしぼる</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              className={chip(subject === ALL)}
              onClick={() => setSubject(ALL)}
            >
              {ALL}
            </button>
            {usedSubjects.map((s) => (
              <button
                key={s}
                type="button"
                className={chip(subject === s)}
                onClick={() => setSubject(subject === s ? ALL : s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {usedGrades.length > 0 && (
          <div className="mb-3">
            <div className="mb-1.5 text-sm font-bold text-navy">
              学年でしぼる
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                className={chip(grade === ALL)}
                onClick={() => setGrade(ALL)}
              >
                {ALL}
              </button>
              {usedGrades.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={chip(grade === g)}
                  onClick={() => setGrade(grade === g ? ALL : g)}
                >
                  {g}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[13px] text-muted">
              学年が決まっていないサイトは「すべて」で出ます。
            </p>
          </div>
        )}

        <div>
          <label
            htmlFor="link-keyword"
            className="mb-1.5 block text-sm font-bold text-navy"
          >
            言葉でさがす
          </label>
          <input
            id="link-keyword"
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="例：わり算、ごんぎつね、防災"
            className="w-full rounded-xl border border-line bg-background px-3 py-2 text-sm"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-navy">
            {filtered.length}件を表示中（全{links.length}件）
          </span>
          {isFiltering && (
            <button
              type="button"
              onClick={() => {
                setSubject(ALL);
                setGrade(ALL);
                setKeyword("");
              }}
              className="rounded-full border border-line px-3 py-1 text-sm font-bold text-muted hover:border-accent hover:text-accent"
            >
              しぼり込みを解除
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="mb-10 rounded-2xl border border-line bg-white p-6 text-center text-sm text-muted">
          条件に合うサイトが見つかりませんでした。しぼり込みを減らしてみてください。
        </p>
      )}

      {groups.map(({ category, items }) => (
        <div key={category} className="mb-10">
          <h2 className="mb-3 text-sm font-bold text-navy">
            {category}（{items.length}件）
          </h2>
          <div className="flex flex-col gap-3">
            {items.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-line bg-white p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold">{link.name}</h3>
                  {link.subject && (
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[13px] font-bold text-accent">
                      {link.subject}
                    </span>
                  )}
                  {link.grade && (
                    <span className="rounded-full bg-navy/10 px-2 py-0.5 text-[13px] font-bold text-navy">
                      {link.grade}
                    </span>
                  )}
                  <span className="rounded-full bg-background px-2 py-0.5 text-[13px] font-bold text-muted">
                    外部サイト ↗
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted">{link.description}</p>
                <p className="mt-1 text-sm font-bold text-navy">
                  使うタイミング：{link.whenToUse}
                </p>
              </a>
            ))}
          </div>
        </div>
      ))}

      <p className="text-center text-sm text-muted">{officialLinksNote}</p>
    </>
  );
}
