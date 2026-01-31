// src/pages/report/[id].tsx
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { prisma } from "@/lib/prisma";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

type ReportDTO = {
  id: string;
  userId: string;
  scores: Record<string, number>;
  level: string;
  advice: string[];
  createdAt: string;
};

type Props = {
  report: ReportDTO | null;
};

export default function ReportPage({ report }: Props) {
  const { t } = useTranslation("mirrorAlphaReport");

  // 兜底：未找到报告
  if (!report) {
    return (
      <>
        <Head>
          <title>{t("title", "Mirror Alpha · 报告")} | Gensiyo</title>
        </Head>
        <section className="max-w-4xl mx-auto px-4 py-14">
          <h1 className="text-2xl font-bold mb-4">{t("title", "Mirror Alpha · 报告")}</h1>
          <p className="text-gray-600 mb-6">{t("noData", "没有找到该报告的 Alpha 作答记录，请重新进行自测。")}</p>
          <div className="flex gap-3">
            <Link
              href="/mirror/alpha"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              {t("retake", "重新测试 Alpha")}
            </Link>
            <Link
              href="/mirror"
              className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
            >
              {t("back.cta", "返回 Mirror")}
            </Link>
          </div>
        </section>
      </>
    );
  }

  const createdAt = new Date(report.createdAt);
  const fmtTime =
    typeof window === "undefined"
      ? createdAt.toISOString()
      : createdAt.toLocaleString();

  const scoreEntries = Object.entries(report.scores || {});

  return (
    <>
      <Head>
        <title>{t("title", "Mirror Alpha · 报告")} | Gensiyo</title>
        <meta name="description" content={t("subtitle", "你的 Alpha 认知画像（快速快照）。")} />
      </Head>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 顶部标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{t("title", "Mirror Alpha · 报告")}</h1>
          <p className="text-gray-600 mt-2">{t("subtitle", "你的 Alpha 认知画像（快速快照）。")}</p>
        </div>

        {/* 报告头信息 */}
        <div className="rounded-2xl border bg-white p-5 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="text-sm text-gray-700">
              <div>{t("header.id", "报告 ID：{{id}}", { id: report.id })}</div>
              <div>{t("header.time", "生成时间：{{time}}", { time: fmtTime })}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{t("level.title", "综合等级")}</span>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                  report.level === "A"
                    ? "bg-green-100 text-green-700"
                    : report.level === "B"
                    ? "bg-blue-100 text-blue-700"
                    : report.level === "C"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {report.level}
              </span>
            </div>
          </div>
        </div>

        {/* 分数区块 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t("scores.title", "分数")}</h2>
          {scoreEntries.length === 0 ? (
            <p className="text-gray-600">-</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {scoreEntries.map(([key, value]) => (
                <div key={key} className="rounded-xl border bg-white p-4 shadow-sm">
                  <div className="text-sm text-gray-500 mb-1">
                    {t(`scores.${key}`, key)}
                  </div>
                  <div className="text-2xl font-bold">{Math.round(value)}</div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 建议 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t("advice.title", "建议")}</h2>
          {report.advice?.length ? (
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {report.advice.map((a, idx) => (
                <li key={idx}>{a}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600">-</p>
          )}
        </section>

        {/* 说明 */}
        <div className="rounded-xl border bg-white p-4 shadow-sm text-sm text-gray-600 mb-8">
          {t(
            "note",
            "Alpha 是认知觉察快照，不是诊断工具。它为你的下一步训练提供线索。"
          )}
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap gap-3">
          <Link
            href="/mirror/alpha"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            {t("backToAlpha", "返回 Alpha")}
          </Link>

          <button
            type="button"
            disabled
            className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 text-gray-500 cursor-not-allowed"
            title={t("pdfComing", "PDF 导出即将开放。")}
          >
            {t("exportPDF", "下载 PDF")}
          </button>

          <Link
            href="/mirror/beta"
            className="inline-flex items-center px-4 py-2 rounded-lg border border-indigo-300 text-indigo-700 hover:bg-indigo-50"
          >
            {t("goBeta", "继续进入 Beta 训练")}
          </Link>

          <Link
            href="/mirror"
            className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            {t("back.cta", "返回 Mirror")}
          </Link>
        </div>
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const { id } = ctx.params as { id?: string };
  const locale = (ctx.locale || "en") as string;

  // i18n 预加载
  const i18nProps = await serverSideTranslations(locale, ["mirrorAlphaReport", "common"]);

  if (!id) {
    return { props: { report: null, ...i18nProps } };
  }

  // 读取报告
  const dbReport = await prisma.report.findUnique({
    where: { id },
  });

  if (!dbReport) {
    return { props: { report: null, ...i18nProps } };
  }

  const report: ReportDTO = {
    id: dbReport.id,
    userId: dbReport.userId,
    scores: (dbReport.scores as any) || {},
    level: dbReport.level,
    advice: dbReport.advice || [],
    createdAt: dbReport.createdAt.toISOString(),
  };

  return { props: { report, ...i18nProps } };
};

