"use client";

import Link from "next/link";
import { useLang, type Lang } from "@/lib/lang/clientLang";
import { GEN_INVEST_ROUTES } from "@/lib/gen-invest/routing";

export default async function Page() {
  const lang = (await useLang()) as Lang;
  const title = "IRM-06 · Success Lock-In";
  const subtitle =
    lang === "zh"
      ? "占位页：下一步将加入“Success-Induced Lock-In + Silent Lock-In Curve + 微调策略”。"
      : "Placeholder: success-induced lock-in + silent lock-in curve + micro-adjust strategy.";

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

