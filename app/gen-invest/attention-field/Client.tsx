"use client";

import dynamic from "next/dynamic";
import type { Lang } from "@/lib/lang";

const AttentionField = dynamic(() => import("@/components/gen-invest/AttentionField"), {
  ssr: false,
});

export default function AttentionFieldClient({ lang }: { lang: Lang }) {
  return <AttentionField lang={lang} />;
}

