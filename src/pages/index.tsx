// src/pages/index.tsx
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation, Trans } from 'next-i18next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const { t } = useTranslation(['common', 'home', 'footer']);

  return (
    <>
      <Head>
        <title>{String(t('site.title'))}</title>
        <meta name="description" content={String(t('site.tagline'))} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="GENSIYO" />
        <meta property="og:title" content={String(t('site.title'))} />
        <meta property="og:description" content={String(t('site.tagline'))} />
        <meta property="og:url" content="https://www.gensiyo.com/" />
        <meta property="og:image" content="/assets/social/gensiyo-og.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={String(t('site.title'))} />
        <meta name="twitter:description" content={String(t('site.tagline'))} />
        <meta name="twitter:image" content="/assets/social/gensiyo-og.png" />
      </Head>

      {/* 顶部导航 */}
      <Header />

      <main className="max-w-5xl mx-auto">
        {/* 1) Hero Section */}
        <section>
          <Image
            src="/assets/sections/hero-section.jpg"
            alt="Hero"
            width={1920}
            height={800}
            className="w-full h-auto object-contain"
            priority
          />

          <div className="px-4 pt-5 pb-8">
            <h1 className="text-2xl font-extrabold text-gray-900">
              {t('home:hero.h1a')}
              <span className="block text-blue-700">{t('home:hero.h1b')}</span>
            </h1>

            <p className="mt-3 text-gray-700 leading-relaxed">
              <Trans i18nKey="home:hero.sub" components={{ strong: <strong /> }} />
            </p>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link
                href="/products/mirror/alpha"
                className="w-full sm:w-auto text-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                {t('home:hero.primary')}
              </Link>
              <Link
                href="/learn-more"
                className="w-full sm:w-auto text-center px-5 py-3 rounded-xl border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50"
              >
                {t('home:hero.secondary')}
              </Link>
            </div>
          </div>
        </section>

        {/* 2) Cognitive Framework */}
        <section className="bg-white">
          <Image
            src="/assets/sections/cognitive-framework.jpg"
            alt="Cognitive Framework"
            width={1920}
            height={1080}
            className="w-full h-auto object-contain"
          />
          <div className="px-4 pt-5 pb-8">
            <h2 className="text-xl font-bold text-gray-900">
              {t('home:framework.title')}
            </h2>
            <p className="mt-2 text-gray-700">{t('home:framework.subtitle')}</p>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/products/mirror/alpha"
                className="w-full sm:w-auto text-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                {t('home:framework.ctaMirror')}
              </Link>
              <Link
                href="/learn"
                className="w-full sm:w-auto text-center px-5 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700"
              >
                {t('home:framework.ctaLearn')}
              </Link>
            </div>
          </div>
        </section>

        {/* 3) Mirror Assessment */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100">
          <Image
            src="/assets/sections/mirror-assessment.jpg"
            alt="Gen-Cog Mirror Assessment"
            width={1920}
            height={800}
            className="w-full h-auto object-contain"
          />
          <div className="px-4 pt-5 pb-8">
            <h2 className="text-xl font-bold text-gray-900">
              {t('home:mirror.title')}
            </h2>
            <p className="mt-2 text-gray-700">{t('home:mirror.subtitle')}</p>
            <ul className="mt-4 space-y-2 text-gray-800">
              <li>• {t('home:mirror.list.0')}</li>
              <li>• {t('home:mirror.list.1')}</li>
              <li>• {t('home:mirror.list.2')}</li>
            </ul>
            <div className="mt-5">
              <Link
                href="/products/mirror/alpha"
                className="inline-block px-6 py-3 rounded-xl bg-yellow-400 text-blue-900 font-semibold hover:bg-yellow-300"
              >
                {t('home:mirror.cta')}
              </Link>
            </div>
          </div>
        </section>

        {/* 4) Final CTA */}
        <section className="bg-gradient-to-br from-slate-900 to-gray-900 text-white">
          <Image
            src="/assets/sections/final-cta.jpg"
            alt="Final CTA"
            width={1920}
            height={800}
            className="w-full h-auto object-contain"
          />
          <div className="px-4 pt-5 pb-12">
            <h2 className="text-2xl font-extrabold">{t('home:final.title')}</h2>
            <p className="mt-2 text-gray-300">{t('home:final.subtitle')}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/free-trial"
                className="w-full text-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                {t('home:final.primary')}
              </Link>
              <Link
                href="/signup"
                className="w-full text-center px-5 py-3 rounded-xl bg-cyan-500 text-white font-semibold hover:bg-cyan-600"
              >
                {t('home:final.secondary')}
              </Link>
              <Link
                href="/contact"
                className="w-full text-center px-5 py-3 rounded-xl border border-gray-300 text-gray-100 font-semibold hover:bg-gray-800"
              >
                {t('home:final.tertiary')}
              </Link>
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
    ...(await serverSideTranslations(locale ?? 'zh', ['common', 'home', 'footer'])),
  },
});

