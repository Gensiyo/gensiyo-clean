"use client";

// app/for-organizations/method/page.tsx
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import MDXPage from "@/components/MDXPage";
import { getContent } from "@/lib/mdx";

export default async function ForOrganizationsMethodPage() {
  const lang = await useLang();

  // ✅ 读取：src/content/for-organizations/method/index.{lang}.md
  const content = await getContent(["for-organizations", "method"], lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <MDXPage
        title="For Organizations · Method"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      <section className="rounded-xl border p-5 space-y-3">
        <h2 className="text-base font-semibold">Next</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link
            className="rounded-md border px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/for-organizations"
          >
            ← For Organizations
          </Link>
          <Link
            className="rounded-md border px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/for-organizations/quick-scan"
          >
            OCE™ Quick Scan →
          </Link>
          <Link
            className="rounded-md border px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10 transition"
            href="/method"
          >
            Individual Method →
          </Link>
        </div>
      </section>
    </main>
  );
}

