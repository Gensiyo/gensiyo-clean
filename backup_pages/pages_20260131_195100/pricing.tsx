// src/pages/pricing.tsx
import { useState } from 'react';
import Head from 'next/head';
import Header from '@/components/common/Header';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Check, X, HelpCircle } from 'lucide-react';

type BillingCycle = 'monthly' | 'yearly';

// 安全获取数组数据的工具函数
const ensureArray = (data: any, fallback: any[] = []): any[] => {
  if (Array.isArray(data)) return data;
  if (typeof data === 'object' && data !== null) {
    return Object.values(data);
  }
  return fallback;
};

export default function Pricing() {
  const { t } = useTranslation(['pricing', 'common']);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // 获取翻译数据
  const hero = {
    title: t('pricing:hero.title', 'Simple Pricing for Every Stage'),
    subtitle: t('pricing:hero.subtitle', 'Start free, accelerate with Pro, scale with Enterprise'),
    note: t('pricing:hero.note', '')
  };

  const billing = {
    monthly: t('pricing:billing.monthlyLabel', 'Monthly'),
    yearly: t('pricing:billing.yearlyLabel', 'Yearly'),
    save20: t('pricing:billing.save20', 'Save 20%')
  };

  const labels = {
    free: t('pricing:labels.free', 'Free'),
    mostPopular: t('pricing:labels.mostPopular', 'Most Popular'),
    custom: t('pricing:labels.custom', 'Custom')
  };

  // Mirror 计划
  const mirrorPlans = t('pricing:products.mirror.plans', { returnObjects: true }) as any;
  const faqItems = ensureArray(t('pricing:faq.items', { returnObjects: true }), []);

  return (
    <>
      <Head>
        <title>{t('pricing:meta.title', 'Pricing')} • {t('common:site.title', 'Gensiyo')}</title>
        <meta name="description" content={t('pricing:meta.description', 'Choose the right plan for your cognitive growth journey.')} />
      </Head>

      <section className="bg-white dark:bg-gray-900 min-h-screen">
        {/* Hero Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              {hero.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {hero.subtitle}
            </p>
            {hero.note && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {hero.note}
              </p>
            )}

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {billing.monthly}
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors relative ${
                  billingCycle === 'yearly'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {billing.yearly}
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {billing.save20}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Mirror Plans */}
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              {t('pricing:products.mirror.name', 'Mirror')} - {t('pricing:products.mirror.tagline', 'Cognitive Enhancement')}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Alpha Plan */}
              {mirrorPlans?.alpha && (
                <PricingCard
                  name={mirrorPlans.alpha.name}
                  tagline={mirrorPlans.alpha.tagline}
                  badge={mirrorPlans.alpha.badge}
                  price={mirrorPlans.alpha.price}
                  period=""
                  cta={mirrorPlans.alpha.cta}
                  features={ensureArray(mirrorPlans.alpha.features, [])}
                  limits={ensureArray(mirrorPlans.alpha.limits, [])}
                  href="/mirror/alpha"
                />
              )}

              {/* Beta Plan */}
              {mirrorPlans?.beta && (
                <PricingCard
                  name={mirrorPlans.beta.name}
                  tagline={mirrorPlans.beta.tagline}
                  badge={mirrorPlans.beta.badge}
                  price={billingCycle === 'yearly' && mirrorPlans.beta.priceYearly 
                    ? mirrorPlans.beta.priceYearly 
                    : mirrorPlans.beta.price}
                  period={mirrorPlans.beta.period}
                  cta={mirrorPlans.beta.cta}
                  features={ensureArray(mirrorPlans.beta.features, [])}
                  limits={ensureArray(mirrorPlans.beta.limits, [])}
                  href="/mirror/beta"
                />
              )}

              {/* Pro Plans - Show Basic by default */}
              {mirrorPlans?.pro?.tiers?.basic && (
                <PricingCard
                  name={mirrorPlans.pro.tiers.basic.name}
                  tagline={mirrorPlans.pro.tiers.basic.tagline}
                  badge={mirrorPlans.pro.badge}
                  price={billingCycle === 'yearly' && mirrorPlans.pro.tiers.basic.priceYearly
                    ? mirrorPlans.pro.tiers.basic.priceYearly
                    : mirrorPlans.pro.tiers.basic.price}
                  period={mirrorPlans.pro.tiers.basic.period}
                  cta={mirrorPlans.pro.tiers.basic.cta}
                  features={ensureArray(mirrorPlans.pro.tiers.basic.features, [])}
                  idealFor={mirrorPlans.pro.tiers.basic.idealFor}
                  href="/mirror/pro"
                  highlighted
                />
              )}

              {/* Enterprise Plan */}
              {mirrorPlans?.enterprise && (
                <PricingCard
                  name={mirrorPlans.enterprise.name}
                  tagline={mirrorPlans.enterprise.tagline}
                  badge={mirrorPlans.enterprise.badge}
                  price={mirrorPlans.enterprise.price}
                  period=""
                  cta={mirrorPlans.enterprise.cta}
                  features={ensureArray(mirrorPlans.enterprise.features, [])}
                  href="/contact"
                />
              )}
            </div>

            {/* Pro Tier Details */}
            {mirrorPlans?.pro?.tiers && (
              <div className="mt-12 bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
                  {mirrorPlans.pro.tiersLabel || 'Pro Tiers'}
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {Object.entries(mirrorPlans.pro.tiers).map(([key, tier]: [string, any]) => (
                    <div key={key} className="bg-white dark:bg-gray-900 rounded-lg p-6 border-2 border-gray-200 dark:border-gray-700">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                        {tier.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {tier.tagline}
                      </p>
                      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                        {billingCycle === 'yearly' && tier.priceYearly ? tier.priceYearly : tier.price}
                        <span className="text-sm text-gray-500 dark:text-gray-400">{tier.period}</span>
                      </div>
                      {tier.idealFor && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                          {tier.idealFor}
                        </p>
                      )}
                      <Link
                        href="/mirror/pro"
                        className="block w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-lg font-medium transition-colors"
                      >
                        {tier.cta}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-12 px-4 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              {t('pricing:comparison.title', 'Feature Comparison')}
            </h2>
            <ComparisonTable t={t} />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              {t('pricing:faq.title', 'Frequently Asked Questions')}
            </h2>
            <div className="space-y-4">
              {faqItems.map((item: any, index: number) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 dark:text-white pr-4">
                      {item.q}
                    </span>
                    <HelpCircle className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-6 text-gray-600 dark:text-gray-300">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              {t('common:site.tagline', 'Enhance your thinking, create your future.')}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t('pricing:hero.subtitle', 'Start free, accelerate with Pro, scale with Enterprise')}
            </p>
            <Link
              href="/mirror/alpha"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {t('pricing:products.mirror.plans.alpha.cta', 'Start Free')}
            </Link>
          </div>
        </section>
      </section>
    </>
  );
}

// Pricing Card Component
interface PricingCardProps {
  name: string;
  tagline: string;
  badge?: string;
  price: string;
  period: string;
  cta: string;
  features: string[];
  limits?: string[];
  idealFor?: string;
  href: string;
  highlighted?: boolean;
}

function PricingCard({
  name,
  tagline,
  badge,
  price,
  period,
  cta,
  features,
  limits,
  idealFor,
  href,
  highlighted
}: PricingCardProps) {
  return (
    <div className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 transition-all hover:shadow-xl ${
      highlighted
        ? 'border-blue-600 shadow-lg scale-105'
        : 'border-gray-200 dark:border-gray-700'
    }`}>
      {badge && (
        <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold ${
          highlighted
            ? 'bg-blue-600 text-white'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
        }`}>
          {badge}
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {tagline}
        </p>
      </div>

      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-gray-900 dark:text-white">
          {price}
          {period && <span className="text-lg text-gray-500 dark:text-gray-400">{period}</span>}
        </div>
        {idealFor && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {idealFor}
          </p>
        )}
      </div>

      <Link
        href={href}
        className={`block w-full py-3 px-6 rounded-lg font-semibold text-center transition-colors mb-6 ${
          highlighted
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
        }`}
      >
        {cta}
      </Link>

      <div className="space-y-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
          </div>
        ))}
      </div>

      {limits && limits.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
          {limits.map((limit, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="text-xs text-gray-500 dark:text-gray-400">{limit}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Comparison Table Component
function ComparisonTable({ t }: { t: any }) {
  const categories = ensureArray(t('pricing:comparison.categories', { returnObjects: true }), []);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200 dark:border-gray-700">
            <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">
              {t('pricing:comparison.columns.0', 'Feature')}
            </th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-white">Alpha</th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-white">Beta</th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-white">Pro</th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-white">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category: any, catIndex: number) => (
            <>
              <tr key={`cat-${catIndex}`} className="bg-gray-50 dark:bg-gray-800">
                <td colSpan={5} className="p-4 font-semibold text-gray-900 dark:text-white">
                  {category.name}
                </td>
              </tr>
              {ensureArray(category.rows, []).map((row: any, rowIndex: number) => (
                <tr key={`row-${catIndex}-${rowIndex}`} className="border-b border-gray-200 dark:border-gray-700">
                  <td className="p-4 text-gray-700 dark:text-gray-300">{row.feature}</td>
                  <td className="text-center p-4">
                    <FeatureCell value={row.alpha} />
                  </td>
                  <td className="text-center p-4">
                    <FeatureCell value={row.beta} />
                  </td>
                  <td className="text-center p-4">
                    <FeatureCell value={row.proBasic || row.proPro || row.proPremium} />
                  </td>
                  <td className="text-center p-4">
                    <FeatureCell value={row.enterprise} />
                  </td>
                </tr>
              ))}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FeatureCell({ value }: { value: any }) {
  if (value === true) {
    return <Check className="w-5 h-5 text-green-500 mx-auto" />;
  }
  if (value === false) {
    return <X className="w-5 h-5 text-gray-300 dark:text-gray-600 mx-auto" />;
  }
  return <span className="text-sm text-gray-600 dark:text-gray-400">{value}</span>;
}
