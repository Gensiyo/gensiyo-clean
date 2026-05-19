// src/components/MDXPage.tsx
import React from "react";

export default function MDXPage({
  title,
  subtitle,
  html,
  children,
}: {
  title?: string;
  subtitle?: string;
  html?: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      {(title || subtitle) && (
        <header className="space-y-2 mb-8">
          {title && <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>}
          {subtitle && <p className="opacity-80">{subtitle}</p>}
        </header>
      )}

      <article className="prose prose-neutral dark:prose-invert max-w-none">
        {html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </article>
    </main>
  );
}

