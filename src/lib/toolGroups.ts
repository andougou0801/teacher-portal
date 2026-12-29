import type { Tool } from "@/lib/tools";

/**
 * ツール一覧（/tools・/kids）と管理画面で使う「まとまり」。
 *
 * まとまりの順番はこのファイルで決める。まとまりの中の順番は、
 * 管理画面（/admin →「ツール」）の▲▼で決めた順のまま。
 */
type GroupDef = {
  id: string;
  /** 先生向けの一覧と管理画面に出す見出し */
  teacherTitle: string;
  /** 子ども向けの一覧に出す見出し。低学年も読めるようにひらがなで書く */
  kidsTitle: string;
  slugs: string[];
};

const GROUPS: GroupDef[] = [
  {
    id: "koumu",
    teacherTitle: "🗂 時間割・成績・校務",
    kidsTitle: "",
    slugs: [
      "timetable-maker",
      "report-comment-maker",
      "seiseki-kanri",
      "minutes-maker",
      "roster-tools",
      "kondan-scheduler",
      "yaritai-list",
    ],
  },
  {
    id: "kokugo",
    teacherTitle: "📖 国語のプリント・教材",
    kidsTitle: "📖 こくご",
    slugs: [
      "kanji-test-maker",
      "reading-text-maker",
      "genkou-maker",
      "kanji-practice",
      "kotoba-land",
      "bushu-master",
      "hyakunin-isshu",
    ],
  },
  {
    id: "sansu",
    teacherTitle: "🔢 算数・パズルのプリント",
    kidsTitle: "🔢 さんすう",
    slugs: [
      "math-unit-print-maker",
      "math-worksheet-maker",
      "calc-practice",
      "puzzle-print-maker",
      "clock-master",
      "keisan-ou",
      "written-calc-master",
      "unit-master",
      "angle-master",
      "lcm-gcd-master",
      "bunsu-fantasy",
      "shosu-quest",
      "touch-math",
    ],
  },
  {
    id: "shakai",
    teacherTitle: "🗾 社会",
    kidsTitle: "🗾 しゃかい",
    slugs: [
      "prefecture-master-game",
      "map-symbol-master",
      "history-quiz",
      "shakai-kyozai",
    ],
  },
  {
    id: "typing",
    teacherTitle: "⌨️ タイピング",
    kidsTitle: "⌨️ タイピング",
    slugs: ["typing-practice"],
  },
  {
    id: "gakkyu",
    teacherTitle: "🏫 学級づくり",
    kidsTitle: "",
    slugs: [
      "seating-chart-maker",
      "group-divider",
      "group-maker",
      "toban-maker",
      "reading-card-maker",
      "talk-card",
      "gakkyukai-poster",
      "orei-waku-maker",
      "gakki-print-maker",
      "support-cards",
    ],
  },
  {
    id: "jugyou",
    teacherTitle: "⏱ 授業中・行事で使う",
    kidsTitle: "",
    slugs: [
      "class-timer",
      "manabi-rubric",
      "lottery-tools",
      "league-tournament-maker",
    ],
  },
];

/** どのまとまりにも書いていないツール（足したばかりのものなど）の入れ先 */
const OTHER: GroupDef = {
  id: "other",
  teacherTitle: "🧩 そのほか",
  kidsTitle: "🧩 そのほか",
  slugs: [],
};

const GROUP_BY_SLUG = new Map(
  GROUPS.flatMap((group) => group.slugs.map((slug) => [slug, group] as const)),
);

export type ToolGroup = { id: string; title: string; tools: Tool[] };

/**
 * ツールをまとまりに分ける。渡した順番はまとまりの中でそのまま保ち、
 * 空のまとまりは返さない。書き忘れたツールも「そのほか」に必ず出す。
 */
export function groupTools(
  tools: Tool[],
  view: "teacher" | "kids" = "teacher",
): ToolGroup[] {
  return [...GROUPS, OTHER]
    .map((group) => ({
      id: group.id,
      title: (view === "kids" && group.kidsTitle) || group.teacherTitle,
      tools: tools.filter(
        (tool) => (GROUP_BY_SLUG.get(tool.slug) ?? OTHER).id === group.id,
      ),
    }))
    .filter((group) => group.tools.length > 0);
}

/** 2つのツールが同じまとまりに入っているか（管理画面の▲▼で使う） */
export function isSameGroup(a: Tool, b: Tool): boolean {
  return (
    (GROUP_BY_SLUG.get(a.slug) ?? OTHER).id ===
    (GROUP_BY_SLUG.get(b.slug) ?? OTHER).id
  );
}
