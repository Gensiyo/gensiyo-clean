// app/method/c3r/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Method",
    badge: "Method · C³R",
    title: "C³R 框架",
    subtitle: "使用边界与执行规则",
    tagline: "C³R 不是工具，而是一套强制性的决策安全协议。",
    tagline2: "本页只定义三件事：何时必须使用，何时禁止使用，何时必须停止决策。",
    must_title: "必须触发 Method 的情形",
    must_intro: "只要满足以下任一条件，C³R 即为强制流程：",
    must_items: [
      "决策影响他人的生命、尊严或未来",
      "后果分布明显不对称",
      "决策不可逆或回滚代价极高",
      "责任被集体化或抽象化",
      "时间压力被当作理由使用",
      "道德叙事压制质疑",
    ],
    must_close: "只需一项，即必须进入 Method。",
    forbid_title: "禁止使用 C³R 的情形",
    forbid_intro: "以下情况不应使用 Method：",
    forbid_items: [
      "决策完全可逆",
      "后果仅由自己承担",
      "问题轻微或试验性质",
      "存在真实外部紧急状态",
      "目的是寻求认可或正当性",
    ],
    forbid_close: "滥用 Method 会削弱其保护作用。",
    rules_title: "执行规则（不可协商）",
    rules_intro: "C³R 不是打分表，而是闸门。只要出现以下任一情况，决策必须暂停或终止：",
    rules_items: [
      { check: "Calm 失败", action: "必须延迟", color: "#60a5fa" },
      { check: "Clarity 失败", action: "决策无效", color: "#a78bfa" },
      { check: "Cost 外部化", action: "权力需受限", color: "#fbbf24" },
      { check: "Repairability 过低", action: "提高门槛或停止", color: "#34d399" },
    ],
    rules_close: "信心、动机或地位不能构成例外。",
    exit_title: "退出规则",
    exit_body: "一旦 Method 被触发，却无法完整执行，正确选择是：不做决定。",
    exit_close: "在不可逆风险下，不决策比错误决策更负责任。",
    final_title: "最终约束",
    final_body: "C³R 不优化结果，它保护未来的选择空间。只有接受这一点，才能继续。",
    checks: [
      { label: "Calm", href: "/method/c3r/calm", color: "#60a5fa" },
      { label: "Clarity", href: "/method/c3r/clarity", color: "#a78bfa" },
      { label: "Cost", href: "/method/c3r/cost", color: "#fbbf24" },
      { label: "Repairability", href: "/method/c3r/repairability", color: "#34d399" },
    ],
    prev: "← Method",
    prev_href: "/method",
    mirror: "Mirror →",
    mirror_href: "/mirror",
  },
  en: {
    back: "← Method",
    badge: "Method · C³R",
    title: "C³R Framework",
    subtitle: "Usage Boundaries and Execution Rules",
    tagline: "C³R is not a tool — it is a mandatory decision safety protocol.",
    tagline2: "This page defines only three things: when it must be used, when it is forbidden, and when decisions must stop.",
    must_title: "Situations That Must Trigger Method",
    must_intro: "If any of the following conditions are met, C³R is a mandatory process:",
    must_items: [
      "Decision affects another person's life, dignity, or future",
      "Consequence distribution is clearly asymmetric",
      "Decision is irreversible or rollback cost is very high",
      "Responsibility is collectivised or abstracted",
      "Time pressure is being used as a reason",
      "Moral narratives suppress questioning",
    ],
    must_close: "Just one condition is enough to require Method.",
    forbid_title: "Situations Where C³R Must Not Be Used",
    forbid_intro: "Method should not be used when:",
    forbid_items: [
      "Decision is fully reversible",
      "Consequences are borne only by yourself",
      "Issue is minor or experimental",
      "A genuine external emergency exists",
      "Purpose is seeking approval or legitimacy",
    ],
    forbid_close: "Misusing Method weakens its protective function.",
    rules_title: "Execution Rules (Non-Negotiable)",
    rules_intro: "C³R is not a scorecard — it is a gate. If any of the following occur, the decision must pause or stop:",
    rules_items: [
      { check: "Calm fails", action: "Must delay", color: "#60a5fa" },
      { check: "Clarity fails", action: "Decision is invalid", color: "#a78bfa" },
      { check: "Cost is externalised", action: "Power must be constrained", color: "#fbbf24" },
      { check: "Repairability is too low", action: "Raise threshold or stop", color: "#34d399" },
    ],
    rules_close: "Confidence, motivation, or status cannot constitute exceptions.",
    exit_title: "Exit Rule",
    exit_body: "Once Method is triggered but cannot be fully executed, the correct choice is: do not decide.",
    exit_close: "Under irreversible risk, non-decision is more responsible than wrong decision.",
    final_title: "Final Constraint",
    final_body: "C³R does not optimise outcomes — it protects the future space of choices. Only if you accept this can you continue.",
    checks: [
      { label: "Calm", href: "/method/c3r/calm", color: "#60a5fa" },
      { label: "Clarity", href: "/method/c3r/clarity", color: "#a78bfa" },
      { label: "Cost", href: "/method/c3r/cost", color: "#fbbf24" },
      { label: "Repairability", href: "/method/c3r/repairability", color: "#34d399" },
    ],
    prev: "← Method",
    prev_href: "/method",
    mirror: "Mirror →",
    mirror_href: "/mirror",
  },
  de: {
    back: "← Method",
    badge: "Method · C³R",
    title: "C³R-Framework",
    subtitle: "Nutzungsgrenzen und Ausführungsregeln",
    tagline: "C³R ist kein Werkzeug — es ist ein obligatorisches Entscheidungssicherheitsprotokoll.",
    tagline2: "Diese Seite definiert nur drei Dinge: wann es verwendet werden muss, wann es verboten ist und wann Entscheidungen gestoppt werden müssen.",
    must_title: "Situationen, die Method auslösen müssen",
    must_intro: "Wenn eine der folgenden Bedingungen erfüllt ist, ist C³R ein obligatorischer Prozess:",
    must_items: [
      "Entscheidung betrifft das Leben, die Würde oder die Zukunft einer anderen Person",
      "Konsequenzverteilung ist deutlich asymmetrisch",
      "Entscheidung ist irreversibel oder Rollback-Kosten sind sehr hoch",
      "Verantwortung wird kollektiviert oder abstrahiert",
      "Zeitdruck wird als Grund verwendet",
      "Moralische Narrative unterdrücken Hinterfragen",
    ],
    must_close: "Eine Bedingung reicht aus, um Method zu erfordern.",
    forbid_title: "Situationen, in denen C³R nicht verwendet werden darf",
    forbid_intro: "Method sollte nicht verwendet werden, wenn:",
    forbid_items: [
      "Entscheidung vollständig reversibel ist",
      "Konsequenzen nur von dir selbst getragen werden",
      "Problem geringfügig oder experimenteller Natur ist",
      "Ein echter externer Notfall besteht",
      "Zweck ist Anerkennung oder Legitimität zu suchen",
    ],
    forbid_close: "Missbrauch von Method schwächt seine Schutzfunktion.",
    rules_title: "Ausführungsregeln (Nicht verhandelbar)",
    rules_intro: "C³R ist keine Bewertungstabelle — es ist ein Tor. Wenn folgendes auftritt, muss die Entscheidung pausieren oder stoppen:",
    rules_items: [
      { check: "Calm scheitert", action: "Muss verzögert werden", color: "#60a5fa" },
      { check: "Clarity scheitert", action: "Entscheidung ist ungültig", color: "#a78bfa" },
      { check: "Cost wird externalisiert", action: "Macht muss eingeschränkt werden", color: "#fbbf24" },
      { check: "Reparierbarkeit zu gering", action: "Schwelle erhöhen oder stoppen", color: "#34d399" },
    ],
    rules_close: "Vertrauen, Motivation oder Status können keine Ausnahmen begründen.",
    exit_title: "Ausstiegsregel",
    exit_body: "Sobald Method ausgelöst, aber nicht vollständig ausgeführt werden kann, ist die richtige Wahl: nicht entscheiden.",
    exit_close: "Bei irreversiblem Risiko ist Nicht-Entscheidung verantwortungsvoller als falsche Entscheidung.",
    final_title: "Letzte Einschränkung",
    final_body: "C³R optimiert keine Ergebnisse — es schützt den zukünftigen Entscheidungsraum. Nur wenn du das akzeptierst, kannst du fortfahren.",
    checks: [
      { label: "Calm", href: "/method/c3r/calm", color: "#60a5fa" },
      { label: "Clarity", href: "/method/c3r/clarity", color: "#a78bfa" },
      { label: "Cost", href: "/method/c3r/cost", color: "#fbbf24" },
      { label: "Repairability", href: "/method/c3r/repairability", color: "#34d399" },
    ],
    prev: "← Method",
    prev_href: "/method",
    mirror: "Mirror →",
    mirror_href: "/mirror",
  },
};

