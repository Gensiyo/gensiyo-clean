import { useEffect, useState } from 'react';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { LearnAPI } from '@/lib/learnApi';

export default function LearnEnterprisePage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    LearnAPI.enterprise.getTasks().then((r) => setTasks(r.tasks || []));
  }, []);

  const submit = async () => {
    const r = await LearnAPI.enterprise.submit({ answers });
    setResult(r);
  };

  return (
    <>
      <Head><title>Learn Enterprise • GENSIYO</title></Head>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Learn Enterprise</h1>
        <p className="text-gray-600 mb-6">把 Mirror 的洞察转化为最小行动练习。</p>

        <div className="space-y-4">
          {tasks.map((t) => (
            <div key={t.id} className="rounded-xl border bg-white p-4">
              <p className="text-sm text-gray-500">{t.title}</p>
              <p className="text-gray-800 mt-1">{t.prompt}</p>

              {t.type === 'mcq' && (
                <div className="mt-2 flex gap-2 flex-wrap">
                  {t.options?.map((opt: string) => (
                    <button
                      key={opt}
                      onClick={() => setAnswers((p) => ({ ...p, [t.id]: opt }))}
                      className={`px-3 py-1 rounded border ${answers[t.id] === opt ? 'bg-blue-600 text-white' : 'bg-white'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {t.type !== 'mcq' && (
                <textarea
                  className="mt-2 w-full rounded border p-2"
                  rows={3}
                  placeholder="在此记录你的想法 / 行动"
                  value={answers[t.id] ?? ''}
                  onChange={(e) => setAnswers((p) => ({ ...p, [t.id]: e.target.value }))}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6">
          <button onClick={submit} className="px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700">
            提交
          </button>
        </div>

        {result && (
          <div className="mt-6 rounded-xl border bg-white p-4">
            <p className="font-semibold">提交成功（占位）</p>
            <pre className="text-xs text-gray-600 mt-2">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer'])) },
});
