import Head from "next/head";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import Link from "next/link";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

const LANGUAGES = {
  en: 'EN',
  zh: '中文', 
  de: 'DE'
} as const;

const AVAILABLE_LOCALES = ['en', 'zh', 'de'] as const;

export default function Products() {
  const { t } = useTranslation(["products", "common", "footer"]);
  const router = useRouter();
  
  const currentLocale = router.locale || 'en';
  const currentPath = router.asPath || '/products';
  const availableLocales = router.locales || AVAILABLE_LOCALES;

  return (
    <>
      <Head>
        <title>{`产品体系 • ${String(t("common:site.title"))}`}</title>
        <meta name="description" content="以「测 • 学 • 联」三位一体的架构，驱动个体与团队的认知增长。" />
      </Head>
        
      <main className="max-w-7xl mx-auto px-4">
        {/* 语言切换器 */}
        <div className="flex justify-end pt-4">
          <div className="flex items-center gap-1 rounded-lg border bg-white/50 backdrop-blur-sm p-1">
            {availableLocales.map((lng) => (
              <Link
                key={lng}
                href={currentPath}
                locale={lng}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  currentLocale === lng 
                    ? 'bg-blue-500 text-white shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {LANGUAGES[lng as keyof typeof LANGUAGES] || lng.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        <section className="py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4">产品体系 · Product Suite</h1>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-8">
          </p>
          <div className="flex justify-center gap-8 text-2xl font-semibold">
            <span>Gen-Cog Mirror</span>
            <span>Gen-Learn</span>
            <span>Gen-Connect</span>
          </div>
        </section>

        <section className="py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Mirror</h2>
            <h3 className="text-xl text-gray-600 mb-2">Gen-Cog Mirror™</h3>
            <p className="text-lg text-gray-600">Cognitive Mirror & Diagnostics</p>
          </div>

          <div className="text-center mb-8">
            <h4 className="text-lg font-semibold">{t("products:mirror.overview.title")}</h4>
            <p className="text-gray-600">{t("products:mirror.overview.subtitle")}</p>
            <p className="text-sm text-gray-500 mt-2">{t("products:mirror.overview.note")}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="mb-4">
                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded">
                  {t("products:mirror.alpha.badge")}
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">{t("products:mirror.alpha.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:mirror.alpha.desc")}</p>
              <Link href="/products/mirror/alpha" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:mirror.cta")}
              </Link>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="mb-4">
                <span className="inline-block px-2 py-1 bg-green-100 text-green-600 text-xs font-medium rounded">
                  {t("products:mirror.beta.badge")}
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">{t("products:mirror.beta.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:mirror.beta.desc")}</p>
              <Link href="/products/mirror/beta" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:mirror.cta")}
              </Link>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="mb-4">
                <span className="inline-block px-2 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded">
                  {t("products:mirror.pro.badge")}
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">{t("products:mirror.pro.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:mirror.pro.desc")}</p>
              <Link href="/products/mirror/pro" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:mirror.cta")}
              </Link>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="mb-4">
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded">
                  {t("products:mirror.enterprise.badge")}
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">{t("products:mirror.enterprise.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:mirror.enterprise.desc")}</p>
              <Link href="/products/mirror/enterprise" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:mirror.cta")}
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Learn</h2>
            <h3 className="text-xl text-gray-600 mb-2">Gen-Learn™</h3>
            <p className="text-lg text-gray-600">Adaptive Cognitive Learning</p>
          </div>

          <div className="text-center mb-8">
            <h4 className="text-lg font-semibold">{t("products:learn.overview.title")}</h4>
            <p className="text-gray-600">{t("products:learn.overview.subtitle")}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h4 className="text-lg font-semibold mb-2">{t("products:learn.alpha.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:learn.alpha.desc")}</p>
              <Link href="/products/learn/alpha" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:learn.cta")}
              </Link>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h4 className="text-lg font-semibold mb-2">{t("products:learn.beta.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:learn.beta.desc")}</p>
              <Link href="/products/learn/beta" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:learn.cta")}
              </Link>
            </div>

                     <p className="text-sm text-gray-600 mb-4">{t("products:learn.pro.desc")}</p>
              <Link href="/products/learn/pro" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:learn.cta")}
              </Link>
            </div>

                   <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h4 className="text-lg font-semibold mb-2">{t("products:learn.enterprise.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:learn.enterprise.desc")}</p>
              <Link href="/products/learn/enterprise" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:learn.cta")}
              </Link>
            </div>
          </div>
        </section>

               <section className="py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Connect</h2>
            <h3 className="text-xl text-gray-600 mb-2">Gen-Connect™</h3>
            <p className="text-lg text-gray-600">Cognitive Collaboration Network</p>
          </div>

                 <div className="text-center mb-8">
            <h4 className="text-lg font-semibold">{t("products:connect.overview.title")}</h4>
            <p className="text-gray-600">{t("products:connect.overview.subtitle")}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
                   <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h4 className="text-lg font-semibold mb-2">{t("products:connect.community.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:connect.community.desc")}</p>
              <Link href="/community" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:connect.cta")}
              </Link>
            </div>

                   <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h4 className="text-lg font-semibold mb-2">{t("products:connect.market.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:connect.market.desc")}</p>
              <Link href="/market" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:connect.cta")}
              </Link>
            </div>

                   <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h4 className="text-lg font-semibold mb-2">{t("products:connect.mylab.title")}</h4>
              <p className="text-sm text-gray-600 mb-4">{t("products:connect.mylab.desc")}</p>
              <Link href="/mylab" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                {t("products:connect.cta")}
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */} <section className="py-12 text-center">            从测评到成长，再到协作网络 —— 一次配置，持续进化。
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/auth" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              免费开始
            </Link>
            <Link href="/pricing" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              查看价格
            </Link>
            <Link href="/contact" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              联系我们
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["products"]);

