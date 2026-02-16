// app/about/first-principle/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getAboutFirstPrincipleContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import FlowMap from "@/components/FlowMap";

export default async function FirstPrinciplePage() {
  const lang = await getLangFromRequest();
  const content = await getAboutFirstPrincipleContent(lang);

  return (
    <div>
      <MDXPage
        title="GENSIYO First Principle"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      {/* Flow map (inside the component, lang is defined here) */}
      <div className="mx-auto max-w-3xl px-6 pb-10">
        <FlowMap lang={lang} />
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-12 text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/about/governance">
          Governance Core →
        </Link>
        {" · "}
        <Link className="underline underline-offset-4" href="/about">
          About
        </Link>
      </div>
    </div>
  );
}

