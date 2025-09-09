// src/pages/test-card.tsx
import Head from "next/head";

export default function TestCardPage() {
  return (
    <>
      <Head>
        <title>卡片测试 | Gensiyo</title>
      </Head>

      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-brand-700">卡片测试</h3>
          <p className="mt-2 text-gray-600">
          </p>
          <button className="mt-4 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-medium">
          </button>
        </div>

        {/* 再来一个卡片 */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-brand-700">简化卡片</h3>
        </div>
      </main>
    </>
  );
}
