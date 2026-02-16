import Link from "next/link";
import type { Lang } from "@/lib/mdx";

const copy: Record<
  Lang,
  {
    kicker: string;
    title: string;
    desc: string;
    loop: string;
    nodes: Array<{ title: string; desc: string; href: string }>;
    note: string;
  }
> = {
  en: {
    kicker: "LEARN · Cognitive Hygiene",
    title: "A minimum loop before decisions",
    desc: "Protect attention, improve meta-awareness, and preserve decision capacity—before irreversible choices are made.",
    loop: "Attention → Metacognition → Decision (closed loop)",
    nodes: [
      {
        title: "Attention",
        desc: "Stabilize what enters the mind. Don’t confuse attention capture with real needs.",
        href: "/learn/cognitive-hygiene/attention",
      },
      {
        title: "Metacognition",
        desc: "Observe how certainty is produced. Detect pressure, narrative pull, and self-deception.",
        href: "/learn/cognitive-hygiene/metacognition",
      },
      {
        title: "Decision Capacity",
        desc: "Keep futures open. Choose with reversibility and exit paths in view.",
        href: "/learn/cognitive-hygiene/decision",
      },
    ],
    note: "This loop is the cognitive foundation for interpreting Mirror results well—and applying Method on stable ground.",
  },
  de: {
    kicker: "LEARN · Kognitive Hygiene",
    title: "Ein Mindest-Kreislauf vor Entscheidungen",
    desc: "Aufmerksamkeit schützen, Meta-Bewusstsein stärken und Entscheidungskapazität bewahren – bevor irreversible Entscheidungen fallen.",
    loop: "Aufmerksamkeit → Metakognition → Entscheidung (Kreislauf)",
    nodes: [
      {
        title: "Aufmerksamkeit",
        desc: "Stabilisiere, was in den Geist gelangt. Aufmerksamkeit ≠ Wunsch/Bedürfnis.",
        href: "/learn/cognitive-hygiene/attention",
      },
      {
        title: "Metakognition",
        desc: "Beobachte, wie Gewissheit entsteht. Erkenne Druck, Narrative und Selbsttäuschung.",
        href: "/learn/cognitive-hygiene/metacognition",
      },
      {
        title: "Entscheidungskapazität",
        desc: "Zukünfte offen halten. Reversibilität und Exit-Pfad mitdenken.",
        href: "/learn/cognitive-hygiene/decision",
      },
    ],
    note: "Dieser Kreislauf ist die Grundlage, um Mirror-Zustände richtig zu deuten und Method nicht auf instabilem Boden anzuwenden.",
  },
  zh: {
    kicker: "LEARN · 认知卫生",
    title: "决策前的最小闭环",
    desc: "先保护注意力，再提升元认知，最后保留决策能力——在不可逆选择发生之前。",
    loop: "注意力 → 元认知 → 决策能力（闭环）",
    nodes: [
      {
        title: "注意力",
        desc: "稳定输入。不要把注意力被劫持误当成真实愿望与需求。",
        href: "/learn/cognitive-hygiene/attention",
      },
      {
        title: "元认知",
        desc: "看清“确定感”如何被制造：压力、叙事牵引、自我合理化。",
        href: "/learn/cognitive-hygiene/metacognition",
      },
      {
        title: "决策能力",
        desc: "保留未来选择权：把可逆性与退出路径放进决策视野。",
        href: "/learn/cognitive-hygiene/decision",
      },
    ],
    note: "这个闭环既是解读 Mirror 的基础，也是让 Method 在“稳定地基”上发挥作用的前置条件。",
  },
};

function Arrow() {
  return (
    <div className="hidden md:flex items-center justify-center opacity-50">
      <span className="text-lg">→</span>
    </div>
  );
}

export default function CognitiveHygieneFlow({ lang }: { lang: Lang }) {
  const t = copy[lang] ?? copy.en;

  return (
    <section className="rounded-2xl border p-6 md:p-8 space-y-6">
      <div className="space-y-2">
        <div className="text-xs font-semibold tracking-wider opacity-70 uppercase">
          {t.kicker}
        </div>
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          {t.title}
        </h2>
        <p className="opacity-80 leading-relaxed">{t.desc}</p>
        <div className="text-sm opacity-70">{t.loop}</div>
      </div>

      {/* Flow */}
      <div className="grid gap-3 md:gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch">
        <Link
          href={t.nodes[0].href}
          className="rounded-xl border p-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
        >
          <div className="text-sm font-semibold">{t.nodes[0].title}</div>
          <div className="text-sm opacity-80 mt-2 leading-relaxed">
            {t.nodes[0].desc}
          </div>
        </Link>

        <Arrow />

        <Link
          href={t.nodes[1].href}
          className="rounded-xl border p-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
        >
          <div className="text-sm font-semibold">{t.nodes[1].title}</div>
          <div className="text-sm opacity-80 mt-2 leading-relaxed">
            {t.nodes[1].desc}
          </div>
        </Link>

        <Arrow />

        <Link
          href={t.nodes[2].href}
          className="rounded-xl border p-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
        >
          <div className="text-sm font-semibold">{t.nodes[2].title}</div>
          <div className="text-sm opacity-80 mt-2 leading-relaxed">
            {t.nodes[2].desc}
          </div>
        </Link>
      </div>

      {/* Loop hint (mobile) */}
      <div className="md:hidden flex items-center justify-center opacity-60">
        <span className="text-sm">↓</span>
      </div>

      <div className="pt-4 border-t text-sm opacity-80 leading-relaxed">
        {t.note}
      </div>
    </section>
  );
}

