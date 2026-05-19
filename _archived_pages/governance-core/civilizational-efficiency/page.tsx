import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { getGovernanceEfficiencyContent, type Lang } from "@/lib/mdx";

function normalizeLang(v?: string | null): Lang | null {
  if (v === "en" || v === "de" || v === "zh") return v;
  return null;
}

async function pickLang(): Promise<Lang> {
  const c = await cookies();
  const fromCookie = normalizeLang(c.get("lang")?.value);
  if (fromCookie) return fromCookie;

  const accept = (await headers()).get("accept-language")?.toLowerCase() ?? "";
  if (accept.includes("de")) return "de";
  if (accept.includes("zh")) return "zh";
  return "en";
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await pickLang();
  const page = await getGovernanceEfficiencyContent(lang);
  return {
    title: `GENSIYO — ${page.meta?.title ?? "Civilizational Efficiency"}`,
    description: page.meta?.subtitle ?? "Why cognitive capital must not be wasted",
  };
}

export default async function CivilizationalEfficiencyPage() {
  const lang = await pickLang();
  const page = await getGovernanceEfficiencyContent(lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <header className="mb-8 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {page.meta?.title ?? "Civilizational Efficiency"}
        </h1>
        {page.meta?.subtitle ? (
          <p className="opacity-80">{page.meta.subtitle}</p>
        ) : null}
        <p className="text-xs opacity-60">Language: {lang.toUpperCase()}</p>
      </header>

      <article className="prose prose-neutral max-w-none">
        <div dangerouslySetInnerHTML={{ __html: page.html }} />
      </article>
    </main>
  );
}

