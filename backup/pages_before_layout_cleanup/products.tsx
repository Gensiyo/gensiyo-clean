// src/pages/products.tsx
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';

/** ========= 小图标 ========= */
function CheckIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-7.01 7.01a1 1 0 01-1.414 0L3.293 9.717a1 1 0 111.414-1.414l3.283 3.283 6.303-6.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}
function InfoIcon() {
  return (
    <svg className="h-3.5 w-3.5 mt-0.5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.5a.75.75 0 10-1.5 0 .75.75 0 001.5 0zM9.25 9.5a.75.75 0 011.5 0v4a.75.75 0 11-1.5 0v-4z" />
    </svg>
  );
}

/** ========= 复用组件 ========= */
type FeatureTuple = [icon: string, title: string, subtitle: string];

function FeatureGrid({ items }: { items: FeatureTuple[] | unknown }) {
  const safeItems: FeatureTuple[] = Array.isArray(items) ? (items as FeatureTuple[]) : [];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {safeItems.map(([icon, title, subtitle], i) => (
        <div
          key={`${title}-${i}`}
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition"
        >
          <div className="text-2xl">{icon}</div>
          <p className="mt-2 font-semibold text-gray-900">{title}</p>
          <p className="text-sm text-gray-600">{subtitle}</p>
        </div>
      ))}
    </div>
  );
}

/** ========= 类型 ========= */
type Row = {
  feature: string;
  mirror: boolean | string;
  learn: boolean | string;
  connect: boolean | string;
};

