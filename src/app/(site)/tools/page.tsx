import type { Metadata } from "next";
import { getVisibleTools } from "@/lib/content";
import { isForTeachers } from "@/lib/tools";
import { groupTools } from "@/lib/toolGroups";
import ToolGroupList from "@/components/ToolGroupList";

export const metadata: Metadata = {
  title: "先生の便利ツール | 全国教員支援ポータル",
  description: "採点・プリント作成・時間割など、教員の仕事をすぐ効率化できるツール一覧。",
};

export const revalidate = 60;

export default async function ToolsPage() {
  const tools = await getVisibleTools();
  const teacherTools = tools.filter(isForTeachers);
  const liveTools = teacherTools.filter((tool) => tool.status === "live");
  const plannedTools = teacherTools.filter((tool) => tool.status === "planned");

  return (
    <section className="mx-auto max-w-5xl px-8 py-14">
      <div className="mb-9 text-center">
        <div className="text-xs font-bold tracking-widest text-accent uppercase">
          Tool Portal
        </div>
        <h1 className="mt-2 mb-2 text-2xl font-bold">🧰 先生の便利ツール</h1>
        <p className="mx-auto max-w-lg text-sm text-muted">
          校務・授業の負担を減らすツールを、ブラウザですぐに使える形で公開しています。
        </p>
      </div>

      <ToolGroupList groups={groupTools(liveTools)} />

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
