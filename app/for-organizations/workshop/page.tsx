// app/for-organizations/workshop/page.tsx
import { cookies } from "next/headers";
import { getOrgContent, type Lang } from "@/lib/mdx";

function normalizeLang(v?: string | null): Lang {
  if (v === "de" || v === "zh") return v;
  return "en";
}

export default async function OrgWorkshopPage() {
  const c = await cookies();
  const lang = normalizeLang(c.get("lang")?.value);

  const content = await getOrgContent(lang, "workshop");

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-10 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {content.meta.title ?? "Board / CEO Decision Workshop"}
        </h1>
        {content.meta.subtitle && (
          <p className="text-base opacity-80">{content.meta.subtitle}</p>
        )}
      </header>

      <article className="prose prose-neutral max-w-none">
        <div dangerouslySetInnerHTML={{ __html: content.html }} />
      </article>
    </main>
  );
}

