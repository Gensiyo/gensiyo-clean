"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";
import { LearningPathSection } from "@/components/home/LearningPathSection";

// ─── Types ────────────────────────────────────────────────────────────────────

interface HomeTx {
  // Hero
  heroTitle: string;
  heroSub: string;
  heroCta1: string;
  heroCta2: string;
  // Problem
  problemLabel: string;
  problemTitle: string;
  problemIntro: string;
  problemItems: string[];
  problemClose: string;
  // Cognitive Capital
  capLabel: string;
  capTitle: string;
  capIntro: string;
  capOldResources: string[];
  capNew: string;
  capDef: string;
  capGrowth: string;
  // What GENSIYO Provides
  whatLabel: string;
  whatTitle: string;
  whatComponents: { name: string; desc: string; href: string }[];
  whatClose: string;
  // How It Works
  howLabel: string;
  howTitle: string;
  howSteps: string[];
  howCaption: string;
  loopLabel: string;
  loopDesc: string;
  loopWords: string[];
  // Decision Infrastructure
  decLabel: string;
  decTitle: string;
  decIntro: string;
  decTools: string[];
  decClose: string;
  // CTA
  ctaLabel: string;
  ctaTitle: string;
  ctaBtn1: string;
  ctaBtn2: string;
  pathLabel: string;
  pathTitle: string;
  pathSub: string;
  pathComingSoon: string;
  pathNote: string;
  pathSteps: { id: string; name: string; role: string; desc: string; href: string; status: "active" | "soon" }[];
}

// ─── Translations ─────────────────────────────────────────────────────────────

