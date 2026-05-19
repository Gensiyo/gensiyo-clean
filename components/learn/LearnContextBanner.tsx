"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Mode = "stop" | "slow" | "go";

function inferMode(sp: URLSearchParams): Mode {
  const guard = sp.get("guard"); // stop | pass
  const boundary = sp.get("boundary"); // 0 | 1
  const cooled = sp.get("cooled"); // 0 | 1
  const from = sp.get("from"); // irm-01/02/03

  if (guard === "stop" || boundary === "0") return "stop";
  if (cooled === "0" || (from === "irm-02" && cooled !== "1")) return "slow";
  return "go";
}

function buildHint(mode: Mode) {
  if (mode === "stop")
    return {
      title: "Mode: STOP",
      desc: "Irreversibility risk is high. Learn first: protect exit permission and repairability.",
      accent: "border",
      recs: [
        { title: "What is irreversible harm", href: "/learn/foundations/irreversible-harm" },
        { title: "Exit", href: "/learn/decision-making-basics/exit" },
      ],
    };

  if (mode === "slow")
    return {
      title: "Mode: SLOW",
      desc: "Cooling / distance restoration recommended. Learn with low commitment and high reversibility.",
      accent: "border",
      recs: [
        { title: "Attention", href: "/learn/cognitive-hygiene/attention" },
        { title: "Triage", href: "/learn/decision-making-basics/triage" },
      ],
    };

  return {
    title: "Mode: PROCEED",
    desc: "Conditions look stable. Learn for optionality and longer time-horizon reasoning.",
    accent: "border",
    recs: [
      { title: "Optionality", href: "/learn/cognitive-economy/optionality" },
      { title: "Biases Overview", href: "/learn/biases" },
    ],
  };
}

export default function LearnContextBanner() {
  const sp = useSearchParams();
  const mode = React.useMemo(() => inferMode(sp), [sp]);
  const hint = React.useMemo(() => buildHint(mode), [mode]);

  const hasContext =
    sp.get("from") || sp.get("guard") || sp.get("boundary") || sp.get("cooled");

  if (!hasContext) return null;

  return (
    <section className="rounded-2xl border p-5 space-y-3 mt-6">
      <div className="text-sm font-semibold">{hint.title}</div>
      <div className="text-sm opacity-80">{hint.desc}</div>

      <div className="flex flex-wrap gap-2 pt-1">
        {hint.recs.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {r.title} →
          </Link>
        ))}

        <Link
          href="/mirror"
          className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Back to Mirror →
        </Link>

        <Link
          href="/method"
          className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Method →
        </Link>
      </div>
    </section>
  );
}

