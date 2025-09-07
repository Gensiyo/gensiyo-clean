// src/pages/billing.tsx
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function BillingPage() {
  const { t } = useTranslation(['billing', 'common', 'footer']);

  return (
    <>
      <Head>
        <title>{`${t('billing:hero.title')} • ${String(t('common:site.title'))}`}</title>
        <meta name="description" content={t('billing:hero.subtitle') as string} />
      </Head>

      <Header />

      <main className="max-w-5xl mx-auto px-6">
        <section className="py-10 md:py-14">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('billing:hero.title')}</h1>
          <p className="mt-3 text-gray-700">{t('billing:hero.subtitle')}</p>
        </section>

        <section className="pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('billing:sections.plan.title')}</h3>
            <p className="mt-2 text-gray-700">{t('billing:sections.plan.desc')}</p>
            <Link href="/pricing" className="mt-4 inline-block text-blue-600 hover:underline">Upgrade →</Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('billing:sections.invoices.title')}</h3>
            <p className="mt-2 text-gray-700">{t('billing:sections.invoices.desc')}</p>
            <button className="mt-4 px-4 py-2 rounded-xl border">View</button>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('billing:sections.payment.title')}</h3>
            <p className="mt-2 text-gray-700">{t('billing:sections.payment.desc')}</p>
            <button className="mt-4 px-4 py-2 rounded-xl bg-gray-900 text-white">Manage</button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['billing', 'common', 'footer'])),
  },
});

