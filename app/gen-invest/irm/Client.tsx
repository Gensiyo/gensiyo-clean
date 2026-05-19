"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "IRM Hub（战略认知镜）",
      subtitle:
        "IRM 是战略决策的认知镜。它不告诉你做什么，而是揭示：你是否仍拥有选择自由。",
      back: "← 返回 GEN-INVEST",
      modules: "IRM 模块",
      coming: "即将开放",
    };
  }

  return {
    title: "IRM Hub (Strategic Cognition Mirror)",
    subtitle:
      "IRM does not tell you what to do. It reveals whether you still have strategic freedom.",
    back: "← Back to GEN-INVEST",
    modules: "IRM Modules",
    coming: "Coming soon",
  };
}

export default function IRMHubClient({ lang }: { lang: Lang }) {
  const L = useMemo(() => t(lang), [lang]);

  const modules = [
    {
      id: "irm-01",
      title: "IRM-01 — Cognitive State",
      active: false,
    },
    {
      id: "irm-05",
      title: "IRM-05 — Inertia Model",
      active: false,
    },
    {
      id: "irm-07",
      title: "IRM-07 — Strategic Freedom",
      active: false,
    },
    {
      id: "irm-08",
      title: "IRM-08 — Strategic Optionality Engine",
      active: true,
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-semibold">{L.title}</h1>
          <p className="text-sm opacity-70 mt-2 max-w-2xl">
            {L.subtitle}
          </p>
        </div>

        <a
          href="/gen-invest"
          className="text-xs border border-white/10 px-3 py-2 rounded-xl"
        >
          {L.back}
        </a>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-4">
        {modules.map((m) => (
          <a
            key={m.id}
            href={m.active ? `/gen-invest/irm/${m.id}` : "#"}
            className={`rounded-2xl border border-white/10 p-6 transition
              ${
                m.active
                  ? "bg-white/5 hover:bg-white/10 cursor-pointer"
                  : "opacity-40 cursor-default"
              }`}
          >
            <div className="text-sm font-semibold">{m.title}</div>

            {!m.active && (
              <div className="text-xs opacity-70 mt-2">
                {L.coming}
              </div>
            )}
          </a>
        ))}
      </div>
    </main>
  );
}

