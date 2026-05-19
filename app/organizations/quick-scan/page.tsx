// app/organizations/quick-scan/page.tsx
import Link from "next/link";
import { cookies } from "next/headers";

type Lang = "zh" | "en" | "de";

async function getLang(): Promise<Lang> {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v as Lang;
  } catch {}
  return "zh";
}

const T = {
  zh: {
    badge: "组织认知评估",
    title: "快速扫描",
    subtitle: "这不是绩效评估。这是组织认知健康体检。",
    desc: "选择最准确描述您组织的选项——不是理想状态，不是愿景。",
    time: "约10分钟 · 9个问题",
    dims: [
      { code: "CSI", name: "内核稳定指数", desc: "压力下是否失稳——坏消息是否能快速上达，质疑文化是否存在" },
      { code: "II",  name: "洞察指数",     desc: "是否能看见结构而非只看事件——数据解读能力与复盘深度" },
      { code: "DFL", name: "决策自由度",   desc: "战略选择空间是否收窄——是否还有备选路径与退出机制" },
    ],
    warning: "诚实作答比理想作答更有价值。这份数据只对您可见。",
    cta: "开始扫描 →",
    back: "← 返回组织服务",
  },
  en: {
    badge: "Organizational Cognitive Assessment",
    title: "Quick Scan",
    subtitle: "This is not a performance review. This is an organizational cognitive health check.",
    desc: "Choose the option that most accurately describes your organization — not the ideal state, not the vision.",
    time: "~10 minutes · 9 questions",
    dims: [
      { code: "CSI", name: "Core Stability Index", desc: "Whether the organization destabilizes under pressure — bad news flow, questioning culture, failure review" },
      { code: "II",  name: "Insight Index",        desc: "Whether you can see structure, not just events — data interpretation and depth of retrospectives" },
      { code: "DFL", name: "Decision Freedom Level", desc: "Whether strategic options are narrowing — backup paths and exit mechanisms" },
    ],
    warning: "Honest answers are more valuable than ideal answers. This data is only visible to you.",
    cta: "Start Scan →",
    back: "← Back to Organizations",
  },
  de: {
    badge: "Organisationale Kognitionsbewertung",
    title: "Quick Scan",
    subtitle: "Dies ist keine Leistungsbewertung. Dies ist ein kognitiver Gesundheitscheck.",
    desc: "Wählen Sie die Option, die Ihre Organisation am genauesten beschreibt — nicht den Idealzustand.",
    time: "~10 Minuten · 9 Fragen",
    dims: [
      { code: "CSI", name: "Kernstabilitätsindex", desc: "Ob die Organisation unter Druck destabilisiert — Informationsfluss, Hinterfragungskultur" },
      { code: "II",  name: "Einblicksindex",       desc: "Ob Sie Struktur sehen können, nicht nur Ereignisse — Dateninterpretation" },
      { code: "DFL", name: "Entscheidungsfreiheit", desc: "Ob strategische Optionen enger werden — Backup-Pfade und Ausstiegsmechanismen" },
    ],
    warning: "Ehrliche Antworten sind wertvoller als ideale Antworten. Diese Daten sind nur für Sie sichtbar.",
    cta: "Scan starten →",
    back: "← Zurück zu Organisationen",
  },
};

export default async function QuickScanIntroPage() {
  const lang = await getLang();
  const t = T[lang];
  const gold = "#c8a96e";
  const mono = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');
        .qs-dim-card { transition: border-color .2s, background .2s; }
        .qs-dim-card:hover { border-color: rgba(200,169,110,.3) !important; background: rgba(200,169,110,.04) !important; }
        .qs-cta { transition: opacity .2s, transform .15s; }
        .qs-cta:hover { opacity: .85; transform: translateY(-1px); }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "6rem 2rem 4rem" }}>

          {/* Back link */}
          <Link href="/organizations" style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "3rem" }}>
            {t.back}
          </Link>

          {/* Badge */}
          <p style={{ fontFamily: mono, fontSize: ".55rem", letterSpacing: ".25em", color: gold, textTransform: "uppercase", marginBottom: "1rem" }}>
            {t.badge}
          </p>

          {/* Title */}
          <h1 style={{ fontFamily: serif, fontSize: "3.5rem", fontWeight: 200, color: "#f0ede6", letterSpacing: "-.01em", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            {t.title}
          </h1>

          <p style={{ fontSize: ".95rem", color: "#b0aca4", lineHeight: 1.8, marginBottom: ".75rem" }}>
            {t.subtitle}
          </p>
          <p style={{ fontSize: ".85rem", color: "#6b6860", lineHeight: 1.7, marginBottom: "2.5rem" }}>
            {t.desc}
          </p>

          {/* Time */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", padding: ".5rem 1rem", border: "1px solid #1a1a22", marginBottom: "3rem" }}>
            <span style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#5a5850" }}>⏱</span>
            <span style={{ fontSize: ".65rem", letterSpacing: ".12em", color: "#5a5850" }}>{t.time}</span>
          </div>

          {/* Three dimensions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "3rem" }}>
            {t.dims.map((dim, i) => (
              <div key={dim.code} className="qs-dim-card" style={{ padding: "1.25rem 1.5rem", border: "1px solid #1a1a22", background: "#0d0d14" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: ".5rem" }}>
                  <span style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".2em", color: gold }}>{dim.code}</span>
                  <span style={{ fontFamily: serif, fontSize: "1.1rem", fontWeight: 300, color: "#e8e6e0" }}>{dim.name}</span>
                </div>
                <p style={{ fontSize: ".75rem", color: "#6b6860", lineHeight: 1.7, letterSpacing: ".02em" }}>{dim.desc}</p>
              </div>
            ))}
          </div>

          {/* Warning */}
          <div style={{ padding: "1rem 1.25rem", borderLeft: "2px solid #2a2a38", marginBottom: "3rem" }}>
            <p style={{ fontSize: ".72rem", color: "#5a5850", lineHeight: 1.7, letterSpacing: ".02em" }}>{t.warning}</p>
          </div>

          {/* CTA */}
          <Link href="/organizations/quick-scan/check" className="qs-cta" style={{ display: "inline-flex", alignItems: "center", gap: ".75rem", padding: ".9rem 2.5rem", background: gold, color: "#0a0806", fontFamily: mono, fontSize: ".7rem", letterSpacing: ".15em", textTransform: "uppercase", textDecoration: "none", fontWeight: 500 }}>
            {t.cta}
          </Link>

        </div>
      </div>
    </>
  );
}


