// app/learn/become-yours/metrics/page.tsx

import { getLangFromRequest } from "@/lib/lang";
import { getLearnPageContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function BecomeYoursMetricsPage() {
  const lang = await getLangFromRequest();

  const content = await getLearnPageContent(lang, [
    "become-yours",
    "metrics",
  ]);

  return (
    <MDXPage
      title="Measuring Core Stability & Insight"
      subtitle="CSI · II · DFL — capability scales in the cognitive economy"
      html={content.html}
    />
  );
}

