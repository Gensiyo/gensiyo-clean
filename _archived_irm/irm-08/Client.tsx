"use client";

import type { Lang } from "@/lib/lang";
import IRM08SelfCheckForm from "@/components/gen-invest/IRM08SelfCheckForm";

export default function IRM08Client({ lang }: { lang: Lang }) {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-xl font-semibold">
        IRM-08 — Strategic Optionality Engine
      </h1>

      <p className="text-sm opacity-70 mt-2 max-w-2xl">
        Measure whether your current trajectory preserves future
        freedom (Ω) or silently increases lock-in inertia.
      </p>

      <div className="mt-8">
        <IRM08SelfCheckForm lang={lang} />
      </div>
    </main>
  );
}

