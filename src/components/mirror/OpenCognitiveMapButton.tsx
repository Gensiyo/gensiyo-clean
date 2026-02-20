// src/components/mirror/OpenCognitiveMapButton.tsx
"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";

const LABEL: Record<Lang, string> = {
  en: "Open Cognitive Map",
  de: "Kognitive Karte öffnen",
  zh: "打开认知地图",
};

export default function OpenCognitiveMapButton({ lang }: { lang: Lang }) {
  return (
    <Link
      href={MIRROR_ROUTES.cockpit}
      className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
    >
      {LABEL[lang] ?? LABEL.en} →
    </Link>
  );
}

