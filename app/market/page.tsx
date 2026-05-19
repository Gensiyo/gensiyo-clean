import { cookies } from "next/headers";
import Link from "next/link";

type Lang = "zh" | "en" | "de";

async function getLang(): Promise<Lang> {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v as Lang;
  } catch {}
  return "zh";
}

export default async function MarketPage() {
  const lang = await getLang();

  const T = {
    zh: {
      badge: "即将上线",
      title: "认知资本市场",
      subtitle: "让真实的认知能力，第一次可以被准确识别。",
      desc: "在一个每个人都能生成内容的时代，真正稀缺的是判断能力——结构性思考、决策质量、在复杂性中保持清醒的能力。Market 是让这种能力第一次可见的地方。",
      what_label: "Market 做什么",
      cards: [
        { icon: "◈", title: "认知能力展示", desc: "你的 Sandbox 训练记录、IRM 评估结果、决策轨迹、在认知协同实验室的演练——不是简历，而是真实的认知能力证明。" },
        { icon: "◉", title: "结构性匹配", desc: "组织寻找的不是技能列表，而是特定的认知结构——谁在压力下仍能保持判断清晰，谁能在复杂系统中协调不同观点。" },
        { icon: "◎", title: "认知资本积累", desc: "每次 Mirror 评估、每次 Sandbox 训练、每次 Workshop 参与，都在积累可被识别的认知资本。" },
      ],
      timeline_label: "上线时间",
      timeline: "Market 将在 GENSIYO 核心平台建立足够的认知数据基础后开放。预计在 Iteration 2 期间推出。",
      notify_label: "提前了解",
      notify_desc: "如果你希望在 Market 上线时第一时间收到通知，或者对认知资本市场有想法，发邮件给我们。",
      email_cta: "hello@gensiyo.com",
      back: "← 返回首页",
      explore: "探索平台 →",
    },
    en: {
      badge: "Coming Soon",
      title: "Cognitive Capital Market",
      subtitle: "Where genuine cognitive capability becomes visible for the first time.",
      desc: "In an age when everyone can generate content, what is truly scarce is judgment — structural thinking, decision quality, the ability to stay clear in complexity. Market is where this capability becomes visible for the first time.",
      what_label: "What Market Does",
      cards: [
        { icon: "◈", title: "Capability Visibility", desc: "Your Sandbox training records, IRM assessments, decision trajectories, and participation in the cognitive collaboration lab — not a résumé, but real proof of cognitive capability." },
        { icon: "◉", title: "Structural Matching", desc: "Organizations are not looking for skill lists, but specific cognitive structures — who stays clear under pressure, who can coordinate divergent perspectives in complex systems." },
        { icon: "◎", title: "Cognitive Capital Accumulation", desc: "Every Mirror assessment, every Sandbox session, every Workshop participation accumulates cognitive capital that can be recognized and matched." },
      ],
      timeline_label: "Timeline",
      timeline: "Market will open once the GENSIYO core platform has built sufficient cognitive data foundations. Expected during Iteration 2.",
      notify_label: "Stay Informed",
      notify_desc: "If you want to be notified when Market launches, or have thoughts on cognitive capital markets, reach out.",
      email_cta: "hello@gensiyo.com",
      back: "← Back to home",
      explore: "Explore the platform →",
    },
    de: {
      badge: "Demnächst",
      title: "Kognitiver Kapitalmarkt",
      subtitle: "Wo echte kognitive Fähigkeit zum ersten Mal sichtbar wird.",
      desc: "In einer Zeit, in der jeder Inhalte generieren kann, ist echtes Urteilsvermögen wirklich knapp — strukturelles Denken, Entscheidungsqualität, die Fähigkeit, in Komplexität klar zu bleiben.",
      what_label: "Was Market tut",
      cards: [
        { icon: "◈", title: "Fähigkeitssichtbarkeit", desc: "Ihre Sandbox-Trainingsaufzeichnungen, IRM-Bewertungen, Entscheidungstrajektorien und Teilnahme im kognitiven Kollaborationslabor — kein Lebenslauf, sondern echter Beweis." },
        { icon: "◉", title: "Strukturelles Matching", desc: "Organisationen suchen keine Skill-Listen, sondern spezifische kognitive Strukturen — wer unter Druck klar bleibt, wer in komplexen Systemen koordinieren kann." },
        { icon: "◎", title: "Kognitive Kapitalakkumulation", desc: "Jede Mirror-Bewertung, jedes Sandbox-Training, jede Workshop-Teilnahme akkumuliert kognitives Kapital." },
      ],
      timeline_label: "Zeitplan",
      timeline: "Market öffnet, sobald die GENSIYO-Kernplattform ausreichende kognitive Datengrundlagen aufgebaut hat. Voraussichtlich in Iteration 2.",
      notify_label: "Informiert bleiben",
      notify_desc: "Wenn Sie benachrichtigt werden möchten, wenn Market startet, schreiben Sie uns.",
      email_cta: "hello@gensiyo.com",
      back: "← Zurück zur Startseite",
      explore: "Plattform erkunden →",
    },
  };

  const t = T[lang];
  const gold = "#c8a96e";
  const mono = "'DM Mono', monospace";
  const serif = "'Fraunces', serif";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=Syne:wght@700;800&family=DM+Mono:wght@300;400&display=swap');
      `}</style>
      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: mono }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
            {t.back}
          </Link>

          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 14px", background: "rgba(200,169,110,.1)", border: "1px solid rgba(200,169,110,.3)", borderRadius: 20, marginBottom: "1.5rem" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: gold, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: ".6rem", letterSpacing: ".2em", color: gold, textTransform: "uppercase" as const }}>{t.badge}</span>
          </div>

          {/* Hero */}
          <h1 style={{ fontFamily: serif, fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 200, color: "#f0ede6", lineHeight: 1, letterSpacing: "-.02em", marginBottom: "1rem" }}>
            {t.title}
          </h1>
          <p style={{ fontFamily: serif, fontSize: "1.1rem", fontWeight: 300, color: gold, marginBottom: "1.5rem", lineHeight: 1.4 }}>
            {t.subtitle}
          </p>
          <p style={{ fontSize: ".85rem", color: "#9ca3af", lineHeight: 1.85, maxWidth: 580, marginBottom: "3.5rem" }}>
            {t.desc}
          </p>

          {/* What Market does */}
          <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: "#4b5563", textTransform: "uppercase" as const, marginBottom: "1.5rem" }}>
            {t.what_label}
          </p>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: 2, marginBottom: "4rem" }}>
            {t.cards.map((card, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 16, padding: "20px 0", borderBottom: "1px solid #1a1a22", alignItems: "start" }}>
                <span style={{ fontSize: "1.2rem", color: gold, marginTop: 2 }}>{card.icon}</span>
                <div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: "#e8e6e0", marginBottom: 6, letterSpacing: ".04em" }}>{card.title}</h3>
                  <p style={{ fontSize: ".78rem", color: "#6b7280", lineHeight: 1.75 }}>{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div style={{ background: "#111118", border: "1px solid #1a1a22", borderRadius: 12, padding: "24px 28px", marginBottom: "2rem" }}>
            <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: gold, textTransform: "uppercase" as const, marginBottom: "1rem" }}>
              {t.timeline_label}
            </p>
            <p style={{ fontSize: ".82rem", color: "#9ca3af", lineHeight: 1.8 }}>{t.timeline}</p>
          </div>

          {/* Notify */}
          <div style={{ padding: "24px 28px", borderLeft: "3px solid rgba(200,169,110,.3)", marginBottom: "3rem" }}>
            <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: "#4b5563", textTransform: "uppercase" as const, marginBottom: ".75rem" }}>
              {t.notify_label}
            </p>
            <p style={{ fontSize: ".82rem", color: "#6b7280", lineHeight: 1.8, marginBottom: "1rem" }}>{t.notify_desc}</p>
            <a href={`mailto:${t.email_cta}`} style={{ fontFamily: mono, fontSize: ".75rem", color: gold, textDecoration: "none", borderBottom: "1px solid rgba(200,169,110,.3)" }}>
              {t.email_cta}
            </a>
          </div>

          {/* Explore CTA */}
          <Link href="/mirror" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: mono, fontSize: ".7rem", letterSpacing: ".1em", color: "#e8e6e0", textDecoration: "none", border: "1px solid #2a2a38", padding: "10px 20px", borderRadius: 8, transition: "border-color .2s" }}>
            {t.explore}
          </Link>

        </div>
      </div>
    </>
  );
}
