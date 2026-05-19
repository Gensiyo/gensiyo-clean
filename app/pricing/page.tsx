"use client";

import { useState } from "react";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

// ─── Icons ────────────────────────────────────────────────────────────────────

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
    <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Translation Data ──────────────────────────────────────────────────────────

interface CapBlock { category: string; icon: string; items: string[] }
interface UseCase  { type: string; icon: string; cases: string[] }
interface FaqItem  { q: string; a: string }

interface Tx {
  sectionPricing: string;
  heroTitle: string;
  heroSub: string;
  heroNote: string;
  sectionIndividual: string;
  sectionOrg: string;
  orgTitle: string;
  orgTitleLine2: string;
  sectionCapabilities: string;
  capTitle: string;
  sectionUseCases: string;
  ucTitle: string;
  sectionFaq: string;
  faqTitle: string;
  sectionBegin: string;
  ctaTitle: string;
  ctaLine2: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaFootnote: string;
  perMonth: string;
  bestFor: string;
  freeWord: string;
  customWord: string;
  labelFree: string;
  labelPro: string;
  labelThinker: string;
  featuresFree: string[];
  featuresPro: string[];
  featuresThinker: string[];
  ctaFree: string;
  ctaPro: string;
  ctaThinker: string;
  noteFree: string;
  notePro: string;
  noteThinker: string;
  orgStarter: string;
  orgPro: string;
  orgEnterprise: string;
  orgLabelStarter: string;
  orgLabelPro: string;
  orgLabelEnterprise: string;
  orgSeatsStarter: string;
  orgSeatsPro: string;
  orgSeatsEnterprise: string;
  orgFitStarter: string[];
  orgFitPro: string[];
  orgFitEnterprise: string[];
  orgFeaturesStarter: string[];
  orgFeaturesPro: string[];
  orgFeaturesEnterprise: string[];
  orgCtaStarter: string;
  orgCtaPro: string;
  orgCtaEnterprise: string;
  capCategories: CapBlock[];
  useCases: UseCase[];
  faqs: FaqItem[];
}

