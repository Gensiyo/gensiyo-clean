import { cookies, headers } from "next/headers";
import { getMirrorContent, type Lang } from "@/lib/mdx";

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

export default async function ReadinessPage() {
  const lang = await pickLang();
  const content = await getMirrorContent("readiness", lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          {content.meta?.title ?? "Metacognitive Readiness"}
        </h1>
        {content.meta?.subtitle ? (
          <p className="opacity-80">{content.meta.subtitle}</p>
        ) : null}
      </header>

      <article className="prose prose-neutral max-w-none">
        <div dangerouslySetInnerHTML={{ __html: content.html }} />
      </article>
    </main>
  );
}

