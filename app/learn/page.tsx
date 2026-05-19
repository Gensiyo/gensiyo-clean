// app/learn/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

type Lang = "zh" | "en" | "de";

const THINKING_TOPICS = {
  zh: [
    { id:"L-01", href:"/thinking/counterfactual-thinking", title:"反事实思考", desc:"如果当时做了不同的选择，会发生什么？理解真实因果结构的核心工具。", tag:"决策架构", color:"#f87171" },
    { id:"L-02", href:"/thinking/systems-thinking", title:"系统思维", desc:"看见部分如何构成整体。识别反馈循环、时间延迟与杠杆点。", tag:"决策架构", color:"#34d399" },
    { id:"L-03", href:"/thinking/inversion", title:"逆向推导", desc:"不要只问如何成功。先问如何确保失败，然后把失败条件逐一排除。", tag:"分析工具", color:"#fbbf24" },
    { id:"L-04", href:"/thinking/second-order", title:"二阶效应", desc:"直接效应之后会发生什么？看见长期后果的结构性工具。", tag:"分析工具", color:"#a78bfa" },
    { id:"L-05", href:"/thinking/first-principles", title:"第一性原理", desc:"从最基本的事实出发重新推导，而不是类比已知的事物。", tag:"分析工具", color:"#c8a96e" },
    { id:"L-06", href:"/thinking/assumption-audit", title:"假设审计", desc:"发现你正在做但没有意识到的假设。这些假设可能正在扭曲你的判断。", tag:"分析工具", color:"#60a5fa" },
    { id:"L-07", href:"/thinking/core-stability", title:"内核稳定", desc:"在压力下保持判断清晰的结构性条件。不是情绪控制，而是认知基础设施。", tag:"心智成熟", color:"#818cf8" },
    { id:"L-08", href:"/thinking/cognitive-compounding", title:"认知资本复利", desc:"认知能力像金融资本一样复利增长。每一次理解都是对未来决策能力的投资。", tag:"认知资本", color:"#34d399" },
  ],
  en: [
    { id:"L-01", href:"/thinking/counterfactual-thinking", title:"Counterfactual Thinking", desc:"What if the choice had been different? The core tool for understanding real causal structure.", tag:"Decision Architecture", color:"#f87171" },
    { id:"L-02", href:"/thinking/systems-thinking", title:"Systems Thinking", desc:"Seeing how parts constitute the whole. Identifying feedback loops, time delays and leverage points.", tag:"Decision Architecture", color:"#34d399" },
    { id:"L-03", href:"/thinking/inversion", title:"Inversion", desc:"Do not just ask how to succeed. First ask how to ensure failure, then eliminate each failure condition.", tag:"Analysis Tools", color:"#fbbf24" },
    { id:"L-04", href:"/thinking/second-order", title:"Second-Order Effects", desc:"What happens after the direct effect? A structural tool for seeing long-term consequences.", tag:"Analysis Tools", color:"#a78bfa" },
    { id:"L-05", href:"/thinking/first-principles", title:"First Principles", desc:"Derive from the most basic facts, rather than analogising from what is already known.", tag:"Analysis Tools", color:"#c8a96e" },
    { id:"L-06", href:"/thinking/assumption-audit", title:"Assumption Audit", desc:"Discover the assumptions you are making without realising. They may be distorting your judgement.", tag:"Analysis Tools", color:"#60a5fa" },
    { id:"L-07", href:"/thinking/core-stability", title:"Core Stability", desc:"The structural condition for maintaining clear judgement under pressure.", tag:"Mental Maturity", color:"#818cf8" },
    { id:"L-08", href:"/thinking/cognitive-compounding", title:"Cognitive Compounding", desc:"Cognitive capabilities compound like financial capital.", tag:"Cognitive Capital", color:"#34d399" },
  ],
  de: [
    { id:"L-01", href:"/thinking/counterfactual-thinking", title:"Kontrafaktisches Denken", desc:"Was wäre wenn die Entscheidung anders gewesen wäre?", tag:"Entscheidungsarchitektur", color:"#f87171" },
    { id:"L-02", href:"/thinking/systems-thinking", title:"Systemdenken", desc:"Sehen wie Teile das Ganze bilden.", tag:"Entscheidungsarchitektur", color:"#34d399" },
    { id:"L-03", href:"/thinking/inversion", title:"Inversion", desc:"Nicht nur fragen wie man erfolgreich wird.", tag:"Analysewerkzeuge", color:"#fbbf24" },
    { id:"L-04", href:"/thinking/second-order", title:"Zweitrangige Effekte", desc:"Was passiert nach dem direkten Effekt?", tag:"Analysewerkzeuge", color:"#a78bfa" },
    { id:"L-05", href:"/thinking/first-principles", title:"Erste Prinzipien", desc:"Von grundlegenden Fakten ableiten.", tag:"Analysewerkzeuge", color:"#c8a96e" },
    { id:"L-06", href:"/thinking/assumption-audit", title:"Annahmen-Audit", desc:"Annahmen entdecken die man macht ohne es zu merken.", tag:"Analysewerkzeuge", color:"#60a5fa" },
    { id:"L-07", href:"/thinking/core-stability", title:"Kernstabilität", desc:"Strukturelle Bedingung für klares Urteil unter Druck.", tag:"Mentale Reife", color:"#818cf8" },
    { id:"L-08", href:"/thinking/cognitive-compounding", title:"Kognitiver Zinseszins", desc:"Kognitive Fähigkeiten verzinsen sich wie Kapital.", tag:"Kognitives Kapital", color:"#34d399" },
  ],
};

