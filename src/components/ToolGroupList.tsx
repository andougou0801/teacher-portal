import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import { getCategoryBorderColor } from "@/lib/categoryColor";
import type { ToolGroup } from "@/lib/toolGroups";
import { toolOpenPath, type Tool } from "@/lib/tools";

/** ツール一覧。上の目次を押すと、そのまとまりまで飛ぶ（/tools と /kids で共通） */
export default function ToolGroupList({ groups }: { groups: ToolGroup[] }) {
  return (
    <>
      <nav aria-label="ツールの目次" className="mb-10 flex flex-wrap justify-center gap-2">
        {groups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="rounded-full border border-line bg-white px-3.5 py-2 text-sm font-bold text-navy hover:border-accent hover:text-accent"
          >
            {group.title}（{group.tools.length}）
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-12">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="mb-4 border-b-2 border-line pb-2 text-lg font-bold text-navy">
              {group.title}
            </h2>
            <div className="grid gap-4.5 md:grid-cols-3">
              {group.tools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-line border-l-4 bg-white ${getCategoryBorderColor(tool.tags[0])}`}
    >
      <div className="relative flex h-24 items-center justify-center bg-gradient-to-br from-[#EAF2FA] to-[#DCE6F1] text-3xl text-navy">
        {tool.icon}
        <FavoriteButton
          kind="tool"
          slug={tool.slug}
          className="absolute top-1 right-1 bg-white/70"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          {tool.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="rounded-full bg-[#EAF2FA] px-2.5 py-0.5 text-[13px] font-bold text-navy hover:bg-accent hover:text-white"
            >
              {tag}
            </Link>
          ))}
        </div>
        <h3 className="text-sm font-bold">{tool.name}</h3>
        <p className="flex-1 text-sm text-muted">{tool.description}</p>
        <div className="flex items-center gap-1 text-[13px] font-bold text-good">
          ✓ 開発者本人による自作ツール
        </div>
      </div>
      <a
        href={toolOpenPath(tool)}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-cta py-3 text-center text-sm font-bold text-white hover:bg-cta-dark"
      >
        ツールを開く（新しいタブ）
      </a>
      <Link
        href={`/tools/${tool.slug}`}
        className="border-t border-line py-2 text-center text-[13px] font-bold text-accent hover:bg-background"
      >
        くわしく見る
      </Link>
    </div>
  );
}
