// app/about/architecture/page.tsx

import { getLangFromRequest } from "@/lib/lang";
import { getAboutArchitectureContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function ArchitecturePage() {
  const lang = await getLangFromRequest();
  const content = await getAboutArchitectureContent(lang);

  return (
    <div>
      <MDXPage
        title="GENSIYO 1.0 — Frozen Architecture Statement"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />
    </div>
  );
}

