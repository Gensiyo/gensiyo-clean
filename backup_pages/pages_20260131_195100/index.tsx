// src/pages/index.tsx
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowRight, Brain, Target, Users, Sparkles } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation(['home', 'common']);

  return (
    <>
      <Head>
        <title>{`${t('common:site.title')} - ${t('common:site.tagline')}`}</title>
        <meta name="description" content={t('home:hero.desc')} />
        <meta property="og:title" content="Gensiyo - Cognitive Economic Operating System" />
        <meta property="og:description" content={t('final.subtitle')} />
        <meta property="og:image" content="/assets/sections/hero-section.jpg" />
      </Head>

      <main className="bg-white dark:bg-gray-900">
        {/* Hero Section */}
        <section
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
          aria-label={t('home:hero.aria')}
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/sections/hero-section.jpg"
              alt="Gensiyo Cognitive Economy Ecosystem"
              fill
              className="object-cover"
              priority
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-900/50 to-gray-900/70" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              <span className="block">{t('home:hero.title.line1')}</span>
              <span className="block bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                {t('home:hero.title.line2')}
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed whitespace-pre-line">
              {t('home:hero.desc')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/mirror/alpha"
                className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                {t('home:hero.cta.primary')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-lg font-semibold rounded-lg transition-all border-2 border-white/30 hover:border-white/50"
              >
                {t('home:hero.cta.secondary')}
              </Link>
            </div>

            {/* Language Switcher — 使用 locale 路由，防止首屏切语言 */}
            <div className="mt-8 flex gap-3 justify-center">
              <Link href="/" locale="zh" className="px-4 py-2 rounded-lg bg-white/20 text-white hover:bg-white/30">
                中文
              </Link>
              <Link href="/" locale="en" className="px-4 py-2 rounded-lg bg-white/20 text-white hover:bg-white/30">
                English
              </Link>
              <Link href="/" locale="de" className="px-4 py-2 rounded-lg bg-white/20 text-white hover:bg-white/30">
                Deutsch
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
            </div>
          </div>
        </section>

        {/* Cognitive Framework Section */}
        <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/assets/sections/cognitive-framework.jpg"
                  alt={t('home:features.framework.alt')}
                  fill
                  className="object-cover"
                  quality={85}
                />
              </div>

              <div>
                <div className="inline-block p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
                  <Brain className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('home:features.framework.title')}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  {t('home:features.framework.desc')}
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">{t('home:features.framework.points.p1')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">{t('home:features.framework.points.p2')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">{t('home:features.framework.points.p3')}</span>
                  </li>
                </ul>
                <Link
                  href="/framework"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                >
                  {t('home:features.framework.cta')}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mirror Assessment Section */}
        <section className="py-20 px-4 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="inline-block p-3 bg-purple-100 dark:bg-purple-900 rounded-lg mb-4">
                  <Target className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('home:features.assessment.title')}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  {t('home:features.assessment.desc')}
                </p>

                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    {t('home:features.assessment.roadmapTitle')}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <span className="text-gray-700 dark:text-gray-300"><strong>ALPHA</strong> — {t('home:features.assessment.stages.alpha')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-400 rounded-full" />
                      <span className="text-gray-700 dark:text-gray-300"><strong>BETA</strong> — {t('home:features.assessment.stages.beta')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full" />
                      <span className="text-gray-700 dark:text-gray-300"><strong>PRO</strong> — {t('home:features.assessment.stages.pro')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-600 rounded-full" />
                      <span className="text-gray-700 dark:text-gray-300"><strong>ENTERPRISE</strong> — {t('home:features.assessment.stages.enterprise')}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/mirror/alpha"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
                >
                  {t('home:features.assessment.cta')}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl order-1 md:order-2">
                <Image
                  src="/assets/sections/mirror-assessment.jpg"
                  alt={t('home:features.assessment.alt')}
                  fill
                  className="object-cover"
                  quality={85}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/sections/final-cta.jpg"
              alt="Join Gensiyo Cognitive Economy"
              fill
              className="object-cover"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('final.title')}</h2>
            <p className="text-xl text-gray-200 mb-4">{t('final.subtitle')}</p>
            <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">{t('final.body')}</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Brain className="w-10 h-10 text-blue-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">{t('final.cards.learn.title')}</h3>
                <p className="text-sm text-gray-300">{t('final.cards.learn.desc')}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Target className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">{t('final.cards.publish.title')}</h3>
                <p className="text-sm text-gray-300">{t('final.cards.publish.desc')}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Sparkles className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">{t('final.cards.lab.title')}</h3>
                <p className="text-sm text-gray-300">{t('final.cards.lab.desc')}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Users className="w-10 h-10 text-pink-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">{t('final.cards.brand.title')}</h3>
                <p className="text-sm text-gray-300">{t('final.cards.brand.desc')}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/mirror/alpha"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                {t('banner.cta')}
              </Link>
              <Link
                href="/signup"
                className="px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 text-lg font-semibold rounded-lg transition-all shadow-lg"
              >
                {t('final.cta.signup')}
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-lg font-semibold rounded-lg transition-all border-2 border-white/30 hover:border-white/50"
              >
                {t('final.cta.contact')}
              </Link>
            </div>
          </div>
        </section>

        {/* Ecosystem Overview */}
        <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('eco.title')}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">{t('eco.desc')}</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-2 border-blue-200 dark:border-blue-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('eco.cards.mirror.title')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t('eco.cards.mirror.subtitle')}</p>
                <p className="text-gray-600 dark:text-gray-300">{t('eco.cards.mirror.desc')}</p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-2 border-emerald-200 dark:border-emerald-800">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('eco.cards.learn.title')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t('eco.cards.learn.subtitle')}</p>
                <p className="text-gray-600 dark:text-gray-300">{t('eco.cards.learn.desc')}</p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-2 border-purple-200 dark:border-purple-800">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('eco.cards.lab.title')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t('eco.cards.lab.subtitle')}</p>
                <p className="text-gray-600 dark:text-gray-300">{t('eco.cards.lab.desc')}</p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-2 border-pink-200 dark:border-pink-800">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('eco.cards.connect.title')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t('eco.cards.connect.subtitle')}</p>
                <p className="text-gray-600 dark:text-gray-300">{t('eco.cards.connect.desc')}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

// 注入首屏语言资源，保证 SSR/CSR 一致
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'en', ['common', 'home'])),
    },
    revalidate: 60,
  };
}

