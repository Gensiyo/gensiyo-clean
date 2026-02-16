"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { copy, type Lang } from "@/lib/irm01Copy";
import { ensureSession, resetSession } from "./SessionStore";

export default function StartClient({ lang }: { lang: Lang }) {
  const t = copy(lang);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    ensureSession(lang); // ✅ session locale 同步
    setReady(true);
  }, [lang]);

  if (!ready) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{t.product}</h1>
        <p className="opacity-80">{t.subtitle}</p>
      </header>

      <section className="rounded-lg border p-5 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">{t.whatIs}</h2>
        <p className="text-sm opacity-85">{t.whatIsBody}</p>
      </section>

      <section className="rounded-lg border p-5 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">{t.boundary}</h2>
        <p className="text-sm opacity-85">{t.boundaryBody}</p>
      </section>

      <div className="flex items-center gap-3">
        <Link
          href="/mirror/irm-01/pace"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          {t.begin}
        </Link>

        <button
          onClick={() => resetSession(lang)}
          className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition"
        >
          {t.reset}
        </button>
      </div>

      <footer className="text-sm opacity-70">
        <Link className="underline underline-offset-4" href="/mirror">
          Mirror
        </Link>
        {" · "}
        <Link className="underline underline-offset-4" href="/">
          Home
        </Link>
      </footer>
    </main>
  );
}

