// src/pages/products/mirror/beta/index.tsx
import { useMemo, useState } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

import { saveHistory } from "@/lib/history";

const RadarChart = dynamic(() => import("@/components/RadarChart"), { ssr: false });
const ResultActions = dynamic(() => import("@/components/ResultActions"), { ssr: false });
const HistoryCard = dynamic(() => import("@/components/HistoryCard"), { ssr: false });

type Dimensions = Record<string, number>;
type Result = {
  score: number;
  total: number;
  dimensions: Dimensions;
  version: "beta";
};

export default function MirrorBetaPage() {
  const { t } = useTranslation(["mirrorBeta", "common", "footer"]);

  // 多语言选项（A/B/C）从 i18n 读取
  const options = useMemo(() => {
    const arr = t("mirrorBeta:options", { returnObjects: true }) as unknown;
    return Array.isArray(arr) ? (arr as string[]) : ["A", "B", "C"];
  }, [t]);

  // 选中项与结果
  const [selected, setSelected] = useState<string>(options[0] ?? "A");
  const [result, setResult] = useState<Result | null>(null);

  // 提交逻辑：示例规则（你可按业务替换）
  const onSubmit = () => {
    let score = 0;
    // 简单示例：B=3, A=2, C=1
    if (selected === "B") score = 3;
    else if (selected === "A") score = 2;
    else score = 1;

    const total = 3;

    // 维度画像（示例：三维）
    const dimLabels = ["战略", "系统", "协作"];
    const dimensions: Dimensions = {
      [dimLabels[0]]: selected === "B" ? 100 : 50,
      [dimLabels[1]]: selected === "A" ? 100 : 50,
      [dimLabels[2]]: selected === "C" ? 100 : 50,
    };

    const res: Result = { score, total, dimensions, version: "beta" };
    setResult(res);

    // 写入历史
    saveHistory("mirror-beta", {
      title: "Beta 训练画像",
      score,
      total,
      dimensions,
      meta: { version: "beta" },
    });
  };

  const onReset = () => {
    setResult(null);
    setSelected(options[0] ?? "A");
  };

  return (
    <>
      <Head>
        <title>{String(t("mirrorBeta:title"))}</title>
      </Head>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">{t("mirrorBeta:title")}</h1>
        <p className="text-gray-600 mb-6">{t("mirrorBeta:subtitle")}</p>

        {/* 表单区 */}
        {!result && (
          <div className="space-y-4 rounded-xl border bg-white p-5">
            <div className="space-y-2">
              {options.map((opt) => (
                <label key={opt} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="beta"
                    value={opt}
                    checked={selected === opt}
                    onChange={() => setSelected(opt)}
                    className="mr-2 align-middle"
                  />
                  <span className="align-middle">{opt}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={onSubmit}
                className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
              >
                {t("mirrorBeta:submit")}
              </button>

              <button
                onClick={onReset}
                className="rounded-lg border px-5 py-2 font-semibold text-gray-700 hover:bg-gray-50"
              >
                {t("mirrorBeta:reset")}
              </button>
            </div>
          </div>
        )}

        {/* 结果区 */}
        {result && (
          <section id="result-beta" className="mt-6 space-y-4 rounded-xl border bg-white p-5">
            <p className="font-medium">
              {t("mirrorBeta:score", { score: result.score, total: result.total })}
            </p>

            <RadarChart data={result.dimensions} />

            <ResultActions rootId="result-beta" filename="mirror-beta-report" />
          </section>
        )}

        {/* 历史记录 */}
        <section className="mt-10">
          <HistoryCard category="mirror-beta" />
        </section>
      </main>
    </>
  );
}

// i18n 预取
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", ["mirrorBeta", "common", "footer"])),
  },
});