export default function ProductsPage() {
  const { t } = useTranslation(['products', 'common']);

  /** —— 从 i18n 读取 Mirror 四版本特性（二维数组），容错 —— */
  const alphaFeatures = t('mirror.alpha.features', { returnObjects: true }) as unknown;
  const betaFeatures  = t('mirror.beta.features',  { returnObjects: true }) as unknown;
  const proFeatures   = t('mirror.pro.features',   { returnObjects: true }) as unknown;
  const entFeatures   = t('mirror.enterprise.features', { returnObjects: true }) as unknown;

  /** —— 对比表数据，容错+兜底 —— */
  const tableRowsRaw = t('table.rows', { returnObjects: true }) as unknown;
  const fallbackRows: Row[] = [
    { feature: '9 core dimensions',              mirror: true,     learn: true,      connect: true },
    { feature: 'Personalized recommendations',   mirror: true,     learn: true,      connect: false },
    { feature: 'Reflection coach',               mirror: 'Basic',  learn: 'Full',    connect: 'Team' },
    { feature: 'Knowledge graph',                mirror: 'Basic',  learn: 'Full',    connect: 'Team' },
    { feature: 'Team alignment & collaboration', mirror: false,    learn: 'Light',   connect: 'Full' },
    { feature: 'Enterprise governance',          mirror: false,    learn: 'Optional',connect: 'Enterprise' },
  ];
  const tableRows: Row[] = Array.isArray(tableRowsRaw) ? (tableRowsRaw as Row[]) : fallbackRows;

  const hFeature = t('table.headers.feature',  { defaultValue: 'Feature' }) as string;
  const hMirror  = t('table.headers.mirror',   { defaultValue: 'Gen-Cog Mirror' }) as string;
  const hLearn   = t('table.headers.learn',    { defaultValue: 'Gen-Learn' }) as string;
  const hConnect = t('table.headers.connect',  { defaultValue: 'Gen-Connect' }) as string;

  return (
    <>
      <Head>
        <title>{`Products • ${String(t('common:site.title'))}`}</title>
      </Head>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* —— Hero —— */}
        <section className="py-10 md:py-14 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t('hero.title', '产品体系 · Product Suite')}
          </h1>
          <p className="mt-3 text-gray-600">
            {t('hero.subtitle', '以「测 • 学 • 联」三位一体的架构，驱动个体与团队的认知增长。')}
          </p>

          {/* 页面内锚点 */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2">
            <a href="#mirror" className="px-4 py-2 rounded-xl border text-sm hover:bg-gray-50">Gen-Cog Mirror</a>
            <a href="#learn" className="px-4 py-2 rounded-xl border text-sm hover:bg-gray-50">Gen-Learn</a>
            <a href="#connect" className="px-4 py-2 rounded-xl border text-sm hover:bg-gray-50">Gen-Connect</a>
          </div>
        </section>

        {/* —— Gen-Cog Mirror —— */}
        <section id="mirror" className="py-10">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600">
              Mirror
            </div>
            <h2 className="mt-3 text-2xl font-bold text-gray-900">Gen-Cog Mirror™</h2>
            <p className="text-sm text-gray-500">Cognitive Mirror & Diagnostics</p>
            <p className="mt-3 text-gray-800">
              {t('mirror.overview', '映射思维模式、识别盲点与增长曲线，生成个性化改进建议。')}
            </p>
          </div>

          {/* 四个版本卡片（指向 /products/mirror/** 路由） */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { k: 'alpha', href: '/products/mirror/alpha',       color: 'bg-blue-50 hover:bg-blue-100' },
              { k: 'beta',  href: '/products/mirror/beta',        color: 'bg-green-50 hover:bg-green-100' },
              { k: 'pro',   href: '/products/mirror/pro',         color: 'bg-purple-50 hover:bg-purple-100' },
              { k: 'enterprise', href: '/products/mirror/enterprise', color: 'bg-amber-50 hover:bg-amber-100' },
            ].map((v) => (
              <Link
                key={v.k}
                href={v.href}
                className={`block rounded-xl border p-6 transition ${v.color} border-gray-200`}
              >
                <h3 className="text-lg font-bold mb-1">{t(`mirror.${v.k}.title`, v.k)}</h3>
                <p className="text-gray-600 text-sm">{t(`mirror.${v.k}.desc`, '')}</p>
                <span className="mt-4 inline-block px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-semibold">
                  {t('mirror.cta', 'Explore')}
                </span>
              </Link>
            ))}
          </div>

          {/* Alpha/Beta/Pro/Enterprise 的特性网格（二维数组） */}
          <div className="space-y-10 mt-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Alpha</h4>
              <FeatureGrid items={alphaFeatures} />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Beta</h4>
              <FeatureGrid items={betaFeatures} />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Pro</h4>
              <FeatureGrid items={proFeatures} />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Enterprise</h4>
              <FeatureGrid items={entFeatures} />
            </div>
          </div>
        </section>

        {/* —— Gen-Learn —— */}
        <section id="learn" className="py-10">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600">
              Learn
            </div>
            <h2 className="mt-3 text-2xl font-bold text-gray-900">Gen-Learn™</h2>
            <p className="text-sm text-gray-500">Adaptive Cognitive Learning</p>
            <p className="mt-3 text-gray-800">
              {t('learn.overview', '将测评结果转化为成长计划，生成式内容 + 反思教练，持续迭代。')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { k: 'alpha', href: '/products/learn/alpha', color: 'bg-blue-50 hover:bg-blue-100' },
              { k: 'beta', href: '/products/learn/beta', color: 'bg-green-50 hover:bg-green-100' },
              { k: 'pro', href: '/products/learn/pro', color: 'bg-purple-50 hover:bg-purple-100' },
              { k: 'enterprise', href: '/products/learn/enterprise', color: 'bg-amber-50 hover:bg-amber-100' },
            ].map((v) => (
              <Link key={v.k} href={v.href} className={`block rounded-xl border p-6 transition ${v.color} border-gray-200`}>
                <h3 className="text-lg font-bold mb-1">{t(`learn.${v.k}.title`, v.k)}</h3>
                <p className="text-gray-600 text-sm">{t(`learn.${v.k}.desc`, '')}</p>
                <span className="mt-4 inline-block px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-semibold">
                  {t('learn.cta', 'Explore')}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* —— Gen-Connect —— */}
        <section id="connect" className="py-10">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600">
              Connect
            </div>
            <h2 className="mt-3 text-2xl font-bold text-gray-900">Gen-Connect™</h2>
            <p className="text-sm text-gray-500">Cognitive Collaboration Network</p>
            <p className="mt-3 text-gray-800">
              {t('connect.overview', '团队对齐、知识共享、创新实验的去中心化编排。')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { k: 'community', href: '/products/connect/community', color: 'bg-blue-50 hover:bg-blue-100' },
              { k: 'market',    href: '/products/connect/market',    color: 'bg-green-50 hover:bg-green-100' },
              { k: 'mylab',     href: '/products/connect/mylab',     color: 'bg-purple-50 hover:bg-purple-100' },
            ].map((v) => (
              <Link key={v.k} href={v.href} className={`block rounded-xl border p-6 transition ${v.color} border-gray-200`}>
                <h3 className="text-lg font-bold mb-1">{t(`connect.${v.k}.title`, v.k)}</h3>
                <p className="text-gray-600 text-sm">{t(`connect.${v.k}.desc`, '')}</p>
                <span className="mt-4 inline-block px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-semibold">
                  {t('connect.cta', 'Explore')}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* —— 模块功能对比表 —— */}
        <section className="py-12">
          <h2 className="text-xl font-bold text-gray-900">{t('table.title', '模块功能对比 · Module Comparison')}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="px-3 py-2">{hFeature}</th>
                  <th className="px-3 py-2">{hMirror}</th>
                  <th className="px-3 py-2">{hLearn}</th>
                  <th className="px-3 py-2">{hConnect}</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, idx) => (
                  <tr key={idx} className="bg-white rounded-xl shadow-sm">
                    <td className="px-3 py-3 font-medium text-gray-900">{row.feature}</td>
                    {(['mirror', 'learn', 'connect'] as const).map((k) => (
                      <td key={k} className="px-3 py-3">
                        {typeof row[k] === 'boolean' ? (
                          row[k] ? (
                            <span className="inline-flex items-center text-green-600">
                              <CheckIcon />
                              <span className="ml-1">{t('table.yes', 'Yes')}</span>
                            </span>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )
                        ) : (
                          <span className="text-gray-700">{String(row[k])}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* —— 全局 CTA —— */}
        <section className="py-12 text-center">
          <p className="text-lg font-semibold text-gray-900">
            {t('globalCta.tagline', '从测评到成长，再到协作网络 —— 一次配置，持续进化。')}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/signup" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
              {t('globalCta.primary', '免费开始')}
            </Link>
            <Link href="/pricing" className="px-6 py-3 rounded-xl border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50">
              {t('globalCta.secondary', '查看价格')}
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50">
              {t('globalCta.tertiary', '联系我们')}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['products', 'common', 'footer'])),
  },
});

