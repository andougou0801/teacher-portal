import type { Metadata } from "next";
import LinksBrowser from "@/components/links/LinksBrowser";
import { getOfficialLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "便利な公式サイト集 | 全国教員支援ポータル",
  description:
    "教科（国語・算数・理科・社会ほか）と学年でしぼり込める、教員向けのサイト集です。プリント・ぬりえ・なぞなぞから、教科書会社の授業サポート、朝の会で使える毎日の話題までまとめています。",
};

export const revalidate = 60;

export default async function LinksPage() {
  const officialLinks = await getOfficialLinks();
  return (
    <section className="mx-auto max-w-3xl px-8 py-14">
      <div className="mb-8 text-center">
        <div className="text-xs font-bold tracking-widest text-accent uppercase">
          Official Links
        </div>
        <h1 className="mt-2 mb-2 text-2xl font-bold">🔗 便利な公式サイト集</h1>
        <p className="mx-auto max-w-lg text-sm text-muted">
          授業準備に使えるサイトを、何ができるか・どんなときに使うかとあわせて紹介します。
          教科・学年・言葉でしぼり込めるので、明日の授業で使うものだけを探せます。
        </p>
      </div>

      <LinksBrowser links={officialLinks} />
    </section>
  );
}
