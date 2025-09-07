import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { LearnService } from '@/server/services/learn.service';

export default function LearnOverview() {
  const cards = LearnService.getOverview(); // 直接读占位，后续可改为从 API 拉

  return (
    <>
      <Head><title>Gen-Learn • GENSIYO</title></Head>
      <Header />

      <main className="max-w-5xl mx-auto p-6">
        <section className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Gen-Learn 概览</h1>
          <p className="text-gray-600 mt-2">把 Mirror 洞察转入“学”与“练”的长期迭代。</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {cards.map((c) => (
            <Link key={c.key} href={`/products/learn/${c.key}`} className="rounded-xl border bg-white p-4 hover:shadow transition">
              <p className="text-sm text-gray-500">{c.subtitle}</p>
              <h2 className="text-lg font-bold text-gray-900 mt-1">{c.title}</h2>
              <p className="text-gray-700 text-sm mt-2">{c.brief}</p>
              <span className="inline-block mt-3 text-blue-600 text-sm">进入 {c.title} →</span>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer'])) },
});

