// src/pages/mirror/enterprise/starter.tsx

import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

export default function StarterPage() {
  const { t } = useTranslation(["mirror", "common", "footer"]);
  const m = (key: string) => t(`mirror:${key}`);

  const tier = (t("mirror:versions.enterprise.tiers.starter", { returnObjects: true }) as any) || {};

  return (
    <>
      <Head>
        <title>
          {String(t("common:site.title"))} · Mirror Enterprise · {tier.name || "Starter"}
        </title>
        <meta
          name="description"
          content={String(m("versions.enterprise.desc"))}
        />
      </Head>

      <section className="max-w-7xl mx-auto px-4">
        <section className="py-16 text-center">
          <h1 className="text-4xl font-bold">{tier.name}</h1>
          {tier.badge && (
            <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
              {tier.badge}
            </span>
          )}
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">{tier.desc}</p>
        </section>

        <section className="py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">
              {m("versions.enterprise.name")}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {m("versions.enterprise.desc")}
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border shadow-lg">
            <Image
              src="/assets/sections/cognitiv-framework.jpg"
              alt="Cognitive Framework"
              width={1200}
              height={900}
              className="w-full h-auto object-contain"
            />
          </div>
        </section>

        <section className="py-14">
          <h3 className="text-2xl font-semibold mb-4">Starter 核心功能</h3>
          <ul className="space-y-4">
            <li>👥 团队认知画像（基础版）</li>
            <li>🎯 战略情景模拟（标准场景）</li>
            <li>📊 月度认知报告</li>
            <li>🔧 标准 API 集成</li>
          </ul>
        </section>

        <section className="py-16 text-center">
          <p className="text-lg mb-6">准备启动你的组织认知旅程？</p>
          <Link href="/contact" className="inline-flex px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            联系我们了解 Starter
          </Link>
        </section>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP([
  "mirror",
  "common",
  "footer",
]);

