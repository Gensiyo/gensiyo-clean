// src/components/method/IrreversibilityGuardClient.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { MethodGuardDict } from "@/lib/i18n/method-guard";

type Props = {
  t: MethodGuardDict;
  continueHref: string; // e.g. /method/c3r/clarity#c3r
};

type Ans = "yes" | "no" | null;

export default function IrreversibilityGuardClient({ t, continueHref }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  // keep upstream mirror state
  const from = sp.get("from");
  const cooled = sp.get("cooled") === "1";
  const boundary = sp.get("boundary") === "1";

  const [a1, setA1] = React.useState<Ans>(null);
  const [a2, setA2] = React.useState<Ans>(null);
  const [a3, setA3] = React.useState<Ans>(null);

  const answeredAll = a1 && a2 && a3;

  // detect lock reason(s)
  const locks = React.useMemo(() => {
    const out: string[] = [];
    if (a1 === "yes") out.push("record"); // permanent record / public stance
    if (a2 === "yes") out.push("exit"); // exit permission unclear/punished
    if (a3 === "yes") out.push("thirdparty"); // others pay irreversibly
    return out;
  }, [a1, a2, a3]);

  const lockDetected = locks.length > 0;

  // Apply URL state once when answeredAll becomes true
  React.useEffect(() => {
    if (!answeredAll) return;

    const next = new URLSearchParams(sp.toString());
    next.set("guard", lockDetected ? "stop" : "pass");
    if (lockDetected) next.set("lock", locks.join(","));
    else next.delete("lock");

    // Use replace to avoid history spam
    router.replace(`${pathname}?${next.toString()}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeredAll, lockDetected, locks.join(",")]);

  const GuardShell = ({ children }: { children: React.ReactNode }) => (
    <section className="rounded-2xl border p-6 space-y-4 mb-6">
      <div className="space-y-1">
        <div className="text-sm font-semibold">{t.title}</div>
        <p className="text-sm opacity-80">{t.subtitle}</p>
        <p className="text-xs opacity-70">{t.statusOnly}</p>
      </div>

      {(from || sp.toString().length > 0) && (
        <div className="rounded-xl border p-4 space-y-1">
          <div className="text-xs opacity-70">{t.why}</div>

          {from === "irm-02" && (
            <div className="text-xs opacity-70">
              Mirror state · cooling:{" "}
              <span className="font-semibold">{cooled ? "1" : "0"}</span>
            </div>
          )}

          {from === "irm-03" && (
            <div className="text-xs opacity-70">
              Mirror state · boundary:{" "}
              <span className="font-semibold">{boundary ? "1" : "0"}</span>
            </div>
          )}
        </div>
      )}

      {children}
    </section>
  );

  return (
    <GuardShell>
      {/* Questions */}
      <div className="space-y-3">
        <Q text={t.q1} yes={t.yes} no={t.no} value={a1} onChange={setA1} />
        <Q text={t.q2} yes={t.yes} no={t.no} value={a2} onChange={setA2} />
        <Q text={t.q3} yes={t.yes} no={t.no} value={a3} onChange={setA3} />
      </div>

      {/* Result (only after all answered) */}
      {answeredAll && (
        <div className="rounded-xl border p-4 space-y-2">
          {lockDetected ? (
            <>
              <div className="text-sm font-semibold">{t.riskStopTitle}</div>
              <div className="text-sm opacity-80">{t.riskStopBody1}</div>
              <div className="text-sm opacity-80">{t.riskStopBody2}</div>

              <div className="text-xs opacity-60 pt-1">
                lock: {locks.join(",")}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href="/mirror/irm-02"
                >
                  {t.goIRM02}
                </Link>
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href="/mirror/irm-03"
                >
                  {t.goIRM03}
                </Link>

                <Link
                  className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href="/method"
                >
                  Back to Method →
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-sm font-semibold">{t.okTitle}</div>
              <div className="text-sm opacity-80">{t.okBody}</div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href={continueHref}
                >
                  {t.continueC3R}
                </Link>
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href="/method"
                >
                  Back to Method →
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </GuardShell>
  );
}

function Q({
  text,
  yes,
  no,
  value,
  onChange,
}: {
  text: string;
  yes: string;
  no: string;
  value: "yes" | "no" | null;
  onChange: (v: "yes" | "no") => void;
}) {
  return (
    <div className="rounded-xl border p-4 space-y-2">
      <div className="text-sm opacity-85">{text}</div>
      <div className="flex gap-2">
        <button
          className={`rounded-md border px-3 py-1.5 text-sm transition hover:bg-black/5 dark:hover:bg-white/10 ${
            value === "yes" ? "opacity-100" : "opacity-80"
          }`}
          onClick={() => onChange("yes")}
          type="button"
        >
          {yes}
        </button>
        <button
          className={`rounded-md border px-3 py-1.5 text-sm transition hover:bg-black/5 dark:hover:bg-white/10 ${
            value === "no" ? "opacity-100" : "opacity-80"
          }`}
          onClick={() => onChange("no")}
          type="button"
        >
          {no}
        </button>
      </div>
    </div>
  );
}

