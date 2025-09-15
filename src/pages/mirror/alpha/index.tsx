// src/pages/mirror/alpha/index.tsx
import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

type AnswerKey = "a" | "b" | "c" | "d";
type Scores = { logic: number; verbal: number; pattern: number; reflection: number; risk: number };

export default function MirrorAlphaPage() {
  const { t } = useTranslation("mirrorAlpha");
  const router = useRouter();

  // 题目列表（键名与文案一一对应）
  const questions = useMemo(() => {
    return Array.from({ length: 10 }).map((_, i) => {
      const qk = `q${i + 1}`;
      return {
        key: qk,
        text: t(`${qk}.text`),
        opts: [
          { key: "a", label: t(`${qk}.a`) },
          { key: "b", label: t(`${qk}.b`) },
          { key: "c", label: t(`${qk}.c`) },
          { key: "d", label: t(`${qk}.d`) }
        ] as { key: AnswerKey; label: string }[]
      };
    });
  }, [t]);

  const [answers, setAnswers] = useState<Record<string, AnswerKey | undefined>>({});
  const total = questions.length;
  const answered = Object.values(answers).filter(Boolean).length;
  const progressText = t("progress", { answered, total });

  // 简单打分映射（可日后精炼/调优/学习到 Beta）
  // 每题的选项对维度的贡献，仅作示例：a/b/c/d → 各加不同维度 1 分
  const weights: Record<number, Record<AnswerKey, Partial<Scores>>> = {
    1: { a: { logic: 1 }, b: { verbal: 1 }, c: { reflection: 1 }, d: { risk: 1 } },
    2: { a: { logic: 1 }, b: { pattern: 1 }, c: { verbal: 1 }, d: { reflection: 1 } },
    3: { a: { risk: 1 }, b: { reflection: 1 }, c: { verbal: 1 }, d: { pattern: 1 } },
    4: { a: { logic: 1 }, b: { verbal: 1 }, c: { risk: 1 }, d: { verbal: 1 } },
    5: { a: { pattern: 1 }, b: { logic: 1 }, c: { verbal: 1 }, d: { reflection: 1 } },
    6: { a: { reflection: 1 }, b: { risk: 1 }, c: { logic: 1 }, d: { pattern: 1 } },
    7: { a: { verbal: 1 }, b: { logic: 1 }, c: { pattern: 1 }, d: { reflection: 1 } },
    8: { a: { pattern: 1 }, b: { verbal: 1 }, c: { reflection: 1 }, d: { logic: 1 } },
    9: { a: { risk: 1 }, b: { reflection: 1 }, c: { logic: 1 }, d: { verbal: 1 } },
    10:{ a: { logic: 1 }, b: { reflection: 1 }, c: { risk: 1 }, d: { verbal: 1 } }
  };

  const computeScores = (): Scores => {
    const base: Scores = { logic: 0, verbal: 0, pattern: 0, reflection: 0, risk: 0 };
    questions.forEach((q, idx) => {
      const choice = answers[q.key];
      if (!choice) return;
      const w = weights[idx + 1]?.[choice] || {};
      (Object.keys(w) as (keyof Scores)[]).forEach((k) => {
        base[k] += w[k] ?? 0;
      });
    });

    // 归一化到 0-100 简单比例（最多每维 10 分 → *10）
    const scale = 10;
    return {
      logic: base.logic * scale,
      verbal: base.verbal * scale,
      pattern: base.pattern * scale,
      reflection: base.reflection * scale,
      risk: base.risk * scale
    };
  };

  const onSubmit = async () => {
    if (answered < total) return;
    const scores = computeScores();
    const profile = { locale: router.locale || "en", source: "alpha" };

    try {
      const res = await fetch("/api/v1/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, scores })
      });
      const data = await res.json();
      // 期望返回 { reportId, ... }
      if (data?.reportId) {
        router.push(`/report/${data.reportId}`);
      } else {
        alert("Submit OK, but missing reportId (demo).");
      }
    } catch (e) {
      alert("Submit failed. Please try again.");
    }
  };

  const onReset = () => setAnswers({});

  return (
    <>
      <Head>
        <title>{t("title")} | Gensiyo</title>
        <meta name="description" content={t("subtitle") as string} />
      </Head>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="text-gray-600 mt-2">{t("subtitle")}</p>
          <div className="mt-3 text-sm text-gray-500">{progressText}</div>
        </header>

        <div className="space-y-6">
          {questions.map((q, idx) => (
            <div key={q.key} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="font-medium mb-3">{idx + 1}. {q.text}</div>
              <div className="grid sm:grid-cols-2 gap-2">
                {q.opts.map(opt => (
                  <label key={opt.key} className={`flex items-center gap-2 rounded-lg border px-3 py-2 cursor-pointer transition
                    ${answers[q.key] === opt.key ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:bg-gray-50"}`}>
                    <input
                      type="radio"
                      name={q.key}
                      value={opt.key}
                      checked={answers[q.key] === opt.key}
                      onChange={() => setAnswers(prev => ({ ...prev, [q.key]: opt.key as AnswerKey }))}
                      className="accent-blue-600"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={onSubmit}
            disabled={answered < total}
            className={`inline-flex items-center px-5 py-3 rounded-xl text-white transition
              ${answered < total ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {t("actions.submit")}
          </button>

          <button
            onClick={onReset}
            className="inline-flex items-center px-5 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50"
          >
            {t("actions.reset")}
          </button>

          <Link href="/mirror" className="inline-flex items-center px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50">
            ← Mirror
          </Link>
        </div>

        {/* 结果说明（静态文案区，可在提交后也展示） */}
        <aside className="mt-10 rounded-2xl border bg-gray-50 p-5">
          <h3 className="font-semibold">{t("result.title")}</h3>
          <p className="text-gray-600 mt-1">{t("result.subtitle")}</p>
          <p className="text-gray-500 mt-2 text-sm">{t("result.note")}</p>

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link href="/mirror/beta" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
              {t("cta.beta")}
            </Link>
            <Link href="/mirror" className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50">
              {t("cta.learnMore")}
            </Link>
            <Link href="/contact" className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50">
              {t("cta.contact")}
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}

// SSG/SSR 加载命名空间
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "mirrorAlpha"]))
    }
  };
}

