'use client';

import Link from "next/link";
import type { Lang } from "@/lib/mdx";

export default function LangSwitcher({ current }: { current: Lang }) {
  const mk = (lang: Lang) => `/lang/${lang}`;

  return (
    <div className="flex items-center gap-2 text-sm">
      <Link href={mk("en")} className={current === "en" ? "font-medium" : "opacity-60 hover:opacity-100"}>
        EN
      </Link>
      <span className="opacity-30">|</span>
      <Link href={mk("de")} className={current === "de" ? "font-medium" : "opacity-60 hover:opacity-100"}>
        DE
      </Link>
      <span className="opacity-30">|</span>
      <Link href={mk("zh")} className={current === "zh" ? "font-medium" : "opacity-60 hover:opacity-100"}>
        中文
      </Link>
    </div>
  );
}

