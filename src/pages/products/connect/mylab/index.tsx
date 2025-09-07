import { useEffect, useState } from 'react';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ConnectAPI } from '@/lib/connectApi';

export default function MyLabPage() {
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    ConnectAPI.getMyLabSummary().then((r) => setSummary(r.summary || null));
  }, []);

  return (
    <>
      <Head><title>Connect · MyLab • GENSIYO</title></Head>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">MyLab（占位）</h1>
        {summary ? (
          <div className="rounded-xl border bg-white p-4">
            <p>草稿：{summary.drafts}</p>
            <p>已发布：{summary.published}</p>
            <p>关注者：{summary.followers}</p>
          </div>
        ) : (
          <p className="text-gray-500">加载中…</p>
        )}
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer'])) },
});

