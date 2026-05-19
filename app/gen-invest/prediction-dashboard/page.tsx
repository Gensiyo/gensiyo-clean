"use client";

// app/gen-invest/prediction-dashboard/page.tsx
import type { Lang } from "@/lib/lang/clientLang";
import { useLang } from "@/lib/lang/clientLang";
import PredictionDashboard from "@/components/gen-invest/PredictionDashboard";
import GenInvestQuickNav from "@/components/gen-invest/GenInvestQuickNav";

export default async function PredictionDashboardPage() {
  const lang: Lang = await useLang();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <section className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">GEN-INVEST</div>
        <div className="mt-2 text-xs opacity-70">
          / prediction-dashboard
        </div>
      </section>

      <div className="mt-6">
        <GenInvestQuickNav lang={lang} />
      </div>

      <PredictionDashboard lang={lang} />
    </main>
  );
}

