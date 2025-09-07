import Head from 'next/head';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PricingPage() {
  const { t, i18n } = useTranslation(['pricing', 'common', 'footer']);
  const [yearly, setYearly] = useState(true);

  // 价格逻辑（年付 8 折）
  const price = useMemo(
    () => ({
      pro: yearly ? 19.2 : 24, // 示例价，可自行调整
      team: yearly ? 39.2 : 49,
    }),
    [yearly]
  );

  // 计划（全部从 i18n 读取文案）
  const plans = [
    {
      key: 'starter',
      name: t('plans.starter.name'),
      subtitle: t('plans.starter.subtitle'),
      priceText: t('plans.starter.price'), // "Free"
      periodText: '',
      cta: { label: t('plans.starter.cta'), href: '/signup' },
      popular: false,
      highlights: (t('plans.starter.highlights', { returnObjects: true }) as string[]) || [],
      limits: (t('plans.starter.limits', { returnObjects: true }) as string[]) || [],
    },
    {
      key: 'pro',
      name: t('plans.pro.name'),
      subtitle: t('plans.pro.subtitle'),
      priceText:
        new Intl.NumberFormat(i18n.language, {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 1,
        }).format(price.pro),
      periodText: yearly ? t('billing.yearly', { defaultValue: '/ year (discounted)' }) : t('billing.monthly', { defaultValue: '/ month' }),
      cta: { label: t('plans.pro.cta'), href: '/checkout?plan=pro' },
      popular: true,
      highlights: (t('plans.pro.highlights', { returnObjects: true }) as string[]) || [],
      limits: (t('plans.pro.limits', { returnObjects: true }) as string[]) || [],
    },
    {
      key: 'team',
      name: t('plans.team.name'),
      subtitle: t('plans.team.subtitle'),
      priceText:
        new Intl.NumberFormat(i18n.language, {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 1,
        }).format(price.team),
      periodText: yearly ? t('billing.yearly', { defaultValue: '/ year (discounted)' }) : t('billing.monthly', { defaultValue: '/ month' }),
      cta: { label: t('plans.team.cta'), href: '/contact?topic=team' },
      popular: false,
      highlights: (t('plans.team.highlights', { returnObjects: true }) as string[]) || [],
      limits: (t('plans.team.limits', { returnObjects: true }) as string[]) || [],
    },
    {
      key: 'enterprise',
      name: t('plans.enterprise.name'),
      subtitle: t('plans.enterprise.subtitle'),
      priceText: t('plans.enterprise.price', { defaultValue: 'Custom' }),
      periodText: '',
      cta: { label: t('plans.enterprise.cta'), href: '/contact?topic=enterprise' },
      popular: false,
      highlights: (t('plans.enterprise.highlights', { returnObjects: true }) as string[]) || [],
      limits: (t('plans.enterprise.limits', { returnObjects: true }) as string[]) || [],
    },
  ];

  // 对比表（数组防御）
  type Row = { feature: string; mirror?: string | boolean; learn?: string | boolean; connect?: string | boolean; starter?: any; pro?: any; team?: any; enterprise?: any };
  const raws = t('compare.rows', { returnObjects: true }) as unknown;
  const tableRows: Row[] = Array.isArray(raws)
    ? (raws as Row[])
    : [
        { feature: t('compare.fallback.0'), starter: true, pro: true, team: true, enterprise: true },
        { feature: t('compare.fallback.1'), starter: false, pro: true, team: true, enterprise: true },
        { feature: t('compare.fallback.2'), starter: t('compare.basic'), pro: t('compare.full'), team: t('compare.team'), enterprise: t('compare.enterprise') },
        { feature: t('compare.fallback.3'), starter: false, pro: false, team: true, enterprise: true },
        { feature: t('compare.fallback.4'), starter: false, pro: false, team: false, enterprise: t('compare.optional') },
        { feature: t('compare.fallback.5'), starter: false, pro: false, team: t('compare.support'), enterprise: t('compare.sla') },
      ];

  // FAQ 列表（数组防御）
  const faq = (t('faq.items', { returnObjects: true }) as { q: string; a: string }[]) || [];

  return (
    <>
      <Head>
        <title>{`${t('hero.title')} • ${String(t('common:site.title'))}`}</title>
        <meta name="description" content={t('hero.subtitle') as string} />
      </Head>

      <Header />

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6">
        <section className="py-10 md:py-14 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t('hero.title')}
          </h1>
          <p className="mt-3 text-gray-600">{t('hero.subtitle')}</p>

          {/* 计费周期切换 */}
          <div className="mt-6 inline-flex items-center rounded-xl border border-gray-200 p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                !yearly ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              aria-pressed={!yearly}
            >
              {t('billing.monthlyShort', { defaultValue: 'Monthly' })}
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                yearly ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              aria-pressed={yearly}
            >
              {t('billing.yearlyShort', { defaultValue: 'Yearly' })}{' '}
              <span className="ml-1 text-[11px] opacity-90">{t('billing.save20', { defaultValue: '(save 20%)' })}</span>
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500">{t('hero.note')}</p>
        </section>

        {/* Plans */}
        <section className="pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {plans.map((p) => (
              <div
                key={p.key}
                className={`relative rounded-2xl border ${
                  p.popular ? 'border-blue-600 shadow-lg ring-1 ring-blue-200' : 'border-gray-200'
                } bg-white p-6 flex flex-col`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 inline-block rounded-full bg-blue-600 text-white text-xs px-3 py-1 shadow">
                    {t('labels.mostPopular')}
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{p.subtitle}</p>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-3xl font-extrabold text-gray-900">{p.priceText}</span>
                    {p.periodText && <span className="text-sm text-gray-500">{p.periodText}</span>}
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-sm text-gray-800">
                  {(Array.isArray(p.highlights) ? p.highlights : []).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckIcon />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {Array.isArray(p.limits) && p.limits.length > 0 && (
                  <ul className="mt-4 space-y-1 text-xs text-gray-600">
                    {p.limits.map((l) => (
                      <li key={l} className="flex items-start gap-2">
                        <InfoIcon />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6">
                  <Link
                    href={p.cta.href}
                    className={`block w-full text-center px-4 py-3 rounded-xl font-semibold ${
                      p.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-900 text-white hover:bg-black'
                    }`}
                  >
                    {p.cta.label}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Compare 表格 */}
        <section className="pb-14">
          <h2 className="text-xl font-bold text-gray-900">{t('compare.title')}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-gray-600">
                  {(['feature', 'starter', 'pro', 'team', 'enterprise'] as const).map((k) => (
                    <th key={k} className="px-3 py-2">
                      {t(`compare.columns.${k}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.isArray(tableRows) &&
                  tableRows.map((row, idx) => (
                    <tr key={`${row.feature}-${idx}`} className="bg-white rounded-xl shadow-sm">
                      <td className="px-3 py-3 font-medium text-gray-900">{row.feature}</td>
                      {(['starter', 'pro', 'team', 'enterprise'] as const).map((planKey) => {
                        const val = (row as any)[planKey];
                        return (
                          <td key={planKey} className="px-3 py-3">
                            {typeof val === 'boolean' ? (
                              val ? (
                                <span className="inline-flex items-center text-green-600">
                                  <CheckIcon />
                                  <span className="ml-1">{t('compare.included')}</span>
                                </span>
                              ) : (
                                <span className="text-gray-400">—</span>
                              )
                            ) : (
                              <span className="text-gray-700">{val}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-16">
          <h2 className="text-xl font-bold text-gray-900">{t('faq.title')}</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {(Array.isArray(faq) ? faq : []).map((item, i) => (
              <FaqItem key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/* 小组件 */
function CheckIcon() {
  return (
    <svg className="h-4 w-4 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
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
function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="font-semibold text-gray-900">{q}</p>
      <p className="mt-2 text-gray-700 text-sm leading-6">{a}</p>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['pricing', 'common', 'footer'])),
  },
});

