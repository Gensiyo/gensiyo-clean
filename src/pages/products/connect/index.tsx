import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ConnectService } from '@/server/services/connect.service';

export default function ConnectOverview() {
  const cards = ConnectService.getOverview();

  return (
    <>
      <Head><title>Gen-Connect • GENSIYO</title></Head>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <section className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Gen-Connect 概览</h1>
          <p className="text-gray-600 mt-2">从个体成长走向认知协作与网络。</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((c) => (
            <Link key={c.key} href={`/products/connect/${c.key}`} className="rounded-xl border bg-white p-4 hover:shadow transition">
              <h2 className="text-lg font-bold text-gray-900">{c.title}</h2>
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

