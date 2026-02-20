"use client";

import { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import { mirrorIRM03, type IRM03Signal } from "@/lib/i18n/mirror-irm03";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";

const toNum = (x: string | null) => {
  const n = Number(x);
  return Number.isFinite(n) ? n : 0;
};

export default function IRM03Client({ lang }: { lang: Lang }) {
  const sp = useSearchParams();
  const router = useRouter();
  const dict = mirrorIRM03[lang] ?? mirrorIRM03.en;

  const ids: IRM03Signal[] = useMemo(
    () => dict.questions.map((q) => q.id),
    [dict.questions]
  );

  const values = useMemo(() => {
    const m = {} as Record<IRM03Signal, number>;
    for (const id of ids) m[id] = toNum(sp.get(id));
    return m;
  }, [sp, ids]);

  const total = useMemo(() => {
    const t = sp.get("T");
    if (t != null) return toNum(t);
    return ids.reduce((s, id) => s + (values[id] ?? 0), 0);
  }, [sp, ids, values]);

  const primary = useMemo(() => {
    const p = sp.get("P") as IRM03Signal | null;
    if (p && ids.includes(p)) return p;

    let best = ids[0];
    let maxV = -1;
    for (const id of ids) {
      const v = values[id] ?? 0;
      if (v > maxV) {
        maxV = v;
        best = id;
      }
    }
    return best;
  }, [sp, ids, values]);

  const included = useMemo(() => ids.filter((id) => (values[id] ?? 0) > 0), [ids, values]);
  const avg = included.length ? total / included.length : 0;

  const note = useMemo(() => {
    if (avg < 3) return dict.noteLow;
    if (avg < 7) return dict.noteMid;
    return dict.noteHigh;
  }, [avg, dict]);

  const primaryName = dict.signals[primary]?.name ?? String(primary);
  const primaryReason = dict.signals[primary]?.reason ?? "";

  const backLabel = lang === "zh" ? "返回" : lang === "de" ? "Zurück" : "Back";

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-7">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.subtitle}</div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold opacity-90">{dict.primarySignal}</div>
          <div className="mt-2 text-xl font-semibold">{primaryName}</div>
          {primaryReason ? <div className="mt-2 text-sm opacity-75">{primaryReason}</div> : null}
        </div>

        <div className="mt-4 text-sm opacity-80">{note}</div>

        <div className="mt-4 text-xs opacity-70">
          {lang === "zh"
            ? `总强度：${total.toFixed(0)} · 纳入项：${included.length}/${ids.length}`
            : lang === "de"
            ? `Summe: ${total.toFixed(0)} · Aufgenommen: ${included.length}/${ids.length}`
            : `Total: ${total.toFixed(0)} · Included: ${included.length}/${ids.length}`}
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {ids.map((id) => {
          const v = values[id] ?? 0;
          const name = dict.signals[id]?.name ?? id;
          const isIn = v > 0;

          return (
            <div key={id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold">{name}</div>
                <div className="text-xs opacity-70">
                  {isIn
                    ? (lang === "zh" ? "已纳入" : lang === "de" ? "Aufgenommen" : "Included")
                    : (lang === "zh" ? "未纳入" : lang === "de" ? "Nicht aufgenommen" : "Excluded")}
                  {" · "}
                  {v}
                </div>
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
          onClick={() => router.push(MIRROR_ROUTES.irm03Check)}
          className="rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
        >
          {dict.restart}
        </button>
      </div>
    </main>
  );
}

