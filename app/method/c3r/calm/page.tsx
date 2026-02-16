// app/method/c3r/calm/page.tsx
import { cookies, headers } from "next/headers";
import Link from "next/link";
import { getMethodC3RContent, type Lang } from "@/lib/mdx";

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

export default async function CalmPage() {
  const lang = await pickLang();
  const doc = await getMethodC3RContent("calm", lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <p className="text-sm opacity-70">Method / C³R</p>
        <h1 className="text-2xl font-semibold tracking-tight">
          {doc.meta.title ?? "Calm"}
        </h1>
        {doc.meta.subtitle ? <p className="opacity-80">{doc.meta.subtitle}</p> : null}
      </header>

      <article className="prose prose-neutral max-w-none">
        <div dangerouslySetInnerHTML={{ __html: doc.html }} />
      </article>

      <footer className="text-sm opacity-75 flex items-center justify-between">
        <Link className="underline underline-offset-4" href="/method">
          ← Method
        </Link>
        <div className="flex gap-4">
          <Link className="underline underline-offset-4" href="/method/c3r/clarity">
            Next: Clarity →
          </Link>
        </div>
      </footer>
    </main>
  );
}

