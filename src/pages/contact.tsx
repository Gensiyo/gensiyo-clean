// src/pages/contact.tsx
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const { t } = useTranslation(['contact', 'common', 'footer']);

  return (
    <>
      <Head>
        <title>{`${t('contact:hero.title')} • ${String(t('common:site.title'))}`}</title>
        <meta name="description" content={t('contact:hero.subtitle') as string} />
      </Head>

      <Header />

      <main className="max-w-5xl mx-auto px-6">
        <section className="py-10 md:py-14">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('contact:hero.title')}</h1>
          <p className="mt-3 text-gray-700">{t('contact:hero.subtitle')}</p>
        </section>

        <section className="pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('contact:sections.email.title')}</h3>
            <p className="mt-2 text-gray-700">{t('contact:sections.email.desc')}</p>
            <a href="mailto:support@gensiyo.com" className="mt-4 inline-block text-blue-600 hover:underline">
              support@gensiyo.com
            </a>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('contact:sections.form.title')}</h3>
            <p className="mt-2 text-gray-700">{t('contact:sections.form.desc')}</p>
            <Link href="/contact#form" className="mt-4 inline-block text-blue-600 hover:underline">
              Form →
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-bold text-gray-900">{t('contact:sections.social.title')}</h3>
            <p className="mt-2 text-gray-700">{t('contact:sections.social.desc')}</p>
            <div className="mt-4 flex gap-3 text-sm">
              <a href="#" className="text-blue-600 hover:underline">Twitter/X</a>
              <a href="#" className="text-blue-600 hover:underline">LinkedIn</a>
              <a href="#" className="text-blue-600 hover:underline">YouTube</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['contact', 'common', 'footer'])),
  },
});

