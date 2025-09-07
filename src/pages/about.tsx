// src/pages/about.tsx
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';

export default function AboutPage() {
  const { t } = useTranslation(['about', 'common', 'footer']);

  return (
    <>

      <main className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <section className="py-10 md:py-14">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t('about:hero.title')}
          </h1>
          <p className="mt-3 text-gray-700">{t('about:hero.subtitle')}</p>
        </section>

        {/* Problem & Mission */}
        <section className="pb-10 space-y-4">
          <p className="text-gray-800">{t('about:mission.p1')}</p>
          <p className="text-gray-800">{t('about:mission.p2')}</p>
        </section>

        {/* Core Philosophy */}
        <section className="pb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t('about:philosophy.title')}
          </h2>

          <h3 className="font-semibold text-gray-900">{t('about:philosophy.coEvolution.title')}</h3>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {(t('about:philosophy.coEvolution.items', { returnObjects: true }) as string[]).map((s, i) => (
              <li key={`co-${i}`}>{s}</li>
            ))}
          </ul>

          <h3 className="font-semibold text-gray-900 mt-6">{t('about:philosophy.dei.title')}</h3>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {(t('about:philosophy.dei.items', { returnObjects: true }) as string[]).map((s, i) => (
              <li key={`dei-${i}`}>{s}</li>
            ))}
          </ul>

          <h3 className="font-semibold text-gray-900 mt-6">{t('about:philosophy.ce.title')}</h3>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {(t('about:philosophy.ce.items', { returnObjects: true }) as string[]).map((s, i) => (
              <li key={`ce-${i}`}>{s}</li>
            ))}
          </ul>
        </section>

        {/* How We Realize */}
        <section className="pb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t('about:how.title')}
          </h2>
          <p className="text-gray-800">{t('about:how.intro')}</p>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {(t('about:how.items', { returnObjects: true }) as string[]).map((s, i) => (
              <li key={`how-${i}`}>{s}</li>
            ))}
          </ul>
          <p className="text-gray-800 mt-4">{t('about:how.outro')}</p>
        </section>

        {/* Vision */}
        <section className="pb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t('about:vision.title')}
          </h2>
          <p className="text-gray-800">{t('about:vision.p1')}</p>
          <p className="text-gray-800 mt-3">{t('about:vision.p2')}</p>
        </section>

        {/* Closing CTA */}
        <section className="pb-16 text-center">
          <p className="text-lg font-semibold text-gray-900">{t('about:closing.brand')}</p>
          <p className="text-gray-700">{t('about:closing.tagline')}</p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/pricing" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 text-center">
              {t('about:closing.ctaPricing')}
            </Link>
            <Link href="/community" className="px-6 py-3 rounded-xl border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 text-center">
              {t('about:closing.ctaCommunity')}
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 text-center">
              {t('about:closing.ctaContact')}
            </Link>
          </div>
        </section>
      </main>


export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['about', 'common', 'footer'])),
  },
});

