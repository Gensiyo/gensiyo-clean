// src/components/gen-invest/PresenceClient.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Lang } from "@/lib/lang";
import { readInvestState, upsertItem } from "@/lib/gen-invest/storage";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Presence Mode",
      subtitle: "60 秒：从动量里退后一步，给修正能力一个窗口。",
      step1: "① 放慢",
      step2: "② 缩窄",
      step3: "③ 重开",
      breathe: "做一次深呼吸：吸气 4 秒 / 呼气 6 秒。",
      name: "你正在处理的事项",
      planB: "Plan B（一句话）",
      exit: "Exit（一句话）",
      apply: "应用并返回",
      back: "返回",
      noItem: "未指定事项：你也可以只做 60 秒停顿，然后返回。",
    };
  }
  if (lang === "de") {
    return {
      title: "Presence Mode",
      subtitle: "60 Sekunden: einen Schritt zurück — Korrekturfähigkeit aktivieren.",
      step1: "① Verlangsamen",
      step2: "② Verengen",
      step3: "③ Wieder öffnen",
      breathe: "Ein Atemzug: 4s ein / 6s aus.",
      name: "Aktuelles Item",
      planB: "Plan B (ein Satz)",
      exit: "Exit (ein Satz)",
      apply: "Anwenden & zurück",
      back: "Zurück",
      noItem: "Kein Item angegeben: 60s Pause reicht — dann zurück.",
    };
  }
  return {
    title: "Presence Mode",
    subtitle: "60 seconds: step out of momentum — reopen correction capacity.",
    step1: "① Slow",
    step2: "② Narrow",
    step3: "③ Re-open",
    breathe: "One breath: in 4s / out 6s.",
    name: "Current item",
    planB: "Plan B (one line)",
    exit: "Exit (one line)",
    apply: "Apply & return",
    back: "Back",
    noItem: "No item specified: do the 60s pause, then go back.",
  };
}

export default function PresenceClient({ lang }: { lang: Lang }) {
  const router = useRouter();
  const sp = useSearchParams();
  const dict = t(lang);

  const itemId = sp.get("item") || "";
  const item = useMemo(() => {
    if (!itemId) return null;
    const st = readInvestState();
    return st.items.find((x) => x.id === itemId) ?? null;
  }, [itemId]);

  const [sec, setSec] = useState(60);
  const [planB, setPlanB] = useState(item?.planB ?? "");
  const [exit, setExit] = useState(item?.exit ?? "");

  useEffect(() => {
    setSec(60);
    const timer = window.setInterval(() => {
      setSec((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [itemId]);

  function apply() {
    if (item) {
      upsertItem({
        ...item,
        planB: planB.trim() || undefined,
        exit: exit.trim() || undefined,
        updatedAt: Date.now(),
      });
      router.push(`/gen-invest/item/${item.id}`);
      return;
    }
    router.back();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-2xl font-semibold">{dict.title}</div>
            <div className="mt-2 text-sm opacity-80">{dict.subtitle}</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
            <div className="text-xs opacity-70">Time</div>
            <div className="text-lg font-semibold">{sec}s</div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold opacity-90">{dict.step1}</div>
            <div className="mt-2 text-xs opacity-70">{dict.breathe}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold opacity-90">{dict.step2}</div>
            <div className="mt-2 text-xs opacity-70">
              {lang === "zh"
                ? "只回答一个问题：这件事现在必须决定吗？"
                : lang === "de"
                ? "Eine Frage: Muss das jetzt entschieden werden?"
                : "One question: must this be decided now?"}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold opacity-90">{dict.step3}</div>
            <div className="mt-2 text-xs opacity-70">
              {lang === "zh"
                ? "写下 Plan B 与 Exit，让“可停性”显形。"
                : lang === "de"
                ? "Plan B & Exit notieren – Interruptibility sichtbar machen."
                : "Write Plan B & Exit — make interruptibility explicit."}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-xs opacity-70">{dict.name}</div>
          <div className="mt-2 text-sm font-semibold">
            {item ? item.title : dict.noItem}
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <div className="text-xs opacity-70">{dict.planB}</div>
              <input
                value={planB}
                onChange={(e) => setPlanB(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
              />
            </div>

            <div>
              <div className="text-xs opacity-70">{dict.exit}</div>
              <input
                value={exit}
                onChange={(e) => setExit(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            {dict.back}
          </button>

          <button
            type="button"
            onClick={apply}
            className="rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {dict.apply}
          </button>
        </div>
      </div>
    </main>
  );
}

