// src/components/mirror/IRM04ResultClient.tsx
"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { upsertModule } from "@/lib/mirror/cockpitStorage";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      title: "结果 — 不可逆雷达",
      desc: "I=不可逆强度，B=备选余量，CG=认知引力（越高越难退出）。",
      I: "不可逆 I",
      B: "备选 B",
      CG: "引力 CG",
      pm: "Presence Mode",
      pmOn: "已开启 Presence Mode（安静运行时）",
      pmOff: "目前不必强制 Presence Mode",
      pmBtnOn: "关闭 Presence Mode",
      pmBtnOff: "开启 Presence Mode",
      back: "返回 Mirror",
      retry: "重新检测",
      map: "打开认知地图",
    };
  if (lang === "de")
    return {
      title: "Ergebnis — Irreversibilitäts-Radar",
      desc: "I=Irreversibilität, B=Backup, CG=Kognitive Gravitation.",
      I: "I",
      B: "B",
      CG: "CG",
      pm: "Presence Mode",
      pmOn: "Presence Mode aktiv",
      pmOff: "Presence Mode nicht nötig",
      pmBtnOn: "Presence Mode aus",
      pmBtnOff: "Presence Mode an",
      back: "Zurück zu Mirror",
      retry: "Neu prüfen",
      map: "Kognitive Karte öffnen",
    };
  return {
    title: "Result — Irreversibility Radar",
    desc: "I=irreversibility, B=backup, CG=cognitive gravity (higher = harder to exit).",
    I: "Irreversibility I",
    B: "Backup B",
    CG: "Gravity CG",
    pm: "Presence Mode",
    pmOn: "Presence Mode enabled (quiet runtime)",
    pmOff: "Presence Mode not required",
    pmBtnOn: "Disable Presence Mode",
    pmBtnOff: "Enable Presence Mode",
    back: "Back to Mirror",
    retry: "Run again",
    map: "Open Cognitive Map",
  };
}

export default function IRM04ResultClient({
  lang,
  I,
  B,
  CG,
  PM,
}: {
  lang: Lang;
  I: number;
  B: number;
  CG: number;
  PM: boolean;
}) {
  const dict = t(lang);

  function togglePresence() {
    const next = !PM;

    // ✅ 写回 cockpit：把 irm04 payload.presence 改掉
    upsertModule("irm04", {
      locked: true,
      updatedAt: Date.now(),
      payload: { I, B, CG, presence: next },
    });

    // ✅ 最简单：直接刷新页面（或你也可以用 useState 本地切换）
    window.location.search = new URLSearchParams({
      I: String(I),
      B: String(B),
      CG: String(CG),
      PM: next ? "1" : "0",
    }).toString();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.desc}</div>

        <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
          <Card label={dict.I} value={I} />
          <Card label={dict.B} value={B} />
          <Card label={dict.CG} value={CG} />
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-sm font-semibold">{dict.pm}</div>
          <div className="mt-2 text-sm opacity-80">{PM ? dict.pmOn : dict.pmOff}</div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={togglePresence}
              className="rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
            >
              {PM ? dict.pmBtnOn : dict.pmBtnOff}
            </button>

            <Link
              href={MIRROR_ROUTES.cockpit}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              {dict.map} →
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={MIRROR_ROUTES.mirrorHome}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            {dict.back}
          </Link>

          <Link
            href={MIRROR_ROUTES.irm04Check}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            {dict.retry}
          </Link>
        </div>
      </div>
    </main>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs opacity-70">{label}</div>
      <div className="mt-1 text-lg font-semibold">{Number.isFinite(value) ? value.toFixed(2) : "0.00"}</div>
    </div>
  );
}

