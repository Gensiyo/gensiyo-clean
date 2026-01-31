import Head from "next/head";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "react-i18next";

export default function ContactPage() {
  const { t } = useTranslation(["contact", "common", "footer"]);

  const channelsRaw = t("contact:channels", { returnObjects: true }) as unknown;
  const channels = Array.isArray(channelsRaw) ? (channelsRaw as { icon: string; label: string; value: string; href?: string }[]) : [];

  return (
    <>
      <Head>
        <title>{`${t("contact:hero.title")} • ${t("common:site.title")}`}</title>
        <meta name="description" content={t("contact:hero.subtitle") as string} />
      </Head>

      <section className="max-w-5xl mx-auto px-6 py-10">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">{t("contact:hero.title")}</h1>
          <p className="mt-2 text-gray-600">{t("contact:hero.subtitle")}</p>
        </header>

        <section className="mt-10 grid gap-5 sm:grid-cols-2">
          {channels.map((c, i) => (
            <div key={i} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="text-2xl">{c.icon}</div>
              <p className="mt-2 text-sm text-gray-500">{c.label}</p>
              {c.href ? (
                <a href={c.href} className="text-blue-700 font-semibold hover:underline break-all">
                  {c.value}
                </a>
              ) : (
                <p className="font-semibold text-gray-900 break-all">{c.value}</p>
              )}
            </div>
          ))}
        </section>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", ["contact", "common", "footer"])),
  },
});

