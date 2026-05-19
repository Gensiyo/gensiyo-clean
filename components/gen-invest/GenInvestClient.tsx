// src/components/gen-invest/GenInvestClient.tsx
"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import { useInvest } from "@/components/gen-invest/useInvest";
import { horizonLabel, type Horizon } from "@/lib/gen-invest/storage";
import { shouldTriggerPresence } from "@/lib/gen-invest/presence";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Time Allocation Interface",
      subtitle: "把时间尺度变成可见的配置，而不是被动漂移。",
      new: "新增事项 →",
      presence: "进入在场模式（60秒）",
      hint: "提示：把“高锁定/长期”事项放入长期档，会自动建议 Presence Mode。",
    };
  }
  if (lang === "de") {
    return {
      title: "Time Allocation Interface",
      subtitle: "Zeitskalen sichtbar machen – statt unbemerkt zu driften.",
      new: "Neues Item →",
      presence: "Presence Mode (60s)",
      hint: "Hinweis: Long + hoher Lock-in triggert Presence-Empfehlung.",
    };
  }
  return {
    title: "Time Allocation Interface",
    subtitle: "Make timescales visible — allocate commitment with correction capacity in mind.",
    new: "New item →",
    presence: "Enter Presence Mode (60s)",
    hint: "Tip: long-horizon + high lock-in will suggest Presence Mode.",
  };
}

function Bucket({
  lang,
  title,
  items,
  id,
}: {
  lang: Lang;
  title: string;
  items: Array<{ id: string; title: string; lockIn: number }>;
  id: Horizon;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm font-semibold opacity-90">{title}</div>
        <div className="text-xs opacity-60">{items.length}</div>
      </div>

      <div className="mt-4 space-y-3">
        {items.length === 0 ? (
          <div className="text-xs opacity-60">—</div>
        ) : (
          items.map((it) => (
            <Link
              key={it.id}
              href={`/gen-invest/item/${it.id}`}
              className="block rounded-2xl border border-white/10 bg-black/30 p-4 hover:bg-white/10 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">{it.title}</div>
                  <div className="mt-1 text-xs opacity-70">
                    Lock-in: {Math.round(it.lockIn * 100)}%
                  </div>
                </div>
                <span className="text-xs opacity-60">→</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}

export default function GenInvestClient({ lang }: { lang: Lang }) {
  const dict = t(lang);
  const { state, hydrated } = useInvest();

  const buckets = useMemo(() => {
    const by: Record<Horizon, typeof state.items> = {
      now: [],
      near: [],
      mid: [],
      long: [],
    };
    for (const it of state.items) by[it.horizon]?.push(it);
    return by;
  }, [state.items]);

  const presenceSuggested = hydrated ? shouldTriggerPresence(state.items) : false;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.subtitle}</div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/gen-invest/new"
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
          >
            {dict.new}
          </Link>

          <Link
            href="/gen-invest/presence"
            className={
              "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition " +
              (presenceSuggested
                ? "bg-white/15 hover:bg-white/20"
                : "border border-white/10 bg-white/5 hover:bg-white/10")
            }
            aria-disabled={!presenceSuggested}
          >
            {dict.presence}
          </Link>

          <div className="text-xs opacity-60">{dict.hint}</div>
        </div>
      </div>

      {/* Buckets */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Bucket
          lang={lang}
          id="now"
          title={horizonLabel(lang, "now")}
          items={buckets.now.map((x) => ({ id: x.id, title: x.title, lockIn: x.lockIn }))}
        />
        <Bucket
          lang={lang}
          id="near"
          title={horizonLabel(lang, "near")}
          items={buckets.near.map((x) => ({ id: x.id, title: x.title, lockIn: x.lockIn }))}
        />
        <Bucket
          lang={lang}
          id="mid"
          title={horizonLabel(lang, "mid")}
          items={buckets.mid.map((x) => ({ id: x.id, title: x.title, lockIn: x.lockIn }))}
        />
        <Bucket
          lang={lang}
          id="long"
          title={horizonLabel(lang, "long")}
          items={buckets.long.map((x) => ({ id: x.id, title: x.title, lockIn: x.lockIn }))}
        />
      </div>
    </main>
  );
}

