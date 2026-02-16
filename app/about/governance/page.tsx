// app/about/governance/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getAboutGovernanceContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import GovernanceClauses from "@/components/about/GovernanceClauses";

export default async function GovernancePage() {
  const lang = await getLangFromRequest();
  const content = await getAboutGovernanceContent(lang);

  return (
    <div>
      <MDXPage
        title="Governance Core"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      {/* ✅ 必须放在函数内部（这里） */}
      <GovernanceClauses lang={lang} />

      <div className="mx-auto max-w-3xl px-6 pb-10 text-sm opacity-75">
        <Link className="underline underline-offset-4" href="/about/first-principle">
          GENSIYO First Principle →
        </Link>
      </div>
    </div>
  );
}

