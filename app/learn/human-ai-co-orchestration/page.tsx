// app/learn/human-ai-co-orchestration/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Learn",
    badge: "学习中心 · 人机协同",
    title: "确保你在「正确的认知状态」下做决定",
    tagline: "人机协同不是效率问题，",
    tagline2: "而是判断主权问题。",
    sections: [
      {
        num: "01",
        heading: "大多数决策错误，不是信息不够",
        body: "你不是因为不够聪明而做出错误决定。大多数决策错误，发生在一个更隐蔽的地方：你在状态不对的时候做了决定。疲惫的时候，你倾向于选择最熟悉的路径。焦虑的时候，你把风险估计得更高或更低。被外部压力驱动的时候，你以为自己在主动决策，实际上是在被动响应。",
      },
      {
        num: "02",
        heading: "什么是「正确的认知状态」",
        body: "不是冷静，不是自信，不是情绪稳定。正确的认知状态是可以被测量的结构：你的内驱力（∇Φ）是否清晰？外部压力（Σ）是否被你真实感知？你的实际能力（●）是否支撑得起你想走的路径？当三者之间存在严重张力而你没有意识到时，任何决定都是在沙基上建房子。",
      },
      {
        num: "03",
        heading: "AI 在这里能做什么，不能做什么",
        body: "AI 能做的：在你开口之前，先问你一个你没想到的问题。把你没有说出来的假设变成可见的东西。提供结构性的反向论证。AI 不能做的：替你判断这个决定对不对。替你承担后果。知道你真正在意什么。真正的协同发生在中间：你保留判断主权，AI 负责挑战你的判断过程。",
      },
      {
        num: "04",
        heading: "自主意识是可以训练的",
        body: "先学会看见自己的状态（Mirror），再学会在结构化信息里识别信号（IRM），然后在 Cockpit 里看到三力场的整体图景——这时候，你才具备了进入真正协同的前提。Adjustment Engine 在你已经有状态自知的基础上，用 AI 的挑战机制帮你把判断推进到更深的地方。决策是你的，AI 是镜子，不是舵手。",
      },
    ],
    moments_title: "五个关键时刻",
    moments: [
      { num: "01", label: "扩展视野", desc: "你已经有方向，但不确定是否漏掉了什么。让 AI 生成你没考虑过的选项或反例。" },
      { num: "02", label: "挑战假设", desc: "你即将做重要决定，但说不清楚它建立在什么前提上。让 AI 把隐含假设逐一显现。" },
      { num: "03", label: "压力测试", desc: "你已经有结论，想知道它在极端情境下是否还成立。让 AI 构造最坏的场景。" },
      { num: "04", label: "必须自己决定", desc: "涉及不可逆后果或核心价值判断时。此时关掉 AI，安静地问自己：我的判断是什么？" },
      { num: "05", label: "复盘", desc: "决定已经做出，结果已经发生。让 AI 帮你还原决策时的结构，理解状态如何影响了判断。" },
    ],
    case_label: "真实案例",
    case_title: "GENSIYO-Health · 一次完整的 Adjustment Engine 对话",
    case_intro: "以下是一次真实对话的完整记录。用户带着一个模糊的想法进入，经过三轮结构化挑战，形成了清晰的自主结论。",
    case_rounds: [
      {
        round: "01 · 说清楚这个决策",
        q: "你现在正在面对的那个具体决策是什么？请用一句话说清楚。",
        a: "创建根据应用场景的 app，例如 GENSIYO-Health。",
      },
      {
        round: "02 · AI 挑战你的假设",
        q: "你的假设是「从个体经验建模能提高医患交流效率并支持个人决策」。那我问你相反的情况：如果病人过度依赖自己的结构化记录和个人判断，是否可能因为缺乏专业医学知识而误读症状、延误治疗？你如何确定患者的个人决策框架不会与医疗专业判断产生冲突？",
        a: "GENSIYO-Health 不替代专业医生，只是在不确定中，托住整个决策过程。",
      },
      {
        round: "03 · 形成你的结论",
        q: "考虑到你的高内驱力（∇Φ=80）和当前的外部压力（Σ=65），以及你刚才对「托住决策过程而非替代专业判断」的界定——你认为现在就做这个决定是合适的时机，还是需要先验证一些前提条件？",
        a: "无需现在就做这个决定，现在仍然是一个需要设计思考的过程。",
      },
    ],
    case_snapshot: "认知状态快照：∇Φ 内驱力 80 · Σ 外部压力 65 · ● 能力 55 · ◈ 核心稳定",
    case_saved: "结论已存入 Replay · 可随时回顾决策轨迹",
    case_note: "这不是一个关于 GENSIYO-Health 的决定。这是一次关于判断时机的决定——AI 帮用户识别出「现在还不是时候」，而不是推动他做一个过早的承诺。",
    closing: "GENSIYO 不是 AI 工具。它是人机决策系统的治理层。",
    cta_primary: "进入 Adjustment Engine →",
    cta_primary_href: "/adjustment",
    cta_secondary: "进入 Mirror →",
    cta_secondary_href: "/mirror",
  },

  en: {
    back: "← Learn",
    badge: "Learning Center · Human–AI Co-Orchestration",
    title: "Make Decisions Only When You're in the Right Cognitive State",
    tagline: "Human–AI co-orchestration is not an efficiency problem.",
    tagline2: "It is a question of decision sovereignty.",
    sections: [
      {
        num: "01",
        heading: "Most decision errors aren't caused by lack of information",
        body: "You're not making bad decisions because you're not smart enough. Most decision errors happen somewhere more hidden: you made the decision when your state was wrong. When tired, you gravitate toward the most familiar path. When anxious, you over- or underestimate risk. When driven by external pressure, you think you're deciding actively—but you're actually responding passively.",
      },
      {
        num: "02",
        heading: "What is the 'right cognitive state'?",
        body: "Not calm. Not confident. Not emotionally stable. The right cognitive state is a measurable structure: Is your internal drive (∇Φ) clear? Is external pressure (Σ) genuinely perceived rather than suppressed or amplified? Does your actual capacity (●) support the path you want to take? When these three are in serious tension and you haven't noticed, any decision is built on sand.",
      },
      {
        num: "03",
        heading: "What AI can and cannot do here",
        body: "AI can: ask you a question you hadn't thought of before you speak. Make your unstated assumptions visible. Provide a structural counter-argument where you've already drawn a conclusion. AI cannot: judge whether your decision is right. Bear the consequences for you. Know what you truly care about. Real co-orchestration happens in between: you retain decision sovereignty, AI is responsible for challenging your judgment process.",
      },
      {
        num: "04",
        heading: "Decision autonomy is trainable",
        body: "First learn to see your own state (Mirror). Then learn to identify signals in structured information (IRM). Then see your three force fields as a whole in the Cockpit—only then do you have the prerequisite for genuine co-orchestration. Adjustment Engine, built on your state self-knowledge, uses AI's challenge mechanism to push your judgment deeper. The decision is yours. AI is a mirror, not a helmsman.",
      },
    ],
    moments_title: "Five Critical Moments",
    moments: [
      { num: "01", label: "Expand perspective", desc: "You already have a direction but aren't sure if you've missed something. Ask AI to generate options or counterexamples you haven't considered." },
      { num: "02", label: "Challenge assumptions", desc: "You're about to make an important decision but can't articulate what premises it rests on. Ask AI to surface your hidden assumptions one by one." },
      { num: "03", label: "Stress test", desc: "You already have a conclusion and want to know if it holds under extreme conditions. Ask AI to construct the worst-case scenario." },
      { num: "04", label: "You must decide alone", desc: "When irreversible consequences or core value judgments are involved. Turn off AI. Ask yourself quietly: what is my judgment?" },
      { num: "05", label: "Replay", desc: "The decision has been made, the outcome has arrived. Ask AI to reconstruct the decision structure, not to judge right or wrong, but to understand how your state shaped your judgment." },
    ],
    case_label: "Real Case",
    case_title: "GENSIYO-Health · A Complete Adjustment Engine Dialogue",
    case_intro: "The following is a complete record of a real dialogue. The user entered with a vague idea, and through three rounds of structured challenge, formed a clear autonomous conclusion.",
    case_rounds: [
      {
        round: "01 · Name the decision",
        q: "What specific decision are you facing right now? One sentence.",
        a: "Create an app based on application scenarios, for example GENSIYO-Health.",
      },
      {
        round: "02 · AI challenges your assumption",
        q: "Your assumption is that modeling from individual experience can improve medical communication and support personal decisions. Let me ask the opposite: if a patient over-relies on their structured records and personal judgment, could they misread symptoms or delay treatment due to lack of medical expertise? How do you ensure the personal decision framework won't conflict with professional medical judgment?",
        a: "GENSIYO-Health does not replace professional doctors. It only holds the entire decision process together in uncertainty.",
      },
      {
        round: "03 · Form your conclusion",
        q: "Given your high internal drive (∇Φ=80) and current external pressure (Σ=65), and your definition of holding the decision process rather than replacing professional judgment — do you think now is the right time to make this decision, or do you need to verify some preconditions first?",
        a: "No need to make this decision now. This is still a process that requires design thinking.",
      },
    ],
    case_snapshot: "Cognitive state snapshot: ∇Φ Drive 80 · Σ Pressure 65 · ● Capacity 55 · ◈ Core Stable",
    case_saved: "Conclusion saved to Replay · Decision trajectory available for review",
    case_note: "This was not a decision about GENSIYO-Health. It was a decision about timing — AI helped the user recognize that now is not the right moment, rather than pushing toward a premature commitment.",
    closing: "GENSIYO is not an AI tool. It is a governance layer for human–AI decision systems.",
    cta_primary: "Enter Adjustment Engine →",
    cta_primary_href: "/adjustment",
    cta_secondary: "Enter Mirror →",
    cta_secondary_href: "/mirror",
  },

  de: {
    back: "← Lernen",
    badge: "Lernzentrum · Mensch-KI-Kollaboration",
    title: "Entscheiden Sie nur im richtigen kognitiven Zustand",
    tagline: "Mensch-KI-Kollaboration ist keine Effizienzfrage.",
    tagline2: "Es ist eine Frage der Entscheidungssouveränität.",
    sections: [
      {
        num: "01",
        heading: "Die meisten Entscheidungsfehler entstehen nicht durch Informationsmangel",
        body: "Sie treffen keine schlechten Entscheidungen, weil Sie nicht intelligent genug sind. Die meisten Entscheidungsfehler passieren an einem versteckteren Ort: Sie haben entschieden, als Ihr Zustand falsch war. Wenn Sie müde sind, wählen Sie den vertrautesten Weg. Wenn Sie ängstlich sind, schätzen Sie Risiken zu hoch oder zu niedrig ein. Wenn Sie von externem Druck getrieben werden, glauben Sie aktiv zu entscheiden—aber Sie reagieren nur passiv.",
      },
      {
        num: "02",
        heading: "Was ist der «richtige kognitive Zustand»?",
        body: "Nicht Ruhe. Nicht Selbstvertrauen. Nicht emotionale Stabilität. Der richtige kognitive Zustand ist eine messbare Struktur: Ist Ihr innerer Antrieb (∇Φ) klar? Wird der externe Druck (Σ) wirklich wahrgenommen? Trägt Ihre tatsächliche Kapazität (●) den Weg, den Sie gehen möchten? Wenn diese drei in ernsthafter Spannung stehen und Sie es nicht bemerkt haben, wird jede Entscheidung auf Sand gebaut.",
      },
      {
        num: "03",
        heading: "Was KI hier kann und nicht kann",
        body: "KI kann: eine Frage stellen, die Sie noch nicht bedacht haben. Ihre unausgesprochenen Annahmen sichtbar machen. Ein strukturelles Gegenargument liefern. KI kann nicht: beurteilen, ob Ihre Entscheidung richtig ist. Die Konsequenzen für Sie tragen. Wissen, was Ihnen wirklich wichtig ist. Echte Kollaboration entsteht dazwischen: Sie behalten die Entscheidungssouveränität, KI ist für die Herausforderung Ihres Urteilsprozesses verantwortlich.",
      },
      {
        num: "04",
        heading: "Entscheidungsautonomie ist trainierbar",
        body: "Lernen Sie zuerst, Ihren eigenen Zustand zu sehen (Mirror). Dann lernen Sie, Signale in strukturierten Informationen zu erkennen (IRM). Dann sehen Sie Ihre drei Kraftfelder als Ganzes im Cockpit—erst dann haben Sie die Voraussetzung für echte Kollaboration. Adjustment Engine nutzt auf der Grundlage Ihres Zustands-Selbstwissens den Herausforderungsmechanismus der KI, um Ihr Urteil zu vertiefen. Die Entscheidung ist Ihre. KI ist ein Spiegel, kein Steuermann.",
      },
    ],
    moments_title: "Fünf entscheidende Momente",
    moments: [
      { num: "01", label: "Perspektive erweitern", desc: "Sie haben bereits eine Richtung, sind aber unsicher, ob Sie etwas übersehen haben. Bitten Sie KI, Optionen oder Gegenbeispiele zu generieren." },
      { num: "02", label: "Annahmen hinterfragen", desc: "Sie stehen vor einer wichtigen Entscheidung, können aber nicht artikulieren, auf welchen Prämissen sie beruht. Bitten Sie KI, Ihre versteckten Annahmen sichtbar zu machen." },
      { num: "03", label: "Stresstest", desc: "Sie haben bereits eine Schlussfolgerung und möchten wissen, ob sie unter extremen Bedingungen standhält. Bitten Sie KI, das schlimmste Szenario zu konstruieren." },
      { num: "04", label: "Sie müssen allein entscheiden", desc: "Bei irreversiblen Konsequenzen oder Kernwertentscheidungen. Schalten Sie KI aus. Fragen Sie sich still: Was ist mein Urteil?" },
      { num: "05", label: "Rückblick", desc: "Die Entscheidung ist gefallen, das Ergebnis eingetreten. Bitten Sie KI, die Entscheidungsstruktur zu rekonstruieren—nicht um Recht oder Unrecht zu beurteilen, sondern um zu verstehen, wie Ihr Zustand Ihr Urteil geprägt hat." },
    ],
    case_label: "Echtes Fallbeispiel",
    case_title: "GENSIYO-Health · Ein vollständiger Adjustment Engine Dialog",
    case_intro: "Dies ist eine vollständige Aufzeichnung eines echten Dialogs. Der Benutzer trat mit einer vagen Idee ein und bildete durch drei Runden strukturierter Herausforderung eine klare autonome Schlussfolgerung.",
    case_rounds: [
      {
        round: "01 · Entscheidung benennen",
        q: "Welche konkrete Entscheidung stehen Sie gerade gegenüber? Bitte in einem Satz.",
        a: "Eine App basierend auf Anwendungsszenarien erstellen, zum Beispiel GENSIYO-Health.",
      },
      {
        round: "02 · KI hinterfragt Ihre Annahme",
        q: "Ihre Annahme ist, dass die Modellierung aus individueller Erfahrung die medizinische Kommunikation verbessern und persönliche Entscheidungen unterstützen kann. Gegenfrage: Könnte ein Patient, der sich zu sehr auf seine strukturierten Aufzeichnungen verlässt, Symptome falsch deuten oder die Behandlung verzögern? Wie stellen Sie sicher, dass das persönliche Entscheidungsframework nicht mit professionellem medizinischen Urteil in Konflikt gerät?",
        a: "GENSIYO-Health ersetzt keine professionellen Ärzte. Es hält nur den gesamten Entscheidungsprozess in der Unsicherheit zusammen.",
      },
      {
        round: "03 · Schlussfolgerung bilden",
        q: "Angesichts Ihres hohen inneren Antriebs (∇Φ=80) und des aktuellen externen Drucks (Σ=65) — ist jetzt der richtige Zeitpunkt für diese Entscheidung, oder müssen Sie erst einige Voraussetzungen überprüfen?",
        a: "Es besteht keine Notwendigkeit, diese Entscheidung jetzt zu treffen. Dies ist noch ein Prozess, der Designdenken erfordert.",
      },
    ],
    case_snapshot: "Kognitiver Zustandsschnappschuss: ∇Φ Antrieb 80 · Σ Druck 65 · ● Kapazität 55 · ◈ Kern Stabil",
    case_saved: "Schlussfolgerung in Replay gespeichert · Entscheidungsverlauf jederzeit abrufbar",
    case_note: "Dies war keine Entscheidung über GENSIYO-Health. Es war eine Entscheidung über den Zeitpunkt — KI half dem Benutzer zu erkennen, dass jetzt nicht der richtige Moment ist.",
    closing: "GENSIYO ist kein KI-Tool. Es ist eine Governance-Schicht für Mensch-KI-Entscheidungssysteme.",
    cta_primary: "Adjustment Engine öffnen →",
    cta_primary_href: "/adjustment",
    cta_secondary: "Mirror öffnen →",
    cta_secondary_href: "/mirror",
  },
};

export default async function HumanAICoOrchestrationPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="co-root">
        <div className="co-inner">

          <Link href="/learn" className="co-back">{t.back}</Link>

          <span className="co-badge">{t.badge}</span>
          <h1 className="co-title">{t.title}</h1>

          <div className="co-tagline-block">
            <p className="co-tagline1">{t.tagline}</p>
            <p className="co-tagline2">{t.tagline2}</p>
          </div>

          {/* Four sections */}
          <div className="co-sections">
            {t.sections.map((s) => (
              <div key={s.num} className="co-section">
                <div className="co-section-num">{s.num}</div>
                <div className="co-section-body">
                  <h2 className="co-section-heading">{s.heading}</h2>
                  <p className="co-section-text">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Five critical moments */}
          <div className="co-moments">
            <div className="co-moments-title">{t.moments_title}</div>
            {t.moments.map((m) => (
              <div key={m.num} className="co-moment">
                <span className="co-moment-num">{m.num}</span>
                <div className="co-moment-body">
                  <div className="co-moment-label">{m.label}</div>
                  <div className="co-moment-desc">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Case study */}
          <div className="co-case">
            <div className="co-moments-title">{t.case_label}</div>
            <h2 className="co-section-heading" style={{marginBottom: "12px"}}>{t.case_title}</h2>
            <p style={{fontSize: "13px", color: "rgba(232,228,220,0.55)", fontFamily: "'DM Mono', monospace", lineHeight: 1.8, marginBottom: "24px", letterSpacing: "0.02em"}}>{t.case_intro}</p>
            {t.case_rounds.map((r: any, i: number) => (
              <div key={i} className="co-case-round">
                <div className="co-case-round-label">{r.round}</div>
                <div className="co-case-q">{r.q}</div>
                <div className="co-case-a">{r.a}</div>
              </div>
            ))}
            <div className="co-case-snapshot">{t.case_snapshot}</div>
            <div className="co-case-saved">✓ {t.case_saved}</div>
            <p className="co-case-note">{t.case_note}</p>
          </div>

          {/* Closing statement */}
          <div className="co-closing">
            <div className="co-closing-bar" />
            <p className="co-closing-text">{t.closing}</p>
          </div>

          {/* CTAs */}
          <div className="co-ctas">
            <Link href={t.cta_primary_href} className="co-btn-gold">{t.cta_primary}</Link>
            <Link href={t.cta_secondary_href} className="co-btn-ghost">{t.cta_secondary}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,200;9..144,300;9..144,400&family=DM+Mono:wght@300;400&family=Noto+Serif+SC:wght@200;300;400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.co-root{min-height:100vh;background:#09090f;color:#e8e4dc;font-family:'DM Mono',monospace;padding:60px 24px 120px}
.co-inner{max-width:720px;margin:0 auto}

.co-back{font-size:12px;color:#4a4840;text-decoration:none;display:inline-block;margin-bottom:40px;letter-spacing:.08em;transition:color .18s}
.co-back:hover{color:#c8a96e}

.co-badge{display:inline-block;font-family:'DM Mono',monospace;font-size:10px;font-weight:400;letter-spacing:.18em;text-transform:uppercase;color:#c8a96e;background:rgba(200,169,110,.07);border:1px solid rgba(200,169,110,.2);padding:4px 14px;margin-bottom:20px}

.co-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(26px,5vw,44px);font-weight:300;letter-spacing:-.01em;color:#f0ece4;line-height:1.2;margin-bottom:28px}

.co-tagline-block{border-left:2px solid rgba(200,169,110,.3);padding-left:18px;margin-bottom:48px}
.co-tagline1{font-size:15px;color:#e8e4dc;margin-bottom:6px;line-height:1.6;font-family:'DM Mono',monospace}
.co-tagline2{font-size:15px;color:#c8a96e;line-height:1.6;font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:300}

/* Sections */
.co-sections{display:flex;flex-direction:column;gap:0;margin-bottom:48px;border-top:1px solid #1a1a22}
.co-section{display:grid;grid-template-columns:48px 1fr;gap:0 24px;padding:28px 0;border-bottom:1px solid #1a1a22}
.co-section-num{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.18em;color:#c8a96e;padding-top:4px}
.co-section-heading{font-family:'Fraunces',Georgia,serif;font-size:18px;font-weight:300;color:#f0ece4;margin-bottom:12px;line-height:1.3}
.co-section-text{font-size:13px;color:rgba(232,228,220,.65);line-height:1.85;letter-spacing:.02em}

/* Five moments */
.co-moments{background:#0d0d14;border:1px solid #1a1a22;padding:28px;margin-bottom:40px}
.co-moments-title{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#4a4840;margin-bottom:20px}
.co-moment{display:flex;gap:20px;align-items:flex-start;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.co-moment:last-child{border-bottom:none;padding-bottom:0}
.co-moment-num{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.15em;color:#c8a96e;min-width:24px;padding-top:2px}
.co-moment-label{font-family:'Fraunces',Georgia,serif;font-size:15px;font-weight:300;color:#e8e4dc;margin-bottom:5px}
.co-moment-desc{font-size:12px;color:rgba(232,228,220,.5);line-height:1.75;letter-spacing:.02em}

/* Closing */
.co-case{background:#0d0d14;border:1px solid rgba(200,169,110,.12);padding:28px;margin-bottom:40px}
.co-case-round{margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.05)}
.co-case-round:last-child{border-bottom:none;margin-bottom:12px}
.co-case-round-label{font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.18em;color:#c8a96e;text-transform:uppercase;margin-bottom:10px}
.co-case-q{font-size:12px;color:rgba(232,228,220,.5);line-height:1.8;margin-bottom:10px;padding-left:12px;border-left:1px solid rgba(200,169,110,.2);font-style:italic}
.co-case-a{font-size:13px;color:rgba(232,228,220,.8);line-height:1.8;padding:10px 14px;background:rgba(200,169,110,.04);border:1px solid rgba(200,169,110,.1)}
.co-case-snapshot{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.1em;color:rgba(200,169,110,.6);margin:16px 0 8px;padding:10px 14px;border:1px solid rgba(200,169,110,.1)}
.co-case-saved{font-size:11px;color:rgba(52,211,153,.6);font-family:'DM Mono',monospace;letter-spacing:.1em;margin-bottom:16px;display:flex;align-items:center;gap:8px}
.co-case-note{font-size:12px;color:rgba(232,228,220,.4);line-height:1.8;font-style:italic;border-left:2px solid rgba(200,169,110,.15);padding-left:14px}
.co-closing{display:flex;align-items:flex-start;gap:20px;margin-bottom:40px;padding:24px 0;border-top:1px solid rgba(200,169,110,.2)}
.co-closing-bar{width:3px;min-height:48px;background:linear-gradient(to bottom,#c8a96e,transparent);flex-shrink:0}
.co-closing-text{font-family:'Fraunces',Georgia,serif;font-size:clamp(15px,2.5vw,19px);font-weight:300;color:#c8a96e;font-style:italic;line-height:1.6}

/* CTAs */
.co-ctas{display:flex;gap:12px;flex-wrap:wrap}
.co-btn-gold{display:inline-block;padding:11px 24px;background:#c8a96e;color:#0a0806;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:opacity .2s,transform .2s}
.co-btn-gold:hover{opacity:.85;transform:translateY(-1px)}
.co-btn-ghost{display:inline-block;padding:11px 24px;background:transparent;color:#6a6860;border:1px solid #2a2a38;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:all .2s}
.co-btn-ghost:hover{border-color:rgba(200,169,110,.4);color:#c8a96e}

@media(max-width:480px){
  .co-section{grid-template-columns:36px 1fr;gap:0 16px}
  .co-ctas{flex-direction:column}
}
`;
