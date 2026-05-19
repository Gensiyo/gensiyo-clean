// src/components/gen-invest/GenInvestPreludeClient.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/lang";

function copy(lang: Lang) {
  if (lang === "zh") {
    return {
      hero: "今天，你把时间交给什么？",
      sub: "不是效率。是时间尺度的选择。",
      ctaGo: "进入 Time Allocation →",
      ctaPause: "先暂停 20 秒",
      pausingTitle: "Presence Mode",
      pausingHint: "只需要呼吸。让注意力回到这里。",
      done: "继续 →",
      back: "返回",
      tip: "Tip: this is a “deceleration gate”. It protects correction capacity.",
    };
  }
  if (lang === "de") {
    return {
      hero: "Wem gibst du heute deine Zeit?",
      sub: "Nicht Effizienz. Zeitskalen-Wahl.",
      ctaGo: "Time Allocation öffnen →",
      ctaPause: "20s Pause",
      pausingTitle: "Presence Mode",
      pausingHint: "Nur atmen. Aufmerksamkeit zurück ins Jetzt.",
      done: "Weiter →",
      back: "Zurück",
      tip: "Tip: this is a “deceleration gate”. It protects correction capacity.",
    };
  }
  return {
    hero: "What will you give your time to today?",
    sub: "Not productivity. Timescale choice.",
    ctaGo: "Enter Time Allocation →",
    ctaPause: "Pause for 20s",
    pausingTitle: "Presence Mode",
    pausingHint: "Just breathe. Bring attention back here.",
    done: "Continue →",
    back: "Back",
    tip: "Tip: this is a “deceleration gate”. It protects correction capacity.",
  };
}

export default function GenInvestPreludeClient({ lang }: { lang: Lang }) {
  const t = useMemo(() => copy(lang), [lang]);
  const pathname = usePathname();

  const [overlay, setOverlay] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [unlocked, setUnlocked] = useState(false);

  // ✅ route change => always close overlay (prevents any “stuck overlay” feelings)
  useEffect(() => {
    setOverlay(false);
  }, [pathname]);

  // ✅ Escape to close
  useEffect(() => {
    if (!overlay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOverlay(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay]);

  // timer
  useEffect(() => {
    if (!overlay) return;

    setUnlocked(false);
    setSecondsLeft(20);

    const iv = window.setInterval(() => {
      setSecondsLeft((s) => {
        const next = s - 1;
        if (next <= 0) {
          window.clearInterval(iv);
          setUnlocked(true);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(iv);
  }, [overlay]);

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-10">
        <div className="text-3xl md:text-4xl font-semibold tracking-tight">{t.hero}</div>
        <div className="mt-5 text-sm md:text-base opacity-80">{t.sub}</div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/gen-invest/time-allocation"
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400 transition"
          >
            {t.ctaGo}
          </Link>

          <button
            type="button"
            onClick={() => setOverlay(true)}
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10 transition"
          >
            {t.ctaPause}
          </button>

          <div className="ml-auto hidden md:flex items-center gap-2 text-xs opacity-70">
            <span className="opacity-80">○⟳●</span>
            <span>timescale awareness</span>
          </div>
        </div>

        <div className="mt-6 text-xs opacity-60">Presence, not control. No scoring. No ranking.</div>
      </div>

      {/* Presence Overlay */}
      {overlay ? (
        <div className="fixed inset-0 z-50">
          {/* ✅ backdrop catches click to close, but never leaks into other pages */}
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOverlay(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* ✅ panel */}
          <div className="relative mx-auto flex h-full max-w-xl items-center px-6 pointer-events-none">
            <div className="w-full rounded-3xl border border-white/10 bg-black/60 p-8 pointer-events-auto">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold opacity-90">{t.pausingTitle}</div>
                <button
                  type="button"
                  onClick={() => setOverlay(false)}
                  className="text-xs opacity-70 hover:opacity-100"
                >
                  ✕
                </button>
              </div>

              <div className="mt-3 text-sm opacity-80">{t.pausingHint}</div>

              <div className="mt-6 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full border border-white/20 bg-white/10 animate-pulse" />
                <div className="text-xs opacity-70">{unlocked ? "0" : secondsLeft}s</div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/gen-invest/time-allocation"
                  onClick={() => setOverlay(false)}
                  className={
                    "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition " +
                    (unlocked
                      ? "bg-cyan-500/90 text-black hover:bg-cyan-400"
                      : "bg-white/10 text-white/50 pointer-events-none")
                  }
                >
                  {unlocked ? t.done : `${secondsLeft}s`}
                </Link>

                <button
                  type="button"
                  onClick={() => setOverlay(false)}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10 transition"
                >
                  {t.back}
                </button>
              </div>

              <div className="mt-6 text-[11px] opacity-60">{t.tip}</div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