export default async function C3RPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="c3-root">
        <div className="c3-inner">

          <Link href="/method" className="c3-back">{t.back}</Link>
          <span className="c3-badge">{t.badge}</span>
          <h1 className="c3-title">{t.title}</h1>
          <p className="c3-subtitle">{t.subtitle}</p>

          <div className="c3-tagline-block">
            <p className="c3-tl1">{t.tagline}</p>
            <p className="c3-tl2">{t.tagline2}</p>
          </div>

          {/* Checks nav */}
          <div className="c3-checks-nav">
            {t.checks.map((c, i) => (
              <Link key={i} href={c.href} className="c3-check-btn" style={{ color: c.color, borderColor: `${c.color}33` }}>
                {c.label} →
              </Link>
            ))}
          </div>

          {/* Must trigger */}
          <div className="c3-card c3-must-card">
            <div className="c3-card-label c3-must-label">{t.must_title}</div>
            <p className="c3-card-intro">{t.must_intro}</p>
            <ul className="c3-list">
              {t.must_items.map((item, i) => (
                <li key={i} className="c3-list-item">
                  <span className="c3-dot c3-must-dot">·</span><span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="c3-card-close">{t.must_close}</p>
          </div>

          {/* Forbidden */}
          <div className="c3-card c3-forbid-card">
            <div className="c3-card-label c3-forbid-label">{t.forbid_title}</div>
            <p className="c3-card-intro">{t.forbid_intro}</p>
            <ul className="c3-list">
              {t.forbid_items.map((item, i) => (
                <li key={i} className="c3-list-item">
                  <span className="c3-dot c3-forbid-dot">—</span><span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="c3-card-close">{t.forbid_close}</p>
          </div>

          {/* Execution rules */}
          <div className="c3-card c3-rules-card">
            <div className="c3-card-label">{t.rules_title}</div>
            <p className="c3-card-intro">{t.rules_intro}</p>
            <div className="c3-rules-grid">
              {t.rules_items.map((r, i) => (
                <div key={i} className="c3-rule-row">
                  <span className="c3-rule-check" style={{ color: r.color }}>{r.check}</span>
                  <span className="c3-rule-arrow">→</span>
                  <span className="c3-rule-action">{r.action}</span>
                </div>
              ))}
            </div>
            <p className="c3-card-close">{t.rules_close}</p>
          </div>

          {/* Exit rule */}
          <div className="c3-exit-block">
            <div className="c3-card-label">{t.exit_title}</div>
            <p className="c3-exit-body">{t.exit_body}</p>
            <p className="c3-exit-close">{t.exit_close}</p>
          </div>

          {/* Final */}
          <div className="c3-final-block">
            <div className="c3-card-label">{t.final_title}</div>
            <p className="c3-final-body">{t.final_body}</p>
          </div>

          {/* Nav */}
          <div className="c3-nav">
            <Link href={t.prev_href} className="c3-nav-prev">{t.prev}</Link>
            <Link href={t.mirror_href} className="c3-nav-mirror">{t.mirror}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.c3-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.c3-inner{max-width:720px;margin:0 auto}

.c3-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.c3-back:hover{color:#f0f0f8}
.c3-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px;display:block}
.c3-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.c3-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}

.c3-tagline-block{border-left:2px solid rgba(255,255,255,.12);padding-left:18px;margin-bottom:32px}
.c3-tl1{font-size:15px;color:#d1d5db;line-height:1.7;margin-bottom:6px;font-weight:500}
.c3-tl2{font-size:13.5px;color:#6b7280;line-height:1.75}

.c3-checks-nav{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:32px}
.c3-check-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;padding:8px 16px;border-radius:8px;border:1px solid;background:rgba(255,255,255,.03);transition:all .18s}
.c3-check-btn:hover{background:rgba(255,255,255,.08)}

.c3-card{border-radius:16px;padding:26px;margin-bottom:14px}
.c3-must-card{background:#0a100a;border:1px solid rgba(52,211,153,.12)}
.c3-forbid-card{background:#100a0a;border:1px solid rgba(252,165,165,.1)}
.c3-rules-card{background:#0f0f18;border:1px solid rgba(255,255,255,.08)}

.c3-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.c3-must-label{color:#34d399}
.c3-forbid-label{color:#fca5a5}
.c3-card-intro{font-size:13.5px;color:#9ca3af;line-height:1.7;margin-bottom:14px}
.c3-list{list-style:none;display:flex;flex-direction:column;gap:9px;margin-bottom:14px}
.c3-list-item{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:#d1d5db;line-height:1.65}
.c3-dot{flex-shrink:0;font-size:16px;line-height:1.3}
.c3-must-dot{color:#34d399}
.c3-forbid-dot{color:#fca5a5}
.c3-card-close{font-size:12.5px;color:#6b7280;line-height:1.7;border-top:1px solid rgba(255,255,255,.05);padding-top:12px;font-style:italic}

.c3-rules-grid{display:flex;flex-direction:column;gap:10px;margin:14px 0}
.c3-rule-row{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#0a0a12;border-radius:8px}
.c3-rule-check{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;min-width:140px}
.c3-rule-arrow{color:#374151;font-size:13px}
.c3-rule-action{font-size:13px;color:#9ca3af}

.c3-exit-block{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:24px;margin-bottom:14px}
.c3-exit-body{font-size:15px;font-weight:500;color:#f0f0f8;line-height:1.7;margin-bottom:10px}
.c3-exit-close{font-size:13px;color:#6b7280;line-height:1.7;font-style:italic}

.c3-final-block{background:#0a0a08;border:1px solid rgba(200,169,110,.12);border-radius:16px;padding:24px;margin-bottom:36px}
.c3-final-body{font-size:14px;color:#9ca3af;line-height:1.8}

.c3-nav{display:flex;justify-content:space-between;gap:12px}
.c3-nav-prev{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;color:#6b7280;border:1px solid rgba(255,255,255,.08);transition:all .18s}
.c3-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.c3-nav-mirror{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;color:#34d399;border:1px solid rgba(52,211,153,.25);background:rgba(52,211,153,.06);transition:all .18s}
.c3-nav-mirror:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.4)}

@media(max-width:480px){.c3-card{padding:18px 16px}.c3-rule-check{min-width:100px}.c3-nav{flex-direction:column}}
`;


