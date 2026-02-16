import Link from "next/link";
import { cookies, headers } from "next/headers";
import { getMirrorPreludeContent, type Lang } from "@/lib/mdx";

function normalizeLang(v?: string | null): Lang {
  return v === "de" || v === "zh" ? v : "en";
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

export default async function PreludeIndex() {
  const lang = await pickLang();
  const doc = await getMirrorPreludeContent("index", lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{doc.meta.title}</h1>
        {doc.meta.subtitle ? <p className="opacity-80">{doc.meta.subtitle}</p> : null}
      </header>

      <article className="prose prose-neutral max-w-none">
        <div dangerouslySetInnerHTML={{ __html: doc.html }} />
      </article>

      <section className="grid gap-3 sm:grid-cols-2">
        <Link className="rounded-xl border p-5 hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/prelude/metacognition">
          <div className="text-sm font-semibold">Metacognition</div>
          <div className="mt-1 text-sm opacity-80">See your thinking before it becomes commitment.</div>
        </Link>

        <Link className="rounded-xl border p-5 hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/prelude/attention">
          <div className="text-sm font-semibold">Attention</div>
          <div className="mt-1 text-sm opacity-80">Separate attention from wishes and narratives.</div>
        </Link>
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/irm-01">
          Start IRM-01
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition" href="/mirror">
          Mirror
        </Link>
      </div>
    </main>
  );
}

