// app/method/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    badge: "GENSIYO · Method",
    status: "FROZEN",
    title: "Method",
    subtitle: "面向不可逆后果的决策框架",
    intro1: "有些决策可以修正。",
    intro2: "有些不可以。",
    intro3: "Method 的存在，正是为了在后果不可逆之前，区分这两类决策。",
    what_title: "Method 做什么",
    what_body: "Method 管理的是决策如何发生，当失败可能：",
    what_items: [
      "毁掉未来",
      "关闭退出路径",
      "将代价转嫁给无权者",
      "把不可逆伤害常态化",
    ],
    what_close1: "Method 不决定结果。",
    what_close2: "它判断：现在是否适合继续推进。",
    why_title: "为什么需要 Method",
    why_intro: "多数灾难并非因为人不理性，而是因为：",
    why_items: [
      "压力加速决策",
      "道德叙事使怀疑失效",
      "注意力被劫持",
      "责任被抽象化",
      "可逆性被忽略",
    ],
    why_close: "聪明人也会做出灾难性决定，当结构缺失时。Method 提供这种结构。",
    core_q_title: "核心问题",
    core_q_intro: "在你问正确答案是什么之前，Method 强制先问：",
    core_q: "如果这个决定失败——最坏会坏到什么程度？还能修复吗？",
    core_q_close: "如果答案是不能，这不是普通决策，必须被区别对待。",
    c3r_title: "C³R 框架",
    c3r_subtitle: "四项强制检查项，四项都必须通过。",
    c3r_items: [
      { key: "C", name: "Calm", desc: "冷却", body: "这个决定是否在压力下做出？", rule: "若缺失 → 必须延迟", href: "/method/c3r/calm", color: "#60a5fa" },
      { key: "C", name: "Clarity", desc: "清晰", body: "你是否看清最坏的可发生路径？", rule: "若不清晰 → 不要推进", href: "/method/c3r/clarity", color: "#a78bfa" },
      { key: "C", name: "Cost", desc: "代价", body: "如果你错了，谁承担后果？", rule: "若代价被外包 → 必须约束权力", href: "/method/c3r/cost", color: "#fbbf24" },
      { key: "R", name: "Repairability", desc: "可修复性", body: "一旦失败，是否能撤回/回滚/恢复？", rule: "若可修复性低 → 行动阈值必须极高", href: "/method/c3r/repairability", color: "#34d399" },
    ],
    relation_title: "与 GENSIYO 的关系",
    relation_items: [
      { label: "Mirror", desc: "先看状态" },
      { label: "Method", desc: "再做选择" },
      { label: "Governance Core", desc: "重构系统" },
    ],
    relation_note: "Method 在状态稳定时最有效。状态不稳时，Method 会变成装饰。",
    reminder_title: "最后提醒",
    reminder: "你不需要英雄主义。你需要谨慎。文明的存续不靠人永远明智，而靠某些决定被设计得更难做出。",
    nav_before: "使用前须知 →",
    nav_before_href: "/method/before-you-begin",
    nav_c3r: "进入 C³R →",
    nav_c3r_href: "/method/c3r",
    nav_cod5: "COD-5 治理框架 →",
    nav_cod5_href: "/method/cod-5",
  },
  en: {
    badge: "GENSIYO · Method",
    status: "FROZEN",
    title: "Method",
    subtitle: "A decision framework for irreversible consequences",
    intro1: "Some decisions can be corrected.",
    intro2: "Some cannot.",
    intro3: "Method exists precisely to distinguish these two kinds of decisions — before consequences become irreversible.",
    what_title: "What Method Does",
    what_body: "Method governs how decisions happen, when failure might:",
    what_items: [
      "Destroy the future",
      "Close exit paths",
      "Transfer costs to those without power",
      "Normalise irreversible harm",
    ],
    what_close1: "Method does not determine outcomes.",
    what_close2: "It judges: is it appropriate to proceed right now?",
    why_title: "Why Method Is Needed",
    why_intro: "Most disasters are not caused by irrationality, but by:",
    why_items: [
      "Pressure accelerating decisions",
      "Moral narratives disabling doubt",
      "Attention being hijacked",
      "Responsibility being abstracted",
      "Reversibility being ignored",
    ],
    why_close: "Intelligent people make catastrophic decisions when structure is absent. Method provides that structure.",
    core_q_title: "The Core Question",
    core_q_intro: "Before asking 'what is the right answer', Method forces you to ask first:",
    core_q: "If this decision fails — how bad can it get? Can it be repaired?",
    core_q_close: "If the answer is 'no', this is not an ordinary decision — it must be treated differently.",
    c3r_title: "The C³R Framework",
    c3r_subtitle: "Four mandatory checks. All four must pass.",
    c3r_items: [
      { key: "C", name: "Calm", desc: "Calm", body: "Is this decision being made under pressure?", rule: "If absent → must delay", href: "/method/c3r/calm", color: "#60a5fa" },
      { key: "C", name: "Clarity", desc: "Clarity", body: "Can you see the worst credible failure path?", rule: "If unclear → do not proceed", href: "/method/c3r/clarity", color: "#a78bfa" },
      { key: "C", name: "Cost", desc: "Cost", body: "If you are wrong, who bears the consequences?", rule: "If cost is outsourced → power must be constrained", href: "/method/c3r/cost", color: "#fbbf24" },
      { key: "R", name: "Repairability", desc: "Repairability", body: "If it fails, can it be withdrawn / rolled back / recovered?", rule: "If repairability is low → threshold must be very high", href: "/method/c3r/repairability", color: "#34d399" },
    ],
    relation_title: "Relation to GENSIYO",
    relation_items: [
      { label: "Mirror", desc: "Assess state first" },
      { label: "Method", desc: "Then make choices" },
      { label: "Governance Core", desc: "Reconstruct systems" },
    ],
    relation_note: "Method works best when state is stable. When state is unstable, Method becomes decoration.",
    reminder_title: "Final Reminder",
    reminder: "You do not need heroism. You need caution. Civilisation survives not because people are always wise, but because some decisions are designed to be harder to make.",
    nav_before: "Before You Begin →",
    nav_before_href: "/method/before-you-begin",
    nav_c3r: "Enter C³R →",
    nav_c3r_href: "/method/c3r",
    nav_cod5: "COD-5 Governance Framework →",
    nav_cod5_href: "/method/cod-5",
  },
  de: {
    badge: "GENSIYO · Method",
    status: "FROZEN",
    title: "Method",
    subtitle: "Ein Entscheidungsrahmen für irreversible Konsequenzen",
    intro1: "Manche Entscheidungen können korrigiert werden.",
    intro2: "Manche nicht.",
    intro3: "Method existiert genau dafür — um diese zwei Arten von Entscheidungen zu unterscheiden, bevor die Konsequenzen irreversibel werden.",
    what_title: "Was Method tut",
    what_body: "Method steuert, wie Entscheidungen getroffen werden, wenn das Scheitern möglicherweise:",
    what_items: [
      "Die Zukunft zerstört",
      "Ausstiegspfade schließt",
      "Kosten auf Machtlose überträgt",
      "Irreversiblen Schaden normalisiert",
    ],
    what_close1: "Method bestimmt keine Ergebnisse.",
    what_close2: "Es urteilt: Ist es jetzt angemessen fortzufahren?",
    why_title: "Warum Method notwendig ist",
    why_intro: "Die meisten Katastrophen entstehen nicht durch Irrationalität, sondern durch:",
    why_items: [
      "Druck, der Entscheidungen beschleunigt",
      "Moralische Narrative, die Zweifel deaktivieren",
      "Aufmerksamkeit, die entführt wird",
      "Verantwortung, die abstrahiert wird",
      "Reversibilität, die ignoriert wird",
    ],
    why_close: "Intelligente Menschen treffen katastrophale Entscheidungen, wenn Struktur fehlt. Method liefert diese Struktur.",
    core_q_title: "Die Kernfrage",
    core_q_intro: "Bevor du fragst 'Was ist die richtige Antwort', zwingt Method dich, zuerst zu fragen:",
    core_q: "Wenn diese Entscheidung scheitert — wie schlimm kann es werden? Kann es repariert werden?",
    core_q_close: "Wenn die Antwort 'nein' ist, ist dies keine gewöhnliche Entscheidung — sie muss anders behandelt werden.",
    c3r_title: "Das C³R-Framework",
    c3r_subtitle: "Vier obligatorische Prüfungen. Alle vier müssen bestehen.",
    c3r_items: [
      { key: "C", name: "Calm", desc: "Ruhe", body: "Wird diese Entscheidung unter Druck getroffen?", rule: "Wenn fehlend → muss verzögert werden", href: "/method/c3r/calm", color: "#60a5fa" },
      { key: "C", name: "Clarity", desc: "Klarheit", body: "Kannst du den schlimmsten glaubwürdigen Scheiternspfad sehen?", rule: "Wenn unklar → nicht fortfahren", href: "/method/c3r/clarity", color: "#a78bfa" },
      { key: "C", name: "Cost", desc: "Kosten", body: "Wenn du falsch liegst, wer trägt die Konsequenzen?", rule: "Wenn Kosten ausgelagert → Macht muss eingeschränkt werden", href: "/method/c3r/cost", color: "#fbbf24" },
      { key: "R", name: "Repairability", desc: "Reparierbarkeit", body: "Wenn es scheitert, kann es zurückgezogen / rückgängig gemacht werden?", rule: "Wenn Reparierbarkeit gering → Schwelle muss sehr hoch sein", href: "/method/c3r/repairability", color: "#34d399" },
    ],
    relation_title: "Beziehung zu GENSIYO",
    relation_items: [
      { label: "Mirror", desc: "Zustand zuerst beurteilen" },
      { label: "Method", desc: "Dann Entscheidungen treffen" },
      { label: "Governance Core", desc: "Systeme rekonstruieren" },
    ],
    relation_note: "Method funktioniert am besten, wenn der Zustand stabil ist. Bei instabilem Zustand wird Method zur Dekoration.",
    reminder_title: "Letzte Erinnerung",
    reminder: "Du brauchst keinen Heroismus. Du brauchst Vorsicht. Die Zivilisation überlebt nicht, weil Menschen immer weise sind, sondern weil manche Entscheidungen so gestaltet sind, dass sie schwerer zu treffen sind.",
    nav_before: "Vor dem Beginn →",
    nav_before_href: "/method/before-you-begin",
    nav_c3r: "C³R betreten →",
    nav_c3r_href: "/method/c3r",
    nav_cod5: "COD-5 Governance-Framework →",
    nav_cod5_href: "/method/cod-5",
  },
};

