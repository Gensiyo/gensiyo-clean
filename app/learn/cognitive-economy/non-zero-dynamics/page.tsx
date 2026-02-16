import { getLangFromRequest } from "@/lib/lang";
import ContentLayout from "@/components/ContentLayout";
import { getContent } from "@/lib/mdx";
import ThetaSpace from "@/components/theta/ThetaSpace";

export default async function NonZeroDynamicsPage() {
  const lang = await getLangFromRequest();
  const content = await getContent(
    ["learn", "cognitive-economy", "non-zero-dynamics"],
    lang as any
  );

  return (
    <ContentLayout
      title="From Equilibrium to Dynamics"
      subtitle="The Math of Non-Zero Civilization"
      lang={lang}
      html={content.html}
      backLabel="Cognitive Economy"
    <a className="underline underline-offset-4 text-sm opacity-80 hover:opacity-100" href={ctaHref}>
  {ctaLabel}
</a>

>
      <div className="mt-6">
        <ThetaSpace />
      </div>
    </ContentLayout>
  );
}