const LEARN_TOPICS = {
  zh: [
    { id:"C-01", href:"/learn/cognitive-hygiene", title:"认知卫生", desc:"在决策发生之前，保护注意力与觉察。注意力、元认知、决策的三层闭环。", tag:"认知前提", color:"#34d399" },
    { id:"C-02", href:"/learn/biases", title:"认知偏差", desc:"幸存者偏差三层模型、沉默成本偏差——看见叙事如何扭曲判断。", tag:"认知偏差", color:"#f87171" },
    { id:"C-03", href:"/learn/cognitive-economy", title:"认知经济", desc:"CSI 内核稳定指数、II 洞察力指数、DFL 决策自由度——能力的可测量维度。", tag:"认知资本", color:"#fbbf24" },
    { id:"C-04", href:"/learn/become-yours", title:"成为你自己", desc:"自主的前提条件：稳定、边界、能力。在压力下守住的约束才是真正的身份。", tag:"心智成熟", color:"#a78bfa" },
    { id:"C-05", href:"/learn/foundations", title:"基础", desc:"不可逆伤害、退出权——决策结构的底层逻辑。在承诺之前先理解代价。", tag:"决策基础", color:"#60a5fa" },
    { id:"C-06", href:"/learn/human-ai-co-orchestration", title:"人机协同", desc:"确保你在正确的认知状态下做决定。AI 是挑战者，不是决策者。判断主权属于你。", tag:"人机协同", color:"#c8a96e" },
    { id:"C-07", href:"/method", title:"进入 Method", desc:"从理解到行动。当后果可能不可逆时，Method 为决策托底。", tag:"决策方法", color:"#c8a96e" },
  ],
  en: [
    { id:"C-01", href:"/learn/cognitive-hygiene", title:"Cognitive Hygiene", desc:"Protect attention and awareness before commitment. The three-loop: attention, metacognition, decision.", tag:"Cognitive Precondition", color:"#34d399" },
    { id:"C-02", href:"/learn/biases", title:"Cognitive Biases", desc:"Survivorship bias (three layers), silent cost bias — seeing how narratives distort judgement.", tag:"Cognitive Bias", color:"#f87171" },
    { id:"C-03", href:"/learn/cognitive-economy", title:"Cognitive Economy", desc:"CSI, II, DFL — the measurable dimensions of decision capability.", tag:"Cognitive Capital", color:"#fbbf24" },
    { id:"C-04", href:"/learn/become-yours", title:"Becoming Yourself", desc:"The preconditions for autonomy: stability, boundaries, capability.", tag:"Mental Maturity", color:"#a78bfa" },
    { id:"C-05", href:"/learn/foundations", title:"Foundations", desc:"Irreversible harm, exit rights — the underlying logic of decision structure.", tag:"Decision Foundations", color:"#60a5fa" },
    { id:"C-06", href:"/learn/human-ai-co-orchestration", title:"Human–AI Co-Orchestration", desc:"Make decisions only when you are in the right cognitive state. AI is the challenger, not the decision-maker.", tag:"Co-Orchestration", color:"#c8a96e" },
    { id:"C-07", href:"/method", title:"Enter Method", desc:"From understanding to action. When consequences may be irreversible, Method provides structural support.", tag:"Decision Method", color:"#c8a96e" },
  ],
  de: [
    { id:"C-01", href:"/learn/cognitive-hygiene", title:"Kognitive Hygiene", desc:"Aufmerksamkeit schützen bevor Verpflichtungen entstehen.", tag:"Kognitive Voraussetzung", color:"#34d399" },
    { id:"C-02", href:"/learn/biases", title:"Kognitive Verzerrungen", desc:"Survivorship Bias (drei Schichten), stille Kosten-Verzerrung.", tag:"Kognitive Verzerrung", color:"#f87171" },
    { id:"C-03", href:"/learn/cognitive-economy", title:"Kognitive Wirtschaft", desc:"CSI, II, DFL — messbare Dimensionen der Entscheidungsfähigkeit.", tag:"Kognitives Kapital", color:"#fbbf24" },
    { id:"C-04", href:"/learn/become-yours", title:"Du selbst werden", desc:"Voraussetzungen für Autonomie: Stabilität, Grenzen, Fähigkeit.", tag:"Mentale Reife", color:"#a78bfa" },
    { id:"C-05", href:"/learn/foundations", title:"Grundlagen", desc:"Irreversibler Schaden, Austrittsrechte.", tag:"Entscheidungsgrundlagen", color:"#60a5fa" },
    { id:"C-06", href:"/learn/human-ai-co-orchestration", title:"Mensch-KI-Kollaboration", desc:"Entscheiden Sie nur im richtigen kognitiven Zustand. KI ist der Herausforderer, nicht der Entscheidungsträger.", tag:"Ko-Orchestrierung", color:"#c8a96e" },
    { id:"C-07", href:"/method", title:"Method betreten", desc:"Von Verstehen zu Handeln.", tag:"Entscheidungsmethode", color:"#c8a96e" },
  ],
};

