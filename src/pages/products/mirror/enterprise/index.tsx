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
type Result = { score: number; total: number; dimensions: Dimensions; version: "enterprise" };

export default function MirrorEnterprisePage() {
  const { t } = useTranslation(["mirrorEnterprise", "common", "footer"]);

  const options = useMemo(() => {
    const arr = t("mirrorEnterprise:options", { returnObjects: true }) as unknown;
    return Array.isArray(arr) ? (arr as string[]) : ["A", "B", "C"];
  }, [t]);

  const [selected, setSelected] = useState<string>(options[0] ?? "A");
  const [result, setResult] = useState<Result | null>(null);

  const onSubmit = () => {
    // Enterprise：强调“战略对齐、敏捷应变、协同效率”
    const mapping: Record<string, number> = { A: 2, B: 3, C: 1 };
    const score = mapping[selected] ?? 1;
    const total = 3;

    const dims = ["战略", "适应", "协作", "系统", "分析"];
    const dimensions: Dimensions = {
      [dims[0]]: selected === "B" ? 100 : 60,
      [dims[1]]: selected === "A" ? 85 : 55,
      [dims[2]]: selected === "C" ? 95 : 50,
      [dims[3]]: 70,
      [dims[4]]: 65,
    };

    const res: Result = { score, total, dimensions, version: "enterprise" };
    setResult(res);

    saveHistory("mirror-enterprise", {
      title: t("mirrorEnterprise:historyTitle"),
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
        <title>{String(t("mirrorEnterprise:title"))}</title>
      </Head>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-2 text-2xl font-bold">{t("mirrorEnterprise:title")}</h1>
        <p className="mb-6 text-gray-600">{t("mirrorEnterprise:subtitle")}</p>

        {!result && (
          <div className="rounded-xl border bg-white p-5">
            <div className="space-y-2">
              {options.map((opt) => (
                <label key={opt} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="ent"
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
                {t("mirrorEnterprise:submit")}
              </button>
              <button
                onClick={onReset}
                className="rounded-lg border px-5 py-2 font-semibold text-gray-700 hover:bg-gray-50"
              >
                {t("mirrorEnterprise:reset")}
              </button>
            </div>
          </div>
        )}

        {result && (
          <section id="result-enterprise" className="mt-6 space-y-4 rounded-xl border bg-white p-5">
            <p className="font-medium">
              {t("mirrorEnterprise:score", { score: result.score, total: result.total })}
            </p>
            <RadarChart data={result.dimensions} />
            <ResultActions rootId="result-enterprise" filename="mirror-enterprise-report" />
          </section>
        )}

        <section className="mt-10">
          <HistoryCard category="mirror-enterprise" />
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", ["mirrorEnterprise", "common", "footer"])),
  },
});

