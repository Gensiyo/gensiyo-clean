// src/pages/mirror/pro/professional.tsx
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

export default function ProProfessionalPage() {
  const { t } = useTranslation(["mirror", "common", "footer"]);
  const m = (key: string) => t(`mirror:${key}`);

  const variant = (t("mirror:tiers.pro.variants.professional", { returnObjects: true }) as string) || "";

  return (
    <>
      <Head>
        <title>
          {String(t("common:site.title"))} · Mirror Pro · {variant || "Professional"}
        </title>
        <meta
          name="description"
          content={String(t("mirror:versions.pro.desc"))}
        />
      </Head>

      <section className="max-w-7xl mx-auto px-4">
        <section className="py-16 text-center">
          <h1 className="text-4xl font-bold">{variant}</h1>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
            {String(t("mirror:versions.pro.desc"))}
          </p>
        </section>

        <section className="py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">{String(t("mirror:pro.title") || "Pro")}</h2>
            <p className="text-gray-600 dark:text-gray-400">{String(t("mirror:pro.desc") || "")}</p>
          </div>
          <div className="rounded-2xl overflow-hidden border shadow-lg">
            <Image
              src="/assets/sections/mirror-assessment.jpg"
              alt="Pro Professional image"
              width={1200}
              height={900}
              className="w-full h-auto object-contain"
            />
          </div>
        </section>

        <section className="py-14">
          <h3 className="text-2xl font-semibold mb-4">Pro {variant} 包含</h3>
          <ul className="space-y-4 text-gray-700 dark:text-gray-300">
            <li>🎯 AI 教练 + 高级定制策略</li>
            <li>📈 跨团队协同 + 智能推荐系统</li>
            <li>📊 实时洞察与自定义仪表板</li>
          </ul>
        </section>

        <section className="py-16 text-center">
          <Link href="/contact" className="inline-flex px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            申请 Pro {variant}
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

