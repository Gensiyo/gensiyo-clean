// src/pages/mirror/pro/index.tsx
import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";
import AuthGate from "@/components/auth/AuthGate";
import AuthGate from "@/components/auth/AuthGate";

export default function MirrorPro() {
  const { t } = useTranslation(["mirror", "common", "footer"]);
  const m = (key: string) => t(`mirror:${key}`);

  return (
    <>
      <Head>
        <title>{String(t("common:site.title"))} · Mirror Pro</title>
        <meta name="description" content="Mirror Pro — AI coach, cognitive map, advanced reports" />
      </Head>

      {/* 未接 next-auth 时，可传 isLoggedInOverride 控制 */}
      <AuthGate /* isLoggedInOverride={false} */>
        <section className="max-w-7xl mx-auto px-4">
          <section className="py-16 text-center">
            <h1 className="text-4xl font-bold">{m("versions.pro.name") || "Mirror Pro"}</h1>
            <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
              {m("versions.pro.desc") || "AI coach · cognitive maps · advanced reports"}
            </p>
          </section>

          {/* 你的 Pro 正文模块（示例） */}
          <section className="py-12 grid md:grid-cols-3 gap-6">
            {["basic", "professional", "premium"].map((tier) => (
              <div key={tier} className="p-6 border rounded-2xl">
                <h3 className="text-xl font-semibold">
                  {m(`tiers.pro.variants.${tier}`) || tier}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {m("tiers.pro.desc") || "Pro tier for different team sizes"}
                </p>
                <div className="mt-4">
                  <Link href="/pricing" className="btn-primary">View Pricing</Link>
                </div>
              </div>
            ))}
          </section>
        </section>
      </AuthGate>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["mirror", "common", "footer"]);

