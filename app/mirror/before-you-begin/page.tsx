import { getLangFromRequest } from "@/lib/lang";
import { getMirrorBeforeYouBeginContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import Link from "next/link";

export default async function MirrorBeforeYouBeginPage() {
  const lang = await getLangFromRequest();
  const content = await getMirrorBeforeYouBeginContent(lang);

  return (
    <div>
      <MDXPage
        title="Mirror"
        subtitle="Before you begin"
        html={content.html}
      />

      <div className="mx-auto max-w-3xl px-6 pb-10">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10" href="/mirror">
            Go to Mirror →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10" href="/method">
            Go to Method →
          </Link>
        </div>
      </div>
    </div>
  );
}

