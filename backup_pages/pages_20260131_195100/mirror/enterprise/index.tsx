// src/pages/mirror/enterprise/index.tsx
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";
import AuthGate from "@/components/auth/AuthGate";
import AuthGate from "@/components/auth/AuthGate";

export default function MirrorEnterprise() {
  const { t } = useTranslation(["mirror", "common", "footer"]);
  const m = (key: string) => t(`mirror:${key}`);

  const tiers = t("mirror:versions.enterprise.tiers", { returnObjects: true }) as any;

  return (
    <>
      <Head>
        <title>{String(t("common:site.title"))} · Mirror Enterprise</title>
        <meta name="description" content={String(m("versions.enterprise.desc"))} />
      </Head>

      <AuthGate /* isLoggedInOverride={false} */>
        <section className="max-w-7xl mx-auto px-4">
          <section className="py-16 text-center">
            <h1 className="text-4xl font-bold">{m("versions.enterprise.name") || "Enterprise"}</h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              {m("versions.enterprise.desc") || "Org intelligence / Compliance / Private deployment"}
            </p>
          </section>

          <section className="py-14 grid md:grid-cols-3 gap-8">
            {["starter", "advanced", "elite"].map((key) => {
              const tier = tiers?.[key];
              if (!tier) return null;
              return (
                <Link
                  href={`/mirror/enterprise/${key}`}
                  key={key}
                  className="block p-6 border rounded-2xl hover:shadow-lg transition"
                >
                  <h3 className="text-2xl font-semibold">{tier.name}</h3>
                  {tier.badge && (
                    <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                      {tier.badge}
                    </span>
                  )}
                  <p className="mt-3 text-gray-700 dark:text-gray-300">{tier.desc}</p>
                  <div className="mt-4">
                    <button className="btn-primary">{tier.cta}</button>
                  </div>
                </Link>
              );
            })}
          </section>

          <section className="py-16 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-semibold">{m("steps.title")}</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400">{m("steps.subtitle")}</p>
            </div>
            <div className="rounded-2xl overflow-hidden border shadow-lg">
              <Image
                src="/assets/logos/gensiyo-mirror.jpg"
                alt="Cognitive Framework"
                width={1200}
                height={900}
                className="w-full h-auto object-contain"
              />
            </div>
          </section>
        </section>
      </AuthGate>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["mirror", "common", "footer"]);

