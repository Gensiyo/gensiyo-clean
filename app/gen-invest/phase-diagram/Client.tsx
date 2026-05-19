"use client";

import type { Lang } from "@/lib/lang";
import PhaseDiagramV1 from "@/components/gen-invest/PhaseDiagramV1";

export default function Client({ lang }: { lang: Lang }) {
  return <PhaseDiagramV1 lang={lang} />;
}

