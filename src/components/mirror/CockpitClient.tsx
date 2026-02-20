// src/components/mirror/CockpitClient.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import { useCockpit } from "@/components/mirror/useCockpit";
import {
  enterPresence,
  exitPresence,
  isPresenceActive,
} from "@/lib/mirror/cockpitStorage";

const AUTO_KEY = "gensiyo_presence_autocontinue";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      title: "Cognitive Cockpit",
      sub: "Presence, not control. No scoring. No ranking.",
      presence: "Presence Mode 已进入",
      toTime: "继续到 Time Allocation →",
      auto: "自动继续（可随时关闭）",
      stop: "退出 Presence",
    };
  if (lang === "de")
    return {
      title: "Cognitive Cockpit",
      sub: "Presence, nicht Kontrolle. Kein Scoring. Kein Ranking.",
      presence: "Presence Mode aktiv",
      toTime: "Weiter zu Time Allocation →",
      auto: "Auto-Weiter (jederzeit aus)",
      stop: "Presence beenden",
    };
  return {
    title: "Cognitive Cockpit",
    sub: "Presence, not control. No scoring. No ranking.",
    presence: "Presence Mode active",
    toTime: "Continue to Time Allocation →",
    auto: "Auto-continue (toggle anytime)",
    stop: "Exit Presence",
  };
}

export default function CockpitClient({ lang, mode }: { lang: Lang; mode?: string }) {
  const router = useRouter();
  const { state, hydrated } = useCockpit();
  const copy = t(lang);

  const [auto, setAuto] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setAuto(localStorage.getItem(AUTO_KEY) === "1");
  }, []);

  // ✅ Presence entry (from IRM-04 result button)
  useEffect(() => {
    if (!hydrated) return;
    if (mode === "presence") {
      enterPresence("irm04", 10 * 60 * 1000);
      // clean URL (optional)
      router.replace("/mirror/cockpit");
    }
  }, [mode, hydrated, router]);

  const presenceActive = useMemo(() => {
    if (!hydrated) return false;
    return isPresenceActive();
  }, [hydrated, state]); // state change triggers re-eval

  // ✅ optional auto-continue
  useEffect(() => {
    if (!hydrated) return;
    if (!presenceActive) return;
    if (!auto) return;

    const id = window.setTimeout(() => {
      router.push("/gen-invest/time?from=presence");
    }, 900);

    return () => window.clearTimeout(id);
  }, [hydrated, presenceActive, auto, router]);

  function toggleAuto() {
    const next = !auto;
    setAuto(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTO_KEY, next ? "1" : "0");
    }
  }

  function stopPresence() {
    exitPresence();
    router.refresh();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12 space-y-8">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">{copy.title}</div>
        <div className="mt-2 text-sm opacity-70">{copy.sub}</div>

        {/* ✅ Silent Strip */}
        {presenceActive ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold opacity-90">● {copy.presence}</div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/gen-invest/time?from=presence"
                  className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400"
                >
                  {copy.toTime}
                </Link>

                <button
                  type="button"
                  onClick={stopPresence}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10"
                >
                  {copy.stop}
                </button>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs opacity-75">
              <input
                id="auto"
                type="checkbox"
                checked={auto}
                onChange={toggleAuto}
              />
              <label htmlFor="auto">{copy.auto}</label>
            </div>
          </div>
        ) : null}
      </div>

      {/* 下面放你现有 Cockpit 内容块（modules、reset 等） */}
      {/* ... */}
    </main>
  );
}

