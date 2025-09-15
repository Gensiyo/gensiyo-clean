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
type Result = { score: number; total: number; dimensions: Dimensions; version: "learn-enterprise" };

export default function LearnEnterprisePage() {
  const { t } = useTranslation(["learnEnterprise", "common", "footer"]);

  const options = useMemo(() => {
    const arr = t("learnEnterprise:options", { returnObjects: true }) as unknown;
    return Array.isArray(arr) ? (arr as string[]) : ["A", "B", "C"];
  }, [t]);

  const [selected, setSelected] = useState<string>(options[0] ?? "A");
  const [result, setResult] = useState<Result | null>(null);

  const onSubmit = () => {
    const mapping: Record<string, number> = { A: 3, B: 1, C: 2 };
    const score = mapping[selected] ?? 1;
    const total = 3;

    const dims = ["组织学习", "知识沉淀", "跨域协作", "策略校准"];
    const dimensions: Dimensions = {
      [dims[0]]: selected === "A" ? 100 : 60,
      [dims[1]]: selected === "C" ? 95 : 55,
      [dims[2]]: selected === "B" ? 90 : 50,
      [dims[3]]: 70,
    };

    const res: Result = { score, total, dimensions, version: "learn-enterprise" };
    setResult(res);

    saveHistory("learn-enterprise", {
      title: t("learnEnterprise:historyTitle"),
      score,
      total,
      dimensions,
      meta: { version: "enterprise" },
    });
  };

  const onReset = () => {
    setResult(null);
    setSelected(options[0] ?? "A");
  };

  return (
    <>
      <Head>
        <title>{String(t("learnEnterprise:title"))}</title>
      </Head>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-2 text-2xl font-bold">{t("learnEnterprise:title")}</h1>
        <p className="mb-6 text-gray-600">{t("learnEnterprise:subtitle")}</p>

        {!result && (
          <div className="rounded-xl border bg-white p-5">
            <div className="space-y-2">
              {options.map((opt) => (
                <label key={opt} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="learn-ent"
                    value={opt}
                    checked={selected === opt}
                    onChange={() => setSelected(opt)}
                    className="mr-2 align-middle"
                  />
                  <span className="align-middle">{opt}</span>
                </label>
              ))}
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={onSubmit}
                className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
              >
                {t("learnEnterprise:submit")}
              </button>
              <button
                onClick={onReset}
                className="rounded-lg border px-5 py-2 font-semibold text-gray-700 hover:bg-gray-50"
              >
                {t("learnEnterprise:reset")}
              </button>
            </div>
          </div>
        )}

        {result && (
          <section id="result-learn-enterprise" className="mt-6 space-y-4 rounded-xl border bg-white p-5">
            <p className="font-medium">
              {t("learnEnterprise:score", { score: result.score, total: result.total })}
            </p>
            <RadarChart data={result.dimensions} />
            <ResultActions rootId="result-learn-enterprise" filename="learn-enterprise-report" />
          </section>
        )}

        <section className="mt-10">
          <HistoryCard category="learn-enterprise" />
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", ["learnEnterprise", "common", "footer"])),
  },
});

