"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { copy, type Lang } from "@/lib/irm01Copy";
import ReportCard from "./ReportCard";
import { ensureSession, getSession, exportSessionJson, resetSession } from "./SessionStore";
import type { IRM01Session } from "./types";

export default function GateClient({ lang }: { lang: Lang }) {
  const t = copy(lang);
  const [session, setSession] = useState<IRM01Session | null>(null);

  useEffect(() => {
    ensureSession(lang);
    setSession(getSession());
  }, [lang]);

  if (!session) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <ReportCard lang={lang} session={session} />

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => exportSessionJson("gensiyo-irm01")}
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          {t.export}
        </button>

        <button
          onClick={() => {
            resetSession(lang);
            setSession(getSession());
          }}
          className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition"
        >
          {t.restart}
        </button>

        <Link
          href="/mirror/irm-01"
          className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition"
        >
          Mirror
        </Link>

        <Link
          href="/"
          className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition"
        >
          Home
        </Link>
      </div>
    </main>
  );
}