const T = {
  zh: {
    badge:"学习中心", title:"理解，才能成长",
    subtitle:"认知能力的提升，不只是练习——而是先理解背后的机制，再通过结构化训练内化。",
    nav: [
      { title:"思维方法", desc:"第一性原理、假设审计、反事实思考、系统思维——理解每种思维工具的底层逻辑。", link:"进入 Thinking →", href:"/thinking", color:"#c8a96e" },
      { title:"Sandbox 能力训练", desc:"通过结构化挑战系统提升9个核心认知维度。理解思维方法后，在真实问题中练习。", link:"进入 Sandbox →", href:"/sandbox", color:"#34d399" },
      { title:"决策结构分析", desc:"IRM-09 帮助你看见决策如何改变未来选择空间。", link:"进入 IRM-09 →", href:"/gen-invest/irm/irm-09", color:"#a78bfa" },
    ],
    thinking_label:"思维工具",
    learn_label:"认知基础设施",
    learn_subtitle:"在分析工具之前，先建立认知的前提条件。",
    cta:"把理解转化为训练 →",
  },
  en: {
    badge:"Learning Centre", title:"Understanding before growth",
    subtitle:"Improving cognitive capabilities is not just practice — it is first understanding the underlying mechanisms, then internalising through structured training.",
    nav: [
      { title:"Thinking Methods", desc:"First principles, assumption audits, counterfactual thinking, systems thinking.", link:"Go to Thinking →", href:"/thinking", color:"#c8a96e" },
      { title:"Sandbox Capability Training", desc:"Systematically develop 9 core cognitive dimensions through structured challenges.", link:"Go to Sandbox →", href:"/sandbox", color:"#34d399" },
      { title:"Decision Structure Analysis", desc:"IRM-09 helps you see how decisions change your future option space.", link:"Go to IRM-09 →", href:"/gen-invest/irm/irm-09", color:"#a78bfa" },
    ],
    thinking_label:"Thinking Tools",
    learn_label:"Cognitive Infrastructure",
    learn_subtitle:"Before analysis tools — build the preconditions for clear thinking.",
    cta:"Turn understanding into training →",
  },
  de: {
    badge:"Lernzentrum", title:"Verstehen, bevor man wächst",
    subtitle:"Die Verbesserung kognitiver Fähigkeiten ist nicht nur Übung — es geht darum, zuerst die Mechanismen zu verstehen.",
    nav: [
      { title:"Denkmethoden", desc:"Erste Prinzipien, Annahmen-Audit, kontrafaktisches Denken, Systemdenken.", link:"Zu Thinking →", href:"/thinking", color:"#c8a96e" },
      { title:"Sandbox-Training", desc:"Systematische Entwicklung von 9 kognitiven Kerndimensionen.", link:"Zu Sandbox →", href:"/sandbox", color:"#34d399" },
      { title:"Entscheidungsstrukturanalyse", desc:"IRM-09 hilft dir zu sehen, wie Entscheidungen deinen Optionsraum verändern.", link:"Zu IRM-09 →", href:"/gen-invest/irm/irm-09", color:"#a78bfa" },
    ],
    thinking_label:"Denkwerkzeuge",
    learn_label:"Kognitive Infrastruktur",
    learn_subtitle:"Vor den Analysewerkzeugen — kognitive Voraussetzungen aufbauen.",
    cta:"Verstehen in Training umwandeln →",
  },
};

