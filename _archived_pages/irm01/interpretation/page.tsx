"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { getIRM01InterpretationIndexContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function IRM01InterpretationPage() {
  const lang = await useLang();
  const content = await getIRM01InterpretationIndexContent(lang);

  return (
    <div>
      <MDXPage title="IRM-01 Interpretation" subtitle={`Language: ${lang.toUpperCase()}`} html={content.html} />

      <div className="mx-auto max-w-3xl px-6 pb-10">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10" href="/mirror/irm01/interpretation/pace">
            Pace & Pressure →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10" href="/mirror/irm01/interpretation/alignment">
            Responsibility Alignment →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10" href="/mirror/irm01/interpretation/reversibility">
            Exit & Reversibility →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10" href="/mirror/irm01/interpretation/polarization">
            Polarization Signals →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 sm:col-span-2" href="/mirror/irm01/interpretation/gate">
            Gate Status →
          </Link>
        </div>
      </div>
    </div>
  );
}