export default async function MethodPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="mt-root">
        <div className="mt-inner">

          {/* Header */}
          <div className="mt-header">
            <div className="mt-header-top">
              <span className="mt-badge">{t.badge}</span>
              <span className="mt-status">{t.status}</span>
            </div>
            <h1 className="mt-title">{t.title}</h1>
            <p className="mt-subtitle">{t.subtitle}</p>
          </div>

          {/* Intro */}
          <div className="mt-intro-block">
            <p className="mt-intro1">{t.intro1}</p>
            <p className="mt-intro2">{t.intro2}</p>
            <p className="mt-intro3">{t.intro3}</p>
          </div>

          {/* What Method does */}
          <div className="mt-section">
            <div className="mt-section-label">{t.what_title}</div>
            <p className="mt-body">{t.what_body}</p>
            <ul className="mt-list">
              {t.what_items.map((item, i) => (
                <li key={i} className="mt-list-item">
                  <span className="mt-list-dot">—</span><span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-close-line">{t.what_close1}</p>
            <p className="mt-close-highlight">{t.what_close2}</p>
          </div>

          {/* Why */}
          <div className="mt-section mt-why-section">
            <div className="mt-section-label">{t.why_title}</div>
            <p className="mt-body">{t.why_intro}</p>
            <ul className="mt-list">
              {t.why_items.map((item, i) => (
                <li key={i} className="mt-list-item">
                  <span className="mt-list-dot">·</span><span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-why-close">{t.why_close}</p>
          </div>

          {/* Core question */}
          <div className="mt-core-q-block">
            <div className="mt-section-label">{t.core_q_title}</div>
            <p className="mt-body mt-mb">{t.core_q_intro}</p>
            <blockquote className="mt-blockquote">{t.core_q}</blockquote>
            <p className="mt-body mt-mt">{t.core_q_close}</p>
          </div>

          {/* C3R */}
          <div className="mt-c3r-block">
            <div className="mt-c3r-header">
              <span className="mt-c3r-title">{t.c3r_title}</span>
              <span className="mt-c3r-sub">{t.c3r_subtitle}</span>
            </div>
            <div className="mt-c3r-grid">
              {t.c3r_items.map((item, i) => (
                <Link key={i} href={item.href} className="mt-c3r-card">
                  <div className="mt-c3r-key" style={{ color: item.color }}>{item.key}</div>
                  <div className="mt-c3r-name" style={{ color: item.color }}>{item.name}</div>
                  <div className="mt-c3r-desc">{item.desc}</div>
                  <p className="mt-c3r-body">{item.body}</p>
                  <p className="mt-c3r-rule">{item.rule}</p>
                  <span className="mt-c3r-cta" style={{ color: item.color }}>→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Relation */}
          <div className="mt-section">
            <div className="mt-section-label">{t.relation_title}</div>
            <div className="mt-relation-list">
              {t.relation_items.map((r, i) => (
                <div key={i} className="mt-relation-row">
                  <span className="mt-relation-label">{r.label}</span>
                  <span className="mt-relation-arrow">→</span>
                  <span className="mt-relation-desc">{r.desc}</span>
                </div>
              ))}
            </div>
            <p className="mt-relation-note">{t.relation_note}</p>
          </div>

          {/* ── Engineering Chain ── */}
          <div style={{ marginBottom: 32 }}>
            <div className="mt-section-label">
              {lang === "zh" ? "工程化链路" : lang === "de" ? "Ingenieurkette" : "Engineering Chain"}
            </div>
            <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7, marginBottom: 20 }}>
              {lang === "zh"
                ? "把隐性能力变成长期稳定能力的七步路径。每一步都是前一步的必要条件。"
                : lang === "de"
                  ? "Der siebenstufige Weg von impliziter zu langfristig stabiler Fähigkeit."
                  : "The seven-step path from implicit capability to long-term stable capability. Each step is a prerequisite for the next."}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { n:"01", key: lang==="zh"?"隐性":"Implicit",     desc: lang==="zh"?"能力存在但无法被描述或传递":"Capability exists but cannot be described or transferred", color:"#374151" },
                { n:"02", key: lang==="zh"?"显性":"Explicit",     desc: lang==="zh"?"能够用语言清晰表达":"Can be clearly expressed in language", color:"#4b5563" },
                { n:"03", key: lang==="zh"?"系统化":"Systematic", desc: lang==="zh"?"形成可重复的结构和流程":"Forms repeatable structure and process", color:"#6b7280" },
                { n:"04", key: lang==="zh"?"可测量":"Measurable", desc: lang==="zh"?"产生可以被追踪的数据和指标":"Produces trackable data and indicators", color:"#9ca3af" },
                { n:"05", key: lang==="zh"?"可控":"Controllable", desc: lang==="zh"?"可以主动干预和调整":"Can be actively intervened and adjusted", color:"#c8a96e" },
                { n:"06", key: lang==="zh"?"可校准":"Calibratable",desc: lang==="zh"?"基于反馈持续优化":"Continuously optimized based on feedback", color:"#a78bfa" },
                { n:"07", key: lang==="zh"?"长期稳定":"Stable Growth",desc: lang==="zh"?"形成可积累、可证明的认知资本":"Forms accumulating, provable cognitive capital", color:"#34d399" },
              ].map((step, i, arr) => (
                <div key={i} style={{ display:"flex", gap:0 }}>
                  <div style={{ display:"flex", flexDirection:"column" as const, alignItems:"center", width:40, flexShrink:0 }}>
                    <div style={{ width:28, height:28, borderRadius:"50%", background:step.color, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <span style={{ fontSize:9, fontWeight:700, color:"#09090f", fontFamily:"'Syne',sans-serif" }}>{step.n}</span>
                    </div>
                    {i < arr.length-1 && <div style={{ width:1, flex:1, background:"rgba(255,255,255,.08)", margin:"2px 0" }} />}
                  </div>
                  <div style={{ paddingLeft:14, paddingBottom: i < arr.length-1 ? 16:0, paddingTop:4 }}>
                    <span style={{ fontFamily:"'Syne',sans-serif", fontSize:14, fontWeight:700, color:step.color }}>{step.key}</span>
                    <p style={{ fontSize:12, color:"#4b5563", lineHeight:1.6, marginTop:2 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop:20, padding:"12px 16px", background:"rgba(52,211,153,.04)", border:"1px solid rgba(52,211,153,.15)", borderRadius:8 }}>
              <p style={{ fontSize:12, color:"#34d399", lineHeight:1.7, fontStyle:"italic" }}>
                {lang === "zh"
                  ? "GENSIYO 三层架构（Mirror / Sandbox / Cockpit）是这个链路的工程化实现——从认知状态的显性化，到系统训练，再到长期稳定成长的可见化。"
                  : "GENSIYO's three-layer architecture (Mirror / Sandbox / Cockpit) is the engineering implementation of this chain."}
              </p>
            </div>
          </div>

          {/* ── Workshop 2.0 ── */}
          <div style={{ marginBottom: 32 }}>
            <div className="mt-section-label">
              {lang === "zh" ? "集体认知协作方法论 · Workshop 2.0" : lang === "de" ? "Kollektive kognitive Zusammenarbeit · Workshop 2.0" : "Collective Cognitive Collaboration · Workshop 2.0"}
            </div>
            <p style={{ fontSize:13, color:"#6b7280", lineHeight:1.8, marginBottom:20 }}>
              {lang === "zh"
                ? "Workshop 的真正输出不是文档。它是团队第一次经历在认知不适中保持结构推敲的过程。这种经历本身，改变了团队面对复杂问题的方式。"
                : "The real output of a Workshop is not the document. It is the team's first experience of staying in structural inquiry through cognitive discomfort. That experience cannot be undone."}
            </p>
            <div style={{ display:"flex", flexDirection:"column" as const, gap:8, marginBottom:24 }}>
              {[
                { zh:"不是让人舒服，而是让人能在不适中继续推敲。", en:"Not making people comfortable — but making people able to keep inquiring through discomfort.", color:"#c8a96e" },
                { zh:"区分人和结构——不是你错了，而是我们使用了不同的结构模型。", en:"Separate person from structure — not 'you are wrong', but 'we are using different structural models'.", color:"#a78bfa" },
                { zh:"共同现实感不是统一观点，而是统一讨论的框架。", en:"Shared reality is not unified opinion — it is a unified framework for discussion.", color:"#34d399" },
              ].map((s,i) => (
                <div key={i} style={{ padding:"12px 16px", borderLeft:`3px solid ${s.color}`, background:`${s.color}08` }}>
                  <p style={{ fontSize:13, color:"#e8e6e0", lineHeight:1.7, fontStyle:"italic" }}>
                    "{lang==="zh" ? s.zh : s.en}"
                  </p>
                </div>
              ))}
            </div>
            <div style={{ background:"#0d0d14", border:"1px solid rgba(255,255,255,.07)", borderRadius:12, padding:"20px 24px", marginBottom:12 }}>
              <p style={{ fontSize:11, letterSpacing:".14em", color:"#a78bfa", textTransform:"uppercase" as const, marginBottom:16 }}>
                {lang==="zh" ? "Workshop 2.0 · 螺旋结构（非线性）" : "Workshop 2.0 · Spiral Architecture (non-linear)"}
              </p>
              <div style={{ display:"flex", flexDirection:"column" as const, gap:10 }}>
                {[
                  { n:"0", key: lang==="zh"?"认知安全层":"Layer 0 · Cognitive Safety", desc: lang==="zh"?"让团队在不适中继续推敲——整个系统的护城河":"Making teams able to keep inquiring through discomfort — the moat of the entire system", color:"#f87171" },
                  { n:"1", key: lang==="zh"?"发散探索":"Layer 1 · Brainstorm", desc: lang==="zh"?"允许所有声音，不评判，只记录":"Allow all voices — no judgment, only observation", color:"#60a5fa" },
                  { n:"2", key: lang==="zh"?"结构推敲":"Layer 2 · Reflection", desc: lang==="zh"?"识别隐性前提，区分观察和判断":"Surface hidden assumptions, separate observation from judgment", color:"#a78bfa" },
                  { n:"3", key: lang==="zh"?"判断校准":"Layer 3 · Alignment", desc: lang==="zh"?"参数化分歧——OrgIRM 在这里最关键":"Parameterize divergence — OrgIRM is most critical here", color:"#c8a96e" },
                  { n:"4", key: lang==="zh"?"概念沉淀":"Layer 4 · Distillation", desc: lang==="zh"?"不是妥协，而是更深的清晰":"Not compromise — deeper clarity", color:"#34d399" },
                  { n:"5", key: lang==="zh"?"共同结构语言":"Layer 5 · Coordination", desc: lang==="zh"?"不是统一答案，而是统一框架":"Not unified answer — unified framework for discussion", color:"#4ade80" },
                ].map((layer,i) => (
                  <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                    <div style={{ width:24, height:24, borderRadius:"50%", background:`${layer.color}20`, border:`1px solid ${layer.color}40`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <span style={{ fontSize:9, fontWeight:700, color:layer.color, fontFamily:"'Syne',sans-serif" }}>{layer.n}</span>
                    </div>
                    <div>
                      <span style={{ fontSize:12, fontWeight:700, color:layer.color, fontFamily:"'Syne',sans-serif" }}>{layer.key}</span>
                      <p style={{ fontSize:11, color:"#4b5563", lineHeight:1.6, marginTop:2 }}>{layer.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize:11, color:"#374151", lineHeight:1.7, marginTop:16, paddingTop:12, borderTop:"1px solid rgba(255,255,255,.05)", fontStyle:"italic" }}>
                {lang==="zh"
                  ? "这不是线性流程，而是允许回溯的螺旋。真实的高质量认知过程会多次在层级间循环——这是深化，不是失败。"
                  : "This is not a linear process but a recursive spiral. Real high-quality cognitive processes cycle between layers multiple times — this is deepening, not failure."}
              </p>
            </div>
            <div style={{ background:"#0d0d14", border:"1px solid rgba(255,255,255,.07)", borderRadius:12, padding:"20px 24px" }}>
              <p style={{ fontSize:11, letterSpacing:".14em", color:"#c8a96e", textTransform:"uppercase" as const, marginBottom:12 }}>
                {lang==="zh" ? "集体认知浮现的八个条件" : "Eight Conditions for Collective Cognitive Emergence"}
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                {[
                  { c: lang==="zh"?"不同认知结构":"Different cognitive structures", r: lang==="zh"?"提供不同视角":"Diverse perspectives" },
                  { c: lang==="zh"?"没有人急于赢":"No one rushing to win", r: lang==="zh"?"降低防御性":"Reduces defensiveness" },
                  { c: lang==="zh"?"持续推敲":"Sustained inquiry", r: lang==="zh"?"提高结构质量":"Improves structural quality" },
                  { c: lang==="zh"?"允许概念演化":"Allowing concepts to evolve", r: lang==="zh"?"避免过早锁定":"Prevents premature lock-in" },
                  { c: lang==="zh"?"长期问题导向":"Long-term orientation", r: lang==="zh"?"避免短期情绪":"Avoids short-term emotion" },
                  { c: lang==="zh"?"真实现实感":"Authentic reality sense", r: lang==="zh"?"防止空洞理论":"Prevents hollow theory" },
                  { c: lang==="zh"?"AI 参与":"AI participation", r: lang==="zh"?"放大思考空间":"Amplifies thinking space" },
                  { c: lang==="zh"?"人类方向判断":"Human directional judgment", r: lang==="zh"?"保持结构真实性":"Maintains structural authenticity" },
                ].map((item,i) => (
                  <div key={i} style={{ padding:"8px 12px", background:"#09090f", borderRadius:6 }}>
                    <span style={{ fontSize:11, color:"#e8e6e0", display:"block" }}>{item.c}</span>
                    <span style={{ fontSize:10, color:"#4b5563" }}>{item.r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reminder */}
          <div className="mt-reminder-block">
            <div className="mt-section-label">{t.reminder_title}</div>
            <p className="mt-reminder">{t.reminder}</p>
          </div>

          {/* Nav */}
          <div className="mt-nav">
            <Link href={t.nav_before_href} className="mt-nav-secondary">{t.nav_before}</Link>
            <Link href={t.nav_c3r_href} className="mt-nav-primary">{t.nav_c3r}</Link>
            <Link href={t.nav_cod5_href} className="mt-nav-secondary">{t.nav_cod5}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.mt-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:72px 24px 120px}
.mt-inner{max-width:720px;margin:0 auto}

/* Header */
.mt-header{margin-bottom:48px;padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,.07)}
.mt-header-top{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.mt-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.mt-status{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}
.mt-title{font-family:'Syne',sans-serif;font-size:clamp(40px,7vw,72px);font-weight:800;letter-spacing:-.04em;color:#f0f0f8;margin-bottom:10px;line-height:1}
.mt-subtitle{font-size:16px;color:#6b7280;line-height:1.6}

/* Intro */
.mt-intro-block{margin-bottom:40px;padding:28px;background:#0e0e18;border:1px solid rgba(255,255,255,.07);border-radius:16px}
.mt-intro1{font-size:16px;color:#9ca3af;line-height:1.7;margin-bottom:4px}
.mt-intro2{font-size:16px;color:#9ca3af;line-height:1.7;margin-bottom:16px}
.mt-intro3{font-size:14px;color:#6b7280;line-height:1.8;border-top:1px solid rgba(255,255,255,.05);padding-top:14px}

/* Sections */
.mt-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:28px;margin-bottom:16px}
.mt-why-section{background:#100f14}
.mt-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.mt-body{font-size:14px;color:#9ca3af;line-height:1.8}
.mt-mb{margin-bottom:14px}
.mt-mt{margin-top:14px}

.mt-list{list-style:none;display:flex;flex-direction:column;gap:10px;margin:14px 0}
.mt-list-item{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#d1d5db;line-height:1.65}
.mt-list-dot{color:#4b5563;flex-shrink:0;font-size:16px;line-height:1.3}
.mt-close-line{font-size:14px;color:#6b7280;margin-top:12px;line-height:1.7}
.mt-close-highlight{font-size:14px;color:#f0f0f8;font-weight:500;margin-top:4px;line-height:1.7}
.mt-why-close{font-size:13px;color:#6b7280;margin-top:14px;line-height:1.8;font-style:italic;border-top:1px solid rgba(255,255,255,.05);padding-top:12px}

/* Core question */
.mt-core-q-block{background:#0f0a0a;border:1px solid rgba(252,165,165,.15);border-radius:16px;padding:28px;margin-bottom:16px}
.mt-blockquote{font-size:16px;font-weight:500;color:#f0f0f8;line-height:1.7;border-left:3px solid rgba(252,165,165,.4);padding-left:18px;font-style:italic}

/* C3R */
.mt-c3r-block{margin-bottom:16px}
.mt-c3r-header{margin-bottom:18px}
.mt-c3r-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#f0f0f8;display:block;margin-bottom:4px}
.mt-c3r-sub{font-size:13px;color:#6b7280}
.mt-c3r-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:540px){.mt-c3r-grid{grid-template-columns:1fr}}
.mt-c3r-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:20px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:4px;transition:all .2s;position:relative}
.mt-c3r-card:hover{border-color:rgba(255,255,255,.18);transform:translateY(-2px)}
.mt-c3r-key{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:.1em}
.mt-c3r-name{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;margin-bottom:2px}
.mt-c3r-desc{font-size:12px;color:#6b7280;margin-bottom:8px}
.mt-c3r-body{font-size:13px;color:#9ca3af;line-height:1.6;flex:1}
.mt-c3r-rule{font-size:11px;color:#4b5563;line-height:1.6;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.05)}
.mt-c3r-cta{font-size:18px;position:absolute;top:18px;right:18px;opacity:.4;transition:opacity .18s}
.mt-c3r-card:hover .mt-c3r-cta{opacity:1}

/* Relation */
.mt-relation-list{display:flex;flex-direction:column;gap:10px;margin-bottom:14px}
.mt-relation-row{display:flex;align-items:center;gap:12px}
.mt-relation-label{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;min-width:120px}
.mt-relation-arrow{color:#374151;font-size:14px}
.mt-relation-desc{font-size:13px;color:#6b7280}
.mt-relation-note{font-size:13px;color:#4b5563;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:12px;font-style:italic}

/* Reminder */
.mt-reminder-block{background:#0a0a08;border:1px solid rgba(200,169,110,.12);border-radius:16px;padding:28px;margin-bottom:40px;position:relative;overflow:hidden}
.mt-reminder-block::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(200,169,110,.3),transparent)}
.mt-reminder{font-size:14px;color:#9ca3af;line-height:1.9}

/* Nav */
.mt-nav{display:flex;gap:12px;justify-content:flex-end}
.mt-nav-secondary,.mt-nav-primary{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:12px 24px;border-radius:10px;transition:all .18s}
.mt-nav-secondary{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.mt-nav-secondary:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.mt-nav-primary{color:#f0f0f8;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.05)}
.mt-nav-primary:hover{background:rgba(255,255,255,.1)}

@media(max-width:480px){.mt-section{padding:20px 16px}.mt-nav{flex-direction:column}}
`;