const translations: Record<Lang, Tx> = {
  en: {
    sectionPricing: "GENSIYO / Pricing",
    heroTitle: "Pricing",
    heroSub: "Access GENSIYO's cognitive infrastructure for individuals and organizations.",
    heroNote: "Start free. Upgrade when you need more capability.",
    sectionIndividual: "Individual Plans",
    sectionOrg: "For Organizations",
    orgTitle: "Decision Infrastructure",
    orgTitleLine2: "for Organizations",
    sectionCapabilities: "Capabilities",
    capTitle: "What GENSIYO Provides",
    sectionUseCases: "Use Cases",
    ucTitle: "Who Uses GENSIYO",
    sectionFaq: "FAQ",
    faqTitle: "Common Questions",
    sectionBegin: "Begin",
    ctaTitle: "Start Thinking",
    ctaLine2: "in Systems",
    ctaPrimary: "Start Free",
    ctaSecondary: "Explore Sandbox",
    ctaFootnote: "No credit card required · Cancel anytime",
    perMonth: "/ month",
    bestFor: "Best for",
    freeWord: "Free",
    customWord: "Custom",
    labelFree: "Start here",
    labelPro: "Most popular",
    labelThinker: "For serious minds",
    featuresFree: [
      "Mirror assessment",
      "3 Sandbox challenges / month",
      "Basic capability vector",
      "Basic cockpit signals",
      "Thinking & Methods access",
    ],
    featuresPro: [
      "Unlimited Sandbox challenges",
      "Full capability vector",
      "Cockpit trajectory",
      "Concept portfolio",
      "IRM tools",
    ],
    featuresThinker: [
      "Advanced Sandbox challenges",
      "IRM-09 option space tool",
      "Decision infrastructure tools",
      "Concept sharing",
      "Connect discussions",
    ],
    ctaFree: "Start Free",
    ctaPro: "Upgrade to Pro",
    ctaThinker: "Upgrade to Thinker",
    noteFree: "No credit card required",
    notePro: "Cancel anytime",
    noteThinker: "Full infrastructure access",
    orgStarter: "Starter",
    orgPro: "Professional",
    orgEnterprise: "Enterprise",
    orgLabelStarter: "For growing teams",
    orgLabelPro: "Most requested",
    orgLabelEnterprise: "Built for scale",
    orgSeatsStarter: "Up to 10 users",
    orgSeatsPro: "Up to 50 users",
    orgSeatsEnterprise: "Up to 100 users · €3/user after that",
    orgFitStarter: ["Small teams", "Startups", "Consulting teams"],
    orgFitPro: ["Strategy teams", "Innovation departments", "Mid-size organizations"],
    orgFitEnterprise: ["Large organizations", "Government", "Research institutions"],
    orgFeaturesStarter: ["Quick scan", "Org IRM", "Org Sandbox", "Workshop tools", "Team capability signals"],
    orgFeaturesPro: ["IRM-09 strategic space analysis", "Org Sandbox Workshop framework", "Team cockpit", "Decision tracking"],
    orgFeaturesEnterprise: ["Full decision infrastructure", "Org Cockpit", "Workshop + Org Sandbox full access", "Priority support", "Custom requirements — contact us to discuss"],
    orgCtaStarter: "Start for Teams",
    orgCtaPro: "Start Professional",
    orgCtaEnterprise: "Contact Us",
    capCategories: [
      { category: "Cognitive Diagnostics", icon: "◈", items: ["Mirror assessment", "Capability vector", "Thinking profile"] },
      { category: "Decision Infrastructure", icon: "◉", items: ["IRM risk analysis", "Sandbox simulations", "Concept design"] },
      { category: "Strategic Capability Growth", icon: "◎", items: ["Capability signals", "Thinking trajectory", "Concept portfolio"] },
    ],
    useCases: [
      { type: "Individual Thinkers", icon: "◈", cases: ["Develop strategic thinking", "Explore complex systems", "Build decision capability"] },
      { type: "Teams", icon: "◉", cases: ["Improve decision quality", "Run structured workshops", "Design strategic concepts"] },
      { type: "Organizations", icon: "◎", cases: ["Build decision infrastructure", "Analyze strategic risks", "Train systemic thinking"] },
    ],
    faqs: [
      { q: "Is there a free plan?", a: "Yes. The Free plan gives you access to the Mirror assessment, 3 Sandbox challenges per month, and basic cognitive signals. No credit card required." },
      { q: "Can I upgrade later?", a: "Absolutely. You can upgrade from Free to Pro or Thinker at any time. Your data and assessment history carry forward seamlessly." },
      { q: "Do organizations get team dashboards?", a: "Yes. All organization plans include team capability signals and a shared cockpit. Professional and Enterprise plans add full decision tracking and team trajectory views." },
      { q: "Can I cancel anytime?", a: "Yes. There are no long-term contracts. You can cancel or downgrade your plan at any time and retain access until the end of your billing period." },
      { q: "Do you offer discounts for students?", a: "We offer discounted access for students and academic researchers. Contact us with your institutional email to apply." },
    ],
  },

  de: {
    sectionPricing: "GENSIYO / Preise",
    heroTitle: "Preise",
    heroSub: "Zugang zur kognitiven Infrastruktur von GENSIYO – für Einzelpersonen und Organisationen.",
    heroNote: "Kostenlos starten. Upgraden, wenn Sie mehr Kapazität benötigen.",
    sectionIndividual: "Einzelpläne",
    sectionOrg: "Für Organisationen",
    orgTitle: "Entscheidungsinfrastruktur",
    orgTitleLine2: "für Organisationen",
    sectionCapabilities: "Funktionen",
    capTitle: "Was GENSIYO bietet",
    sectionUseCases: "Anwendungsfälle",
    ucTitle: "Wer GENSIYO nutzt",
    sectionFaq: "FAQ",
    faqTitle: "Häufige Fragen",
    sectionBegin: "Start",
    ctaTitle: "Systemisch denken",
    ctaLine2: "beginnen",
    ctaPrimary: "Kostenlos starten",
    ctaSecondary: "Sandbox erkunden",
    ctaFootnote: "Keine Kreditkarte · Jederzeit kündbar",
    perMonth: "/ Monat",
    bestFor: "Geeignet für",
    freeWord: "Gratis",
    customWord: "Individuell",
    labelFree: "Hier starten",
    labelPro: "Am beliebtesten",
    labelThinker: "Für ernsthafte Denker",
    featuresFree: [
      "Mirror-Assessment",
      "3 Sandbox-Herausforderungen / Monat",
      "Einfacher Kompetenzvektor",
      "Einfache Cockpit-Signale",
      "Zugang zu Denken & Methoden",
    ],
    featuresPro: [
      "Unbegrenzte Sandbox-Herausforderungen",
      "Vollständiger Kompetenzvektor",
      "Cockpit-Trajektorie",
      "Konzeptportfolio",
      "IRM-Werkzeuge",
    ],
    featuresThinker: [
      "Erweiterte Sandbox-Herausforderungen",
      "IRM-09 Optionsraumwerkzeug",
      "Entscheidungsinfrastruktur-Tools",
      "Konzept-Sharing",
      "Verbindungsdiskussionen",
    ],
    ctaFree: "Kostenlos starten",
    ctaPro: "Auf Pro upgraden",
    ctaThinker: "Auf Thinker upgraden",
    noteFree: "Keine Kreditkarte erforderlich",
    notePro: "Jederzeit kündbar",
    noteThinker: "Voller Infrastrukturzugang",
    orgStarter: "Starter",
    orgPro: "Professional",
    orgEnterprise: "Enterprise",
    orgLabelStarter: "Für wachsende Teams",
    orgLabelPro: "Am häufigsten gewählt",
    orgLabelEnterprise: "Für große Strukturen",
    orgSeatsStarter: "Bis zu 10 Nutzer",
    orgSeatsPro: "Bis zu 50 Nutzer",
    orgSeatsEnterprise: "Bis zu 100 Nutzer · €3/Nutzer danach",
    orgFitStarter: ["Kleine Teams", "Startups", "Beratungsteams"],
    orgFitPro: ["Strategieteams", "Innovationsabteilungen", "Mittelgroße Organisationen"],
    orgFitEnterprise: ["Große Organisationen", "Behörden", "Forschungseinrichtungen"],
    orgFeaturesStarter: ["Quick Scan", "Org IRM", "Org Sandbox", "Workshop-Tools", "Team-Kompetenzsignale"],
    orgFeaturesPro: ["IRM-09 Strategische Raumanalyse", "Org Sandbox Workshop-Framework", "Team-Cockpit", "Entscheidungstracking"],
    orgFeaturesEnterprise: ["Vollständige Entscheidungsinfrastruktur", "Org Cockpit", "Workshop + Org Sandbox vollständig", "Prioritätssupport", "Individuelle Anforderungen — kontaktieren Sie uns"],
    orgCtaStarter: "Für Teams starten",
    orgCtaPro: "Professional starten",
    orgCtaEnterprise: "Kontakt aufnehmen",
    capCategories: [
      { category: "Kognitive Diagnostik", icon: "◈", items: ["Mirror-Assessment", "Kompetenzvektor", "Denkprofil"] },
      { category: "Entscheidungsinfrastruktur", icon: "◉", items: ["IRM-Risikoanalyse", "Sandbox-Simulationen", "Konzeptdesign"] },
      { category: "Strategisches Kompetenzwachstum", icon: "◎", items: ["Kompetenzsignale", "Denktrajektorie", "Konzeptportfolio"] },
    ],
    useCases: [
      { type: "Einzelne Denker", icon: "◈", cases: ["Strategisches Denken entwickeln", "Komplexe Systeme erkunden", "Entscheidungskompetenz aufbauen"] },
      { type: "Teams", icon: "◉", cases: ["Entscheidungsqualität verbessern", "Strukturierte Workshops durchführen", "Strategische Konzepte gestalten"] },
      { type: "Organisationen", icon: "◎", cases: ["Entscheidungsinfrastruktur aufbauen", "Strategische Risiken analysieren", "Systemisches Denken trainieren"] },
    ],
    faqs: [
      { q: "Gibt es einen kostenlosen Plan?", a: "Ja. Der Free-Plan bietet Zugang zum Mirror-Assessment, 3 Sandbox-Herausforderungen pro Monat und grundlegenden kognitiven Signalen. Keine Kreditkarte erforderlich." },
      { q: "Kann ich später upgraden?", a: "Ja, jederzeit. Sie können von Free auf Pro oder Thinker upgraden. Ihre Daten und Assessment-Historie werden nahtlos übertragen." },
      { q: "Erhalten Organisationen Team-Dashboards?", a: "Ja. Alle Organisationspläne beinhalten Team-Kompetenzsignale und ein gemeinsames Cockpit. Professional und Enterprise ergänzen vollständiges Entscheidungstracking." },
      { q: "Kann ich jederzeit kündigen?", a: "Ja. Es gibt keine Langzeitverträge. Sie können Ihren Plan jederzeit kündigen oder herabstufen und behalten den Zugang bis zum Ende des Abrechnungszeitraums." },
      { q: "Gibt es Rabatte für Studierende?", a: "Wir bieten ermäßigten Zugang für Studierende und akademische Forscher. Kontaktieren Sie uns mit Ihrer institutionellen E-Mail-Adresse." },
    ],
  },

  zh: {
    sectionPricing: "GENSIYO / 定价",
    heroTitle: "定价",
    heroSub: "为个人和组织提供 GENSIYO 认知基础设施的访问权限。",
    heroNote: "免费开始。当您需要更多能力时再升级。",
    sectionIndividual: "个人方案",
    sectionOrg: "组织方案",
    orgTitle: "组织的决策基础设施",
    orgTitleLine2: "",
    sectionCapabilities: "功能",
    capTitle: "GENSIYO 提供什么",
    sectionUseCases: "使用场景",
    ucTitle: "谁在使用 GENSIYO",
    sectionFaq: "常见问题",
    faqTitle: "常见问题解答",
    sectionBegin: "开始",
    ctaTitle: "开始系统性思考",
    ctaLine2: "",
    ctaPrimary: "免费开始",
    ctaSecondary: "探索沙盒",
    ctaFootnote: "无需信用卡 · 随时可取消",
    perMonth: "/ 月",
    bestFor: "适合",
    freeWord: "免费",
    customWord: "定制",
    labelFree: "从这里开始",
    labelPro: "最受欢迎",
    labelThinker: "深度思考者",
    featuresFree: [
      "镜像评估",
      "每月 3 次沙盒挑战",
      "基础能力向量",
      "基础驾驶舱信号",
      "思维与方法访问",
    ],
    featuresPro: [
      "无限沙盒挑战",
      "完整能力向量",
      "驾驶舱轨迹",
      "概念组合",
      "IRM 工具",
    ],
    featuresThinker: [
      "高级沙盒挑战",
      "IRM-09 选项空间工具",
      "决策基础设施工具",
      "概念共享",
      "深度讨论连接",
    ],
    ctaFree: "免费开始",
    ctaPro: "升级到 Pro",
    ctaThinker: "升级到 Thinker",
    noteFree: "无需信用卡",
    notePro: "随时可取消",
    noteThinker: "完整基础设施访问",
    orgStarter: "入门版",
    orgPro: "专业版",
    orgEnterprise: "企业版",
    orgLabelStarter: "适合成长中的团队",
    orgLabelPro: "最多选择",
    orgLabelEnterprise: "为规模而构建",
    orgSeatsStarter: "最多 10 名用户",
    orgSeatsPro: "最多 50 名用户",
    orgSeatsEnterprise: "最多 100 名用户 · 超出后每人 €3/月",
    orgFitStarter: ["小型团队", "初创公司", "咨询团队"],
    orgFitPro: ["战略团队", "创新部门", "中型组织"],
    orgFitEnterprise: ["大型组织", "政府机构", "研究机构"],
    orgFeaturesStarter: ["快速扫描", "组织 IRM", "组织沙盒", "工作坊工具", "团队能力信号"],
    orgFeaturesPro: ["IRM-09 战略空间分析", "组织沙盒工作坊框架", "团队驾驶舱", "决策追踪"],
    orgFeaturesEnterprise: ["完整决策基础设施", "组织 Cockpit", "Workshop + Org Sandbox 完整访问", "优先支持", "定制需求——联系我们讨论"],
    orgCtaStarter: "团队开始使用",
    orgCtaPro: "开始专业版",
    orgCtaEnterprise: "联系我们",
    capCategories: [
      { category: "认知诊断", icon: "◈", items: ["镜像评估", "能力向量", "思维画像"] },
      { category: "决策基础设施", icon: "◉", items: ["IRM 风险分析", "沙盒模拟", "概念设计"] },
      { category: "战略能力成长", icon: "◎", items: ["能力信号", "思维轨迹", "概念组合"] },
    ],
    useCases: [
      { type: "个人思考者", icon: "◈", cases: ["发展战略思维", "探索复杂系统", "构建决策能力"] },
      { type: "团队", icon: "◉", cases: ["提升决策质量", "开展结构化工作坊", "设计战略概念"] },
      { type: "组织", icon: "◎", cases: ["构建决策基础设施", "分析战略风险", "训练系统性思维"] },
    ],
    faqs: [
      { q: "有免费方案吗？", a: "有。免费方案提供镜像评估、每月 3 次沙盒挑战以及基础认知信号的访问权限。无需信用卡。" },
      { q: "之后可以升级吗？", a: "当然可以。您可以随时从免费版升级到 Pro 或 Thinker。您的数据和评估历史将无缝迁移。" },
      { q: "组织是否获得团队仪表盘？", a: "是的。所有组织方案都包含团队能力信号和共享驾驶舱。专业版和企业版还提供完整的决策追踪和团队轨迹视图。" },
      { q: "可以随时取消吗？", a: "可以。没有长期合同。您可以随时取消或降级方案，并保留到计费周期结束时的访问权限。" },
      { q: "是否为学生提供折扣？", a: "我们为学生和学术研究人员提供优惠访问。请使用您的机构邮箱联系我们申请。" },
    ],
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function PricingPage() {
  // ✅ Uses your project's global language context from @/lib/lang/clientLang
  const { lang } = useLang();
  const { setLang } = useLang();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Fallback: if lang is not one of the three supported, default to "en"
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang)
    ? (lang as Lang)
    : "en";

  const tx = translations[safeLang];
  const isZh = safeLang === "zh";

  const serifFont = isZh
    ? "'Noto Serif SC', 'Source Han Serif CN', Georgia, serif"
    : "'Fraunces', Georgia, serif";
  const monoFont = "'DM Mono', 'Fira Code', 'Courier New', monospace";

  const individualPlans = [
    { name: "Free",    price: "0",  label: tx.labelFree,    variant: "free",    features: tx.featuresFree,    cta: tx.ctaFree,    ctaNote: tx.noteFree,    highlighted: false },
    { name: "Pro",     price: "12", label: tx.labelPro,     variant: "pro",     features: tx.featuresPro,     cta: tx.ctaPro,     ctaNote: tx.notePro,     highlighted: true  },
    { name: "Thinker", price: "25", label: tx.labelThinker, variant: "thinker", features: tx.featuresThinker, cta: tx.ctaThinker, ctaNote: tx.noteThinker, highlighted: false },
  ];

  const orgPlans = [
    { name: tx.orgStarter,    price: "99",     seats: tx.orgSeatsStarter,    label: tx.orgLabelStarter,    highlighted: false, fit: tx.orgFitStarter,    features: tx.orgFeaturesStarter,    cta: tx.orgCtaStarter    },
    { name: tx.orgPro,        price: "399",    seats: tx.orgSeatsPro,        label: tx.orgLabelPro,        highlighted: true,  fit: tx.orgFitPro,        features: tx.orgFeaturesPro,        cta: tx.orgCtaPro        },
    { name: tx.orgEnterprise, price: "899", seats: tx.orgSeatsEnterprise, label: tx.orgLabelEnterprise, highlighted: false, fit: tx.orgFitEnterprise, features: tx.orgFeaturesEnterprise, cta: tx.orgCtaEnterprise },
  ];

  return (
    <div style={{ fontFamily: monoFont, background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Fraunces:opsz,wght@9..144,300;9..144,400&family=Noto+Serif+SC:wght@300;400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .p-lang-btn {
          background: transparent;
          border: 1px solid #2a2a38;
          color: #5a5850;
          padding: 0.28rem 0.65rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          cursor: pointer;
          transition: border-color .2s, color .2s;
          text-transform: uppercase;
        }
        .p-lang-btn:hover   { border-color: #5a5850; color: #9a9890; }
        .p-lang-btn.p-active { border-color: #c8a96e; color: #c8a96e; }

        .p-badge-hi {
          display: inline-block;
          background: #c8a96e; color: #0a0806;
          font-size: 0.58rem; letter-spacing: 0.18em; text-transform: uppercase;
          padding: 0.18rem 0.6rem; font-family: 'DM Mono', monospace;
        }
        .p-badge {
          display: inline-block;
          border: 1px solid #2a2a38; color: #5a5850;
          font-size: 0.58rem; letter-spacing: 0.18em; text-transform: uppercase;
          padding: 0.18rem 0.6rem; font-family: 'DM Mono', monospace;
        }
        .p-badge-org-hi {
          display: inline-block;
          background: rgba(200,169,110,.12);
          border: 1px solid rgba(200,169,110,.3); color: #c8a96e;
          font-size: 0.58rem; letter-spacing: 0.18em; text-transform: uppercase;
          padding: 0.18rem 0.6rem; font-family: 'DM Mono', monospace;
        }

        .p-btn-gold {
          display: block; width: 100%;
          padding: 0.85rem 1.5rem;
          background: #c8a96e; color: #0a0806; border: none; cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500;
          transition: opacity .2s; text-align: center; text-decoration: none;
        }
        .p-btn-gold:hover { opacity: .82; }

        .p-btn-ghost {
          display: block; width: 100%;
          padding: 0.85rem 1.5rem;
          background: transparent; color: #9a9890; border: 1px solid #2a2a38; cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase;
          transition: border-color .2s, color .2s; text-align: center; text-decoration: none;
        }
        .p-btn-ghost:hover { border-color: #5a5850; color: #e8e6e0; }

        .p-btn-cta-ghost {
          display: inline-block;
          padding: 0.85rem 2.5rem;
          background: transparent; color: #c8a96e; border: 1px solid #c8a96e; cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase;
          transition: background .2s; text-decoration: none;
        }
        .p-btn-cta-ghost:hover { background: rgba(200,169,110,.08); }

        .p-faq-row { border-bottom: 1px solid #1a1a22; cursor: pointer; }
        .p-faq-row:first-child { border-top: 1px solid #1a1a22; }

        .p-grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; }
        @media(max-width:900px) { .p-grid-3 { grid-template-columns: 1fr; gap: 1rem; } }
        @media(max-width:600px) { .p-hero-title { font-size: 4.5rem !important; } }

        .p-noise {
          position: fixed; inset: 0; pointer-events: none; opacity: .022; z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }
        .p-divider {
          height: 1px;
          background: linear-gradient(90deg,transparent,#1e1e28,transparent);
          max-width: 800px; margin: 0 auto;
        }
        .p-section-label {
          font-family: 'DM Mono', monospace;
          font-size: 0.62rem; letter-spacing: 0.25em; text-transform: uppercase;
          color: #5a5850; margin-bottom: 1.5rem;
        }
      `}</style>

      <div className="p-noise" />

      {/* ── Language Switcher (syncs with global Header state) ── */}
      <div style={{
        position: "fixed", top: "1.5rem", right: "2rem", zIndex: 1000,
        display: "flex", gap: "0.35rem",
        background: "rgba(10,10,15,0.9)", backdropFilter: "blur(10px)",
        padding: "0.45rem 0.65rem", border: "1px solid #1a1a22",
      }}>
        {(["en", "de", "zh"] as Lang[]).map((l) => (
          <button
            key={l}
            className={`p-lang-btn${safeLang === l ? " p-active" : ""}`}
            onClick={() => { setLang(l); setOpenFaq(null); }}
          >
            {l === "zh" ? "中文" : l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* ── HERO ── */}
      <section style={{ padding: "10rem 2rem 7rem", maxWidth: 1200, margin: "0 auto" }}>
        <p className="p-section-label">{tx.sectionPricing}</p>
        <h1 className="p-hero-title" style={{
          fontFamily: serifFont,
          fontSize: "clamp(4.5rem, 12vw, 10rem)",
          fontWeight: 300,
          letterSpacing: isZh ? "0.02em" : "-0.03em",
          lineHeight: 0.9,
          color: "#f0ede6",
        }}>
          {tx.heroTitle}
        </h1>
        <div style={{ marginTop: "2.5rem", maxWidth: 520, borderLeft: "1px solid #2a2a38", paddingLeft: "1.5rem" }}>
          <p style={{ fontSize: "0.95rem", color: "#9a9890", lineHeight: 1.8, letterSpacing: isZh ? "0.05em" : "0.02em" }}>
            {tx.heroSub}
          </p>
          <p style={{ marginTop: "0.75rem", fontFamily: monoFont, fontSize: "0.75rem", color: "#5a5850", letterSpacing: isZh ? "0.04em" : "0.07em" }}>
            {tx.heroNote}
          </p>
        </div>
      </section>

      {/* ── INDIVIDUAL PLANS ── */}
      <section style={{ padding: "2rem 2rem 8rem", maxWidth: 1200, margin: "0 auto" }}>
        <p className="p-section-label">{tx.sectionIndividual}</p>
        <div className="p-grid-3" style={{ marginTop: "2rem" }}>
          {individualPlans.map((plan) => (
            <div key={plan.name} style={{
              border: plan.variant === "pro" ? "1px solid #c8a96e" : plan.variant === "thinker" ? "1px solid #2a2a38" : "1px solid #1e1e28",
              background: plan.variant === "pro" ? "linear-gradient(160deg,#13130e,#1a1508)" : plan.variant === "thinker" ? "#0d0d18" : "#0f0f16",
              padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "2rem", position: "relative",
            }}>
              {plan.variant === "pro" && (
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%,rgba(200,169,110,.08),transparent 70%)", pointerEvents: "none" }} />
              )}
              <div>
                {plan.highlighted
                  ? <span className="p-badge-hi">{plan.label}</span>
                  : <span className="p-badge">{plan.label}</span>}
                <h3 style={{ fontFamily: serifFont, fontSize: "2rem", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: plan.highlighted ? "#c8a96e" : "#e8e6e0", marginTop: "1.2rem" }}>
                  {plan.name}
                </h3>
                <div style={{ marginTop: "0.7rem", display: "flex", alignItems: "baseline", gap: "0.3rem" }}>
                  {plan.price !== "0" && <span style={{ fontSize: "0.75rem", color: "#5a5850" }}>€</span>}
                  <span style={{ fontFamily: serifFont, fontSize: "3rem", fontWeight: 300, lineHeight: 1, color: plan.highlighted ? "#c8a96e" : "#e8e6e0" }}>
                    {plan.price === "0" ? tx.freeWord : plan.price}
                  </span>
                  {plan.price !== "0" && (
                    <span style={{ fontFamily: monoFont, fontSize: "0.68rem", color: "#5a5850" }}>{tx.perMonth}</span>
                  )}
                </div>
              </div>

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.85rem", flex: 1 }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.78rem", color: "#9a9890", lineHeight: 1.6, letterSpacing: isZh ? "0.03em" : "0" }}>
                    <span style={{ color: "#c8a96e", flexShrink: 0, marginTop: "1px" }}><CheckIcon /></span>
                    {f}
                  </li>
                ))}
              </ul>

              <div>
                <a href="#" className={plan.highlighted ? "p-btn-gold" : "p-btn-ghost"}>{plan.cta}</a>
                <p style={{ marginTop: "0.7rem", fontFamily: monoFont, fontSize: "0.62rem", color: "#3a3a48", letterSpacing: "0.08em", textAlign: "center" }}>
                  {plan.ctaNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="p-divider" />

      {/* ── ORGANIZATION PLANS ── */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <p className="p-section-label">{tx.sectionOrg}</p>
        <h2 style={{ fontFamily: serifFont, fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: "#f0ede6", lineHeight: 1.15, maxWidth: 600, marginBottom: "3rem" }}>
          {tx.orgTitle}{tx.orgTitleLine2 && <><br />{tx.orgTitleLine2}</>}
        </h2>
        <div className="p-grid-3">
          {orgPlans.map((plan) => (
            <div key={plan.name} style={{
              border: plan.highlighted ? "1px solid rgba(200,169,110,.4)" : "1px solid #1e1e28",
              background: plan.highlighted ? "linear-gradient(160deg,#13130e,#1a1508)" : "#0f0f16",
              padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.75rem", position: "relative",
            }}>
              {plan.highlighted && (
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%,rgba(200,169,110,.06),transparent 70%)", pointerEvents: "none" }} />
              )}
              <div>
                {plan.highlighted
                  ? <span className="p-badge-org-hi">{plan.label}</span>
                  : <span className="p-badge">{plan.label}</span>}
                <h3 style={{ fontFamily: serifFont, fontSize: "1.75rem", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: plan.highlighted ? "#c8a96e" : "#e8e6e0", marginTop: "1rem" }}>
                  {plan.name}
                </h3>
                <div style={{ marginTop: "0.5rem", display: "flex", alignItems: "baseline", gap: "0.3rem" }}>
                  <span style={{ fontSize: "0.75rem", color: "#5a5850" }}>€</span>
                  <span style={{ fontFamily: serifFont, fontSize: "2.5rem", fontWeight: 300, lineHeight: 1, color: plan.highlighted ? "#c8a96e" : "#e8e6e0" }}>
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span style={{ fontFamily: monoFont, fontSize: "0.68rem", color: "#5a5850" }}>{tx.perMonth}</span>
                  )}
                </div>
                <p style={{ fontFamily: monoFont, fontSize: "0.64rem", color: "#5a5850", letterSpacing: "0.07em", marginTop: "0.4rem" }}>
                  {plan.seats}
                </p>
              </div>

              <div>
                <p style={{ fontFamily: monoFont, fontSize: "0.6rem", color: "#5a5850", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                  {tx.bestFor}
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  {plan.fit.map((f) => (
                    <li key={f} style={{ fontSize: "0.75rem", color: "#6a6860", letterSpacing: isZh ? "0.03em" : "0" }}>— {f}</li>
                  ))}
                </ul>
              </div>

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", flex: 1 }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.78rem", color: "#9a9890", lineHeight: 1.6, letterSpacing: isZh ? "0.03em" : "0" }}>
                    <span style={{ color: "#c8a96e", flexShrink: 0, marginTop: "1px" }}><CheckIcon /></span>
                    {f}
                  </li>
                ))}
              </ul>

              <a href="#" className={plan.highlighted ? "p-btn-gold" : "p-btn-ghost"}>{plan.cta}</a>
            </div>
          ))}
        </div>
      </section>

      <div className="p-divider" />

      {/* ── WHAT YOU GET ── */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <p className="p-section-label">{tx.sectionCapabilities}</p>
        <h2 style={{ fontFamily: serifFont, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: "#f0ede6", marginBottom: "4rem" }}>
          {tx.capTitle}
        </h2>
        <div className="p-grid-3" style={{ gap: 0 }}>
          {tx.capCategories.map((block, i) => (
            <div key={block.category} style={{
              padding: "2.5rem 2rem",
              borderLeft: i === 0 ? "1px solid #1e1e28" : "none",
              borderRight: i < 2 ? "1px solid #1e1e28" : "none",
              borderTop: "1px solid #1e1e28",
              borderBottom: "1px solid #1e1e28",
            }}>
              <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "1rem", color: "#c8a96e" }}>{block.icon}</span>
              <h3 style={{ fontFamily: serifFont, fontSize: "1.2rem", fontWeight: 300, color: "#e8e6e0", marginBottom: "1.5rem", letterSpacing: isZh ? "0" : "-0.01em" }}>
                {block.category}
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                {block.items.map((item) => (
                  <li key={item} style={{ fontSize: "0.78rem", color: "#6a6860", letterSpacing: isZh ? "0.03em" : "0.02em" }}>
                    <span style={{ color: "#3a3a48", marginRight: "0.5rem" }}>◦</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="p-divider" />

      {/* ── USE CASES ── */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <p className="p-section-label">{tx.sectionUseCases}</p>
        <h2 style={{ fontFamily: serifFont, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: "#f0ede6", marginBottom: "4rem" }}>
          {tx.ucTitle}
        </h2>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {tx.useCases.map((uc, i) => (
            <div key={uc.type} style={{
              display: "grid", gridTemplateColumns: "1fr 2fr", gap: "4rem",
              padding: "3rem 0",
              borderBottom: "1px solid #1a1a22",
              borderTop: i === 0 ? "1px solid #1a1a22" : "none",
              alignItems: "start",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ fontSize: "1rem", color: "#c8a96e" }}>{uc.icon}</span>
                <span style={{ fontFamily: serifFont, fontSize: "1.35rem", fontWeight: 300, color: "#e8e6e0", letterSpacing: isZh ? "0" : "-0.01em" }}>
                  {uc.type}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                {uc.cases.map((c) => (
                  <span key={c} style={{ fontSize: "0.75rem", color: "#7a7870", border: "1px solid #1e1e28", padding: "0.4rem 0.9rem", letterSpacing: isZh ? "0.04em" : "0.05em" }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="p-divider" />

      {/* ── FAQ ── */}
      <section style={{ padding: "8rem 2rem", maxWidth: 720, margin: "0 auto" }}>
        <p className="p-section-label">{tx.sectionFaq}</p>
        <h2 style={{ fontFamily: serifFont, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: "#f0ede6", marginBottom: "3rem" }}>
          {tx.faqTitle}
        </h2>
        <div>
          {tx.faqs.map((faq, i) => (
            <div key={i} className="p-faq-row" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0", gap: "1rem" }}>
                <span style={{ fontSize: "0.85rem", color: "#c8c6c0", letterSpacing: isZh ? "0.03em" : "0.02em" }}>{faq.q}</span>
                <span style={{ color: "#5a5850", flexShrink: 0 }}><ChevronIcon open={openFaq === i} /></span>
              </div>
              {openFaq === i && (
                <p style={{ fontSize: "0.78rem", color: "#6a6860", lineHeight: 1.85, paddingBottom: "1.5rem", paddingRight: "2rem", letterSpacing: isZh ? "0.03em" : "0.02em" }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="p-divider" />

      {/* ── CONSULTING PRICING ── */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <p className="p-section-label">
          {safeLang === "zh" ? "深度咨询" : safeLang === "de" ? "Tiefenberatung" : "Deep Consulting"}
        </p>
        <h2 style={{ fontFamily: serifFont, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: isZh ? "0" : "-0.02em", color: "#f0ede6", marginBottom: "1rem" }}>
          {safeLang === "zh" ? "人工参与的深度干预" : safeLang === "de" ? "Menschlich facilitierte Tiefenintervention" : "Human-facilitated deep intervention"}
        </h2>
        <p style={{ fontFamily: monoFont, fontSize: "0.78rem", color: "#6a6860", lineHeight: 1.8, marginBottom: "3.5rem", maxWidth: 580, letterSpacing: isZh ? "0.03em" : "0" }}>
          {safeLang === "zh"
            ? "当自助工具揭示了需要专业引导的深层结构问题——以战略可行为目标，不锁死未来选择权。"
            : safeLang === "de"
              ? "Wenn selbstgesteuerte Tools ein strukturelles Problem aufdecken, das professionelle Führung erfordert."
              : "When self-directed tools reveal a structural problem requiring professional guidance — with strategic viability as the goal, never locking future optionality."}
        </p>
        <div className="p-grid-3" style={{ gap: "1px" }}>
          {[
            {
              name: "Executive Session",
              duration: safeLang === "zh" ? "2 小时" : safeLang === "de" ? "2 Stunden" : "2 hours",
              price: "€3,000 – €8,000",
              size: safeLang === "zh" ? "5–10 人" : safeLang === "de" ? "5–10 Personen" : "5–10 people",
              desc: safeLang === "zh"
                ? "高管团队第一次看见彼此的认知结构差异。冲突去人格化——从权力争论变成参数分析。输出：共识冲击 + 一个结构行动。"
                : safeLang === "de"
                  ? "Führungsteam sieht zum ersten Mal kognitive Strukturunterschiede. Konflikt depersonalisiert."
                  : "Leadership team sees cognitive structure differences for the first time. Conflict depersonalized — from power argument to parameter analysis.",
              color: "#60a5fa",
            },
            {
              name: "Structural Diagnosis Lab",
              duration: safeLang === "zh" ? "半天" : safeLang === "de" ? "Halbtag" : "Half-day",
              price: "€8,000 – €20,000",
              size: safeLang === "zh" ? "跨团队 8–20 人" : safeLang === "de" ? "8–20 Personen" : "Cross-team 8–20 people",
              desc: safeLang === "zh"
                ? "深度系统映射 + 组织认知图谱 + 2–3个结构干预方案设计。适合跨部门协作优化和战略对齐。"
                : safeLang === "de"
                  ? "Tiefe Systemkartierung + Org-Kognitionskarte + 2–3 Strukturinterventionsdesigns."
                  : "Deep system mapping + org cognitive map + 2–3 structural intervention designs. For cross-team collaboration and strategic alignment.",
              color: "#a78bfa",
            },
            {
              name: "Organizational Rewiring Lab",
              duration: safeLang === "zh" ? "全天" : safeLang === "de" ? "Ganztag" : "Full day",
              price: "€20,000 – €50,000+",
              size: safeLang === "zh" ? "领导层 + 跨部门" : safeLang === "de" ? "Führung + Abteilungen" : "Leadership + cross-department",
              desc: safeLang === "zh"
                ? "改变组织的决策操作系统。完整 OrgIRM + 决策机制重构 + 动态战略设计 + 3个月后续校准。"
                : safeLang === "de"
                  ? "Veränderung des organisationalen Entscheidungsbetriebssystems. Vollständiges OrgIRM + 3-Monats-Nachverfolgung."
                  : "Change the organizational decision OS. Full OrgIRM + decision mechanism redesign + dynamic strategy design + 3-month follow-up calibration.",
              color: "#c8a96e",
            },
          ].map((tier, i) => (
            <div key={i} style={{
              padding: "2.5rem 2rem",
              border: `1px solid ${tier.color}22`,
              background: `${tier.color}05`,
              borderTop: `3px solid ${tier.color}`,
              display: "flex", flexDirection: "column", gap: "1.25rem",
            }}>
              <div>
                <span style={{ fontFamily: monoFont, fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase" as const, color: tier.color, background: `${tier.color}14`, border: `1px solid ${tier.color}33`, padding: "0.18rem 0.6rem", display: "inline-block", marginBottom: "1rem" }}>
                  {tier.duration} · {tier.size}
                </span>
                <h3 style={{ fontFamily: serifFont, fontSize: "1.4rem", fontWeight: 300, color: "#e8e6e0", marginBottom: "0.5rem", letterSpacing: isZh ? "0" : "-0.01em" }}>
                  {tier.name}
                </h3>
                <div style={{ fontFamily: serifFont, fontSize: "1.6rem", fontWeight: 200, color: tier.color }}>
                  {tier.price}
                </div>
              </div>
              <p style={{ fontFamily: monoFont, fontSize: "0.75rem", color: "#6a6860", lineHeight: 1.8, letterSpacing: isZh ? "0.03em" : "0", flex: 1 }}>
                {tier.desc}
              </p>
              <a href="/contact" style={{ display: "block", textAlign: "center" as const, padding: "0.75rem 1.5rem", border: `1px solid ${tier.color}44`, color: tier.color, fontFamily: monoFont, fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase" as const, textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = `${tier.color}10`)}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                {safeLang === "zh" ? "联系讨论 →" : safeLang === "de" ? "Kontakt aufnehmen →" : "Contact us →"}
              </a>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: monoFont, fontSize: "0.65rem", color: "#3a3a48", marginTop: "1.5rem", textAlign: "center" as const, letterSpacing: "0.08em" }}>
          {safeLang === "zh" ? "价格因规模和复杂度而异 · 联系我们讨论您的具体情况" : safeLang === "de" ? "Preise variieren je nach Umfang · Kontaktieren Sie uns" : "Pricing varies by scope and complexity · Contact us to discuss your situation"}
        </p>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "8rem 2rem 10rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "600px", height: "300px", background: "radial-gradient(ellipse,rgba(200,169,110,.06),transparent 70%)", pointerEvents: "none" }} />
        <p className="p-section-label" style={{ textAlign: "center" }}>{tx.sectionBegin}</p>
        <h2 style={{ fontFamily: serifFont, fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 300, letterSpacing: isZh ? "0.02em" : "-0.03em", lineHeight: 1, color: "#f0ede6", marginBottom: "3rem" }}>
          {tx.ctaTitle}{tx.ctaLine2 && <><br />{tx.ctaLine2}</>}
        </h2>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#" className="p-btn-gold" style={{ width: "auto", display: "inline-block" }}>{tx.ctaPrimary}</a>
          <a href="#" className="p-btn-cta-ghost">{tx.ctaSecondary}</a>
        </div>
        <p style={{ marginTop: "2rem", fontFamily: monoFont, fontSize: "0.62rem", color: "#3a3a48", letterSpacing: "0.1em" }}>
          {tx.ctaFootnote}
        </p>
      </section>
    </div>
  );
}

