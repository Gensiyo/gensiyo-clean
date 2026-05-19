// src/components/mirror/LearnRecommendations.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import type { Lang } from "@/lib/mdx";
import type { MirrorSignals } from "@/lib/mirror/routing";
import { buildLearnRecommendations } from "@/lib/mirror/routing";

export default function LearnRecommendations({
  lang,
  signals,
  title,
}: {
  lang: Lang;
  signals: MirrorSignals;
  title?: string;
}) {
  const recs = React.useMemo(() => buildLearnRecommendations(lang, signals), [lang, signals]);

  return (
    <section className="rounded-2xl border p-6 space-y-3">
      <div className="space-y-1">
        <h3 className="text-base font-semibold">{title ?? "Recommended Learn Path"}</h3>
        <p className="text-sm opacity-75">
          Personalized routing from Mirror → Learn (no profile, no scoring).
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {recs.map((r) => (
          <Link
            key={r.id}
            href={r.href}
            className="block rounded-xl border p-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-sm font-semibold">{r.title}</div>
                <div className="text-sm opacity-80 leading-relaxed">{r.desc}</div>
              </div>
              <div className="text-sm opacity-60">→</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

