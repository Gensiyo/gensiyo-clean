import { useEffect, useState } from 'react';
import { MirrorAPI } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function MirrorEnterprisePage() {
  const [qs, setQs] = useState<{ id: string; text: string }[]>([]);
  const [ans, setAns] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ score: number; level: string; tips: string } | null>(null);

  useEffect(() => {
    MirrorAPI.enterprise.getAssessment().then((res) => setQs(res.data.questions));
  }, []);

  const submit = async () => {
    const payload = Object.entries(ans).map(([id, value]) => ({ id, value }));
    const res = await MirrorAPI.enterprise.submit(payload);
    setResult(res.result);
  };

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Mirror Enterprise</h1>
        {qs.length === 0 ? (
          <p>Loading…</p>
        ) : (
          <ol className="list-decimal pl-6 space-y-4">
            {qs.map((q) => (
              <li key={q.id}>
                <p>{q.text}</p>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button
                      key={v}
                      onClick={() => setAns((s) => ({ ...s, [q.id]: v }))}
                      className={`px-3 py-1 border rounded ${ans[q.id] === v ? 'bg-blue-600 text-white' : 'hover:bg-gray-50'}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}
        <button onClick={submit} className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Submit
        </button>
        {result && (
          <div className="mt-6 border p-4 rounded bg-gray-50">
            <p><b>Score:</b> {result.score}</p>
            <p><b>Level:</b> {result.level}</p>
            <p><b>Tips:</b> {result.tips}</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

