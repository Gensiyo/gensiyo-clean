// src/components/SiteFooter.tsx
import Link from "next/link";
import { getLangFromRequest, type Lang } from "@/lib/lang";

const footerCopy: Record<Lang, { line: string; note: string; links: {
  about: string;
  org: string;
  method: string;
  invest: string;
} }> = {
  en: {
    line: "Before irreversible steps: check conditions, not people.",
    note: "No scoring. No ranking. Human judgment remains final.",
    links: {
      about: "About",
      org: "For Organizations",
      method: "Method",
      invest: "Gen-Invest",
    },
  },
  de: {
    line: "Vor irreversiblen Schritten: Bedingungen prüfen, nicht Menschen bewerten.",
    note: "Kein Scoring. Kein Ranking. Das menschliche Urteil bleibt final.",
    links: {
      about: "About",
      org: "For Organizations",
      method: "Method",
      invest: "Gen-Invest",
    },
  },
  zh: {
    line: "在不可逆之前：检查条件，而非评判他人。",
    note: "不评分，不排名。最终判断权仍属于人。",
    links: {
      about: "About",
      org: "For Organizations",
      method: "Method",
      invest: "Gen-Invest",
    },
  },
};

export default async function SiteFooter() {
  const lang: Lang = await getLangFromRequest();
  const t = footerCopy[lang] ?? footerCopy.en;

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="text-sm font-semibold opacity-90">{t.line}</div>
        <div className="mt-2 text-xs opacity-60">{t.note}</div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs opacity-70">
          <Link href="/about" className="hover:opacity-100">
            {t.links.about}
          </Link>

          {/* ✅ 关键修复：你的页面是 /for-organizations（不是 /for-organization） */}
          <Link href="/for-organizations" className="hover:opacity-100">
            {t.links.org}
          </Link>

          <Link href="/method" className="hover:opacity-100">
            {t.links.method}
          </Link>

          {/* ✅ Gen-Invest 入口句：只放这个，不放工具页 */}
          <Link href="/gen-invest" className="hover:opacity-100">
            {t.links.invest}
          </Link>

          <span className="opacity-40">© {new Date().getFullYear()} GENSIYO</span>
        </div>
      </div>
    </footer>
  );
}

