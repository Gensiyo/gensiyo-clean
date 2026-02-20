"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import { mirrorIRM03, type IRM03Signal } from "@/lib/i18n/mirror-irm03";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { upsertModule } from "@/lib/mirror/cockpitStorage";

type Answer = {
  value: number;     // 0..10
  decided: boolean;  // 已点过 Yes/No 就算完成
  include: boolean;  // true=纳入, false=暂不纳入
};

const clamp10 = (n: number) => Math.max(0, Math.min(10, n));

export default function IRM03CheckClient({ lang }: { lang: Lang }) {
  const router = useRouter();
  const dict = mirrorIRM03[lang] ?? mirrorIRM03.en;

  const ids = useMemo<IRM03Signal[]>(
    () => dict.questions.map((q) => q.id),
    [dict.questions]
  );

  const [answers, setAnswers] = useState<Record<IRM03Signal, Answer>>(() => {
    const init = {} as Record<IRM03Signal, Answer>;
    for (const id of ids) init[id] = { value: 5, decided: false, include: false };
    return init;
  });

  const decidedCount = ids.reduce((s, id) => s + (answers[id]?.decided ? 1 : 0), 0);
  const allDecided = ids.every((id) => answers[id]?.decided);

  const yesLabel = lang === "zh" ? "是（纳入）" : lang === "de" ? "Ja (Aufnehmen)" : "Yes (Include)";
  const noLabel  = lang === "zh" ? "否（暂不纳入）" : lang === "de" ? "Nein (Nicht aufnehmen)" : "No (Not now)";
  const backLabel = lang === "zh" ? "返回" : lang === "de" ? "Zurück" : "Back";
  const tip =
    lang === "zh"
      ? "提示：每题必须选择“是/否”才算完成。"
      : lang === "de"
      ? "Tipp: Pro Frage Ja/Nein wählen, erst dann ist sie abgeschlossen."
      : "Tip: choose Yes/No for each question to complete it.";

  const unlockText =
    lang === "zh"
      ? "完成全部题目后解锁结果"
      : lang === "de"
      ? "Alle Fragen abschließen, um Ergebnis zu sehen"
      : "Complete all questions to unlock result";

  function setValue(id: IRM03Signal, value: number) {
    setAnswers((p) => ({ ...p, [id]: { ...p[id], value: clamp10(value) } }));
  }

  function decide(id: IRM03Signal, include: boolean) {
    setAnswers((p) => ({ ...p, [id]: { ...p[id], decided: true, include } }));
  }

  function onSeeResult() {
    if (!allDecided) return;
    upsertModule({
  id: "irm01",
  locked: true,
  primary,
  total: entries.reduce((s, [, v]) => s + v, 0),
  max: ids.length * 10, // 例如 6题*10
  values: Object.fromEntries(entries),
});

    // 只把“纳入”的信号纳入计算（未纳入 -> 0）
    const entries = ids.map((id) => {
      const a = answers[id];
      const v = a.decided && a.include ? a.value : 0;
      return [id, v] as const;
    });

    // primary signal = max included value（并列取第一个）
    let primary: IRM03Signal = ids[0];
    let maxV = -1;
    for (const [id, v] of entries) {
      if (v > maxV) {
        maxV = v;
        primary = id;
      }
    }

    const params = new URLSearchParams();
    for (const [id, v] of entries) params.set(id, String(v));
    params.set("P", primary);
    params.set("T", String(entries.reduce((s, [, v]) => s + v, 0)));

    router.push(`${MIRROR_ROUTES.irm03Result}?${params.toString()}`);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-7">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.subtitle}</div>
        <div className="mt-4 text-xs opacity-70">{tip}</div>
        <div className="mt-3 text-xs opacity-70">
          {lang === "zh" ? `已完成 ${decidedCount}/${ids.length}` : `${decidedCount}/${ids.length}`}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {dict.questions.map((q, idx) => {
          const a = answers[q.id];

          const status = !a.decided
            ? (lang === "zh" ? "未选择" : lang === "de" ? "Nicht gewählt" : "Not decided")
            : a.include
              ? (lang === "zh" ? "已纳入" : lang === "de" ? "Aufgenommen" : "Included")
              : (lang === "zh" ? "暂不纳入" : lang === "de" ? "Nicht aufnehmen" : "Not now");

          return (
            <div
              key={q.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-sm font-semibold opacity-90">Q{idx + 1}</div>
                <div className="text-xs opacity-60">{status}</div>
              </div>

              <div className="mt-2 text-base">{q.text}</div>

              <div className="mt-4">
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={a.value}
                  onChange={(e) => setValue(q.id, Number(e.target.value))}
                  className="w-full"
                />
                <div className="mt-2 flex items-center justify-between text-xs opacity-70">
                  <span>0</span>
                  <span>
                    {(lang === "zh" ? "强度" : lang === "de" ? "Wert" : "Value")}: {a.value}
                  </span>
                  <span>10</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => decide(q.id, true)}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                    a.decided && a.include
                      ? "bg-cyan-500/90 text-black"
                      : "border border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {yesLabel}
                </button>

                <button
                  type="button"
                  onClick={() => decide(q.id, false)}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                    a.decided && !a.include
                      ? "bg-white/15"
                      : "border border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {noLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
        >
          {backLabel}
        </button>

        <button
          type="button"
          disabled={!allDecided}
          onClick={onSeeResult}
          className={`rounded-2xl px-5 py-3 text-sm font-semibold transition ${
            allDecided
              ? "bg-cyan-500/90 text-black hover:bg-cyan-400"
              : "bg-white/10 text-white/50 cursor-not-allowed"
          }`}
        >
          {allDecided ? dict.submit : unlockText}
        </button>
      </div>
    </main>
  );
}