const translations: Record<Lang, HomeTx> = {
  en: {
    heroTitle: "Thinking for a\nComplex World",
    heroSub: "GENSIYO does not manufacture answers. It supports the coordination through which people distill more stable judgment from complex reality.",
    heroCta1: "Start a Challenge",
    heroCta2: "Explore Thinking",
    problemLabel: "The Problem",
    problemTitle: "The world is becoming more complex.",
    problemIntro: "Today's decisions are rarely simple. They involve:",
    problemItems: [
      "Global supply chains",
      "Technological disruption",
      "Geopolitical uncertainty",
      "Long-term consequences",
    ],
    problemClose: "Yet most people are still using linear thinking for complex systems. This creates a growing gap between complex reality and human decision capability.",
    capLabel: "Cognitive Capital",
    capTitle: "Cognitive capital is becoming a key resource.",
    capIntro: "In the past, economic systems relied on:",
    capOldResources: ["Capital", "Technology", "Energy"],
    capNew: "But in a complex world, another resource becomes critical:",
    capDef: "the ability to understand systems and make high-quality decisions",
    capGrowth: "This is cognitive capital. It grows through practice and compounds over time.",
    whatLabel: "What GENSIYO Provides",
    whatTitle: "A cognitive infrastructure for thinking and decision.",
    whatComponents: [
      { name: "Mirror", desc: "Understand your thinking structure.", href: "/mirror" },
      { name: "Sandbox", desc: "Practice complex problem solving through structured challenges.", href: "/sandbox" },
      { name: "Capability Engine", desc: "Track how your thinking capabilities evolve over time.", href: "/cockpit" },
    ],
    whatClose: "Together they help individuals and organizations build strategic resilience.",
    howLabel: "How It Works",
    howTitle: "Thinking improves through structured practice and feedback.",
    howSteps: ["Mirror", "Sandbox Challenges", "Capability Vector", "Cockpit Feedback", "Better Decisions"],
    howCaption: "A closed loop: each cycle builds on the last.",
    loopLabel: "The Loop",
    loopDesc: "Each Mirror assessment creates a baseline. Each Sandbox challenge tests it. The Capability Vector tracks change. The Cockpit shows trajectory.",
    loopWords: ["Assess", "Practice", "Track", "Decide"],
    decLabel: "Decision Infrastructure",
    decTitle: "From thinking to decision.",
    decIntro: "GENSIYO also provides tools for complex decisions:",
    decTools: ["IRM risk analysis", "Strategic option space (IRM-09)", "Decision frameworks"],
    decClose: "These tools help individuals and organizations navigate uncertainty.",
    ctaLabel: "Begin",
    ctaTitle: "Start building your\ncognitive capital.",
    ctaBtn1: "Start a Sandbox Challenge",
    ctaBtn2: "Explore the Thinking Series",
    pathLabel: "Learning Path",
    pathTitle: "One real decision.\nFive structured steps.",
    pathSub: "Don't start with theory. Start with a decision you're actually facing.",
    pathComingSoon: "Coming Soon",
    pathNote: "Each step builds on the last. Adjustment Engine is where decision ownership returns to you.",
    pathSteps: [
      { id: "00", name: "Real Decision", role: "Anchor", desc: "Name one decision you're currently facing. This becomes the thread running through every step.", href: "/gen-invest/irm/irm-09", status: "active" },
      { id: "01", name: "Mirror", role: "Cognitive State", desc: "Before deciding, understand where you are. Map your internal drive, external pressure, and actual capacity.", href: "/mirror", status: "active" },
      { id: "02", name: "Sandbox", role: "Capability Calibration", desc: "Test your reasoning against structured challenges. Find out where your thinking is strong—and where it drifts.", href: "/sandbox", status: "active" },
      { id: "03", name: "Cockpit", role: "System Signal", desc: "See your three force fields as a whole. Identify the real tension in your situation before making a move.", href: "/cockpit", status: "active" },
      { id: "04", name: "Adjustment Engine", role: "Co-Orchestration", desc: "Bring your Cockpit state into a structured dialogue. AI challenges your assumptions. You form your own conclusion.", href: "/adjustment", status: "active" },
    ],
    pathLabel: "Learning Path",
    pathTitle: "One real decision.\nFive structured steps.",
    pathSub: "Do not start with theory. Start with a decision you are actually facing.",
    pathComingSoon: "Coming Soon",
    pathNote: "Each step builds on the last. Adjustment Engine is where decision ownership returns to you.",
    pathSteps: [
      { id: "00", name: "Real Decision", role: "Anchor", desc: "Name one decision you're currently facing. This becomes the thread running through every step.", href: "/gen-invest/irm/irm-09", status: "active" },
      { id: "01", name: "Mirror", role: "Cognitive State", desc: "Before deciding, understand where you are. Map your internal drive, external pressure, and actual capacity.", href: "/mirror", status: "active" },
      { id: "02", name: "Sandbox", role: "Capability Calibration", desc: "Test your reasoning against structured challenges. Find out where your thinking is strong and where it drifts.", href: "/sandbox", status: "active" },
      { id: "03", name: "Cockpit", role: "System Signal", desc: "See your three force fields as a whole. Identify the real tension in your situation before making a move.", href: "/cockpit", status: "active" },
      { id: "04", name: "Adjustment Engine", role: "Co-Orchestration", desc: "Bring your Cockpit state into a structured dialogue. AI challenges your assumptions. You form your own conclusion.", href: "/adjustment", status: "active" },
    ],
  },

  de: {
    heroTitle: "Denken für eine\nkomplexe Welt",
    heroSub: "GENSIYO produziert keine Antworten. Es unterstützt die Koordination, durch die Menschen aus komplexer Realität stabilere Urteilsstrukturen destillieren können.",
    heroCta1: "Challenge starten",
    heroCta2: "Denken erkunden",
    problemLabel: "Das Problem",
    problemTitle: "Die Welt wird komplexer.",
    problemIntro: "Heutige Entscheidungen sind selten einfach. Sie umfassen:",
    problemItems: [
      "Globale Lieferketten",
      "Technologische Disruption",
      "Geopolitische Unsicherheit",
      "Langfristige Konsequenzen",
    ],
    problemClose: "Doch die meisten Menschen verwenden noch immer lineares Denken für komplexe Systeme. Dies schafft eine wachsende Lücke zwischen komplexer Realität und menschlicher Entscheidungsfähigkeit.",
    capLabel: "Kognitives Kapital",
    capTitle: "Kognitives Kapital wird zur Schlüsselressource.",
    capIntro: "In der Vergangenheit stützten sich Wirtschaftssysteme auf:",
    capOldResources: ["Kapital", "Technologie", "Energie"],
    capNew: "In einer komplexen Welt wird eine weitere Ressource entscheidend:",
    capDef: "die Fähigkeit, Systeme zu verstehen und hochwertige Entscheidungen zu treffen",
    capGrowth: "Das ist kognitives Kapital. Es wächst durch Übung und akkumuliert sich im Laufe der Zeit.",
    whatLabel: "Was GENSIYO bietet",
    whatTitle: "Eine kognitive Infrastruktur für Denken und Entscheidung.",
    whatComponents: [
      { name: "Mirror", desc: "Verstehen Sie Ihre Denkstruktur.", href: "/mirror" },
      { name: "Sandbox", desc: "Üben Sie komplexes Problemlösen durch strukturierte Challenges.", href: "/sandbox" },
      { name: "Capability Engine", desc: "Verfolgen Sie, wie sich Ihre Denkfähigkeiten im Laufe der Zeit entwickeln.", href: "/cockpit" },
    ],
    whatClose: "Gemeinsam helfen sie Einzelpersonen und Organisationen, strategische Resilienz aufzubauen.",
    howLabel: "Wie es funktioniert",
    howTitle: "Denken verbessert sich durch strukturierte Praxis und Feedback.",
    howSteps: ["Mirror", "Sandbox Challenges", "Kompetenzvektor", "Cockpit Feedback", "Bessere Entscheidungen"],
    howCaption: "Ein geschlossener Kreislauf: jeder Zyklus baut auf dem letzten auf.",
    loopLabel: "Der Kreislauf",
    loopDesc: "Jede Mirror-Bewertung schafft eine Baseline. Jede Sandbox-Challenge testet sie. Der Fähigkeitsvektor verfolgt Veränderungen. Das Cockpit zeigt die Trajektorie.",
    loopWords: ["Bewerten", "Üben", "Verfolgen", "Entscheiden"],
    decLabel: "Entscheidungsinfrastruktur",
    decTitle: "Vom Denken zur Entscheidung.",
    decIntro: "GENSIYO bietet auch Werkzeuge für komplexe Entscheidungen:",
    decTools: ["IRM-Risikoanalyse", "Strategischer Optionsraum (IRM-09)", "Entscheidungsrahmen"],
    decClose: "Diese Werkzeuge helfen Einzelpersonen und Organisationen, Unsicherheit zu navigieren.",
    ctaLabel: "Beginnen",
    ctaTitle: "Beginnen Sie, Ihr\nkognitives Kapital aufzubauen.",
    ctaBtn1: "Sandbox Challenge starten",
    ctaBtn2: "Denkreihe erkunden",
    pathLabel: "Lernpfad",
    pathTitle: "Eine echte Entscheidung.\nFünf strukturierte Schritte.",
    pathSub: "Beginnen Sie nicht mit Theorie. Beginnen Sie mit einer Entscheidung, vor der Sie gerade stehen.",
    pathComingSoon: "Demnächst",
    pathNote: "Jeder Schritt baut auf dem letzten auf. Adjustment Engine ist der Ort, an dem die Entscheidungsverantwortung zu Ihnen zurückkehrt.",
    pathSteps: [
      { id: "00", name: "Echte Entscheidung", role: "Anker", desc: "Benennen Sie eine Entscheidung, mit der Sie gerade konfrontiert sind. Sie wird zum roten Faden durch alle Schritte.", href: "/gen-invest/irm/irm-09", status: "active" },
      { id: "01", name: "Mirror", role: "Kognitiver Zustand", desc: "Bevor Sie entscheiden, verstehen Sie, wo Sie stehen. Kartieren Sie Ihren Antrieb, den externen Druck und Ihre tatsaechliche Kapazitaet.", href: "/mirror", status: "active" },
      { id: "02", name: "Sandbox", role: "Faehigkeitskalibrierung", desc: "Testen Sie Ihr Denken gegen strukturierte Herausforderungen. Finden Sie heraus, wo Ihr Denken stark ist und wo es abweicht.", href: "/sandbox", status: "active" },
      { id: "03", name: "Cockpit", role: "Systemsignal", desc: "Sehen Sie Ihre drei Kraftfelder als Ganzes. Identifizieren Sie die echte Spannung in Ihrer Situation, bevor Sie handeln.", href: "/cockpit", status: "active" },
      { id: "04", name: "Adjustment Engine", role: "Co-Orchestration", desc: "Bringen Sie Ihren Cockpit-Zustand in einen strukturierten Dialog. AI hinterfragt Ihre Annahmen. Sie bilden Ihre eigene Schlussfolgerung.", href: "/adjustment", status: "active" },
    ],
  },

  zh: {
    heroTitle: "为复杂世界\n而生的思维",
    heroSub: "GENSIYO 不生产答案。它支持一种协调过程——让人们从复杂现实中蒸馏出更稳定的判断结构。",
    heroCta1: "开始挑战",
    heroCta2: "探索思维",
    problemLabel: "问题所在",
    problemTitle: "世界正在变得更加复杂。",
    problemIntro: "今天的决策很少是简单的，它们涉及：",
    problemItems: [
      "全球供应链",
      "技术颠覆",
      "地缘政治不确定性",
      "长期后果",
    ],
    problemClose: "然而大多数人仍在用线性思维应对复杂系统。这造成了复杂现实与人类决策能力之间日益扩大的鸿沟。",
    capLabel: "认知资本",
    capTitle: "认知资本正在成为关键资源。",
    capIntro: "过去，经济系统依赖于：",
    capOldResources: ["资本", "技术", "能源"],
    capNew: "但在复杂世界中，另一种资源变得至关重要：",
    capDef: "理解系统并做出高质量决策的能力",
    capGrowth: "这就是认知资本。它通过实践成长，并随时间复利积累。",
    whatLabel: "GENSIYO 提供什么",
    whatTitle: "一套用于思维与决策的认知基础设施。",
    whatComponents: [
      { name: "Mirror", desc: "理解您的思维结构。", href: "/mirror" },
      { name: "Sandbox", desc: "通过结构化挑战练习复杂问题解决。", href: "/sandbox" },
      { name: "能力引擎", desc: "追踪您的思维能力如何随时间演化。", href: "/cockpit" },
    ],
    whatClose: "它们共同帮助个人和组织构建战略韧性。",
    howLabel: "运作方式",
    howTitle: "思维通过结构化实践与反馈得到提升。",
    howSteps: ["Mirror", "沙盒挑战", "能力向量", "驾驶舱反馈", "更好的决策"],
    howCaption: "一个闭环：每个周期在上一个的基础上积累。",
    loopLabel: "闭环",
    loopDesc: "每次 Mirror 评估建立一个基线。每次 Sandbox 挑战测试它。能力向量追踪变化。Cockpit 显示轨迹。",
    loopWords: ["评估", "实践", "追踪", "决策"],
    decLabel: "决策基础设施",
    decTitle: "从思维到决策。",
    decIntro: "GENSIYO 还为复杂决策提供工具：",
    decTools: ["IRM 风险分析", "战略选项空间（IRM-09）", "决策框架"],
    decClose: "这些工具帮助个人和组织在不确定性中导航。",
    ctaLabel: "开始",
    ctaTitle: "开始构建您的\n认知资本。",
    ctaBtn1: "开始沙盒挑战",
    ctaBtn2: "探索思维系列",
    pathLabel: "学习路径",
    pathTitle: "一个真实决策。\n五个结构化步骤。",
    pathSub: "不要从理论开始。从你正在面对的一个真实决策开始。",
    pathComingSoon: "即将上线",
    pathNote: "每一步建立在上一步的基础上。Adjustment Engine 是判断主权回归的地方。",
    pathSteps: [
      { id: "00", name: "真实决策", role: "锚点", desc: "命名一个你当前面临的决策。它将成为贯穿每个步骤的主线。", href: "/gen-invest/irm/irm-09", status: "active" },
      { id: "01", name: "Mirror", role: "认知状态", desc: "决策之前，先了解你在哪里。映射你的内驱力、外部压力和实际能力。", href: "/mirror", status: "active" },
      { id: "02", name: "Sandbox", role: "能力校准", desc: "用结构化挑战测试你的推理。找出你的思维在哪里强——在哪里漂移。", href: "/sandbox", status: "active" },
      { id: "03", name: "Cockpit", role: "系统信号", desc: "将你的三力场作为整体来看。在行动之前，识别你情境中真正的张力。", href: "/cockpit", status: "active" },
      { id: "04", name: "Adjustment Engine", role: "人机协同", desc: "带着你的 Cockpit 状态进入结构化对话。AI 挑战你的假设。你形成自己的结论。", href: "/adjustment", status: "active" },
    ],
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.62rem",
      letterSpacing: "0.28em",
      textTransform: "uppercase" as const,
      color: "#4a4840",
      marginBottom: "1.5rem",
    }}>
      {children}
    </p>
  );
}

