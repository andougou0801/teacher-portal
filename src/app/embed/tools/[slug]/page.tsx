import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { tools, getToolBySlug } from "@/lib/tools";
import { getVisibleToolBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/siteMeta";

export function generateStaticParams() {
  return tools
    // openDirect のツールは枠に入れずに直接開くので、このページは作らない。
    .filter((tool) => tool.status === "live" && tool.file && !tool.openDirect)
    .map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata(
  props: PageProps<"/embed/tools/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "ツール" };
  }
  // 宣伝で貼るのはこのURLなので、カードは個別ページと同じものを出す。
  // ただし中身はツールの個別ページと重なるため、検索エンジンにはそちらを正式なURLとして伝える。
  return pageMetadata({
    title: tool.name,
    description: tool.description,
    path: `/embed/tools/${slug}`,
    type: "website",
    canonicalPath: `/tools/${slug}`,
  });
}

export const revalidate = 60;

export default async function EmbedToolPage(
  props: PageProps<"/embed/tools/[slug]">,
) {
  const { slug } = await props.params;
  // 管理画面で非表示にしたツールは、配布済みのURLからも開けないようにする。
  const tool = await getVisibleToolBySlug(slug);

  if (!tool || tool.status !== "live" || !tool.file || tool.openDirect) {
    notFound();
  }

  return (
    <div className="flex h-dvh flex-col">
      <div className="flex items-center justify-between gap-2 bg-navy px-3 py-1.5 text-white">
        <span className="truncate text-xs font-bold">
          {tool.icon} {tool.name}
        </span>
        {tool.audience === "teacher" && (
          <Link
            href={`/tools/${tool.slug}`}
            className="shrink-0 text-xs opacity-80 hover:opacity-100 hover:underline"
          >
            サイトで見る →
          </Link>
        )}
      </div>
      <iframe src={tool.file} title={tool.name} className="w-full flex-1" />
    </div>
  );
}
