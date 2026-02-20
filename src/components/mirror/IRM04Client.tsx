// src/components/mirror/IRM04Client.tsx
"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "结果 — 不可逆雷达",
      desc: "I=不可逆强度，B=备选余量，CG=认知引力（越高越难退出）。",
      irre: "不可逆 I",
      backup: "备选 B",
      gravity: "引力 CG",
      presence: "Presence Mode",
      presenceOn: "建议进入 Presence Mode",
      presenceOff: "目前不必强制 Presence Mode",
      enterPresence: "进入 Presence Mode",
      backMirror: "返回 Mirror",
      retry: "重新检测",
    };
  }
  if (lang === "de") {
    return {
      title: "Ergebnis — Irreversibilitäts-Radar",
      desc: "I=Irreversibilität, B=Backup-Spielraum, CG=Kognitive Gravitation (höher = schwerer zu verlassen).",
      irre: "I (Irreversibel)",
      backup: "B (Backup)",
      gravity: "CG (Gravitation)",
      presence: "Presence Mode",
      presenceOn: "Presence Mode empfohlen",
      presenceOff: "Presence Mode nicht zwingend nötig",
      enterPresence: "Presence Mode öffnen",
      backMirror: "Zurück zu Mirror",
      retry: "Neu prüfen",
    };
  }
  return {
    title: "Result — Irreversibility Radar",
    desc: "I=irreversibility, B=backup space, CG=cognitive gravity (higher = harder to exit).",
    irre: "Irreversibility I",
    backup: "Backup B",
    gravity: "Gravity CG",
    presence: "Presence Mode",
    presenceOn: "Presence Mode recommended",
    presenceOff: "Presence Mode not required right now",
    enterPresence: "Enter Presence Mode",
    backMirror: "Back to Mirror",
    retry: "Re-check",
  };
}

function readNum(searchParams: Record<string, any>, key: string, fallback = 0) {
  const raw = searchParams?.[key];
  const s = Array.isArray(raw) ? raw[0] : raw;
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
}

function readBool(searchParams: Record<string, any>, key: string) {
  const raw = searchParams?.[key];
  const s = Array.isArray(raw) ? raw[0] : raw;
  return s === "1" || s === "true";
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="text-sm opacity-80">{label}</div>
      <div className="text-sm font-semibold">{value.toFixed(2)}</div>
    </div>
  );
}

export default function IRM04Client({
  lang,
  searchParams,
}: {
  lang: Lang;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const dict = t(lang);

  const I = readNum(searchParams, "I", 0);
  const B = readNum(searchParams, "B", 1);
  const CG = readNum(searchParams, "CG", 0);
  const presence = readBool(searchParams, "PM");

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-7">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.desc}</div>
      </div>

      <div className="mt-6 space-y-3">
        <Row label={dict.irre} value={I} />
        <Row label={dict.backup} value={B} />
        <Row label={dict.gravity} value={CG} />
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold">{dict.presence}</div>

        <div className="mt-2 text-sm opacity-80">
          {presence ? dict.presenceOn : dict.presenceOff}
        </div>

        {/* ✅ 关键：Presence Mode 可点击入口 */}
        <div className="mt-4">
          <Link
            href={`${MIRROR_ROUTES.cockpit}?mode=presence`}
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {dict.enterPresence} →
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={MIRROR_ROUTES.mirrorHome}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            {dict.backMirror}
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

