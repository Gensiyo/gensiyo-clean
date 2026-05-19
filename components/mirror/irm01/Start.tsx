"use client";

import Link from "next/link";
import { ensureSession, clearSession } from "./session";
import type { Lang } from "@/lib/irm01";

const COPY = {
  en: {
    title: "Irreversible Risk Mirror · IRM-01",
    sub: "A quiet decision check. Conditions, not conclusions.",
    note: "No personal data is stored. You can stop anytime.",
    begin: "Begin",
    reset: "Reset session",
  },
  de: {
    title: "Irreversible Risk Mirror · IRM-01",
    sub: "Ein ruhiger Entscheidungscheck. Bedingungen, keine Urteile.",
    note: "Keine persönlichen Daten werden gespeichert. Du kannst jederzeit stoppen.",
    begin: "Begin",
    reset: "Sitzung zurücksetzen",
  },
  zh: {
    title: "不可逆风险镜像 · IRM-01",
    sub: "安静的决策条件检查：只呈现条件，不下结论。",
    note: "不保存个人心理画像。可随时停止。",
    begin: "开始",
    reset: "重置会话",
  },
} as const;

export default function IRM01Start({ lang }: { lang: Lang }) {
  const t = COPY[lang];

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="opacity-80">{t.sub}</p>
      </header>

      <section className="rounded-xl border p-5 space-y-3">
        <p className="text-sm opacity-80">{t.note}</p>
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link
          href="/mirror/irm-01/m1-acceleration"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          onClick={() => ensureSession(lang)}
        >
          {t.begin}
        </Link>

        <button
          type="button"
          className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition"
          onClick={() => {
            clearSession();
            ensureSession(lang);
          }}
        >
          {t.reset}
        </button>
      </div>
    </main>
  );
}

