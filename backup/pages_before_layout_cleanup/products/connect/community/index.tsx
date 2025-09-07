import { useEffect, useState } from 'react';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ConnectAPI } from '@/lib/connectApi';

export default function CommunityPage() {
  const [feed, setFeed] = useState<any[]>([]);

  useEffect(() => {
    ConnectAPI.getCommunityFeed().then((r) => setFeed(r.feed || []));
  }, []);

  return (
    <>
      <Head><title>Connect · Community • GENSIYO</title></Head>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">公共社区（占位）</h1>
        <div className="space-y-3">
          {feed.map((p) => (
            <div key={p.id} className="rounded-xl border bg-white p-4">
              <p className="text-sm text-gray-500">by {p.author}</p>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-xs text-gray-500 mt-1">👍 {p.likes} · 💬 {p.comments}</p>
            </div>
          ))}
          {feed.length === 0 && <p className="text-gray-500">暂无内容</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer'])) },
});

