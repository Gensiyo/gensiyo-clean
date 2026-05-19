// src/components/mirror/IRM04Client.tsx
"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/lang";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { interpretIRM04, type Scale } from "@/lib/mirror/irm04Translator";
mport { persistMirrorModule } from "@/lib/mirror/persistMirror";
import { upsertContext, upsertModuleWithMeta, makeIRM04HomeworkId } from "@/lib/decision/cockpitBus";

// ✅ storage
import { upsertContext, appendHomework } from "@/lib/decision/cockpitBus";

// ✅ bus
import { setMirrorSnapshot } from "@/lib/decision/cockpitBus";

type Props = {
  lang: Lang;
  searchParams?: Record<string, string | string[] | undefined>;
};

function num(v: string | string[] | undefined, fallback = 0) {
  const s = Array.isArray(v) ? v[0] : v;
  if (!s) return fallback;
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
}

function asBool(v: string | string[] | undefined) {
  const s = Array.isArray(v) ? v[0] : v;
  return s === "1" || s === "true";
}

function pct01(x: number) {
  const clamped = Math.max(0, Math.min(1, x));
  return Math.round(clamped * 100);
}

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "结果 — 不可逆雷达",
      subtitle: "I=不可逆强度，B=备选余量，CG=认知引力（越高越难退出）。",
      back: "返回 Mirror",
      cockpit: "进入 Cognitive Cockpit",
      presenceGo: "进入 Presence Mode",
      presenceNow: "当前处于 Presence Mode",
    };
  }
  if (lang === "de") {
    return {
      title: "Ergebnis — Irreversibilitäts-Radar",
      subtitle: "I=Irreversibilität, B=Backup, CG=Gravitation (hoch = schwer zu exit).",
      back: "Zurück zu Mirror",
      cockpit: "Zum Cognitive Cockpit",
      presenceGo: "Presence Mode aktivieren",
      presenceNow: "Presence Mode ist aktiv",
    };
  }
  return {
    title: "Result — Irreversibility Radar",
    subtitle: "I=irreversibility, B=backup, CG=cognitive gravity (higher = harder to exit).",
    back: "Back to Mirror",
    cockpit: "Open Cognitive Cockpit",
    presenceGo: "Enter Presence Mode",
    presenceNow: "Presence Mode is active",
  };
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="text-xs opacity-70">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {hint ? <div className="mt-1 text-[11px] opacity-60">{hint}</div> : null}
    </div>
  );
}

