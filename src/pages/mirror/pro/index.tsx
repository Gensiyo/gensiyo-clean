import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function MirrorProPage() {
  // 加载 mirrorPro、mirror（可复用部分）、common
  const { t } = useTranslation(["mirrorPro", "mirror", "common"]);

  const tiers = [
    {
      key: "basic",
      name: "Basic",
      blurb: t("tiers.pro.variants.basic"),
      features: [
        t("pro.features.aiCoach"),
        t("pro.features.reportsBasic"),
        t("pro.features.checkins"),
      ],
      cta: t("pro.cta.start"),
      href: "/pricing#pro-basic",
    },
    {
      key: "professional",
      name: "Professional",
      badge: t("pro.badge.recommended"),
      blurb: t("tiers.pro.variants.professional"),
      features: [
        t("pro.features.aiCoachPlus"),
        t("pro.features.teamMap"),
        t("pro.features.kpis"),
      ],
      cta: t("pro.cta.trial"),
      href: "/pricing#pro-professional",
    },
    {
      key: "premium",
      name: "Premium",
      blurb: t("tiers.pro.variants.premium"),
      features: [
        t("pro.features.playbooks"),
        t("pro.features.security"),
        t("pro.features.sla"),
      ],
      cta: t("pro.cta.contact"),
      href: "/contact",
    },
  ];

  return (
    <>
      <Head>
        <title>{`Pro · ${t("tiers.pro.desc")} | Gensiyo`}</title>
        <meta name="description" content={t("tiers.pro.desc")} />
      </Head>

      <section className="bg-white dark:bg-slate-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100">
            {t("tiers.pro.name")} · {t("tiers.pro.desc")}
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            {t("path.subtitle", { ns: "mirror" })}
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {tiers.map((tier) => (
              <div
                key={tier.key}
                className="rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  {tier.blurb}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1">✔︎</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.href}
                  className="mt-6 inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-900 dark:bg-blue-600 text-white hover:bg-black dark:hover:bg-blue-700 transition"
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-sm text-gray-500 dark:text-gray-400">
            <span className="mr-2">↗</span>
            {t("path.cta.view", { ns: "mirror" })}{" "}
            <Link href="/pricing" className="underline hover:text-blue-600">
              Pricing
            </Link>{" "}
            /{" "}
            <Link href="/mirror" className="underline hover:text-blue-600">
              Mirror
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["mirrorPro", "mirror", "common"])),
    },
  };
}

