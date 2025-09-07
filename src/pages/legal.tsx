// src/pages/legal.tsx
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LegalPage() {
  const { t } = useTranslation(['legal', 'common', 'footer']);

  return (
    <>
      <Head>
        <title>{`${t('legal:hero.title')} • ${String(t('common:site.title'))}`}</title>
        <meta name="description" content={t('legal:hero.subtitle') as string} />
      </Head>

      <Header />

      <main className="max-w-5xl mx-auto px-6">
        <section className="py-10 md:py-14">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('legal:hero.title')}</h1>
          <p className="mt-3 text-gray-700">{t('legal:hero.subtitle')}</p>
        </section>

        <section className="pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('legal:sections.terms.title')}</h3>
            <p className="mt-2 text-gray-700">{t('legal:sections.terms.desc')}</p>
            <Link href="/terms" className="mt-4 inline-block text-blue-600 hover:underline">
              Terms →
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('legal:sections.privacy.title')}</h3>
            <p className="mt-2 text-gray-700">{t('legal:sections.privacy.desc')}</p>
            <Link href="/privacy" className="mt-4 inline-block text-blue-600 hover:underline">
              Privacy →
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('legal:sections.compliance.title')}</h3>
            <p className="mt-2 text-gray-700">{t('legal:sections.compliance.desc')}</p>
            <Link href="/compliance" className="mt-4 inline-block text-blue-600 hover:underline">
              Compliance →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['legal', 'common', 'footer'])),
  },
});

