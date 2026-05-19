"use client";

// app/gen-invest/irreversibility-boundary/page.tsx
import type { Lang } from "@/lib/lang/clientLang";
import { useLang } from "@/lib/lang/clientLang";
import GenInvestQuickNav from "@/components/gen-invest/GenInvestQuickNav";
import IrreversibilityBoundary from "@/components/gen-invest/IrreversibilityBoundary";

export default async function IrreversibilityBoundaryPage() {
  const lang: Lang = await useLang();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <section className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">GEN-INVEST</div>
        <div className="mt-2 text-xs opacity-70">
          / irreversibility-boundary
        </div>
      </section>

      <div className="mt-6">
        <GenInvestQuickNav lang={lang} />
      </div>

      <section className="mt-6">
        <IrreversibilityBoundary lang={lang} />
      </section>
    </main>
  );
}


