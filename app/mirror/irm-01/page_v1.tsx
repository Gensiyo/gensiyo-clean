"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const content: Record<Lang, {
  label: string;
  title: string;
  subtitle: string;
  what: string;
  whatDesc: string;
  whyTitle: string;
  whyItems: string[];
  processTitle: string;
  groups: { num: string; title: string; desc: string }[];
  outputTitle: string;
  outputItems: string[];
  cta: string;
  back: string;
}> = {
  en: {
    label: "IRM — 01",
    title: "Cognitive Drive",
    subtitle: "What is truly driving your decisions?",
    what: "Not logic. Not data. Something deeper.",
    whatDesc: "Behind every decision, there is a dominant force shaping what you protect, what you fear, and what you pursue. Most people never see it. GENSIYO makes it visible for the first time.",
    whyTitle: "Why this matters",
    whyItems: [
      "The same decision looks completely different depending on what drives it",
      "Under pressure, hidden drivers take over — often without you noticing",
      "Knowing your driver is the first condition for structural clarity",
    ],
    processTitle: "Four question groups",
    groups: [
      { num: "01", title: "Activation Scene", desc: "Recall a real decision where you held your position against opposition" },
      { num: "02", title: "Driver Detection", desc: "Identify what you were truly protecting in that moment" },
      { num: "03", title: "Pressure Test", desc: "Discover how your driver shifts under stress" },
      { num: "04", title: "Awareness Calibration", desc: "Compare your self-perception with what the questions reveal" },
    ],
    outputTitle: "What you receive",
    outputItems: [
      "Your primary cognitive driver type",
      "Driver stability index under pressure",
      "Self-awareness accuracy score",
      "Directed path into Sandbox and IRM-02",
    ],
    cta: "Begin IRM-01",
    back: "← Back to Mirror",
  },
  de: {
    label: "IRM — 01",
    title: "Kognitiver Antrieb",
    subtitle: "Was treibt Ihre Entscheidungen wirklich an?",
    what: "Nicht Logik. Nicht Daten. Etwas Tieferes.",
    whatDesc: "Hinter jeder Entscheidung steht eine dominante Kraft, die bestimmt, was Sie schützen, was Sie fürchten und was Sie anstreben. Die meisten Menschen sehen sie nie. GENSIYO macht sie zum ersten Mal sichtbar.",
    whyTitle: "Warum das wichtig ist",
    whyItems: [
      "Dieselbe Entscheidung sieht völlig anders aus, je nachdem, was sie antreibt",
      "Unter Druck übernehmen verborgene Treiber — oft ohne dass Sie es merken",
      "Ihren Treiber zu kennen ist die erste Voraussetzung für strukturelle Klarheit",
    ],
    processTitle: "Vier Fragegruppen",
    groups: [
      { num: "01", title: "Aktivierungsszene", desc: "Erinnern Sie sich an eine echte Entscheidung, bei der Sie trotz Widerstand Ihre Position gehalten haben" },
      { num: "02", title: "Treiberermittlung", desc: "Identifizieren Sie, was Sie in diesem Moment wirklich schützten" },
      { num: "03", title: "Drucktest", desc: "Entdecken Sie, wie sich Ihr Treiber unter Stress verändert" },
      { num: "04", title: "Bewusstseinskalibrierung", desc: "Vergleichen Sie Ihre Selbstwahrnehmung mit dem, was die Fragen zeigen" },
    ],
    outputTitle: "Was Sie erhalten",
    outputItems: [
      "Ihr primärer kognitiver Treibertyp",
      "Treiberstabilitätsindex unter Druck",
      "Selbstwahrnehmungs-Genauigkeitsscore",
      "Gerichteter Pfad in Sandbox und IRM-02",
    ],
    cta: "IRM-01 beginnen",
    back: "← Zurück zu Mirror",
  },
  zh: {
    label: "IRM — 01",
    title: "认知驱动力",
    subtitle: "真正驱动你决策的是什么？",
    what: "不是逻辑，不是数据，而是更深层的东西。",
    whatDesc: "每个决策背后，都有一个主导力量在塑造你保护什么、恐惧什么、追求什么。大多数人从未看见它。GENSIYO 让它第一次变得可见。",
    whyTitle: "为什么重要",
    whyItems: [
      "同样的决策，背后的驱动力不同，结构完全不同",
      "在压力下，隐性驱动力会接管——往往你自己都没意识到",
      "知道自己的驱动力，是结构性清醒的第一个条件",
    ],
    processTitle: "四个问题组",
    groups: [
      { num: "01", title: "触发场景", desc: "回想一个你曾经在反对声中坚持某个决定的真实经历" },
      { num: "02", title: "驱动力探测", desc: "识别你在那个时刻真正在保护什么" },
      { num: "03", title: "压力测试", desc: "发现你的驱动力在压力下如何变化" },
      { num: "04", title: "意识校准", desc: "对比你的自我认知与问题揭示的真实状态" },
    ],
    outputTitle: "你将获得",
    outputItems: [
      "你的主要认知驱动力类型",
      "压力下的驱动力稳定性指数",
      "自我认知准确度评分",
      "指向 Sandbox 和 IRM-02 的成长路径",
    ],
    cta: "开始 IRM-01",
    back: "← 返回 Mirror",
  },
};

