// app/for-organizations/quick-scan/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import QuickScanClient from "./QuickScanClient";

export default async function QuickScanPage() {
  const lang = await getLangFromRequest();
  const content = await getContent(["for-organizations", "quick-scan"], lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <MDXPage
        title="OCE™ Quick Scan"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      <QuickScanClient />

      <footer className="pt-6 border-t text-sm opacity-75 flex flex-wrap gap-3">
        <Link className="underline underline-offset-4" href="/for-organizations">
          For Organizations
        </Link>
        <span>·</span>
        <Link className="underline underline-offset-4" href="/learn">Learn</Link>
        <span>·</span>
        <Link className="underline underline-offset-4" href="/method">Method</Link>
        <span>·</span>
        <Link className="underline underline-offset-4" href="/about">About</Link>
      </footer>
    </main>
  );
}

