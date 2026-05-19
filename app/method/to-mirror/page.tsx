// app/method/to-mirror/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Method",
    badge: "Method · Mirror",
    status: "FROZEN",
    title: "从 Method 到 Mirror",
    subtitle: "当制度遇见状态",
    intro1: "Method 管理决策。",
    intro2: "Mirror 映射状态。",
    intro3: "两者功能不同，必须按正确顺序使用。",

    why_title: "为什么需要 Mirror",
    why_assumes: "Method 默认：",
    why_assumes_items: [
      "人处于相对冷静状态",
      "注意力未被劫持",
      "恐惧与紧迫感可控",
      "仍具备反思能力",
    ],
    why_close: "Mirror 正是为这些前提不再确定的时刻而存在。",
    why_q: "当前状态是否适合做出不可逆决策？",
    why_q_label: "Mirror 只回答一个问题",

    does_title: "Mirror 做什么，不做什么",
    does_will: "Mirror 会",
    does_will_items: [
      "显示认知与情绪加速",
      "暴露极化的早期信号",
      "判断决策条件是否在恶化",
      "提供合法的减速与暂停理由",
    ],
    does_not: "Mirror 不会",
    does_not_items: [
      "评判人格",
      "打分能力",
      "预测行为",
      "告诉你该怎么决定",
    ],
    does_close: "Mirror 映射的是状态，不是人。",

    when_use_title: "何时应先使用 Mirror",
    when_use_intro: "在以下情形下，请先使用 Mirror，而不是 Method：",
    when_use_items: [
      "紧迫感主导讨论",
      "情绪异常强烈",
      "注意力被严重分散",
      "分歧开始道德化",
      "退出变得'不可接受'",
    ],
    when_use_close: "如果你不确定自己是否足够冷静使用 Method，Mirror 应该先行。",

    when_not_title: "何时不应使用 Mirror",
    when_not_intro: "请不要将 Mirror 用于：",
    when_not_items: [
      "为既定决策背书",
      "强迫他人认同",
      "给他人贴标签",
      "加速推进结果",
      "监控或合规审查",
    ],
    when_not_close: "那样会使 Mirror 失去安全功能。",

    collab_title: "Mirror 与 Method 的协作",
    collab_items: [
      { label: "Mirror", desc: "检查条件" },
      { label: "Method", desc: "管理决策" },
    ],
    collab_notes: [
      "Mirror 保护状态。Method 保护时刻。",
      "没有 Mirror，Method 会变成形式。",
      "没有 Method，Mirror 会变成自我安抚。",
      "二者共同作用，才能在不依赖个人完美的情况下，避免不可逆伤害。",
    ],

    cta_title: "继续",
    cta_if1: "如果你是在承诺前检查当前状态，可以继续。",
    cta_mirror: "进入 Mirror 检查",
    cta_mirror_href: "/mirror",
    cta_if2: "如果状态已稳定，请回到 Method。",
    cta_method: "返回 Method",
    cta_method_href: "/method",
  },

  en: {
    back: "← Method",
    badge: "Method · Mirror",
    status: "FROZEN",
    title: "From Method to Mirror",
    subtitle: "When framework meets state",
    intro1: "Method governs decisions.",
    intro2: "Mirror maps state.",
    intro3: "They serve different functions and must be used in the correct order.",

    why_title: "Why Mirror Is Needed",
    why_assumes: "Method assumes:",
    why_assumes_items: [
      "The person is in a relatively calm state",
      "Attention has not been hijacked",
      "Fear and urgency are manageable",
      "Capacity for reflection remains",
    ],
    why_close: "Mirror exists precisely for the moments when these assumptions are no longer certain.",
    why_q: "Is the current state suitable for making an irreversible decision?",
    why_q_label: "Mirror answers only one question",

    does_title: "What Mirror Does and Does Not Do",
    does_will: "Mirror will",
    does_will_items: [
      "Show cognitive and emotional acceleration",
      "Expose early signs of polarisation",
      "Assess whether decision conditions are deteriorating",
      "Provide legitimate grounds for slowing down or pausing",
    ],
    does_not: "Mirror will not",
    does_not_items: [
      "Judge character",
      "Score capability",
      "Predict behaviour",
      "Tell you what to decide",
    ],
    does_close: "Mirror maps state — not the person.",

    when_use_title: "When to Use Mirror First",
    when_use_intro: "In the following situations, use Mirror before Method:",
    when_use_items: [
      "Urgency is dominating the discussion",
      "Emotions are unusually intense",
      "Attention is severely fragmented",
      "Disagreements are becoming morally charged",
      "Exiting has become 'unacceptable'",
    ],
    when_use_close: "If you are unsure whether you are calm enough to use Method, Mirror should come first.",

    when_not_title: "When Not to Use Mirror",
    when_not_intro: "Please do not use Mirror to:",
    when_not_items: [
      "Endorse a decision already made",
      "Compel others to agree",
      "Label others",
      "Accelerate outcomes",
      "Monitor or audit for compliance",
    ],
    when_not_close: "Doing so would strip Mirror of its protective function.",

    collab_title: "How Mirror and Method Work Together",
    collab_items: [
      { label: "Mirror", desc: "Checks conditions" },
      { label: "Method", desc: "Governs decisions" },
    ],
    collab_notes: [
      "Mirror protects state. Method protects the moment.",
      "Without Mirror, Method becomes formality.",
      "Without Method, Mirror becomes self-soothing.",
      "Together, they enable avoidance of irreversible harm without depending on individual perfection.",
    ],

    cta_title: "Continue",
    cta_if1: "If you are checking your current state before making a commitment, you may continue.",
    cta_mirror: "Enter Mirror Check",
    cta_mirror_href: "/mirror",
    cta_if2: "If your state is already stable, return to Method.",
    cta_method: "Return to Method",
    cta_method_href: "/method",
  },

  de: {
    back: "← Method",
    badge: "Method · Mirror",
    status: "FROZEN",
    title: "Von Method zu Mirror",
    subtitle: "Wenn Rahmen auf Zustand trifft",
    intro1: "Method steuert Entscheidungen.",
    intro2: "Mirror bildet Zustand ab.",
    intro3: "Sie haben unterschiedliche Funktionen und müssen in der richtigen Reihenfolge verwendet werden.",

    why_title: "Warum Mirror benötigt wird",
    why_assumes: "Method setzt voraus:",
    why_assumes_items: [
      "Die Person befindet sich in einem relativ ruhigen Zustand",
      "Aufmerksamkeit wurde nicht entführt",
      "Angst und Dringlichkeit sind beherrschbar",
      "Reflexionsfähigkeit bleibt erhalten",
    ],
    why_close: "Mirror existiert genau für die Momente, in denen diese Annahmen nicht mehr sicher sind.",
    why_q: "Ist der aktuelle Zustand geeignet, eine irreversible Entscheidung zu treffen?",
    why_q_label: "Mirror beantwortet nur eine Frage",

    does_title: "Was Mirror tut und nicht tut",
    does_will: "Mirror wird",
    does_will_items: [
      "Kognitive und emotionale Beschleunigung anzeigen",
      "Frühe Anzeichen von Polarisierung aufdecken",
      "Beurteilen, ob sich Entscheidungsbedingungen verschlechtern",
      "Legitime Gründe zum Verlangsamen oder Pausieren liefern",
    ],
    does_not: "Mirror wird nicht",
    does_not_items: [
      "Charakter beurteilen",
      "Fähigkeiten bewerten",
      "Verhalten vorhersagen",
      "Sagen, was zu entscheiden ist",
    ],
    does_close: "Mirror bildet den Zustand ab — nicht die Person.",

    when_use_title: "Wann Mirror zuerst verwenden",
    when_use_intro: "In folgenden Situationen Mirror vor Method verwenden:",
    when_use_items: [
      "Dringlichkeit dominiert die Diskussion",
      "Emotionen sind ungewöhnlich intensiv",
      "Aufmerksamkeit ist stark zersplittert",
      "Meinungsverschiedenheiten werden moralisch aufgeladen",
      "Ausstieg ist 'inakzeptabel' geworden",
    ],
    when_use_close: "Wenn du unsicher bist, ob du ruhig genug bist, um Method zu verwenden, sollte Mirror zuerst kommen.",

    when_not_title: "Wann Mirror nicht verwenden",
    when_not_intro: "Bitte Mirror nicht verwenden um:",
    when_not_items: [
      "Eine bereits getroffene Entscheidung zu billigen",
      "Andere zur Zustimmung zu zwingen",
      "Andere zu etikettieren",
      "Ergebnisse zu beschleunigen",
      "Zu überwachen oder auf Compliance zu prüfen",
    ],
    when_not_close: "Dadurch würde Mirror seine Schutzfunktion verlieren.",

    collab_title: "Wie Mirror und Method zusammenwirken",
    collab_items: [
      { label: "Mirror", desc: "Prüft Bedingungen" },
      { label: "Method", desc: "Steuert Entscheidungen" },
    ],
    collab_notes: [
      "Mirror schützt den Zustand. Method schützt den Moment.",
      "Ohne Mirror wird Method zur Formalität.",
      "Ohne Method wird Mirror zur Selbstberuhigung.",
      "Gemeinsam ermöglichen sie die Vermeidung irreversibler Schäden ohne individuelle Perfektion.",
    ],

    cta_title: "Fortfahren",
    cta_if1: "Wenn du deinen aktuellen Zustand vor einer Verpflichtung prüfst, kannst du fortfahren.",
    cta_mirror: "Mirror-Prüfung betreten",
    cta_mirror_href: "/mirror",
    cta_if2: "Wenn dein Zustand bereits stabil ist, kehre zu Method zurück.",
    cta_method: "Zu Method zurückkehren",
    cta_method_href: "/method",
  },
};

