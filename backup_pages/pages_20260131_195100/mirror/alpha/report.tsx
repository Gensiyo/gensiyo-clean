// src/pages/mirror/alpha/report.tsx
import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

type Report = {
  reportId: string;
  profile: Record<string, any>;
  scores: Record<"logic" | "verbal" | "pattern" | "reflection" | "risk", number>;
  level: "A" | "B" | "C" | "D";
  advice: string[];
  createdAt: string;
};

export default function AlphaReportPage() {
  const router = useRouter();
  const { t } = useTranslation(["mirrorAlphaReport", "common", "mirror"]);
  const rid = (router.query.rid as string) || "";

  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 拉取报告
  useEffect(() => {
    if (!rid) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/v1/report?rid=${encodeURIComponent(rid)}`);
        if (res.ok) {
          const data: Report = await res.json();
          if (!cancelled) setReport(data);
        } else if (res.status === 404) {
          const cached = typeof window !== "undefined" ? localStorage.getItem(`assessment:${rid}`) : null;
          if (cached) {
            const data = JSON.parse(cached) as Report;
            if (!cancelled) setReport(data);
          } else {
            if (!cancelled) setError(t("mirrorAlphaReport:noData"));
          }
        } else {
          const msg = await res.text();
          if (!cancelled) setError(msg || t("mirrorAlphaReport:noData"));
        }
      } catch (e: any) {
        const cached = typeof window !== "undefined" ? localStorage.getItem(`assessment:${rid}`) : null;
        if (cached) {
          const data = JSON.parse(cached) as Report;
          if (!cancelled) setReport(data);
        } else {
          if (!cancelled) setError(e?.message || t("mirrorAlphaReport:noData"));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [rid, t]);

  // 等级颜色
  const levelColor = useMemo(() => {
    switch (report?.level) {
      case "A": return "bg-emerald-500";
      case "B": return "bg-blue-500";
      case "C": return "bg-amber-500";
      case "D": return "bg-rose-500";
      default:  return "bg-gray-400";
    }
  }, [report?.level]);

  // 维度标签
  const dimLabel = (k: keyof Report["scores"]) =>
    t(`mirrorAlphaReport:scores.${k}`) || k;

  return (
    <>
      <Head>
        <title>{t("mirrorAlphaReport:title")}</title>
        <meta name="description" content={t("mirrorAlphaReport:subtitle")} />
      </Head>

      {/* 页头 */}
      <section className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold">
              {t("mirrorAlphaReport:title")}
            </h1>
            <Link href="/mirror/alpha" className="text-blue-600 hover:underline">
              {t("mirrorAlphaReport:backToAlpha")}
            </Link>
          </div>
          <p className="text-gray-600 mt-2">{t("mirrorAlphaReport:subtitle")}</p>

          {/* 报告头信息 */}
          <div className="mt-4 text-sm text-gray-500 flex flex-wrap gap-x-6 gap-y-1">
            <span>
              {t("mirrorAlphaReport:header.id", { id: rid || "-" })}
            </span>
            {report?.createdAt && (
              <span>
                {t("mirrorAlphaReport:header.time", {
                  time: new Date(report.createdAt).toLocaleString(),
                })}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 主体 */}
      <section className="bg-gray-50 dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {loading && (
            <div className="p-6 text-gray-600 dark:text-gray-300">…</div>
          )}

          {!loading && error && (
            <div className="p-6 rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-900 text-rose-700">
              <p>{error}</p>
              <div className="mt-4 flex gap-3">
                <Link
                  href="/mirror/alpha"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {t("mirrorAlphaReport:retake")}
                </Link>
                <Link
                  href="/mirror"
                  className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800"
                >
                  {t("mirrorAlphaReport:back.cta")}
                </Link>
              </div>
            </div>
          )}

          {!loading && report && (
            <div className="space-y-8">
              {/* 顶部三卡：等级/时间/导出 */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-2xl border bg-white dark:bg-slate-800 p-6 shadow-sm">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {t("mirrorAlphaReport:level.title")}
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full ${levelColor}`} />
                    <div className="text-3xl font-bold">{report.level}</div>
                  </div>
                </div>

                <div className="rounded-2xl border bg-white dark:bg-slate-800 p-6 shadow-sm">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {t("mirrorAlphaReport:header.time", {
                      time: "",
                    }).replace("：", "") /* label 占位 */}
                  </div>
                  <div className="mt-3 text-lg font-medium">
                    {report.createdAt ? new Date(report.createdAt).toLocaleString() : "-"}
                  </div>
                </div>

                <div className="rounded-2xl border bg-white dark:bg-slate-800 p-6 shadow-sm">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {t("mirrorAlphaReport:exportPDF")}
                  </div>
                  <div className="mt-3 text-gray-600 dark:text-gray-300">
                    {t("mirrorAlphaReport:pdfComing")}
                  </div>
                </div>
              </div>

              {/* 雷达图占位 */}
              <div className="rounded-2xl border bg-white dark:bg-slate-800 p-6 shadow-sm">
                <h2 className="text-lg font-semibold">
                  {t("mirrorAlphaReport:chartTitle")}
                </h2>
                <div className="mt-4 relative w-full h-64 bg-gray-100 dark:bg-slate-700 rounded-xl grid place-items-center text-gray-400">
                  {/* 这里后续可用 Recharts/ECharts 或服务端生成 PNG */}
                  Radar Chart Placeholder
                </div>
              </div>

              {/* 维度明细 */}
              <div className="rounded-2xl border bg-white dark:bg-slate-800 p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">
                    {t("mirrorAlphaReport:detailTitle")}
                  </h2>
                  <span className="text-sm text-gray-500">
                    {t("mirrorAlphaReport:scores.title")}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {(Object.entries(report.scores) as Array<[keyof Report["scores"], number]>).map(([k, v]) => {
                    const label = dimLabel(k);
                    const percent = Math.max(0, Math.min(v, 100));
                    return (
                      <div key={k}>
                        <div className="flex justify-between mb-1">
                          <span>{label}</span>
                          <span>{v}</span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 建议 + CTA */}
              <div className="rounded-2xl border bg-white dark:bg-slate-800 p-6 shadow-sm">
                <h2 className="text-lg font-semibold">
                  {t("mirrorAlphaReport:advice.title")}
                </h2>
                {report.advice?.length ? (
                  <ul className="mt-4 list-disc pl-6 space-y-2 text-gray-800 dark:text-gray-200">
                    {report.advice.map((a, idx) => <li key={idx}>{a}</li>)}
                  </ul>
                ) : (
                  <p className="mt-4 text-gray-500">
                    {t("mirrorAlphaReport:note")}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/mirror/beta"
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {t("mirrorAlphaReport:goBeta")}
                  </Link>
                  <Link
                    href="/mirror"
                    className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800"
                  >
                    {t("mirrorAlphaReport:back.cta")}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP([
  "mirrorAlphaReport",
  "common",
  "mirror",
  "footer",
]);

