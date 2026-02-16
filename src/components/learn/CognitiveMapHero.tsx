// src/components/learn/CognitiveMapHero.tsx
import Link from "next/link";
import type { Lang } from "@/lib/mdx";
import type { MapFocus, NodeId } from "@/lib/cognitive/map";
import { heroCopy } from "@/lib/cognitive/map";
import CognitiveMap from "./CognitiveMap";

function startHref(primary?: NodeId) {
  switch (primary) {
    case "csi":
      return "/learn/cognitive-economy/csi";
    case "ii":
      return "/learn/cognitive-economy/ii";
    case "dfl":
      return "/learn/cognitive-economy/dfl";
    default:
      return "/learn/cognitive-economy/decision-quality";
  }
}

export default function CognitiveMapHero({
  lang,
  focus,
}: {
  lang: Lang;
  focus: MapFocus;
}) {
  const copy = heroCopy(lang);
  const href = startHref(focus.primary);

  return (
    <section className="rounded-2xl border p-8 bg-black/[0.01] dark:bg-white/[0.03]">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{copy.h1}</h1>
          <p className="mt-4 text-sm opacity-80 leading-relaxed">{copy.sub}</p>

          <div className="mt-8 flex items-center gap-4">
            <Link
              href={href}
              className="rounded-xl border px-4 py-2 text-sm hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
            >
              {copy.start}
            </Link>
            <span className="text-xs opacity-60">
              Suggested: {focus.primary ?? "decision-quality"}
            </span>
          </div>

          <p className="mt-4 text-xs opacity-60">{copy.hint}</p>
        </div>

        <CognitiveMap focus={focus} />
      </div>
    </section>
  );
}

