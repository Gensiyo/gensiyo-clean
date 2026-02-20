"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

type Props = {
  locale?: "en" | "de" | "zh";
  headline?: string; // 来自 markdown 的那句
};

export default function MirrorHero({ locale = "en", headline }: Props) {
  const { t } = useTranslation();

  // 如果你用 /en/xxx 这种 i18n 路由，把 base 改成 `/${locale}/mirror`
  const base = "/mirror";

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-8 md:p-10">
      <div className="text-2xl md:text-3xl font-semibold tracking-tight">Mirror</div>

      <div className="mt-6 whitespace-pre-line text-lg md:text-xl leading-relaxed opacity-90">
        {headline ?? t("mirror.index.line")}
      </div>

      <div className="mt-10 flex flex-col sm:flex-row gap-3">
        <Link
          href={`${base}/mvp`}
          className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
        >
          {t("mirror.cta.mvp")}
        </Link>

        <Link
          href={`${base}/questions`}
          className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
        >
          {t("mirror.cta.questions")}
        </Link>
      </div>

      <div className="mt-4 text-xs opacity-70">
        {t("mirror.cta.note")}
      </div>
    </div>
  );
}

