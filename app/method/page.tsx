import Link from "next/link";
import ContentLayout from "@/components/ContentLayout";
import { getLangFromRequest } from "@/lib/lang";
import { getMethodContent } from "@/lib/mdx";

import CognitiveModeBanner from "@/components/method/CognitiveModeBanner";
import { getCognitiveMode, recommendedC3RSlug } from "@/lib/method/cognitive-mode";
import ThetaSpace from "@/components/theta/ThetaSpace";

type SP = Record<string, string | string[] | undefined>;

function pick(sp: SP, k: string) {
  const v = sp[k];
  return Array.isArray(v) ? v[0] : v;
}

function keepStringParams(sp: SP): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string" && v.trim() !== "") out[k] = v;
  }
  return out;
}

export default async function MethodPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const lang = await getLangFromRequest();
  const content = await getMethodContent(lang);

  const sp = await searchParams;

  // Mirror state
  const from = pick(sp, "from"); // irm-01 | irm-02 | irm-03
  const cooled = pick(sp, "cooled") === "1";
  const boundary = pick(sp, "boundary") === "1";

  // Guard state
  const guard = pick(sp, "guard"); // pass | stop
  const lock = pick(sp, "lock"); // record,exit,thirdparty,...

  const mode = getCognitiveMode({ from, cooled, boundary, guard, lock });
  const slug = recommendedC3RSlug(mode);

  const kept = keepStringParams(sp);
  const query = new URLSearchParams(kept).toString();

  const recommendedHref = query ? `/method/c3r/${slug}?${query}` : `/method/c3r/${slug}`;

  const link = (href: string) => (query ? `${href}?${query}` : href);

  const showMode = Boolean(from || guard || lock);

  return (
    <ContentLayout
      title="Method"
      subtitle="Structured decision support for irreversible situations."
      lang={lang}
      html={content.html}
      backHref="/mirror"
      backLabel="Mirror"
    >
      {/* ✅ Step 4: Mode banner + auto-focus */}
      {showMode && (
        <>
          <CognitiveModeBanner sp={sp} />

         <section className="mt-4">
  <ThetaSpace />
</section>
           <section className="rounded-2xl border p-5 mt-4 space-y-2">
            <div className="text-sm font-semibold">Recommended entry</div>
            <div className="text-sm opacity-80">
              Auto-selected by mode: <span className="font-semibold">{mode.toUpperCase()}</span>
              <span className="opacity-50"> · </span>
              entry: <span className="font-semibold">{slug}</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href={recommendedHref}
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              >
                Open → {slug}
              </Link>
              <Link
                href="/mirror"
                className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              >
                Back to Mirror →
              </Link>
            </div>
          </section>
        </>
      )}

      {/* ✅ C³R ENTRY PANEL */}
      <section className="rounded-2xl border p-6 space-y-4 mt-6">
        <h2 className="text-lg font-semibold">C³R Decision Framework</h2>
        <p className="text-sm opacity-80">
          Method does not tell you what to decide. It stabilizes how decisions are made when consequences matter.
        </p>

        <div className="grid sm:grid-cols-2 gap-3 pt-2">
          <Link
            href={link("/method/c3r/calm")}
            className="rounded-xl border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <h3 className="font-semibold">Calm</h3>
            <p className="text-sm opacity-75">Reduce pressure before reasoning.</p>
          </Link>

          <Link
            href={link("/method/c3r/clarity")}
            className="rounded-xl border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <h3 className="font-semibold">Clarity</h3>
            <p className="text-sm opacity-75">Separate facts, narratives, assumptions.</p>
          </Link>

          <Link
            href={link("/method/c3r/cost")}
            className="rounded-xl border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <h3 className="font-semibold">Cost</h3>
            <p className="text-sm opacity-75">Evaluate second-order consequences.</p>
          </Link>

          <Link
            href={link("/method/c3r/repairability")}
            className="rounded-xl border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <h3 className="font-semibold">Repairability</h3>
            <p className="text-sm opacity-75">Protect reversibility before commitment.</p>
          </Link>
        </div>
      </section>

      {/* ✅ Before-you-begin shortcut */}
      <section className="rounded-2xl border p-5 mt-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Before you begin</h3>
          <p className="text-sm opacity-75">Pre-flight checks before entering structured decision mode.</p>
        </div>

        <Link
          href="/method/before-you-begin"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Open →
        </Link>
      </section>
    </ContentLayout>
  );
}