function ScaleToggle({
  lang,
  value,
  onChange,
}: {
  lang: Lang;
  value: Scale;
  onChange: (v: Scale) => void;
}) {
  const labels =
    lang === "zh"
      ? { micro: "Micro（个人）", meso: "Meso（组织）", macro: "Macro（文明）" }
      : lang === "de"
      ? { micro: "Micro (Individuum)", meso: "Meso (Organisation)", macro: "Macro (Zivilisation)" }
      : { micro: "Micro (self)", meso: "Meso (org)", macro: "Macro (civilization)" };

  const Item = ({ k, text }: { k: Scale; text: string }) => {
    const active = value === k;
    return (
      <button
        type="button"
        onClick={() => onChange(k)}
        className={
          "rounded-xl border px-3 py-2 text-xs font-semibold transition " +
          (active
            ? "border-cyan-400/40 bg-cyan-400/10"
            : "border-white/10 bg-white/5 hover:bg-white/10")
        }
      >
        {text}
      </button>
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Item k="micro" text={labels.micro} />
      <Item k="meso" text={labels.meso} />
      <Item k="macro" text={labels.macro} />
    </div>
  );
}

export default function IRM04Client({ lang, searchParams }: Props) {
  const L = t(lang);

  // vector from url
  const I = num(searchParams?.I, 0);
  const B = num(searchParams?.B, 1);
  const CG = num(searchParams?.CG, 0);
  const PM = asBool(searchParams?.PM);

  const [scale, setScale] = useState<Scale>("micro");
  const [showTrace, setShowTrace] = useState(false);

  const interp = useMemo(() => {
    return interpretIRM04(lang, scale, { I, B, CG, PM });
  }, [lang, scale, I, B, CG, PM]);

  // ✅ persist + bus update + (optional) homework
  useEffect(() => {
    const ts = Date.now();
    const vector = { I, B, CG, PM: PM ? 1 : 0 } as const;
    const suggestPresence = interp.suggested ? 1 : 0;

    // 1) storage
    try {
      upsertContext({
        irm04_last: {
          ts,
          vector,
          suggestPresence,
          scale,
        },
      });
    } catch {
      // ignore (privacy mode / blocked)
    }

    // 2) bus (Cockpit instant refresh)
    try {
      setMirrorSnapshot({
        ts,
        reason: "change",
        irm04_last: {
          ts,
          scale,
          vector,
          suggestPresence,
        },
      });
    } catch {
      // ignore
    }
    
    useAutoLockToCockpit({
  modKey: "irm04",
  mirrorLastKey: "irm04_last",
  payload: {
    vector: { I, B, CG, PM: PM ? 1 : 0 },
    scale,
    suggestPresence: interp.suggested ? 1 : 0,
    headline: interp.headline,
  },
  options: {
    locked: true,
    homework: true,
    dueDays: 7,
    homeworkKind: "irm04_followup",
  },
});

    // 3) optional: auto create 7-day followup homework (local-first)
    //    如果你暂时不想启用，把这一段注释掉即可
    try {
      appendHomework({
        id: `hw_irm04_${ts}`,
        createdTs: ts,
        dueTs: ts + 7 * 24 * 3600 * 1000,
        kind: "irm04_followup",
        status: "open",
        payload: { scale, vector },
      });
    } catch {
      // ignore
    }
  }, [I, B, CG, PM, scale, interp.suggested]);

  const presenceLine = interp.suggested ? interp.presence.suggested : interp.presence.off;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{L.title}</h1>
        <p className="opacity-80 text-sm">{L.subtitle}</p>
      </header>

      {/* numbers */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard label={interp.labels.I} value={(I ?? 0).toFixed(2)} hint={`${pct01(I)}%`} />
        <StatCard label={interp.labels.B} value={(B ?? 0).toFixed(2)} hint={`${pct01(B)}%`} />
        <StatCard label={interp.labels.CG} value={(CG ?? 0).toFixed(2)} hint={`${pct01(CG)}%`} />
      </section>

      {/* translator */}
      <section className="rounded-3xl border border-white/10 bg-black/40 p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold opacity-90">{interp.ui.title}</div>
            <div className="text-xs opacity-70">{interp.ui.subtitle}</div>
          </div>

          <div className="space-y-2">
            <ScaleToggle lang={lang} value={scale} onChange={setScale} />
            <div className="text-[11px] opacity-60 text-right">
              {interp.ui.scale}: <span className="font-semibold opacity-90">{interp.scaleLabel}</span>
            </div>
          </div>
        </div>

        <div className="text-xs opacity-70">{interp.headline}</div>

        <div className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
          <div className="text-xs font-semibold opacity-80">{interp.ui.actions}</div>

          <ul className="list-disc pl-5 text-sm space-y-1">
            {interp.actions.map((x, i) => (
              <li key={i} className="opacity-85 leading-relaxed">
                {x}
              </li>
            ))}
          </ul>

          <div className="mt-3 text-xs opacity-70">
            {interp.labels.PM}:{" "}
            <span className="font-semibold opacity-90">{PM ? L.presenceNow : presenceLine}</span>
          </div>

          {/* presence CTA */}
          {interp.suggested ? (
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`${MIRROR_ROUTES.cockpit}?mode=presence`}
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
              >
                {L.presenceGo} →
              </Link>

              <Link
                href={MIRROR_ROUTES.cockpit}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
              >
                {L.cockpit} →
              </Link>
            </div>
          ) : (
            <div className="mt-4">
              <Link
                href={MIRROR_ROUTES.cockpit}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
              >
                {L.cockpit} →
              </Link>
            </div>
          )}
        </div>

        {/* meaning */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
          <div className="text-xs font-semibold opacity-80">Meaning</div>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {interp.meaning.map((x, i) => (
              <li key={i} className="opacity-80 leading-relaxed">
                {x}
              </li>
            ))}
          </ul>
        </div>

        {/* trace */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowTrace((v) => !v)}
            className="text-xs font-semibold opacity-80 hover:opacity-100 transition"
          >
            {showTrace ? interp.ui.hideTrace : interp.ui.showTrace}
          </button>

          <Link href={MIRROR_ROUTES.mirrorHome} className="text-xs opacity-70 hover:opacity-100 transition">
            {interp.ui.backMirror} →
          </Link>
        </div>

        {showTrace ? (
          <pre className="overflow-auto rounded-2xl border border-white/10 bg-black/40 p-4 text-[11px] leading-relaxed opacity-80">
            {JSON.stringify(interp.trace, null, 2)}
          </pre>
        ) : null}
      </section>

      {/* bottom nav */}
      <div className="flex flex-wrap gap-2">
        <Link
          href={MIRROR_ROUTES.mirrorHome}
          className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
        >
          {L.back} →
        </Link>
      </div>
    </main>
  );
}

useEffect(() => {
  persistMirrorModule("irm04_last", {
    scale,
    vector: { I, B, CG, PM: PM ? 1 : 0 },
    suggestPresence: interp.suggested,
    makeHomework: true,
    homeworkDays: 7,
  });
}, [I, B, CG, PM, scale, interp.suggested]);

useEffect(() => {
  const updatedAt = Date.now();

  // ✅ 写入 module（触发自动创建 7 天 homework）
  try {
    upsertModule("irm04", {
      locked: true,
      updatedAt,
      payload: {
        vector: { I, B, CG, PM: PM ? 1 : 0, scale },
      },
    });
  } catch {
    // ignore storage errors
  }

  // ✅ 你原来的 context 记录可以保留（用于 cockpit context）
  try {
    upsertContext({
      irm04_last: {
        ts: updatedAt,
        vector: { I, B, CG, PM: PM ? 1 : 0 },
        suggestPresence: interp.suggested ? 1 : 0,
        scale,
      },
    });
  } catch {}

  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [I, B, CG, PM, scale]);

 <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
  <div className="text-xs font-semibold opacity-80">
    {lang === "zh"
      ? "已创建：7 天后现实回访作业"
      : lang === "de"
      ? "Erstellt: 7-Tage Reality-Follow-up"
      : "Created: 7-day reality follow-up"}
  </div>

  <div className="mt-2 text-xs opacity-70">
    {lang === "zh"
      ? "目的：让系统学习现实（是否改善？μ 是否下降？Ω 是否扩大？）"
      : lang === "de"
      ? "Ziel: Das System lernt Realität (besser? μ runter? Ω größer?)"
      : "Goal: let the system learn reality (improved? μ down? Ω wider?)"}
  </div>

  <div className="mt-3 flex flex-wrap gap-2">
    <Link
      href={`/sandbox/homework/${homeworkId}`}
      className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
    >
      {lang === "zh"
        ? "去回访作业 →"
        : lang === "de"
        ? "Zur Aufgabe →"
        : "Open homework →"}
    </Link>

    <Link
      href="/sandbox/homework"
      className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
    >
      {lang === "zh"
        ? "作业列表 →"
        : lang === "de"
        ? "Liste →"
        : "List →"}
    </Link>
        <Link
  href={`/sandbox/homework/${homeworkId}`}
  className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
>
  {lang === "zh" ? "去回访作业 →" : lang === "de" ? "Zur Aufgabe →" : "Open homework →"}
</Link>
  </div>
</div>

useEffect(() => {
  try {
    const meta = upsertModuleWithMeta("irm04", {
      locked: true,
      updatedAt: Date.now(),
      payload: { vector: { I, B, CG, PM: PM ? 1 : 0, scale } },
    });

    if (meta?.homework) setHwMeta(meta.homework);
  } catch {}

  try {
    upsertContext({
      irm04_last: {
        ts: Date.now(),
        vector: { I, B, CG, PM: PM ? 1 : 0 },
        suggestPresence: interp.suggested ? 1 : 0,
        scale,
      },
    });
  } catch {}
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [I, B, CG, PM, scale]);

