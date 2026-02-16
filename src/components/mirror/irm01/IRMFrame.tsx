"use client";

import Link from "next/link";

export default function IRMFrame({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <div className="text-xs uppercase tracking-wide opacity-60">GEN-Cog-Mirror™ · IRM-01</div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle ? <p className="text-sm opacity-80">{subtitle}</p> : null}
      </header>

      <section className="rounded-xl border p-5 space-y-4">{children}</section>

      <footer className="text-sm opacity-75 flex items-center justify-between gap-3">
        <Link className="underline underline-offset-4" href="/mirror">
          Mirror
        </Link>
        {footer}
      </footer>
    </main>
  );
}

