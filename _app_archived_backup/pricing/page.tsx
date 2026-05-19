import type { Metadata } from "next";
import { Section } from "@/components/shared/Section";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingPlanGrid } from "@/components/pricing/PricingPlanGrid";
import { PricingComparison } from "@/components/pricing/PricingComparison";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getPageSeo } from "@/lib/seo/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dictionary } = await getCurrentDictionary();
  const seo = getPageSeo(dictionary).pricing;

  return buildPageMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: seo.path,
  });
}

export default async function PricingPage() {
  const { dictionary } = await getCurrentDictionary();

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8">
      <PricingHero dictionary={dictionary} />

      <Section
        title={dictionary.pricing.plans}
        description="Choose the level of decision support and training that fits your current stage."
      >
        <PricingPlanGrid />
      </Section>

      <Section
        title={dictionary.pricing.comparison}
        description="Compare access to IRM-09, Mirror, Sandbox, and organizational tools."
      >
        <PricingComparison />
      </Section>

      <Section
        title={dictionary.pricing.faq}
        description="A few direct answers about usage, plans, and team access."
      >
        <PricingFAQ />
      </Section>
    </main>
  );
}