export default function IRM01IntroPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang) ? (lang as Lang) : "en";
  const t = content[safeLang];
  const isZh = safeLang === "zh";

  const serif = isZh ? "'Noto Serif SC', Georgia, serif" : "'Fraunces', Georgia, serif";
  const mono = "'DM Mono', monospace";

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .irm-f1 { animation: fadeUp .7s ease both; }
        .irm-f2 { animation: fadeUp .7s .1s ease both; }
        .irm-f3 { animation: fadeUp .7s .2s ease both; }
        .irm-f4 { animation: fadeUp .7s .3s ease both; }

        .irm-group-card {
          display: grid;
          grid-template-columns: 48px 1fr;
          gap: 1.25rem;
          padding: 1.5rem;
          border: 1px solid #1a1a22;
          background: #0d0d14;
          transition: border-color .25s, background .25s;
          align-items: start;
        }
        .irm-group-card:hover {
          border-color: rgba(200,169,110,.3);
          background: linear-gradient(135deg, #100e06, #0d0d14);
        }

        .irm-output-item {
          display: flex;
          align-items: center;
          gap: .75rem;
          padding: .75rem 0;
          border-bottom: 1px solid #131318;
          font-size: .82rem;
        }
        .irm-output-item:last-child { border-bottom: none; }

        .irm-why-item {
          display: flex;
          align-items: flex-start;
          gap: .75rem;
          padding: .6rem 0;
          font-size: .82rem;
          color: #7a7870;
          line-height: 1.6;
        }

        .irm-cta {
          display: inline-flex;
          align-items: center;
          gap: .6rem;
          padding: 1rem 2.5rem;
          background: #c8a96e;
          color: #0a0806;
          font-family: 'DM Mono', monospace;
          font-size: .72rem;
          letter-spacing: .12em;
          text-transform: uppercase;
          font-weight: 500;
          text-decoration: none;
          transition: opacity .2s, transform .15s;
        }
        .irm-cta:hover { opacity: .85; transform: translateY(-1px); }

        .irm-back {
          font-family: 'DM Mono', monospace;
          font-size: .65rem;
          letter-spacing: .12em;
          color: #3a3a48;
          text-decoration: none;
          transition: color .2s;
        }
        .irm-back:hover { color: #c8a96e; }

        .irm-noise {
          position: fixed; inset: 0; pointer-events: none; opacity: .018; z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }
      `}</style>

      <div className="irm-noise" />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "8rem 2rem 6rem" }}>

        {/* Back */}
        <div className="irm-f1" style={{ marginBottom: "3rem" }}>
          <Link href="/mirror" className="irm-back">{t.back}</Link>
        </div>

        {/* Header */}
        <div className="irm-f2" style={{ marginBottom: "4rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".28em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1rem" }}>
            {t.label}
          </p>
          <h1 style={{
            fontFamily: serif,
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 200,
            letterSpacing: isZh ? ".02em" : "-.03em",
            lineHeight: 1.0,
            color: "#f0ede6",
            marginBottom: "1.25rem",
          }}>
            {t.title}
          </h1>
          <p style={{ fontFamily: serif, fontSize: "clamp(1rem, 2vw, 1.3rem)", fontWeight: 300, color: "#6a6860", letterSpacing: isZh ? ".03em" : "-.01em", lineHeight: 1.5 }}>
            {t.subtitle}
          </p>
        </div>

        {/* What */}
        <div className="irm-f3" style={{ marginBottom: "4rem", borderLeft: "2px solid #c8a96e", paddingLeft: "1.75rem" }}>
          <p style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: "#c8a96e", letterSpacing: isZh ? ".04em" : "-.01em", marginBottom: ".75rem", lineHeight: 1.5 }}>
            {t.what}
          </p>
          <p style={{
            fontFamily: isZh ? serif : "'DM Mono', monospace",
            fontSize: ".85rem",
            color: "#7a7870",
            lineHeight: 1.85,
            letterSpacing: isZh ? ".04em" : ".02em",
          }}>
            {t.whatDesc}
          </p>
        </div>

        <div className="irm-f4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>

          {/* Left column */}
          <div>
            {/* Why */}
            <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".22em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              {t.whyTitle}
            </p>
            <div style={{ marginBottom: "3rem" }}>
              {t.whyItems.map((item, i) => (
                <div key={i} className="irm-why-item">
                  <span style={{ color: "#c8a96e", fontFamily: mono, fontSize: ".55rem", flexShrink: 0, marginTop: ".2rem" }}>→</span>
                  {item}
                </div>
              ))}
            </div>

            {/* Output */}
            <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".22em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              {t.outputTitle}
            </p>
            <div style={{ border: "1px solid #1a1a22", padding: "1.5rem", background: "#0d0d14" }}>
              {t.outputItems.map((item, i) => (
                <div key={i} className="irm-output-item" style={{ fontFamily: isZh ? serif : mono, color: "#9a9890", letterSpacing: isZh ? ".03em" : ".01em" }}>
                  <span style={{ fontFamily: mono, fontSize: ".55rem", color: "#c8a96e", flexShrink: 0 }}>0{i + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right column — Groups */}
          <div>
            <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".22em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              {t.processTitle}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {t.groups.map((g, i) => (
                <div key={i} className="irm-group-card">
                  <div style={{ fontFamily: mono, fontSize: ".6rem", color: "#c8a96e", letterSpacing: ".1em", paddingTop: ".2rem" }}>
                    {g.num}
                  </div>
                  <div>
                    <p style={{ fontFamily: serif, fontSize: "1rem", fontWeight: 300, color: "#e8e6e0", letterSpacing: isZh ? ".02em" : "-.01em", marginBottom: ".4rem" }}>
                      {g.title}
                    </p>
                    <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".72rem", color: "#5a5850", lineHeight: 1.6, letterSpacing: isZh ? ".03em" : ".01em" }}>
                      {g.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* CTA */}
        <div style={{ marginTop: "4rem", paddingTop: "3rem", borderTop: "1px solid #1a1a22", display: "flex", alignItems: "center", gap: "2rem" }}>
          <Link href="/mirror/irm-01/check" className="irm-cta">
            {t.cta}
            <span style={{ fontSize: "1rem" }}>→</span>
          </Link>
          <p style={{ fontFamily: mono, fontSize: ".62rem", color: "#2a2a38", letterSpacing: ".12em" }}>
            {isZh ? "约 8 分钟 · 13 个问题" : safeLang === "de" ? "ca. 8 Min · 13 Fragen" : "~8 min · 13 questions"}
          </p>
        </div>

      </div>
    </div>
  );
}


