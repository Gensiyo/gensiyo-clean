"use client";

import type { GateStatus, IRM01Session } from "./types";
import { copy, type Lang } from "@/lib/irm01Copy";

function titleFor(t: ReturnType<typeof copy>, status: GateStatus) {
  if (status === "proceedable") return t.proceedTitle;
  if (status === "cooling_recommended") return t.coolTitle;
  return t.safeTitle;
}
function bodyFor(t: ReturnType<typeof copy>, status: GateStatus) {
  if (status === "proceedable") return t.proceedBody;
  if (status === "cooling_recommended") return t.coolBody;
  return t.safeBody;
}

export default function ReportCard({
  lang,
  session,
}: {
  lang: Lang;
  session: IRM01Session;
}) {
  const t = copy(lang);
  const status = session.derived.gate_status;

  return (
    <section className="rounded-xl border bg-white/70 dark:bg-black/30 p-6 space-y-5">
      <header className="space-y-1">
        <div className="text-xs uppercase tracking-wide opacity-70">
          {t.product} · {t.subtitle}
        </div>
        <h1 className="text-xl font-semibold tracking-tight">{t.gateTitle}</h1>
        <p className="text-sm opacity-80">{t.gateSub}</p>
      </header>

      <div className="rounded-lg border p-4 space-y-2">
        <div className="text-sm font-semibold">{titleFor(t, status)}</div>
        <div className="text-sm opacity-85">{bodyFor(t, status)}</div>
      </div>

      {/* Optional: compact condition summary (no scores) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg border p-3">
          <div className="text-xs uppercase tracking-wide opacity-60">Pace</div>
          <div className="mt-1 opacity-85">{session.derived.pace_status}</div>
        </div>
        <div className="rounded-lg border p-3">
          <div className="text-xs uppercase tracking-wide opacity-60">Alignment</div>
          <div className="mt-1 opacity-85">{session.derived.alignment_status}</div>
        </div>
        <div className="rounded-lg border p-3">
          <div className="text-xs uppercase tracking-wide opacity-60">Reversibility</div>
          <div className="mt-1 opacity-85">{session.derived.reversibility_status}</div>
        </div>
        <div className="rounded-lg border p-3">
          <div className="text-xs uppercase tracking-wide opacity-60">Polarization</div>
          <div className="mt-1 opacity-85">{session.derived.polarization_status}</div>
        </div>
      </div>

      <footer className="pt-2 border-t text-xs opacity-70 leading-relaxed">
        {t.footerNote}
      </footer>
    </section>
  );
}