export default async function LearnPage() {
  const lang = (await getLang()) as Lang;
  const t = T[lang];
  const thinkingTopics = THINKING_TOPICS[lang];
  const learnTopics = LEARN_TOPICS[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="lp-root">
        <div className="lp-inner">

          <div className="lp-header">
            <div className="lp-badge">{t.badge}</div>
            <h1 className="lp-title">{t.title}</h1>
            <p className="lp-subtitle">{t.subtitle}</p>
          </div>

          <div className="lp-quick-nav">
            {t.nav.map((n, i) => (
              <Link key={i} href={n.href} className="lp-nav-card" style={{ borderColor: n.color + "44" }}>
                <div className="lp-nav-title" style={{ color: n.color }}>{n.title}</div>
                <p className="lp-nav-desc">{n.desc}</p>
                <div className="lp-nav-link" style={{ color: n.color }}>{n.link}</div>
              </Link>
            ))}
          </div>

          <div className="lp-section-label">{t.thinking_label}</div>
          <div className="lp-topics">
            {thinkingTopics.map(topic => (
              <Link key={topic.id} href={topic.href} className="lp-topic-card">
                <div className="lp-topic-head">
                  <span className="lp-topic-id" style={{ color: topic.color }}>{topic.id}</span>
                  <span className="lp-topic-tag" style={{ color: topic.color, background: topic.color + "15", borderColor: topic.color + "44" }}>{topic.tag}</span>
                </div>
                <h3 className="lp-topic-title">{topic.title}</h3>
                <p className="lp-topic-desc">{topic.desc}</p>
                <div className="lp-topic-arrow" style={{ color: topic.color }}>→</div>
              </Link>
            ))}
          </div>

          <div className="lp-section-label" style={{marginTop:"40px"}}>{t.learn_label}</div>
          <p className="lp-learn-subtitle">{t.learn_subtitle}</p>
          <div className="lp-topics" style={{marginBottom:"40px"}}>
            {learnTopics.map(topic => (
              <Link key={topic.id} href={topic.href} className="lp-topic-card">
                <div className="lp-topic-head">
                  <span className="lp-topic-id" style={{ color: topic.color }}>{topic.id}</span>
                  <span className="lp-topic-tag" style={{ color: topic.color, background: topic.color + "15", borderColor: topic.color + "44" }}>{topic.tag}</span>
                </div>
                <h3 className="lp-topic-title">{topic.title}</h3>
                <p className="lp-topic-desc">{topic.desc}</p>
                <div className="lp-topic-arrow" style={{ color: topic.color }}>→</div>
              </Link>
            ))}
          </div>

          <div className="lp-cta">
            <Link href="/sandbox" className="lp-cta-btn">{t.cta}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.lp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.lp-inner{max-width:900px;margin:0 auto}
.lp-header{margin-bottom:48px}
.lp-badge{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c8a96e;margin-bottom:16px}
.lp-title{font-family:'Syne',sans-serif;font-size:clamp(28px,4vw,44px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:12px;line-height:1.1}
.lp-subtitle{font-size:15px;color:#6b7280;line-height:1.75;max-width:560px}
.lp-quick-nav{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-bottom:48px}
.lp-nav-card{background:#111118;border:1px solid;border-radius:14px;padding:20px;text-decoration:none;display:block;transition:border-color .15s}
.lp-nav-card:hover{border-color:rgba(255,255,255,.2)}
.lp-nav-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:800;margin-bottom:8px}
.lp-nav-desc{font-size:12px;color:#6b7280;line-height:1.7;margin-bottom:12px}
.lp-nav-link{font-family:'Syne',sans-serif;font-size:11px;font-weight:700}
.lp-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.lp-learn-subtitle{font-size:13px;color:#6b7280;margin-bottom:16px;line-height:1.7}
.lp-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px;margin-bottom:16px}
.lp-topic-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:18px;text-decoration:none;display:block;transition:border-color .15s}
.lp-topic-card:hover{border-color:rgba(255,255,255,.15)}
.lp-topic-head{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.lp-topic-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em}
.lp-topic-tag{font-family:'Syne',sans-serif;font-size:10px;font-weight:600;border:1px solid;padding:2px 7px;border-radius:4px}
.lp-topic-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#f0f0f8;margin-bottom:6px}
.lp-topic-desc{font-size:12px;color:#6b7280;line-height:1.65;margin-bottom:10px}
.lp-topic-arrow{font-size:14px;font-weight:700}
.lp-cta{text-align:center;padding-top:8px}
.lp-cta-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);background:rgba(200,169,110,.08);padding:12px 28px;border-radius:10px;display:inline-block}
.lp-cta-btn:hover{background:rgba(200,169,110,.16)}
`;
