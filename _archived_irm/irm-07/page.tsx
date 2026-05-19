"use client";

import Link from "next/link";
import { useLang, type Lang } from "@/lib/lang/clientLang";
import { GEN_INVEST_ROUTES } from "@/lib/gen-invest/routing";

export default async function Page() {
  const lang = (await useLang()) as Lang;
  const title = "IRM-07 · Strategic Freedom Check";
  const subtitle =
    lang === "zh"
      ? "占位页：下一步将加入“False Urgency Detector + Calm Window Generator + 自由度检查”。"
      : "Placeholder: false urgency detector + calm window generator + freedom check.";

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

