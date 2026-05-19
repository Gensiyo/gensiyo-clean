import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { buildAccountPageData } from "@/server/contracts/buildAccountPageData";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getPageSeo } from "@/lib/seo/pageSeo";
import { AccountProfileCard } from "@/components/account/AccountProfileCard";
import { AccountAuthCard } from "@/components/account/AccountAuthCard";
import { AccountIntegrationsCard } from "@/components/account/AccountIntegrationsCard";
import { AccountSessionActions } from "@/components/account/AccountSessionActions";
import { ClerkUserProfileCard } from "@/components/account/ClerkUserProfileCard";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dictionary } = await getCurrentDictionary();
  const seo = getPageSeo(dictionary).account;

  return buildPageMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: seo.path,
  });
}

export default async function AccountPage() {
  const data = await buildAccountPageData();
  const { dictionary } = await getCurrentDictionary();

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={dictionary.account.title}
        subtitle={dictionary.account.subtitle}
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <Section
            title={dictionary.common.profile}
            description="Current user identity and database-backed account placeholder."
          >
            <AccountProfileCard profile={data.profile} />
          </Section>

          <Section
            title={dictionary.common.authentication}
            description="Provider and session state."
          >
            <AccountAuthCard auth={data.auth} />
          </Section>

          <Section
            title={dictionary.common.session}
            description="Manage the current authenticated session."
          >
            <AccountSessionActions />
          </Section>

          <Section
            title={dictionary.common.integrations}
            description="Future provider and platform connections."
          >
            <AccountIntegrationsCard integrations={data.integrations} />
          </Section>
        </div>

        <Section
          title={dictionary.common.account}
          description="Profile, security, and authentication are managed through Clerk. Workspace settings are added as a custom section."
        >
          <ClerkUserProfileCard
            preferences={data.preferences}
            workspace={data.workspace}
          />
        </Section>
      </div>
    </main>
  );
}

