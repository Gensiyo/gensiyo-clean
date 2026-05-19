"use client";

import Link from "next/link";
import { useLang, type Lang } from "@/lib/lang/clientLang";
import { GEN_INVEST_ROUTES } from "@/lib/gen-invest/routing";

export default async function Page() {
  const lang = (await useLang()) as Lang;
  const title = "IRM-05 · Inertia Forecast";
  const subtitle =
    lang === "zh"
      ? "占位页：下一步将加入“惯性来源（自然形成/决策后果）+ 惯性增量预测 + 退出能量阈值”。"
      : "Placeholder: inertia sources + inertia delta forecast + exit energy threshold.";

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm opacity-75">{subtitle}</p>
      <div className="mt-6">
        <Link className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition" href={GEN_INVEST_ROUTES.irmHub}>
          ← Back
        </Link>
      </div>
    </main>
  );
}

