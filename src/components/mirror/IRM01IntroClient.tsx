// src/components/mirror/IRM01IntroClient.tsx
"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";

export default function IRM01IntroClient({ lang }: { lang: Lang }) {
  const t =
    lang === "zh"
      ? {
          title: "IRM-01 — 决策驱动力",
          desc: "识别当前牵引你的内在吸引子（∇Φ）。",
          cta: "开始检测 →",
        }
      : lang === "de"
      ? {
          title: "IRM-01 — Entscheidungs-Treiber",
          desc: "Erkenne den dominanten inneren Attraktor (∇Φ).",
          cta: "Check starten →",
        }
      : {
          title: "IRM-01 — Decision Driver",
          desc: "Detect the dominant internal attractor (∇Φ).",
          cta: "Start Check →",
        };

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">{t.title}</div>
        <div className="mt-3 text-sm opacity-80">{t.desc}</div>

        <div className="mt-6">
          <Link
            href="/mirror/irm-01/check"
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {t.cta}
          </Link>
        </div>
      </div>
    </main>
  );
}