function FlowArrow() {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "0.5rem 0", color: "#c8a96e", opacity: 0.5, fontSize: "1.2rem" }}>
      ↓
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const { lang } = useLang();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang) ? (lang as Lang) : "en";
  const tx = translations[safeLang];
  const isZh = safeLang === "zh";

  const serif = isZh
    ? "'Noto Serif SC', 'Source Han Serif CN', Georgia, serif"
    : "'Fraunces', Georgia, serif";
  const mono = "'DM Mono', 'Fira Code', monospace";

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Fraunces:opsz,wght@9..144,200;9..144,300;9..144,400&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* Noise overlay */
        .h-noise {
          position: fixed; inset: 0; pointer-events: none; opacity: .018; z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }

        /* Divider */
        .h-div {
          height: 1px;
          background: linear-gradient(90deg, transparent, #1a1a22, transparent);
          max-width: 900px; margin: 0 auto;
        }

        /* CTA buttons */
        .h-btn-gold {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 1rem 2.25rem;
          background: #c8a96e; color: #0a0806; border: none; cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500;
          transition: opacity .2s, transform .2s; text-decoration: none;
        }
        .h-btn-gold:hover { opacity: .85; transform: translateY(-1px); }

        .h-btn-ghost {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 1rem 2.25rem;
          background: transparent; color: #9a9890;
          border: 1px solid #2a2a38; cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase;
          transition: border-color .2s, color .2s, transform .2s; text-decoration: none;
        }
        .h-btn-ghost:hover { border-color: #c8a96e; color: #c8a96e; transform: translateY(-1px); }

        /* Component cards */
        .h-comp-card {
          border: 1px solid #1a1a22;
          background: #0d0d14;
          padding: 2.5rem 2rem;
          transition: border-color .3s, background .3s;
          text-decoration: none;
          display: block;
        }
        .h-comp-card:hover {
          border-color: rgba(200,169,110,.35);
          background: linear-gradient(160deg, #110f08, #0d0d14);
        }

        /* Problem items */
        .h-problem-item {
          display: flex; align-items: center; gap: 0.75rem;
          padding: 0.9rem 1.25rem;
          border-left: 1px solid #1a1a22;
          font-size: 0.85rem; color: #9a9890;
          letter-spacing: 0.03em;
          transition: border-color .2s, color .2s;
        }
        .h-problem-item:hover { border-color: #c8a96e; color: #e8e6e0; }

        /* Flow steps */
        .h-step {
          display: flex; align-items: center; gap: 1rem;
          padding: 1rem 1.5rem;
          border: 1px solid #1a1a22;
          background: #0d0d14;
          font-size: 0.82rem; color: #9a9890;
          letter-spacing: 0.04em;
        }

        /* Tool tags */
        .h-tool-tag {
          display: inline-block;
          border: 1px solid #1e1e28;
          color: #7a7870;
          padding: 0.45rem 1rem;
          font-size: 0.75rem;
          letter-spacing: 0.06em;
          transition: border-color .2s, color .2s;
        }
        .h-tool-tag:hover { border-color: #c8a96e; color: #c8a96e; }

        /* Old resource chips */
        .h-old-chip {
          display: inline-flex; align-items: center; gap: 0.4rem;
          border: 1px solid #1e1e28; color: #5a5850;
          padding: 0.35rem 0.85rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase;
        }

        /* Grid 3 */
        .h-grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; }
        @media(max-width: 860px) { .h-grid-3 { grid-template-columns: 1fr; gap: 1rem; } }
        @media(max-width: 600px) {
          .h-hero-title { font-size: 3.2rem !important; }
          .h-flex-cta { flex-direction: column; align-items: stretch; }
        }

        /* Fade-in animation */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .h-fade-1 { animation: fadeUp .8s ease both; }
        .h-fade-2 { animation: fadeUp .8s .15s ease both; }
        .h-fade-3 { animation: fadeUp .8s .3s ease both; }
        .h-fade-4 { animation: fadeUp .8s .45s ease both; }

        /* Radial glow */
        .h-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(80px);
        }
      `}</style>

      <div className="h-noise" />

      {/* ══════════════════════════════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ position: "relative", padding: "12rem 2rem 10rem", maxWidth: 1100, margin: "0 auto", overflow: "hidden" }}>
        {/* Background glows */}
        <div className="h-glow" style={{ width: 500, height: 300, top: "10%", left: "60%", background: "rgba(200,169,110,0.04)" }} />
        <div className="h-glow" style={{ width: 400, height: 250, top: "40%", left: "-5%", background: "rgba(100,120,200,0.04)" }} />

        <div className="h-fade-1" style={{ marginBottom: "1rem" }}>
          <span style={{ fontFamily: mono, fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#c8a96e", opacity: 0.7 }}>
            GENSIYO
          </span>
        </div>

        <h1 className="h-hero-title h-fade-2" style={{
          fontFamily: serif,
          fontSize: "clamp(3.5rem, 9vw, 8rem)",
          fontWeight: 200,
          letterSpacing: isZh ? "0.04em" : "-0.04em",
          lineHeight: 1.0,
          color: "#f0ede6",
          whiteSpace: "pre-line",
          marginBottom: "2.5rem",
        }}>
          {tx.heroTitle}
        </h1>

        <p className="h-fade-3" style={{
          fontFamily: isZh ? serif : mono,
          fontSize: isZh ? "1rem" : "0.88rem",
          color: "#7a7870",
          lineHeight: 1.8,
          maxWidth: 520,
          letterSpacing: isZh ? "0.05em" : "0.02em",
          marginBottom: "3.5rem",
        }}>
          {tx.heroSub}
        </p>

        <div className="h-flex-cta h-fade-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="/sandbox" className="h-btn-gold">
            {tx.heroCta1}
            <span style={{ fontSize: "1rem" }}>→</span>
          </Link>
          <Link href="/thinking" className="h-btn-ghost">
            {tx.heroCta2}
          </Link>
        </div>

        {/* Decorative horizontal rule */}
        <div style={{ position: "absolute", bottom: 0, left: "2rem", right: "2rem", height: "1px", background: "linear-gradient(90deg, transparent, #1a1a22 40%, transparent)" }} />
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          2. THE PROBLEM
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          <div>
            <SectionLabel>{tx.problemLabel}</SectionLabel>
            <h2 style={{
              fontFamily: serif,
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 300,
              letterSpacing: isZh ? "0" : "-0.02em",
              color: "#f0ede6",
              lineHeight: 1.2,
              marginBottom: "2rem",
            }}>
              {tx.problemTitle}
            </h2>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#6a6860", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em", marginBottom: "2.5rem" }}>
              {tx.problemIntro}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {tx.problemItems.map((item, i) => (
                <div key={i} className="h-problem-item">
                  <span style={{ color: "#c8a96e", fontFamily: mono, fontSize: "0.6rem" }}>0{i + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: "4rem" }}>
            {/* Visual: gap illustration */}
            <div style={{ border: "1px solid #1a1a22", padding: "2.5rem", background: "#0d0d14", marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.15em", color: "#c8a96e", textTransform: "uppercase" }}>Reality</span>
                <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.15em", color: "#3a3a48", textTransform: "uppercase" }}>Capability</span>
              </div>
              {/* Diverging bars */}
              {[85, 65, 45, 28].map((pct, i) => (
                <div key={i} style={{ marginBottom: "0.6rem" }}>
                  <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <div style={{ height: 6, width: `${pct}%`, background: "rgba(200,169,110,0.25)", transition: "width .6s" }} />
                    <div style={{ height: 6, width: `${100 - pct}%`, background: "rgba(200,169,110,0.07)" }} />
                  </div>
                </div>
              ))}
              <p style={{ marginTop: "1.5rem", fontFamily: mono, fontSize: "0.62rem", color: "#3a3a48", letterSpacing: "0.08em" }}>
                growing gap →
              </p>
            </div>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.8rem", color: "#6a6860", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em" }}>
              {tx.problemClose}
            </p>
          </div>
        </div>
      </section>

      <div className="h-div" />

      {/* ══════════════════════════════════════════════════════════════════
          3. COGNITIVE CAPITAL
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.capLabel}</SectionLabel>
        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: isZh ? "0" : "-0.02em",
          color: "#f0ede6",
          lineHeight: 1.2,
          maxWidth: 600,
          marginBottom: "4rem",
        }}>
          {tx.capTitle}
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          <div>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#6a6860", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em", marginBottom: "1.75rem" }}>
              {tx.capIntro}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "2.5rem" }}>
              {tx.capOldResources.map((r) => (
                <span key={r} className="h-old-chip">
                  <span style={{ color: "#3a3a48" }}>◦</span> {r}
                </span>
              ))}
            </div>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#6a6860", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em", marginBottom: "1.25rem" }}>
              {tx.capNew}
            </p>
            <blockquote style={{
              borderLeft: "2px solid #c8a96e",
              paddingLeft: "1.25rem",
              fontFamily: serif,
              fontSize: "1.05rem",
              fontWeight: 300,
              color: "#c8a96e",
              lineHeight: 1.6,
              letterSpacing: isZh ? "0.04em" : "-0.01em",
              marginBottom: "1.75rem",
            }}>
              {tx.capDef}
            </blockquote>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#9a9890", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em" }}>
              {tx.capGrowth}
            </p>
          </div>

          {/* Compound growth visual */}
          <div style={{ border: "1px solid #1a1a22", padding: "2.5rem", background: "#0d0d14" }}>
            <p style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.18em", color: "#4a4840", textTransform: "uppercase", marginBottom: "2rem" }}>
              Cognitive Capital ↗
            </p>
            <svg viewBox="0 0 200 100" style={{ width: "100%", height: "auto" }}>
              {/* Grid lines */}
              {[25, 50, 75].map(y => (
                <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="#1a1a22" strokeWidth="0.5" />
              ))}
              {/* Compound curve */}
              <path
                d="M 0 95 C 30 90, 60 80, 90 65 S 150 35, 200 5"
                fill="none"
                stroke="#c8a96e"
                strokeWidth="1.5"
                opacity="0.7"
              />
              {/* Linear comparison */}
              <path
                d="M 0 95 L 200 45"
                fill="none"
                stroke="#3a3a48"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {/* Labels */}
              <text x="155" y="10" fill="#c8a96e" fontSize="6" fontFamily="monospace" opacity="0.8">compound</text>
              <text x="155" y="46" fill="#3a3a48" fontSize="6" fontFamily="monospace">linear</text>
            </svg>
          </div>
        </div>
      </section>

      <div className="h-div" />

      {/* ══════════════════════════════════════════════════════════════════
          4. WHAT GENSIYO PROVIDES
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.whatLabel}</SectionLabel>
        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: isZh ? "0" : "-0.02em",
          color: "#f0ede6",
          lineHeight: 1.2,
          maxWidth: 600,
          marginBottom: "3.5rem",
        }}>
          {tx.whatTitle}
        </h2>

        <div className="h-grid-3">
          {tx.whatComponents.map((comp, i) => (
            <Link key={i} href={comp.href} className="h-comp-card">
              <span style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.2em", color: "#c8a96e", textTransform: "uppercase", display: "block", marginBottom: "1.25rem" }}>
                0{i + 1}
              </span>
              <h3 style={{
                fontFamily: serif,
                fontSize: "1.6rem",
                fontWeight: 300,
                color: "#e8e6e0",
                letterSpacing: isZh ? "0" : "-0.02em",
                marginBottom: "1rem",
              }}>
                {comp.name}
              </h3>
              <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.78rem", color: "#6a6860", lineHeight: 1.75, letterSpacing: isZh ? "0.04em" : "0.02em" }}>
                {comp.desc}
              </p>
              <span style={{ display: "block", marginTop: "2rem", fontFamily: mono, fontSize: "0.62rem", color: "#3a3a48", letterSpacing: "0.12em" }}>
                Explore →
              </span>
            </Link>
          ))}
        </div>

        <p style={{ marginTop: "2.5rem", fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#5a5850", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.03em", maxWidth: 500 }}>
          {tx.whatClose}
        </p>
      </section>

      <div className="h-div" />

      {/* ══════════════════════════════════════════════════════════════════
          5. HOW IT WORKS
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.howLabel}</SectionLabel>
        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: isZh ? "0" : "-0.02em",
          color: "#f0ede6",
          lineHeight: 1.2,
          maxWidth: 500,
          marginBottom: "4rem",
        }}>
          {tx.howTitle}
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* Flow diagram */}
          <div style={{ maxWidth: 300 }}>
            {tx.howSteps.map((step, i) => (
              <div key={i}>
                <div className="h-step">
                  <span style={{ fontFamily: mono, fontSize: "0.55rem", color: "#c8a96e", letterSpacing: "0.15em", flexShrink: 0 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span style={{ letterSpacing: isZh ? "0.04em" : "0.04em" }}>{step}</span>
                  {i === tx.howSteps.length - 1 && (
                    <span style={{ marginLeft: "auto", color: "#c8a96e", fontSize: "0.9rem" }}>✓</span>
                  )}
                </div>
                {i < tx.howSteps.length - 1 && <FlowArrow />}
              </div>
            ))}
            <p style={{ marginTop: "2rem", fontFamily: mono, fontSize: "0.65rem", color: "#3a3a48", letterSpacing: "0.08em" }}>
              {tx.howCaption}
            </p>
          </div>

          {/* Supporting text */}
          <div style={{ paddingTop: "1rem" }}>
            <div style={{ border: "1px solid #1a1a22", padding: "2.5rem", background: "#0d0d14" }}>
              <p style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.2em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1.5rem" }}>
                {tx.loopLabel}
              </p>
              <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#9a9890", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em", marginBottom: "1.5rem" }}>
                {tx.loopDesc}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {tx.loopWords.map((w) => (
                  <div key={w} style={{ borderLeft: "1px solid #1a1a22", paddingLeft: "0.75rem" }}>
                    <span style={{ fontFamily: mono, fontSize: "0.68rem", color: "#5a5850", letterSpacing: "0.1em", textTransform: "uppercase" }}>{w}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-div" />
<LearningPathSection tx={tx} serif={serif} mono={mono} isZh={isZh} />
  
    {/* ══════════════════════════════════════════════════════════════════
          6. DECISION INFRASTRUCTURE
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.decLabel}</SectionLabel>
        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: isZh ? "0" : "-0.02em",
          color: "#f0ede6",
          lineHeight: 1.2,
          marginBottom: "2rem",
        }}>
          {tx.decTitle}
        </h2>

        <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#6a6860", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em", marginBottom: "2rem" }}>
          {tx.decIntro}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2.5rem" }}>
          {tx.decTools.map((tool) => (
            <span key={tool} className="h-tool-tag">{tool}</span>
          ))}
        </div>

        <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.82rem", color: "#5a5850", lineHeight: 1.85, letterSpacing: isZh ? "0.04em" : "0.02em", maxWidth: 520 }}>
          {tx.decClose}
        </p>

        <div style={{ marginTop: "3rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="/gen-invest" className="h-btn-ghost" style={{ fontSize: "0.68rem" }}>
            Gen-Invest Framework →
          </Link>
          <Link href="/organizations" className="h-btn-ghost" style={{ fontSize: "0.68rem" }}>
            For Organizations →
          </Link>
        </div>
      </section>

      <div className="h-div" />

      {/* ══════════════════════════════════════════════════════════════════
          7. FINAL CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "10rem 2rem 12rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 350, background: "radial-gradient(ellipse, rgba(200,169,110,0.05), transparent 70%)", pointerEvents: "none", borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 400, height: 200, background: "radial-gradient(ellipse, rgba(100,120,200,0.04), transparent 70%)", pointerEvents: "none", borderRadius: "50%" }} />

        <SectionLabel style={{ textAlign: "center" } as React.CSSProperties}>{tx.ctaLabel}</SectionLabel>

        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 200,
          letterSpacing: isZh ? "0.03em" : "-0.03em",
          lineHeight: 1.05,
          color: "#f0ede6",
          whiteSpace: "pre-line",
          marginBottom: "3.5rem",
        }}>
          {tx.ctaTitle}
        </h2>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/sandbox" className="h-btn-gold">
            {tx.ctaBtn1}
            <span style={{ fontSize: "1rem" }}>→</span>
          </Link>
          <Link href="/thinking" className="h-btn-ghost">
            {tx.ctaBtn2}
          </Link>
        </div>

        <p style={{ marginTop: "3rem", fontFamily: mono, fontSize: "0.62rem", color: "#2a2a38", letterSpacing: "0.15em" }}>
          GENSIYO · Cognitive Economy
        </p>
      </section>
    </div>
  );
}

