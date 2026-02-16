// src/components/RoadmapMap.tsx
import Link from "next/link";

type Lang = "en" | "de" | "zh";

function t(lang: Lang, key: string) {
  const dict: Record<Lang, Record<string, string>> = {
    en: {
      title: "GENSIYO 2.0 Roadmap",
      subtitle: "Individual → Organization → Society",
      note: "A public, frozen structure map. Each node is clickable.",
      individual: "Individual",
      org: "Organization",
      society: "Society",
      learn: "Learn",
      learnDesc: "Foundations for rational capacity (biases, hygiene, economy, basics, autonomy).",
      mirror: "Mirror",
      mirrorDesc: "Reflect decision conditions (state) before applying Method.",
      method: "Method",
      methodDesc: "C3R governance for irreversible consequences.",
      oce: "OCE™ Quick Scan",
      oceDesc: "A 9-question organizational cognitive health scan (local-only demo).",
      governance: "Governance",
      governanceDesc: "Safeguards that keep irreversible decisions reversible when possible.",
      promise: "Core promise",
      promiseText:
        "Not better outcomes. Better long-term strategy: preserve the capacity to have outcomes at all.",
    },
    de: {
      title: "GENSIYO 2.0 Roadmap",
      subtitle: "Individuum → Organisation → Gesellschaft",
      note: "Öffentliche, eingefrorene Strukturkarte. Jeder Knoten ist klickbar.",
      individual: "Individuum",
      org: "Organisation",
      society: "Gesellschaft",
      learn: "Learn",
      learnDesc: "Grundlagen rationaler Fähigkeit (Biases, Hygiene, Economy, Basics, Autonomie).",
      mirror: "Mirror",
      mirrorDesc: "Spiegelt Entscheidungsbedingungen (State), bevor Method angewendet wird.",
      method: "Method",
      methodDesc: "C3R-Governance für irreversible Konsequenzen.",
      oce: "OCE™ Quick Scan",
      oceDesc: "9 Fragen zur organisatorischen kognitiven Gesundheit (lokales Demo).",
      governance: "Governance",
      governanceDesc: "Schutzmechanismen für irreversible Entscheidungen.",
      promise: "Kernversprechen",
      promiseText:
        "Nicht bessere Ergebnisse. Sondern langfristige Strategie: die Fähigkeit bewahren, überhaupt Ergebnisse haben zu können.",
    },
    zh: {
      title: "GENSIYO 2.0 路线图",
      subtitle: "个体 → 组织 → 社会",
      note: "对外发布的冻结结构图。每个节点都可点击进入对应模块。",
      individual: "个体层",
      org: "组织层",
      society: "社会层",
      learn: "Learn",
      learnDesc: "理性能力基础（偏差/卫生/经济/决策基础/成为自己）。",
      mirror: "Mirror",
      mirrorDesc: "先映射状态（决策前提），再进入 Method。",
      method: "Method",
      methodDesc: "C3R：面向不可逆后果的决策治理。",
      oce: "OCE™ Quick Scan",
      oceDesc: "9 问组织认知健康扫描（本地保存 Demo）。",
      governance: "Governance",
      governanceDesc: "不可逆决策的制度保护：尽可能保持可逆性与退出路径。",
      promise: "核心承诺",
      promiseText:
        "GENSIYO 关注的不是“更好的结果”，而是长期战略：保留未来仍能产生结果的能力。",
    },
  };
  return dict[lang][key] ?? dict.en[key] ?? key;
}

function Card({
  href,
  title,
  desc,
  tag,
}: {
  href: string;
  title: string;
  desc: string;
  tag?: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold">{title}</h3>
            {tag ? (
              <span className="text-[11px] rounded-full border px-2 py-0.5 opacity-70">
                {tag}
              </span>
            ) : null}
          </div>
          <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
        </div>
        <span className="text-sm opacity-60">→</span>
      </div>
    </Link>
  );
}

export default function RoadmapMap({ lang }: { lang: Lang }) {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight">{t(lang, "title")}</h2>
        <p className="opacity-80">{t(lang, "subtitle")}</p>
        <p className="text-sm opacity-70">{t(lang, "note")}</p>
      </header>

      {/* 三层结构 */}
      <div className="grid gap-3 lg:grid-cols-3">
        {/* Individual */}
        <div className="rounded-2xl border p-4 space-y-3">
          <div className="text-xs uppercase tracking-wide opacity-70">
            {t(lang, "individual")}
          </div>
          <div className="space-y-3">
            <Card
              href="/learn"
              title={t(lang, "learn")}
              desc={t(lang, "learnDesc")}
              tag="1.0"
            />
            <Card
              href="/mirror"
              title={t(lang, "mirror")}
              desc={t(lang, "mirrorDesc")}
              tag="1.0"
            />
            <Card
              href="/method"
              title={t(lang, "method")}
              desc={t(lang, "methodDesc")}
              tag="1.0"
            />
          </div>
        </div>

        {/* Organization */}
        <div className="rounded-2xl border p-4 space-y-3">
          <div className="text-xs uppercase tracking-wide opacity-70">
            {t(lang, "org")}
          </div>
          <div className="space-y-3">
            <Card
              href="/oce/quick-scan"
              title={t(lang, "oce")}
              desc={t(lang, "oceDesc")}
              tag="MVP"
            />
            <Card
              href="/about/governance"
              title={t(lang, "governance")}
              desc={t(lang, "governanceDesc")}
              tag="1.0"
            />
          </div>

          <div className="text-xs opacity-70 pt-1">
            Tip: later you can alias <span className="font-mono">/oce/quick-scan</span> to{" "}
            <span className="font-mono">/for-organizations/quick-scan</span>.
          </div>
        </div>

        {/* Society */}
        <div className="rounded-2xl border p-4 space-y-3">
          <div className="text-xs uppercase tracking-wide opacity-70">
            {t(lang, "society")}
          </div>
          <div className="space-y-3">
            <Card
              href="/about/architecture"
              title="Architecture"
              desc="GENSIYO 1.0 frozen architecture statement."
              tag="Frozen"
            />
            <Card
              href="/about/first-principle"
              title="First Principle"
              desc="The engineering premise behind Mirror → Method → Governance."
              tag="Frozen"
            />
          </div>
        </div>
      </div>

      {/* Promise */}
      <div className="rounded-2xl border p-5 space-y-2">
        <div className="text-xs uppercase tracking-wide opacity-70">{t(lang, "promise")}</div>
        <div className="text-sm leading-relaxed opacity-85">{t(lang, "promiseText")}</div>
      </div>
    </section>
  );
}

