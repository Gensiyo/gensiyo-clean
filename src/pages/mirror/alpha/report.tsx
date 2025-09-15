import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

type Report = {
  reportId: string;
  profile: Record<string, any>;
  scores: Record<string, number>;
  level: "A" | "B" | "C" | "D";
  advice: string[];
  createdAt: string;
};

export default function AlphaReportPage() {
  const router = useRouter();
  const rid = (router.query.rid as string) || "";
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 拉取报告
  useEffect(() => {
    if (!rid) return;
    let cancelled = false;

    async function fetchReport() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/v1/report?rid=${encodeURIComponent(rid)}`);
        if (res.ok) {
          const data: Report = await res.json();
          if (!cancelled) setReport(data);
        } else if (res.status === 404) {
          // 内存丢失的兜底：尝试从 localStorage 读取
          const cached = localStorage.getItem(`assessment:${rid}`);
          if (cached) {
            const data = JSON.parse(cached) as Report;
            if (!cancelled) setReport(data);
          } else {
            if (!cancelled) setError("报告不存在或已过期。");
          }
        } else {
          const msg = await res.text();
          if (!cancelled) setError(msg || "拉取报告失败。");
        }
      } catch (e: any) {
        // dev server 重启等情况也兜底
        const cached = localStorage.getItem(`assessment:${rid}`);
        if (cached) {
          const data = JSON.parse(cached) as Report;
          if (!cancelled) setReport(data);
        } else {
          if (!cancelled) setError(e?.message || "网络错误");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchReport();
    return () => {
      cancelled = true;
    };
  }, [rid]);

  // 将等级渲染为颜色
  const levelColor = useMemo(() => {
    switch (report?.level) {
      case "A": return "bg-emerald-500";
      case "B": return "bg-blue-500";
      case "C": return "bg-amber-500";
      case "D": return "bg-rose-500";
      default:  return "bg-gray-400";
    }
  }, [report?.level]);

  return (
    <>
      <Head>
        <title>Mirror Alpha · Report</title>
        <meta name="description" content="Mirror Alpha assessment report" />
      </Head>

      <section className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold">Gen-Cog Mirror · Alpha 测评报告</h1>
            <Link href="/mirror/alpha" className="text-blue-600 hover:underline">返回 Alpha</Link>
          </div>
          <p className="text-gray-500 mt-2">报告编号：{rid || "-"}</p>
        </div>
      </section>

      <main className="bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {loading && (
            <div className="p-6 text-gray-600">加载中…</div>
          )}

          {!loading && error && (
            <div className="p-6 rounded-xl border border-rose-200 bg-rose-50 text-rose-700">
              {error}
            </div>
          )}

          {!loading && report && (
            <div className="space-y-8">
              {/* 顶部概览 */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <div className="text-sm text-gray-500">综合等级</div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full ${levelColor}`} />
                    <div className="text-3xl font-bold">{report.level}</div>
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <div className="text-sm text-gray-500">创建时间</div>
                  <div className="mt-3 text-lg font-medium">
                    {new Date(report.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <div className="text-sm text-gray-500">用户信息（示例）</div>
                  <div className="mt-3 text-gray-800 text-sm break-words">
                    <pre className="whitespace-pre-wrap">
                      {JSON.stringify(report.profile || {}, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>

              {/* 维度得分 */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">维度得分</h2>
                </div>
                <div className="mt-5 grid sm:grid-cols-3 gap-4">
                  {Object.entries(report.scores || {}).map(([k, v]) => (
                    <div key={k} className="rounded-xl border p-4">
                      <div className="text-sm text-gray-500">{k}</div>
                      <div className="mt-2 text-2xl font-bold">{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 雷达图位（后续可用后端 PNG 或前端 lib） */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold">可视化（预留）</h2>
                <p className="text-gray-500 text-sm mt-2">
                  后续：接入后端 <code>radar_chart.py</code> 生成 PNG，或前端使用 Recharts/ECharts 渲染。
                </p>
                <div className="mt-4 relative w-full h-64 bg-gray-100 rounded-xl grid place-items-center text-gray-500">
                  Radar Chart Placeholder
                </div>
              </div>

              {/* 建议 */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold">个性化建议</h2>
                <ul className="mt-4 list-disc pl-6 space-y-2 text-gray-800">
                  {report.advice.map((a, idx) => (
                    <li key={idx}>{a}</li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/mirror/beta"
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    进入 Beta 训练
                  </Link>
                  <Link
                    href="/mirror/pro"
                    className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    了解 Pro / Enterprise
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