export default async function ToMirrorPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="tm-root">
        <div className="tm-inner">

          {/* Header */}
          <Link href="/method" className="tm-back">{t.back}</Link>
          <div className="tm-header-top">
            <span className="tm-badge">{t.badge}</span>
            <span className="tm-status">{t.status}</span>
          </div>
          <h1 className="tm-title">{t.title}</h1>
          <p className="tm-subtitle">{t.subtitle}</p>

          {/* Intro */}
          <div className="tm-intro-block">
            <p className="tm-intro-line tm-method-line">{t.intro1}</p>
            <p className="tm-intro-line tm-mirror-line">{t.intro2}</p>
            <p className="tm-intro-note">{t.intro3}</p>
          </div>

          {/* Why Mirror */}
          <div className="tm-section">
            <div className="tm-section-label">{t.why_title}</div>
            <p className="tm-body tm-mb">{t.why_assumes}</p>
            <ul className="tm-list tm-mb">
              {t.why_assumes_items.map((item, i) => (
                <li key={i} className="tm-item">
                  <span className="tm-dot" style={{color:"#6b7280"}}>·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="tm-close-italic">{t.why_close}</p>
            <div className="tm-q-block">
              <div className="tm-q-label">{t.why_q_label}</div>
              <p className="tm-q">{t.why_q}</p>
            </div>
          </div>

          {/* Does / Does not */}
          <div className="tm-two-col">
            <div className="tm-col-card tm-will-card">
              <div className="tm-col-label" style={{color:"#34d399"}}>{t.does_will}</div>
              <ul className="tm-list">
                {t.does_will_items.map((item, i) => (
                  <li key={i} className="tm-item">
                    <span style={{color:"#34d399", flexShrink:0}}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="tm-col-card tm-wont-card">
              <div className="tm-col-label" style={{color:"#fca5a5"}}>{t.does_not}</div>
              <ul className="tm-list">
                {t.does_not_items.map((item, i) => (
                  <li key={i} className="tm-item">
                    <span style={{color:"#fca5a5", flexShrink:0}}>×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="tm-two-col-note">{t.does_close}</p>

          {/* When to use first */}
          <div className="tm-section tm-when-section">
            <div className="tm-section-label" style={{color:"#fbbf24"}}>{t.when_use_title}</div>
            <p className="tm-body tm-mb">{t.when_use_intro}</p>
            <ul className="tm-list tm-mb">
              {t.when_use_items.map((item, i) => (
                <li key={i} className="tm-item">
                  <span className="tm-dot" style={{color:"#fbbf24"}}>—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="tm-close-italic">{t.when_use_close}</p>
          </div>

          {/* When NOT to use */}
          <div className="tm-section tm-not-section">
            <div className="tm-section-label" style={{color:"#fca5a5"}}>{t.when_not_title}</div>
            <p className="tm-body tm-mb">{t.when_not_intro}</p>
            <ul className="tm-list tm-mb">
              {t.when_not_items.map((item, i) => (
                <li key={i} className="tm-item">
                  <span className="tm-dot" style={{color:"#fca5a5"}}>—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="tm-close-italic">{t.when_not_close}</p>
          </div>

          {/* Collaboration */}
          <div className="tm-section">
            <div className="tm-section-label">{t.collab_title}</div>
            <div className="tm-collab-row">
              {t.collab_items.map((c, i) => (
                <div key={i} className="tm-collab-item">
                  <span className="tm-collab-label">{c.label}</span>
                  <span className="tm-collab-arrow">→</span>
                  <span className="tm-collab-desc">{c.desc}</span>
                </div>
              ))}
            </div>
            <div className="tm-collab-notes">
              {t.collab_notes.map((note, i) => (
                <p key={i} className="tm-collab-note">{note}</p>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="tm-cta-block">
            <div className="tm-section-label">{t.cta_title}</div>
            <div className="tm-cta-row">
              <div className="tm-cta-option tm-cta-mirror">
                <p className="tm-cta-if">{t.cta_if1}</p>
                <Link href={t.cta_mirror_href} className="tm-cta-btn tm-btn-mirror">
                  → {t.cta_mirror}
                </Link>
              </div>
              <div className="tm-cta-option tm-cta-method">
                <p className="tm-cta-if">{t.cta_if2}</p>
                <Link href={t.cta_method_href} className="tm-cta-btn tm-btn-method">
                  → {t.cta_method}
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.tm-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.tm-inner{max-width:720px;margin:0 auto}

.tm-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.tm-back:hover{color:#f0f0f8}

.tm-header-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.tm-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.tm-status{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}

.tm-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px;line-height:1.15}
.tm-subtitle{font-size:14px;color:#6b7280;margin-bottom:32px}

/* Intro */
.tm-intro-block{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-bottom:28px;border:1px solid rgba(255,255,255,.07);border-radius:14px;overflow:hidden}
.tm-intro-line{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;padding:16px 20px;line-height:1.4}
.tm-method-line{background:#0f0f1a;color:#a78bfa;border-right:1px solid rgba(255,255,255,.07)}
.tm-mirror-line{background:#0a100a;color:#34d399}
.tm-intro-note{grid-column:1/-1;font-size:13px;color:#6b7280;padding:12px 20px;background:#111118;line-height:1.7;border-top:1px solid rgba(255,255,255,.06)}
@media(max-width:480px){.tm-intro-block{grid-template-columns:1fr}.tm-method-line{border-right:none;border-bottom:1px solid rgba(255,255,255,.07)}}

/* Sections */
.tm-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:14px}
.tm-when-section{background:#100f0a;border-color:rgba(251,191,36,.1)}
.tm-not-section{background:#100a0a;border-color:rgba(252,165,165,.1)}
.tm-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.tm-body{font-size:13.5px;color:#9ca3af;line-height:1.75}
.tm-mb{margin-bottom:12px}
.tm-close-italic{font-size:12.5px;color:#6b7280;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:12px;font-style:italic}

.tm-list{list-style:none;display:flex;flex-direction:column;gap:9px}
.tm-item{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:#d1d5db;line-height:1.65}
.tm-dot{flex-shrink:0;font-size:16px;line-height:1.3}

/* Q block */
.tm-q-block{background:#0a0a12;border:1px solid rgba(167,139,250,.15);border-radius:10px;padding:16px 18px;margin-top:14px}
.tm-q-label{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:8px}
.tm-q{font-size:15px;font-weight:500;color:#f0f0f8;line-height:1.65}

/* Two col does/doesnt */
.tm-two-col{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:10px}
@media(max-width:480px){.tm-two-col{grid-template-columns:1fr}}
.tm-col-card{border-radius:14px;padding:20px}
.tm-will-card{background:#0a100a;border:1px solid rgba(52,211,153,.12)}
.tm-wont-card{background:#100a0a;border:1px solid rgba(252,165,165,.1)}
.tm-col-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px}
.tm-two-col-note{font-size:12.5px;color:#4b5563;line-height:1.7;margin-bottom:14px;font-style:italic;padding-left:4px}

/* Collab */
.tm-collab-row{display:flex;flex-direction:column;gap:8px;margin-bottom:16px}
.tm-collab-item{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#0a0a12;border-radius:8px}
.tm-collab-label{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;min-width:70px}
.tm-collab-arrow{color:#374151;font-size:13px}
.tm-collab-desc{font-size:13px;color:#6b7280}
.tm-collab-notes{display:flex;flex-direction:column;gap:6px;border-top:1px solid rgba(255,255,255,.05);padding-top:14px}
.tm-collab-note{font-size:13px;color:#6b7280;line-height:1.75}

/* CTA */
.tm-cta-block{background:#0a0a08;border:1px solid rgba(200,169,110,.15);border-radius:14px;padding:24px;margin-top:8px;position:relative;overflow:hidden}
.tm-cta-block::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(200,169,110,.3),transparent)}
.tm-cta-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:8px}
@media(max-width:540px){.tm-cta-row{grid-template-columns:1fr}}
.tm-cta-option{display:flex;flex-direction:column;gap:12px}
.tm-cta-if{font-size:13px;color:#9ca3af;line-height:1.7}
.tm-cta-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 18px;border-radius:10px;border:1px solid;transition:all .18s;display:inline-block}
.tm-btn-mirror{color:#34d399;border-color:rgba(52,211,153,.3);background:rgba(52,211,153,.07)}
.tm-btn-mirror:hover{background:rgba(52,211,153,.14);border-color:rgba(52,211,153,.5)}
.tm-btn-method{color:#a78bfa;border-color:rgba(167,139,250,.3);background:rgba(167,139,250,.07)}
.tm-btn-method:hover{background:rgba(167,139,250,.14);border-color:rgba(167,139,250,.5)}
`;


