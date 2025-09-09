import { saveHistory } from "@/lib/history";
import { exportElementAsPNG, exportAsPDF } from "@/lib/export";
import HistoryCard from "@/components/HistoryCard";
import { useRef } from "react";
import { useEffect, useMemo, useState } from "react";
import type { GetStaticProps } from "next";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

// —— API —— //
const MirrorAPI = {
  alpha: {
    async getAssessment() {
      const r = await fetch("/api/v1/mirror/alpha");
      if (!r.ok) throw new Error("failed to load assessment");
      return r.json() as Promise<{ version: string; questions: { id: number; text: string; options: string[] }[] }>;
    },
    async submit(answers: Record<number, string>) {
      const r = await fetch("/api/v1/mirror/alpha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!r.ok) throw new Error(`submit failed: ${r.status}`);
      return r.json() as Promise<{ score: number; total: number; summary: string; correctIds?: number[] }>;
    },
  },
};

// —— Alpha 维度映射（示例：10题 → 5 维度 × 每维 2题）—— //
type DimKey = "analysis" | "strategy" | "system" | "adapt" | "collab";
const Q_DIM: Record<number, DimKey> = {
  1: "analysis", 2: "analysis",
  3: "strategy", 4: "strategy",
  5: "system",   6: "system",
  7: "adapt",    8: "adapt",
  9: "collab",   10: "collab",
};

const DIM_LABEL: Record<DimKey, string> = {
  analysis: "分析",
  strategy: "战略",
  system:   "系统",
  adapt:    "适应",
  collab:   "协作",
};

// —— 迷你雷达图（与 Pro 同款）—— //
function RadarChart({ scores, size = 360 }: { scores: Record<DimKey, number>; size?: number }) {
  const dims = Object.keys(DIM_LABEL) as DimKey[];
  const cx = size / 2, cy = size / 2, R = size * 0.35;
  const step = (2 * Math.PI) / dims.length;
  const pt = (i: number, v: number) => {
    const a = i * step - Math.PI / 2, r = (v / 100) * R;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  };
  const levels = [20, 40, 60, 80, 100];
  const path = dims.map((d, i) => {
    const p = pt(i, scores[d] || 0);
    return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
  }).join(" ") + " Z";

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} className="overflow-visible">
        {levels.map((lv) => {
          const d = dims.map((_, i) => {
            const p = pt(i, lv);
            return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
          }).join(" ") + " Z";
          return <path key={lv} d={d} fill="none" stroke="#e5e7eb" strokeWidth="1" />;
        })}
        {dims.map((d, i) => {
          const p = pt(i, 100);
          return <line key={d} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#d1d5db" strokeWidth="1" />;
        })}
        <path d={path} fill="rgba(59,130,246,0.30)" stroke="#3b82f6" strokeWidth="2" />
        {dims.map((d, i) => {
          const p = pt(i, scores[d] || 0);
          return <circle key={d} cx={p.x} cy={p.y} r="4" fill="#3b82f6" stroke="white" strokeWidth="2" />;
        })}
        {dims.map((d, i) => {
          const p = pt(i, 115);
          return <text key={d} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" className="text-xs fill-gray-700">
            {DIM_LABEL[d]}
          </text>;
        })}
      </svg>
    </div>
  );
}

export default function MirrorAlphaPage() {
  const [questions, setQuestions] = useState<{ id: number; text: string; options: string[] }[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number; summary: string; correctIds?: number[] } | null>(null);
  const [correctMap, setCorrectMap] = useState<Record<number, boolean>>({});

  useEffect(() => {
    MirrorAPI.alpha.getAssessment()
      .then((data) => setQuestions(data.questions || []))
      .finally(() => setLoading(false));
  }, []);

  const progress = useMemo(() => {
    if (!questions.length) return 0;
    return Math.round((Object.keys(answers).length / questions.length) * 100);
  }, [answers, questions]);

  const dimPercents = useMemo(() => {
    const res: Record<DimKey, number> = { analysis: 0, strategy: 0, system: 0, adapt: 0, collab: 0 };
    const totals: Record<DimKey, number> = { analysis: 0, strategy: 0, system: 0, adapt: 0, collab: 0 };
    const hits: Record<DimKey, number>   = { analysis: 0, strategy: 0, system: 0, adapt: 0, collab: 0 };
    for (const q of questions) {
      const d = Q_DIM[q.id]; if (!d) continue;
      totals[d]++; if (correctMap[q.id]) hits[d]++;
    }
    (Object.keys(res) as DimKey[]).forEach((d) => (res[d] = totals[d] ? Math.round((hits[d] / totals[d]) * 100) : 0));
    return res;
  }, [questions, correctMap]);

  const choose = (qid: number, opt: string) => setAnswers((s) => ({ ...s, [qid]: opt }));

  const submit = async () => {
    try {
      setSubmitting(true);
      const r = await MirrorAPI.alpha.submit(answers);
      setResult(r);
      const cm: Record<number, boolean> = {};
      if (Array.isArray(r.correctIds)) r.correctIds.forEach((id) => (cm[id] = true));
      else questions.slice(0, r.score || 0).forEach((q) => (cm[q.id] = true)); // 兜底
      setCorrectMap(cm);
    } catch (e) {
      alert("提交失败，请重试。");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
    setCorrectMap({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Head><title>Gen-Cog Mirror · Alpha 测评</title></Head>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">Gen-Cog Mirror · Alpha 测评</h1>
        <p className="mt-2 text-gray-600">10 个基础问题，用于觉察你的认知偏好。</p>

        {result ? (
          <section className="mt-8 space-y-8">
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <p className="text-gray-800 font-medium">版本：Alpha &nbsp;|&nbsp; 得分：{result.score} / {result.total}</p>
              <p className="text-sm text-gray-500 mt-1">{result.summary}</p>
              <div className="mt-6"><RadarChart scores={dimPercents} /></div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
                {(Object.keys(DIM_LABEL) as DimKey[]).map((k) => (
                  <div key={k} className="rounded-lg bg-gray-50 p-3 text-center border">
                    <p className="text-sm text-gray-600">{DIM_LABEL[k]}</p>
                    <p className="text-lg font-bold text-gray-900">{dimPercents[k]}%</p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <button onClick={reset} className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-black transition">再做一次</button>
              </div>
            </div>
          </section>
        ) : (
          <section className="mt-8">
            {loading ? (
              <p className="text-gray-500">Loading…</p>
            ) : (
              <>
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>作答进度</span><span>{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-blue-600 rounded-full transition-all" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <ol className="space-y-6">
                  {questions.map((q, idx) => (
                    <li key={q.id} className="rounded-xl border bg-white p-5 shadow-sm">
                      <p className="font-semibold text-gray-900">{idx + 1}. {q.text}</p>
                      <div className="mt-3 grid sm:grid-cols-3 gap-3">
                        {q.options.map((opt) => {
                          const active = answers[q.id] === opt;
                          return (
                            <button
                              key={opt}
                              onClick={() => choose(q.id, opt)}
                              className={`px-3 py-2 rounded-lg border text-left transition ${
                                active ? "border-blue-600 bg-blue-50 text-blue-700"
                                       : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-8">
                  <button onClick={submit} disabled={submitting}
                    className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60">
                    {submitting ? "提交中…" : "提交"}
                  </button>
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale ?? "zh", ["mirror", "common", "footer"])) },
});

