import { useEffect, useState } from 'react';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ConnectAPI } from '@/lib/connectApi';

export default function MarketPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    ConnectAPI.getMarketItems().then((r) => setItems(r.items || []));
  }, []);

  return (
    <>
      <Head><title>Connect · Market • GENSIYO</title></Head>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">市场（占位）</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((it) => (
            <div key={it.id} className="rounded-xl border bg-white p-4">
              <h3 className="font-semibold">{it.name}</h3>
              <p className="text-gray-600 mt-1">价格：{it.price ? `$${it.price}` : 'Free'}</p>
              <button className="mt-3 px-4 py-2 rounded-xl bg-gray-900 text-white">查看</button>
            </div>
          ))}
          {items.length === 0 && <p className="text-gray-500">暂无条目</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer'])) },
});

