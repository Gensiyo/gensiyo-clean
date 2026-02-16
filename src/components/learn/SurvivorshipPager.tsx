import Link from "next/link";
import type { Lang } from "@/lib/mdx";

type Key = "l1" | "l2" | "l3";

const order: Key[] = ["l1", "l2", "l3"];

function label(lang: Lang, k: Key) {
  const m = {
    en: {
      l1: "Layer 1 — Visibility Selection",
      l2: "Layer 2 — Ability Attribution",
      l3: "Layer 3 — Silent Cost",
      back: "Back to Overview",
      prev: "Previous",
      next: "Next",
    },
    de: {
      l1: "Ebene 1 — Sichtbarkeits-Selektion",
      l2: "Ebene 2 — Fähigkeits-Attribution",
      l3: "Ebene 3 — Stille Kosten",
      back: "Zurück zur Übersicht",
      prev: "Zurück",
      next: "Weiter",
    },
    zh: {
      l1: "第 1 层 — 可见性筛选",
      l2: "第 2 层 — 能力归因",
      l3: "第 3 层 — 沉默成本",
      back: "返回总览",
      prev: "上一层",
      next: "下一层",
    },
  } as const;

  return m[lang] ?? m.en;
}

function hrefOf(k: Key) {
  if (k === "l1") return "/learn/biases/survivorship/layer-1";
  if (k === "l2") return "/learn/biases/survivorship/layer-2";
  return "/learn/biases/survivorship/layer-3";
}

export default function SurvivorshipPager({ lang, active }: { lang: Lang; active: Key }) {
  const idx = order.indexOf(active);
  const prev = idx > 0 ? order[idx - 1] : null;
  const next = idx < order.length - 1 ? order[idx + 1] : null;
  const L = label(lang, active);

  return (
    <div className="mt-12 pt-6 border-t">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {prev ? (
            <Link className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href={hrefOf(prev)}>
              ← {L.prev}
            </Link>
          ) : (
            <span className="rounded-md border px-3 py-1.5 text-sm opacity-40">← {L.prev}</span>
          )}

          {next ? (
            <Link className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href={hrefOf(next)}>
              {L.next} →
            </Link>
          ) : (
            <span className="rounded-md border px-3 py-1.5 text-sm opacity-40">{L.next} →</span>
          )}
        </div>

        <Link className="text-sm underline underline-offset-4 opacity-80" href="/learn/biases/survivorship">
          {L.back}
        </Link>
      </div>

      <div className="mt-3 text-xs opacity-60">
        {lang === "zh" ? "当前：" : lang === "de" ? "Aktuell:" : "Current:"}{" "}
        {label(lang, active)[active]}
      </div>
    </div>
  );
}

