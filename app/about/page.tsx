// app/about/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getAboutContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function AboutPage() {
  const lang = await getLangFromRequest();
  const content = await getAboutContent(lang);

  return (
    <div>
      <MDXPage
        title="About"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      {/* Entry cards */}
      <div className="mx-auto max-w-3xl px-6 pb-10">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/about/first-principle"
          >
            <div className="font-medium">GENSIYO First Principle</div>
            <div className="text-sm opacity-80 mt-1">
              The engineering premise behind Mirror → Method → Governance.
            </div>
          </Link>

          {/* ✅ 这里必须是 /about/governance */}
          <Link
            className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/about/governance"
          >
            <div className="font-medium">Governance Core</div>
            <div className="text-sm opacity-80 mt-1">
              Structural safeguards for irreversible decisions.
            </div>
          </Link>
        
            <Link
               className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
               href="/about/architecture"
               >
                GENSIYO 1.0 — Architecture →
            </Link>
       </div>
      </div>
    </div>
  );
}
<Link
  className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
  href="/about/roadmap"
>
  <div className="font-medium">Roadmap</div>
  <div className="text-sm opacity-80 mt-1">
    GENSIYO 2.0 visual structure map (clickable).
  </div>
</Link>

