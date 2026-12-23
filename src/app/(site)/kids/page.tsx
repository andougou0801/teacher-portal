import type { Metadata } from "next";
import { getVisibleTools } from "@/lib/content";
import { isForKids } from "@/lib/tools";
import { groupTools } from "@/lib/toolGroups";
import ToolGroupList from "@/components/ToolGroupList";

export const metadata: Metadata = {
  title: "子どもの便利ツール | 全国教員支援ポータル",
  description:
    "漢字・計算・タイピングなど、子どもが学校でも家でも使える学習ツールをまとめるページです。登録も料金もいりません。",
};

export const revalidate = 60;

export default async function KidsPage() {
  const tools = await getVisibleTools();
  const kidsTools = tools.filter(isForKids);
  const liveTools = kidsTools.filter((tool) => tool.status === "live");
  const plannedTools = kidsTools.filter((tool) => tool.status === "planned");

  return (
    <section className="mx-auto max-w-5xl px-8 py-14">
      <div className="mb-8 text-center">
        <div className="text-xs font-bold tracking-widest text-accent uppercase">
          For Kids
        </div>
        <h1 className="mt-2 mb-2 text-2xl font-bold">🎮 子どもの便利ツール</h1>
        <p className="mx-auto max-w-lg text-sm text-muted">
          漢字・計算・タイピングなど、子どもが学校でも家でも楽しく使える学習ツールをここに集めます。
          大きなボタンとシンプルな操作で、スマホ・タブレットでも使いやすい形を目指します。
        </p>
        {/* このサイトは先生向けだが、ここのツールは家庭でもそのまま使える。
            保護者に向けて一度だけ説明する（2026-12-23、運営者の指示）。 */}
        <p className="mx-auto mt-4 max-w-lg rounded-2xl border border-line bg-white px-5 py-3.5 text-left text-sm text-muted">
          <strong className="text-navy">おうちの方へ：</strong>
          どのツールも<strong className="text-navy">登録なし・無料</strong>で、
          おうちの学習にそのままお使いいただけます。
          打ちこんだ内容や記録は、お使いの端末の中だけで処理し、外に送ることはありません。
        </p>
      </div>

      <ToolGroupList groups={groupTools(liveTools, "kids")} />

      {plannedTools.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 text-center text-sm font-bold text-navy">
            作成予定のツール
          </h2>
          <div className="grid gap-3.5 md:grid-cols-3">
            {plannedTools.map((tool) => (
              <div
                key={tool.slug}
                className="flex flex-col gap-1.5 rounded-2xl border border-dashed border-line bg-white p-4 opacity-80"
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <span>{tool.icon}</span>
                  {tool.name}
                </div>
                <p className="text-sm text-muted">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
