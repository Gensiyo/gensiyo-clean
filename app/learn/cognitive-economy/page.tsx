// app/learn/cognitive-economy/page.tsx
import ContentLayout from "@/components/ContentLayout";
import { getLangFromRequest } from "@/lib/lang";
import { getContent } from "@/lib/mdx";
import CognitiveMap from "@/components/learn/CognitiveMap";
import { deriveMapFocus, type FocusResult } from "@/lib/cognitive/map";
import Link from "next/link";

function MapCard({
  title,
  desc,
  href,
}: { title: string; desc: string; href: string }) {
  return (
    <div className="rounded-xl border p-5 space-y-2">
      <div className="text-base font-semibold">{title}</div>
      <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
      <div className="pt-1">
        <Link
          className="inline-flex rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          href={href}
        >
          Open →
        </Link>
      </div>
    </div>
  );
}

export default async function CognitiveEconomyPage({
  searchParams,
}: {
  searchParams: Promise<{ csi?: string; ii?: string; dfl?: string }>;
}) {
  const sp = await searchParams;

  const lang = await getLangFromRequest();
  const content = await getContent(["learn", "cognitive-economy", "index"], lang);

  const csi = sp.csi ? Number(sp.csi) : null;
  const ii = sp.ii ? Number(sp.ii) : null;
  const dfl = sp.dfl ? Number(sp.dfl) : null;

  const focus: FocusResult = deriveMapFocus({ csi, ii, dfl });

  return (
    <ContentLayout
      title={content.meta.title ?? "Cognitive Economy"}
      subtitle={content.meta.subtitle ?? null}
      lang={lang}
      html={content.html}
      backHref="/learn"
      backLabel="Learn"
    >
      {/* Hero / Map */}
      <MapCard
  title="Non-Zero Dynamics"
  desc="Why equilibrium stops being the right target — and civilization becomes a trajectory in θ-space."
  href="/learn/cognitive-economy/non-zero-dynamics"
/>
      <section className="mt-6 space-y-3">
        <h2 className="text-base font-semibold">Cognitive Map</h2>
        <p className="text-sm opacity-80">
          {focus.message}
        </p>

        <div className="flex flex-wrap gap-2">
          <a
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            href={focus.recommendedHref}
          >
            Recommended start →
          </a>
        </div>

        <CognitiveMap focusIds={focus.ids} />
      </section>
    </ContentLayout>
  );
}

