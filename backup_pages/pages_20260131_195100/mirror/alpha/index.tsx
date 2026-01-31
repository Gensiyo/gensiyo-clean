import Head from "next/head";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { useMemo, useState } from "react";
import AlphaResult from "./report";
import { withI18nGSP } from "@/lib/withI18n"; // ✅ 与 About 保持一致
import AuthGate from "@/components/auth/AuthGate";

type AnswerKey = "a" | "b" | "c" | "d";

// 维度常量
const DIMENSIONS = {
  logic: "logic",
  verbal: "verbal",
  pattern: "pattern",
  reflection: "reflection",
  risk: "risk",
} as const;

// 每题 -> 选项 -> 维度映射
const ANSWER_MAP: Record<string, Record<AnswerKey, keyof typeof DIMENSIONS>> = {
  q1: { a: "logic", b: "verbal", c: "reflection", d: "risk" },
  q2: { a: "logic", b: "pattern", c: "verbal", d: "reflection" },
  q3: { a: "risk", b: "reflection", c: "verbal", d: "pattern" },
  q4: { a: "logic", b: "verbal", c: "risk", d: "verbal" },
  q5: { a: "pattern", b: "logic", c: "verbal", d: "reflection" },
  q6: { a: "reflection", b: "risk", c: "logic", d: "pattern" },
  q7: { a: "verbal", b: "logic", c: "pattern", d: "reflection" },
  q8: { a: "pattern", b: "verbal", c: "reflection", d: "risk" },
  q9: { a: "risk", b: "reflection", c: "logic", d: "verbal" },
  q10:{ a: "logic", b: "risk", c: "pattern", d: "verbal" },
};

export default function MirrorAlphaPage() {
  // ✅ 放在组件开头
  const { t } = useTranslation(["mirrorAlpha", "common", "footer"]);

  // 10题 keys
  const questions = useMemo(
    () => Array.from({ length: 10 }, (_, i) => `q${i + 1}` as const),
    []
  );

  const [answers, setAnswers] = useState<Record<string, AnswerKey | undefined>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const answered = Object.values(answers).filter(Boolean).length;

  const handleChange = (qid: string, val: AnswerKey) => {
    setAnswers((prev) => ({ ...prev, [qid]: val }));
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  // 计算结果（0–100）
  const result = useMemo(() => {
    const counts: Record<keyof typeof DIMENSIONS, number> = {
      logic: 0, verbal: 0, pattern: 0, reflection: 0, risk: 0,
    };

    questions.forEach((qid) => {
      const ans = answers[qid];
      if (!ans) return;
      const dim = ANSWER_MAP[qid][ans];
      counts[dim] += 1;
    });

    const max = questions.length;
    const scores: Record<keyof typeof DIMENSIONS, number> = {
      logic: Math.round((counts.logic / max) * 100),
      verbal: Math.round((counts.verbal / max) * 100),
      pattern: Math.round((counts.pattern / max) * 100),
      reflection: Math.round((counts.reflection / max) * 100),
      risk: Math.round((counts.risk / max) * 100),
    };
    return { counts, scores };
  }, [answers, questions]);

  return (
    <>
      <Head>
        <title>{t("mirrorAlpha:title")} • Gensiyo</title>
        <meta name="description" content={String(t("mirrorAlpha:subtitle"))} />
      </Head>

      <section className="max-w-3xl mx-auto px-4 py-10">
        {/* 标题 */}
        <section className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 text-gray-900 dark:text-gray-50">
            {t("mirrorAlpha:title")}
          </h1>
          <p className="text-gray-700 dark:text-gray-300">
            {t("mirrorAlpha:subtitle")}
          </p>
        </section>

        {/* 进度 + 重置 */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {t("mirrorAlpha:progress", { answered, total })}
          </span>
          {!submitted && (
            <button
              onClick={handleReset}
              className="text-sm px-3 py-1.5 rounded border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300"
            >
              {t("mirrorAlpha:actions.reset")}
            </button>
          )}
        </div>

        {/* 问卷 or 结果 */}
        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            {questions.map((qid, idx) => (
              <fieldset
                key={qid}
                className="rounded-xl border border-gray-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-900"
              >
                <legend className="font-medium text-gray-900 dark:text-gray-100">
                  {idx + 1}. {t(`mirrorAlpha:${qid}.text`)}
                </legend>
                <div className="mt-3 grid sm:grid-cols-2 gap-2">
                  {(["a", "b", "c", "d"] as AnswerKey[]).map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition
                        ${
                          answers[qid] === opt
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                            : "border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800"
                        }`}
                    >
                      <input
                        type="radio"
                        name={qid}
                        value={opt}
                        checked={answers[qid] === opt}
                        onChange={() => handleChange(qid, opt)}
                        className="mt-1"
                        aria-labelledby={`${qid}-${opt}`}
                      />
                      <span id={`${qid}-${opt}`} className="text-sm text-gray-800 dark:text-gray-200">
                        {t(`mirrorAlpha:${qid}.${opt}`)}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            <div className="pt-2">
              <button
                type="submit"
                disabled={answered < total}
                className={`w-full md:w-auto px-6 py-3 rounded-lg text-white transition
                  ${
                    answered < total
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
              >
                {t("mirrorAlpha:actions.submit")}
              </button>
            </div>
          </form>
        ) : (
          <AlphaResult
            scores={result.scores as {
              logic: number; verbal: number; pattern: number; reflection: number; risk: number;
            }}
          />
        )}
      </section>
    </>
  );
}

// ✅ 与 About 一致：用 withI18nGSP 加载命名空间
export const getStaticProps: GetStaticProps = withI18nGSP([
  "mirrorAlpha",
  "common",
  "footer",
]);

