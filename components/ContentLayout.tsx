// src/components/ContentLayout.tsx
import Link from "next/link";
import React from "react";

export default function ContentLayout({
  title,
  subtitle,
  lang,
  html,
  backHref,
  backLabel,
  children,
}: {
  title: string;
  subtitle: string | null;
  lang: string;
  html: string;
  backHref: string;
  backLabel: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      {/* Back */}
      <div className="mb-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition"
        >
          <span aria-hidden>←</span>
          <span>{backLabel}</span>
        </Link>
      </div>

      {/* Header */}
      <header className="mb-8 space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          {title}
        </h1>

        {subtitle ? (
          <p className="text-sm opacity-75 leading-relaxed">{subtitle}</p>
        ) : null}

        <div className="text-xs opacity-55">Language: {lang.toUpperCase()}</div>
      </header>

      {/* Optional injected block (Hero / Map / etc.) */}
      {children ? <div className="mb-10">{children}</div> : null}

      {/* Body */}
      <article
        className="prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

