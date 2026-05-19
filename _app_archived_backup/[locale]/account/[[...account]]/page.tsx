import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { buildAccountPageData } from "@/server/contracts/buildAccountPageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { AccountProfileCard } from "@/components/account/AccountProfileCard";
import { AccountAuthCard } from "@/components/account/AccountAuthCard";
import { AccountIntegrationsCard } from "@/components/account/AccountIntegrationsCard";
import { AccountSessionActions } from "@/components/account/AccountSessionActions";
import { ClerkUserProfileCard } from "@/components/account/ClerkUserProfileCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "account", `/${locale}/account`);
}

export default async function LocalizedAccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const data = await buildAccountPageData();
  const { dictionary } = await getDictionaryByLocale(locale);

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

<AccountPreferencesForm
  preferences={data.preferences}
  labels={{
    languageField: dictionary.account.languageField,
    themeField: dictionary.account.themeField,
    memoryField: dictionary.account.memoryField,

    themeDark: dictionary.account.themeDark,
    themeLight: dictionary.account.themeLight,
    themeSystem: dictionary.account.themeSystem,

    memoryEnabledLater: dictionary.account.memoryEnabledLater,
    memoryOn: dictionary.account.memoryOn,
    memoryOff: dictionary.account.memoryOff,

    save: dictionary.common.save,
    reset: dictionary.common.reset,
    saving: dictionary.common.saving,
    success: dictionary.common.preferencesSaved,
    failed: dictionary.common.failedToSavePreferences,
    note: dictionary.account.notePreferences,
  }}
/>

<AccountWorkspaceForm
  workspace={data.workspace}
  labels={{
    defaultEntryField: dictionary.account.defaultEntryField,
    preferredDecisionToolField: dictionary.account.preferredDecisionToolField,
    preferredTrainingModeField: dictionary.account.preferredTrainingModeField,

    decisionToolIRM09: dictionary.account.decisionToolIRM09,
    decisionToolScenarioComparison: dictionary.account.decisionToolScenarioComparison,
    decisionToolMirrorIRM: dictionary.account.decisionToolMirrorIRM,

    trainingModeCognitiveGym: dictionary.account.trainingModeCognitiveGym,
    trainingModeStrategyLab: dictionary.account.trainingModeStrategyLab,
    trainingModeFutureLab: dictionary.account.trainingModeFutureLab,

    save: dictionary.common.save,
    reset: dictionary.common.reset,
    saving: dictionary.common.saving,
    success: dictionary.common.workspaceSaved,
    failed: dictionary.common.failedToSaveWorkspace,
    note: dictionary.account.noteWorkspace,
  }}
/>

