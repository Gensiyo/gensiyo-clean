// src/pages/connect/community/index.tsx
import Head from "next/head";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function CommunityPage() {
  const { t } = useTranslation(["community", "common"]);

  const posts = t("posts.items", { ns: "community", returnObjects: true }) as Array<{
    title: string; summary: string; time: string;
  }>;

  const tags = t("topics.tags", { ns: "community", returnObjects: true }) as string[];

  return (
    <>
      <Head>
        <title>{t("hero.title", { ns: "community" })} | Gensiyo</title>
        <meta name="description" content={t("hero.subtitle", { ns: "community" }) as string} />
      </Head>

      <section className="border-b bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h1 className="text-3xl font-extrabold">
            {t("hero.title", { ns: "community" })}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            {t("hero.subtitle", { ns: "community" })}
          </p>

          {/* Tabs */}
          <div className="mt-6 flex gap-3 text-sm">
            <button className="px-3 py-1.5 rounded-lg bg-gray-900 text-white">
              {t("tabs.public", { ns: "community" })}
            </button>
            <button className="px-3 py-1.5 rounded-lg border">
              {t("tabs.profile", { ns: "community" })}
            </button>
          </div>

          {/* Search + Filter */}
          <div className="mt-6 flex flex-wrap gap-3 items-center">
            <input
              placeholder={t("search.placeholder", { ns: "community" }) as string}
              className="px-3 py-2 rounded-lg border w-72"
            />
            <div className="flex gap-2">
              {["all","mirror","learn","connect"].map(k => (
                <span key={k} className="px-2 py-1 rounded border text-xs">
                  {t(`filter.${k}`, { ns: "community" })}
                </span>
              ))}
            </div>
          </div>

          {/* Announcement */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold">
              {t("announcement.title", { ns: "community" })}
            </h2>
            <ul className="mt-2 list-disc pl-6 text-sm text-gray-700 dark:text-gray-200">
              {(t("announcement.items", { ns: "community", returnObjects: true }) as string[]).map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>

          {/* Hot topics */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold">
              {t("topics.title", { ns: "community" })}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className="px-2 py-1 rounded-full border text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Posts */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {posts?.length ? posts.map((p, i) => (
              <article key={i} className="rounded-2xl border p-5 bg-white dark:bg-slate-800">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{p.summary}</p>
                <div className="mt-3 text-xs text-gray-500">{p.time}</div>
                <button className="mt-4 text-blue-600 text-sm">
                  {t("actions.readMore", { ns: "community" })}
                </button>
              </article>
            )) : (
              <div className="text-sm text-gray-500">{t("empty", { ns: "community" })}</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["community", "common"]))
    },
  };
}

