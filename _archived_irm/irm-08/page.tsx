"use client";

// app/gen-invest/irm/irm-08/page.tsx
import Link from "next/link";
import { useLang, type Lang } from "@/lib/lang/clientLang";
import { GEN_INVEST_ROUTES } from "@/lib/gen-invest/routing";
import IRM08SelfCheckForm from "@/components/gen-invest/IRM08SelfCheckForm";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "IRM-08 · Strategic Optionality Engine",
      subtitle:
        "把战略思维的“深思熟虑”工程化：通过自测估算 Ω / 锁定风险 / 自由衰减，并写入 Cockpit 形成闭环。",
      back: "← 返回 IRM Hub",
    };
  }
  if (lang === "de") {
    return {
      title: "IRM-08 · Strategic Optionality Engine",
      subtitle:
        "Engineering deliberation: compute Ω / lock-in risk / freedom decay and write-through to Cockpit.",
      back: "← Zurück zum IRM Hub",
    };
  }
  return {
    title: "IRM-08 · Strategic Optionality Engine",
    subtitle:
      "Engineering deliberation: compute Ω / lock-in risk / freedom decay and write-through to Cockpit.",
    back: "← Back to IRM Hub",
  };
}

export default async function IRM08Page() {
  const lang = (await useLang()) as Lang;
  const L = t(lang);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">{L.title}</h1>
          <p className="mt-2 text-sm opacity-75 max-w-3xl">{L.subtitle}</p>
        </div>

        <Link
          href={GEN_INVEST_ROUTES.irmHub}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
        >
          {L.back}
        </Link>
      </div>

      <div className="mt-6">
        <IRM08SelfCheckForm lang={lang} />
      </div>
    </main>
  );
}

