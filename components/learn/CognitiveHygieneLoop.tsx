// src/components/learn/CognitiveHygieneLoop.tsx
import Link from "next/link";
import type { Lang } from "@/lib/mdx";

function t(lang: Lang) {
  if (lang === "de") {
    return {
      title: "Cognitive Hygiene",
      desc: "Protecting attention and awareness before decisions are made.",
      a: { label: "Attention →", sub: "Clean input. Reduce capture. Restore baseline." },
      m: { label: "Metacognition →", sub: "Observe your state before trusting judgment." },
      d: { label: "Decision →", sub: "Act only under conditions that preserve reversibility." },
    };
  }
  if (lang === "zh") {
    return {
      title: "认知卫生",
      desc: "在做决定之前，先保护注意力与自我觉察。",
      a: { label: "注意力 →", sub: "降噪、识别劫持、恢复基线。" },
      m: { label: "元认知 →", sub: "先观察状态，再相信判断。" },
      d: { label: "决策 →", sub: "只在可逆性与责任可控时行动。" },
    };
  }
  return {
    title: "Cognitive Hygiene",
    desc: "Protecting attention and awareness before decisions are made.",
    a: { label: "Attention →", sub: "Clean input. Reduce capture. Restore baseline." },
    m: { label: "Metacognition →", sub: "Observe your state before trusting judgment." },
    d: { label: "Decision →", sub: "Act only under conditions that preserve reversibility." },
  };
}

const Card = ({
  href,
  label,
  sub,
}: {
  href: string;
  label: string;
  sub: string;
}) => (
  <Link
    href={href}
    className="block rounded-xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
  >
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-2">
        <div className="text-base font-semibold">{label}</div>
        <p className="text-sm opacity-80 leading-relaxed">{sub}</p>
      </div>
      <span className="text-sm opacity-60">→</span>
    </div>
  </Link>
);

export default function CognitiveHygieneLoop({ lang }: { lang: Lang }) {
  const copy = t(lang);

  return (
    <section className="rounded-xl border p-5 space-y-4">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold uppercase tracking-wide opacity-70">
          {copy.title}
        </h3>
        <p className="text-sm opacity-80">{copy.desc}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card
          href="/learn/cognitive-hygiene/attention"
          label={copy.a.label}
          sub={copy.a.sub}
        />
        <Card
          href="/learn/cognitive-hygiene/metacognition"
          label={copy.m.label}
          sub={copy.m.sub}
        />
        <Card
          href="/learn/cognitive-hygiene/decision"
          label={copy.d.label}
          sub={copy.d.sub}
        />
      </div>

      <p className="text-xs opacity-70">
        {lang === "zh"
          ? "闭环：注意力 → 元认知 → 决策 → 回到注意力（长期可用）。"
          : lang === "de"
          ? "Loop: Aufmerksamkeit → Metakognition → Entscheidung → zurück zur Aufmerksamkeit."
          : "Loop: Attention → Metacognition → Decision → back to Attention."}
      </p>
    </section>
  );
}

