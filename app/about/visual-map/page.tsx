"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import ContentLayout from "@/components/ContentLayout";

export default async function VisualMapPage() {
  const lang = await useLang();

  return (
    <ContentLayout
      title="GENSIYO Visual Map"
      subtitle={`Language: ${lang.toUpperCase()}`}
      lang={lang}
      html={`
        <p>This is the public structural map of GENSIYO 1.0.</p>
        <div class="h-3"></div>
        <img src="/gensiyo-visual-map.svg" alt="GENSIYO Visual Map" style="width:100%;height:auto;border:1px solid rgba(0,0,0,0.12);border-radius:12px;" />
        <div class="h-3"></div>
        <p><a class="underline underline-offset-4" href="/gensiyo-visual-map.svg">Open SVG directly →</a></p>
      `}
      backHref="/about"
      backLabel="About"
    />
  );
}

