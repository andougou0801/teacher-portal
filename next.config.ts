import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 学級レク特集の公開直後に、slugの「-rec」接尾辞をやめたときの後始末。
      ...["color-tag", "shadow-tag", "handkerchief-drop", "lion-hunt"].map((slug) => ({
        source: `/lessons/recreations/${slug}-rec`,
        destination: `/lessons/recreations/${slug}`,
        permanent: true,
      })),
      // くつとばし大会は安全面の理由で取り下げ、紙ひこうきとばし大会に置きかえた。
      {
        source: "/lessons/recreations/shoe-toss",
        destination: "/lessons/recreations/paper-plane",
        permanent: true,
      },
      // 「学校行事・年間行事」は「学級経営」にまとめた（2026-11-03）。
      {
        source: "/events",
        destination: "/classroom",
        permanent: true,
      },
      // 「文章問題メーカー」は「算数プリントメーカー」の「文章題だけのプリント」にまとめた（2026-12-28）。
      // 紹介ページと、ツール本体を直接お気に入りにしている人の両方を移す。
      ...["/tools/word-problem-maker", "/tools/word-problem-maker.html"].map((source) => ({
        source,
        destination: "/tools/math-unit-print-maker",
        permanent: false,
      })),
      // 管理画面の「ページの見出し・紹介文」は「カテゴリーとページ」にまとめた（2026-11-03）。
      {
        source: "/admin/pages",
        destination: "/admin/categories",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
