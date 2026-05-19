import type { Metadata } from "next";
import { Section } from "@/components/shared/Section";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingPlanGrid } from "@/components/pricing/PricingPlanGrid";
import { PricingComparison } from "@/components/pricing/PricingComparison";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "pricing", `/${locale}/pricing`);
}

export default async function LocalizedPricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { dictionary } = await getDictionaryByLocale(locale);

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

