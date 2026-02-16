// app/governance/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import { getGovernanceContent } from "@/lib/mdx";
import { getLangFromRequest } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLangFromRequest();
  const content = await getGovernanceContent(lang);

  return {
    title: content.meta?.title ? `${content.meta.title} · GENSIYO` : "Governance Core · GENSIYO",
    description: content.meta?.subtitle ?? "Governing decisions that shape destiny.",
    alternates: { canonical: "/governance" },
    openGraph: {
      title: content.meta?.title ?? "Governance Core",
      description: content.meta?.subtitle ?? "Governing decisions that shape destiny.",
      url: "/governance",
      siteName: "GENSIYO",
      type: "website",
    },
  };
}

export default async function GovernancePage() {
  const lang = await getLangFromRequest();
  const content = await getGovernanceContent(lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide opacity-60">
          {lang === "de" ? "Governance" : lang === "zh" ? "治理内核" : "Governance"}
        </p>

        <h1 className="text-3xl font-semibold tracking-tight">
          {content.meta?.title ?? "Governance Core"}
        </h1>

        {content.meta?.subtitle ? (
          <p className="text-base opacity-80">{content.meta.subtitle}</p>
        ) : null}
      </header>

      <article className="prose prose-neutral max-w-none">
        <div dangerouslySetInnerHTML={{ __html: content.html }} />
      </article>

      <footer className="pt-6 border-t text-sm opacity-75 flex items-center gap-3">
        <Link className="underline underline-offset-4" href="/">
          Home
        </Link>
        <span className="opacity-40">·</span>
        <Link className="underline underline-offset-4" href="/method">
          Method
        </Link>
        <span className="opacity-40">·</span>
        <Link className="underline underline-offset-4" href="/mirror">
          Mirror
        </Link>
      </footer>
    </main>
  );
}

