import Link from "next/link";
import type { Lang } from "@/lib/mdx";

type Item = {
  href: string;
  key: "l1" | "l2" | "l3";
};

const items: Item[] = [
  { href: "/learn/biases/survivorship/layer-1", key: "l1" },
  { href: "/learn/biases/survivorship/layer-2", key: "l2" },
  { href: "/learn/biases/survivorship/layer-3", key: "l3" },
];

function label(lang: Lang, key: Item["key"]) {
  const map = {
    en: {
      l1: "Layer 1 — Visibility Selection",
      l2: "Layer 2 — Ability Attribution",
      l3: "Layer 3 — Silent Cost",
    },
    de: {
      l1: "Ebene 1 — Sichtbarkeits-Selektion",
      l2: "Ebene 2 — Fähigkeits-Attribution",
      l3: "Ebene 3 — Stille Kosten",
    },
    zh: {
      l1: "第 1 层 — 可见性筛选",
      l2: "第 2 层 — 能力归因",
      l3: "第 3 层 — 沉默成本",
    },
  } as const;

  return map[lang]?.[key] ?? map.en[key];
}

export default function SurvivorshipSideNav({
  lang,
  active,
}: {
  lang: Lang;
  active: Item["key"];
}) {
  return (
    <aside className="hidden lg:block lg:w-80">
      <div className="sticky top-24 rounded-lg border p-4">
        <div className="text-xs font-semibold uppercase tracking-wide opacity-70">
          {lang === "zh" ? "层级进度" : lang === "de" ? "Ebenen" : "Layers"}
        </div>

        <div className="mt-3 space-y-2">
          {items.map((it, idx) => {
            const isActive = it.key === active;
            const done = items.findIndex((x) => x.key === active) > idx;

            return (
              <Link
                key={it.key}
                href={it.href}
                className={[
                  "block rounded-md px-3 py-2 text-sm transition",
                  isActive
                    ? "border bg-black/5 dark:bg-white/10 font-medium"
                    : "hover:bg-black/5 dark:hover:bg-white/10 opacity-85",
                ].join(" ")}
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-block h-2 w-2 rounded-full border">
                    {/* 进度点：已完成=填充，当前=加粗，未完成=空心 */}
                    <span
                      className={[
                        "block h-full w-full rounded-full",
                        done ? "bg-current" : isActive ? "bg-current/70" : "bg-transparent",
                      ].join(" ")}
                    />
                  </span>
                  <span className="leading-snug">{label(lang, it.key)}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t text-sm opacity-75">
          <Link className="underline underline-offset-4" href="/learn/biases/survivorship">
            {lang === "zh"
              ? "返回 Survivorship 总览"
              : lang === "de"
              ? "Zurück zur Übersicht"
              : "Back to Overview"}
          </Link>
        </div>
      </div>
    </aside>
  );
}

