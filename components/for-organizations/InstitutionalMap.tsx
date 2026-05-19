// src/components/for-organizations/InstitutionalMap.tsx
import Link from "next/link";
import type { Lang } from "@/lib/mdx";

type Item = {
  title: string;
  desc: string;
  href: string;
  tag?: string;
};

function t(lang: Lang) {
  const ZH = {
    title: "Institutional Map",
    subtitle: "组织层：从“保护质疑”到 CSI / II / DFL，再到治理与生存概率。",
    blocksTitle: "Structure",
    note: "提示：这是对外发布用的“视觉结构图版本”（V1）。点击进入对应模块。",
    items: [
      {
        title: "OCE™ Quick Scan (9Q)",
        desc: "最小可用的组织认知健康扫描：CSI / II / DFL 三维趋势提示。",
        href: "/for-organizations/quick-scan",
        tag: "Start",
      },
      {
        title: "Why Consensus Fails",
        desc: "没有“被保护的质疑”的共识不是稳定，而是延迟性系统崩溃。",
        href: "/for-organizations/why-consensus-fails",
        tag: "Moat",
      },
      {
        title: "Dashboard Framework",
        desc: "把 CSI / II / DFL 做成可追踪的组织仪表盘：预警、阈值、触发机制。",
        href: "/for-organizations/dashboard-framework",
        tag: "Measure",
      },
      {
        title: "Governance Safeguards",
        desc: "不可逆决策前的最小保护：退出、止损、追溯、反对意见记录。",
        href: "/for-organizations/governance-safeguards",
        tag: "Protect",
      },
      {
        title: "Implementation Framework",
        desc: "企业落地蓝图：结构性异议角色、去惩罚化、透明追溯、匿名质疑阶段。",
        href: "/for-organizations/implementation-framework",
        tag: "Deploy",
      },
      {
        title: "Institutional Positioning",
        desc: "对外定位：为什么 GENSIYO 不做绩效优化，而做决策韧性基础设施。",
        href: "/for-organizations/positioning",
        tag: "Public",
      },
    ] as Item[],
  };

  const EN = {
    title: "Institutional Map",
    subtitle:
      "Organizational layer: Protected Questioning → CSI / II / DFL → Governance → Survival probability.",
    blocksTitle: "Structure",
    note:
      "Note: This is a public-facing visual map (V1). Click to open each module.",
    items: [
      {
        title: "OCE™ Quick Scan (9Q)",
        desc: "Minimum viable scan for organizational cognitive health: CSI / II / DFL.",
        href: "/for-organizations/quick-scan",
        tag: "Start",
      },
      {
        title: "Why Consensus Fails",
        desc: "Consensus without protected questioning is delayed system failure.",
        href: "/for-organizations/why-consensus-fails",
        tag: "Moat",
      },
      {
        title: "Dashboard Framework",
        desc: "Make CSI / II / DFL trackable: signals, thresholds, triggers.",
        href: "/for-organizations/dashboard-framework",
        tag: "Measure",
      },
      {
        title: "Governance Safeguards",
        desc: "Minimum protection before irreversible decisions: exit, traceability, dissent record.",
        href: "/for-organizations/governance-safeguards",
        tag: "Protect",
      },
      {
        title: "Implementation Framework",
        desc: "Institutionalize protected questioning: roles, de-penalization, transparency, anonymous phase.",
        href: "/for-organizations/implementation-framework",
        tag: "Deploy",
      },
      {
        title: "Institutional Positioning",
        desc: "Public positioning: decision resilience infrastructure, not performance optimization.",
        href: "/for-organizations/positioning",
        tag: "Public",
      },
    ] as Item[],
  };

  const DE = {
    title: "Institutional Map",
    subtitle:
      "Organisationsebene: Geschütztes Hinterfragen → CSI / II / DFL → Governance → Überlebenswahrscheinlichkeit.",
    blocksTitle: "Struktur",
    note:
      "Hinweis: Öffentliches visuelles Strukturbild (V1). Klicke, um Module zu öffnen.",
    items: [
      {
        title: "OCE™ Quick Scan (9Q)",
        desc: "Minimaler Check der organisationalen kognitiven Gesundheit: CSI / II / DFL.",
        href: "/for-organizations/quick-scan",
        tag: "Start",
      },
      {
        title: "Why Consensus Fails",
        desc: "Konsens ohne geschütztes Hinterfragen ist verzögerter Systemfehler.",
        href: "/for-organizations/why-consensus-fails",
        tag: "Moat",
      },
      {
        title: "Dashboard Framework",
        desc: "CSI / II / DFL mess- und verfolgbar machen: Signale, Schwellen, Trigger.",
        href: "/for-organizations/dashboard-framework",
        tag: "Measure",
      },
      {
        title: "Governance Safeguards",
        desc: "Minimaler Schutz vor irreversiblen Entscheidungen: Exit, Nachvollziehbarkeit, Dissens-Protokoll.",
        href: "/for-organizations/governance-safeguards",
        tag: "Protect",
      },
      {
        title: "Implementation Framework",
        desc: "Implementierung: Rollen für Dissens, Entstrafung, Transparenz, anonyme Phase.",
        href: "/for-organizations/implementation-framework",
        tag: "Deploy",
      },
      {
        title: "Institutional Positioning",
        desc: "Positionierung: Entscheidungs-Resilienz-Infrastruktur statt Performance-Optimierung.",
        href: "/for-organizations/positioning",
        tag: "Public",
      },
    ] as Item[],
  };

  if (lang === "zh") return ZH;
  if (lang === "de") return DE;
  return EN;
}

function Card({ item }: { item: Item }) {
  return (
    <Link
      href={item.href}
      className="block rounded-xl border p-5 transition hover:bg-black/[0.03] dark:hover:bg-white/[0.06]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold">{item.title}</h3>
            {item.tag ? (
              <span className="text-[11px] rounded-full border px-2 py-0.5 opacity-70">
                {item.tag}
              </span>
            ) : null}
          </div>
          <p className="text-sm opacity-80 leading-relaxed">{item.desc}</p>
        </div>
        <span className="text-sm opacity-60">→</span>
      </div>
    </Link>
  );
}

export default function InstitutionalMap({ lang }: { lang: Lang }) {
  const i18n = t(lang);

  return (
    <section className="rounded-2xl border p-6 space-y-4">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold">{i18n.title}</h2>
        <p className="text-sm opacity-80">{i18n.subtitle}</p>
      </header>

      <div className="text-xs opacity-70">{i18n.note}</div>

      <div className="pt-2">
        <div className="text-xs font-semibold uppercase tracking-wide opacity-70 mb-3">
          {i18n.blocksTitle}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {i18n.items.map((x) => (
            <Card key={x.href} item={x} />
          ))}
        </div>
      </div>
    </section>
  );
}

