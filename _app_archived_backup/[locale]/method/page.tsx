import type { Metadata } from "next";
import { Section } from "@/components/shared/Section";
import { MethodHero } from "@/components/method/MethodHero";
import { MethodPrinciplesGrid } from "@/components/method/MethodPrinciplesGrid";
import { MethodThinkingTools } from "@/components/method/MethodThinkingTools";
import { MethodApplicationFlow } from "@/components/method/MethodApplicationFlow";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "method", `/${locale}/method`);
}

export default async function LocalizedMethodPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { dictionary } = await getDictionaryByLocale(locale);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8">
      <MethodHero dictionary={dictionary} />

      <Section
        title={dictionary.method.cognitivePrinciples}
        description="The foundational logic behind decision structure, option space, and cognitive capital."
      >
        <MethodPrinciplesGrid />
      </Section>

      <Section
        title={dictionary.method.thinkingTools}
        description="A set of repeatable methods for framing, analyzing, and improving decisions."
      >
        <MethodThinkingTools />
      </Section>

      <Section
        title={dictionary.method.applicationFlow}
        description="How Mirror, IRM, Sandbox, and Cockpit work together as one system."
      >
        <MethodApplicationFlow />
      </Section>
    </main>
  );
}

