"use client";

import * as React from "react";

function fmt(ts?: number | null) {
  if (!ts) return "—";
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString();
}

export function CockpitPayloadDrawer({
  label,
  ts,
  payload,
}: {
  label: string;
  ts?: number | null;
  payload: any;
}) {
  const [open, setOpen] = React.useState(false);
  const text = React.useMemo(() => {
    try {
      return JSON.stringify(payload ?? null, null, 2);
    } catch {
      return String(payload ?? "");
    }
  }, [payload]);

  const copy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
  };

  return (
    <div className="text-right">
      {/* clickable timestamp */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-white/70 hover:bg-white/10 hover:text-white/90 transition"
        aria-expanded={open}
        title="Toggle payload"
      >
        <span className="opacity-70">⏱</span>
        <span>{fmt(ts ?? null)}</span>
        <span className="opacity-70">{open ? "▴" : "▾"}</span>
      </button>

      {/* drawer */}
      {open ? (
        <div
          className="mt-2 w-[320px] max-w-[70vw] rounded-2xl border border-white/10 bg-black/60 p-3 text-left"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="text-[11px] font-semibold text-white/70">
              {label} · Payload
            </div>
            <button
              type="button"
              onClick={copy}
              className="rounded-xl border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-white/70 hover:bg-white/10 hover:text-white/90 transition"
            >
              Copy
            </button>
          </div>

          <pre className="mt-2 max-h-56 overflow-auto rounded-xl border border-white/10 bg-black/40 p-2 text-[11px] leading-relaxed text-white/75">
{text}
          </pre>
        </div>
      ) : null}
    </div>
  );
}

