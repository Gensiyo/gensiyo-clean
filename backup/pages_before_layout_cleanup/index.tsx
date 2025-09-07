// src/pages/index.tsx
import Head from "next/head";
import type { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const { t } = useTranslation(["common", "home", "footer"]);

  return (
    <>
      <Head>
        <title>{String(t("site.title"))}</title>
        <meta name="description" content={String(t("site.tagline"))} />
      </Head>

      <Header />

      <main className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <section className="py-14 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">
            {t("home:hero.title")}
          </h1>
          <p className="mt-3 text-gray-600">{t("home:hero.subtitle")}</p>
          <div className="mt-6">
            <Link
              href="/products/mirror/alpha"
              className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              {t("home:hero.cta")}
            </Link>
          </div>
        </section>

        {/* 第二层（多语言文案） */}
        <section className="py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {t("home:second.title")}
            </h2>
            <p className="mt-2 text-gray-700">{t("home:second.desc")}</p>

            <ul className="mt-4 space-y-2 text-gray-800">
              {(
                t("home:second.points", { returnObjects: true }) as string[]
              ).map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-blue-600" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl overflow-hidden border">
            <Image
              src="/assets/sections/hero-section.jpg"
              alt="Gensiyo hero"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

// i18n props
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", [
      "common",
      "home",
      "footer",
    ])),
  },
});
