// src/components/method/C3RContextBar.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getFixTitle, getRemedies, parseLocks } from "@/lib/method/lock-remedies";

type Lang = "en" | "de" | "zh";

function t(lang: Lang) {
  const L = lang ?? "en";
  const dict = {
    en: {
      context: "Context",
      repairing: "Repair target",
      guard: "guard",
      lock: "lock",
      from: "from",
      cooled: "cooled",
      boundary: "boundary",
      pass: "pass",
      stop: "stop",
      details: "Details",
      backMethod: "Back to Method",
      hintPass: "Guard passed. You may proceed — keep reversibility in view.",
      hintStop: "Guard stop. Fix lock conditions before optimizing.",
      lockLabels: {
        record: "Permanent record risk",
        exit: "Exit permission unclear",
        thirdparty: "Consequences on others",
      },
    },
    de: {
      context: "Kontext",
      repairing: "Reparaturziel",
      guard: "Guard",
      lock: "Lock",
      from: "von",
      cooled: "abgekühlt",
      boundary: "Grenze",
      pass: "pass",
      stop: "stop",
      details: "Details",
      backMethod: "Zurück zu Method",
      hintPass: "Guard besteht. Du kannst fortfahren — Reversibilität im Blick behalten.",
      hintStop: "Guard stop. Erst Lock-Bedingungen stabilisieren, dann optimieren.",
      lockLabels: {
        record: "Risiko: dauerhafte Spur",
        exit: "Exit nicht sicher",
        thirdparty: "Folgen tragen andere",
      },
    },
    zh: {
      context: "上下文",
      repairing: "正在修复",
      guard: "Guard",
      lock: "锁定",
      from: "来源",
      cooled: "冷却",
      boundary: "边界",
      pass: "通过",
      stop: "停止",
      details: "展开",
      backMethod: "返回 Method",
      hintPass: "Guard 通过：可以继续，但请持续关注可逆性。",
      hintStop: "Guard 停止：先修复锁定条件，再进入优化。",
      lockLabels: {
        record: "永久记录风险",
        exit: "离开许可不清晰",
        thirdparty: "后果落在他人身上",
      },
    },
  } as const;

  return dict[L] ?? dict.en;
}

export default function C3RContextBar({
  lang,
  currentSlug,
}: {
  lang: Lang;
  currentSlug: string;
}) {
  const sp = useSearchParams();
  const D = t(lang);

  const from = sp.get("from") ?? undefined;
  const cooled = sp.get("cooled") === "1";
  const boundary = sp.get("boundary") === "1";

  const guard = sp.get("guard") ?? undefined; // pass | stop
  const lock = sp.get("lock") ?? undefined;

  const locks = React.useMemo(() => parseLocks(lock), [lock]);

  const query = sp.toString();
  const withQuery = (href: string) => (query ? `${href}?${query}` : href);

  const remedies = React.useMemo(() => {
    if (guard !== "stop") return [];
    return getRemedies({ locks, lang, from, cooled, boundary });
  }, [guard, locks, lang, from, cooled, boundary]);

  const fixTitle = getFixTitle(lang);

  const lockLabelLine =
    locks.length === 0
      ? "—"
      : locks
          .map((k) => (D.lockLabels as any)[k] ?? k)
          .join(" · ");

  const headline =
    guard === "stop"
      ? `${D.context}: ${D.guard} ${D.stop}`
      : guard === "pass"
      ? `${D.context}: ${D.guard} ${D.pass}`
      : `${D.context}`;

  const hint = guard === "stop" ? D.hintStop : guard === "pass" ? D.hintPass : null;

  return (
    <section className="rounded-2xl border p-5 space-y-2 mt-6">
      {/* One-line calm status */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-sm font-semibold">{headline}</div>
          {hint && <div className="text-sm opacity-80">{hint}</div>}
        </div>

        <Link
          href={withQuery("/method")}
          className="text-sm underline underline-offset-4 opacity-80 hover:opacity-100 transition"
        >
          {D.backMethod} →
        </Link>
      </div>

      {/* Collapsible details */}
      <details className="pt-1">
        <summary className="cursor-pointer select-none text-sm opacity-80">
          {D.details}
        </summary>

        <div className="pt-3 space-y-3">
          <div className="rounded-xl border p-4 text-sm opacity-85 space-y-1">
            <div>
              {D.from}: <span className="font-semibold">{from ?? "—"}</span>
            </div>
            <div>
              {D.cooled}: <span className="font-semibold">{cooled ? "1" : "0"}</span>
              <span className="opacity-50"> · </span>
              {D.boundary}: <span className="font-semibold">{boundary ? "1" : "0"}</span>
            </div>
            <div>
              {D.lock}: <span className="font-semibold">{lockLabelLine}</span>
            </div>
          </div>

          {/* Repair target + remedies */}
          {guard === "stop" && remedies.length > 0 && (
            <div className="rounded-2xl border p-4 space-y-2">
              <div className="text-sm font-semibold">
                {fixTitle}
                <span className="opacity-60 font-normal"> · {remedies.length}</span>
              </div>

              <div className="text-sm opacity-80">
                {D.repairing}:{" "}
                <span className="font-semibold">{lockLabelLine}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-2 pt-2">
                {remedies.map((r) => (
                  <Link
                    key={r.id}
                    href={withQuery(r.href)}
                    className="rounded-xl border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition"
                  >
                    <div className="font-semibold text-sm">{r.title}</div>
                    <div className="text-xs opacity-75 mt-1">{r.desc}</div>
                  </Link>
                ))}
              </div>

              {/* Optional: tiny hint where you are */}
              <div className="text-xs opacity-60 pt-1">
                current: {currentSlug}
              </div>
            </div>
          )}
        </div>
      </details>
    </section>
  );
}

