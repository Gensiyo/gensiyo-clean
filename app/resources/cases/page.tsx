// app/resources/cases/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← GENSIYO", badge: "资源 · 案例库", title: "案例库",
    subtitle: "真实决策情境下的结构性分析",
    description: "这里收录的案例不是成功故事，而是决策机制的解剖——失败如何发生，路径如何锁定，以及哪些结构性因素使某些结果不可避免。",
    status_label: "当前状态",
    status: "案例库正在建设中",
    status_note: "第一批案例将在 Sandbox 模块稳定后发布，预计涵盖组织决策、个人职业转型和制度性风险三个领域。",
    notify_label: "提前通知",
    notify_body: "如果您希望在案例库上线时收到通知，请发送邮件至：",
    notify_email: "hello@gensiyo.com",
    notify_subject: "主题：案例库通知",
    preview_title: "计划涵盖的案例类型",
    preview_items: [
      { type: "组织决策", desc: "制度惯性与路径锁定的典型案例", color: "#a78bfa" },
      { type: "个人职业转型", desc: "退出权、不可逆成本与决策时机", color: "#60a5fa" },
      { type: "制度性风险", desc: "权力不对称下的决策失败机制", color: "#fbbf24" },
      { type: "危机决策", desc: "时间压力与认知负荷下的系统性错误", color: "#fca5a5" },
    ],
    related_title: "相关工具",
    related: [
      { label: "Thinking 工具库", href: "/thinking" },
      { label: "Method C³R", href: "/method/c3r" },
      { label: "Sandbox 挑战", href: "/sandbox" },
    ],
  },
  en: {
    back: "← GENSIYO", badge: "Resources · Cases", title: "Case Library",
    subtitle: "Structural analysis of real decision situations",
    description: "The cases here are not success stories — they are anatomies of decision mechanisms: how failure occurs, how paths become locked, and which structural factors make certain outcomes inevitable.",
    status_label: "Current status",
    status: "Case library under construction",
    status_note: "The first cases will be published after the Sandbox module is stable. They are planned to cover three areas: organisational decisions, individual career transitions, and institutional risk.",
    notify_label: "Early notification",
    notify_body: "If you would like to be notified when the case library launches, please email:",
    notify_email: "hello@gensiyo.com",
    notify_subject: "Subject: Case library notification",
    preview_title: "Planned case types",
    preview_items: [
      { type: "Organisational decisions", desc: "Institutional inertia and path lock-in", color: "#a78bfa" },
      { type: "Individual career transitions", desc: "Exit rights, irreversible costs, and timing", color: "#60a5fa" },
      { type: "Institutional risk", desc: "Decision failure mechanisms under power asymmetry", color: "#fbbf24" },
      { type: "Crisis decisions", desc: "Systemic errors under time pressure and cognitive load", color: "#fca5a5" },
    ],
    related_title: "Related tools",
    related: [
      { label: "Thinking tools", href: "/thinking" },
      { label: "Method C³R", href: "/method/c3r" },
      { label: "Sandbox challenges", href: "/sandbox" },
    ],
  },
  de: {
    back: "← GENSIYO", badge: "Ressourcen · Fälle", title: "Fallbibliothek",
    subtitle: "Strukturelle Analyse realer Entscheidungssituationen",
    description: "Die hier gesammelten Fälle sind keine Erfolgsgeschichten — sie sind Anatomien von Entscheidungsmechanismen: wie Versagen entsteht, wie Pfade sich festigen und welche strukturellen Faktoren bestimmte Ergebnisse unvermeidlich machen.",
    status_label: "Aktueller Status",
    status: "Fallbibliothek im Aufbau",
    status_note: "Die ersten Fälle werden nach der Stabilisierung des Sandbox-Moduls veröffentlicht. Geplant sind drei Bereiche: Organisationsentscheidungen, individuelle Karriereübergänge und institutionelles Risiko.",
    notify_label: "Frühzeitige Benachrichtigung",
    notify_body: "Wenn Sie bei der Veröffentlichung der Fallbibliothek benachrichtigt werden möchten, senden Sie bitte eine E-Mail an:",
    notify_email: "hello@gensiyo.com",
    notify_subject: "Betreff: Fallbibliothek-Benachrichtigung",
    preview_title: "Geplante Falltypen",
    preview_items: [
      { type: "Organisationsentscheidungen", desc: "Institutionelle Trägheit und Pfadfestigung", color: "#a78bfa" },
      { type: "Individuelle Karriereübergänge", desc: "Austrittsrechte, irreversible Kosten und Timing", color: "#60a5fa" },
      { type: "Institutionelles Risiko", desc: "Entscheidungsversagensmechanismen bei Machtasymmetrie", color: "#fbbf24" },
      { type: "Krisenentscheidungen", desc: "Systemische Fehler unter Zeitdruck und kognitiver Last", color: "#fca5a5" },
    ],
    related_title: "Verwandte Werkzeuge",
    related: [
      { label: "Thinking-Werkzeuge", href: "/thinking" },
      { label: "Method C³R", href: "/method/c3r" },
      { label: "Sandbox-Herausforderungen", href: "/sandbox" },
    ],
  },
};

export default async function CasesPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        .cs-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
        .cs-inner{max-width:680px;margin:0 auto}
        .cs-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
        .cs-back:hover{color:#f0f0f8}
        .cs-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
        .cs-title{font-family:'Syne',sans-serif;font-size:clamp(32px,6vw,56px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
        .cs-subtitle{font-size:14px;color:#9ca3af;margin-bottom:14px}
        .cs-desc{font-size:13.5px;color:#6b7280;line-height:1.85;border-left:2px solid rgba(255,255,255,.08);padding-left:16px;margin-bottom:40px;font-style:italic}
        .cs-status-block{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:22px;margin-bottom:14px}
        .cs-status-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:10px}
        .cs-status{font-size:15px;font-weight:600;color:#f0f0f8;margin-bottom:8px}
        .cs-status-note{font-size:13px;color:#6b7280;line-height:1.75}
        .cs-notify-block{background:#0e0e16;border:1px solid rgba(200,169,110,.1);border-radius:14px;padding:22px;margin-bottom:28px}
        .cs-notify-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:10px}
        .cs-notify-body{font-size:13px;color:#6b7280;line-height:1.75;margin-bottom:6px}
        .cs-notify-email{font-size:14px;font-weight:500;color:#c8a96e}
        .cs-notify-subject{font-size:11.5px;color:#4b5563;margin-top:4px}
        .cs-preview-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
        .cs-preview-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:36px}
        @media(max-width:480px){.cs-preview-grid{grid-template-columns:1fr}}
        .cs-preview-item{background:#111118;border-radius:10px;padding:16px;border-left:2px solid}
        .cs-preview-type{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;margin-bottom:5px}
        .cs-preview-desc{font-size:12px;color:#6b7280;line-height:1.6}
        .cs-related-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:10px}
        .cs-related-list{display:flex;flex-direction:column;gap:6px}
        .cs-related-link{font-size:13.5px;color:#9ca3af;text-decoration:none;padding:10px 14px;background:#111118;border:1px solid rgba(255,255,255,.06);border-radius:8px;display:flex;align-items:center;justify-content:space-between;transition:all .18s}
        .cs-related-link:hover{border-color:rgba(255,255,255,.18);color:#f0f0f8}
      `}</style>
      <div className="cs-root"><div className="cs-inner">
        <Link href="/" className="cs-back">{t.back}</Link>
        <div className="cs-badge">{t.badge}</div>
        <h1 className="cs-title">{t.title}</h1>
        <p className="cs-subtitle">{t.subtitle}</p>
        <p className="cs-desc">{t.description}</p>

        <div className="cs-status-block">
          <div className="cs-status-label">{t.status_label}</div>
          <div className="cs-status">{t.status}</div>
          <p className="cs-status-note">{t.status_note}</p>
        </div>

        <div className="cs-notify-block">
          <div className="cs-notify-label">{t.notify_label}</div>
          <p className="cs-notify-body">{t.notify_body}</p>
          <div className="cs-notify-email">{t.notify_email}</div>
          <div className="cs-notify-subject">{t.notify_subject}</div>
        </div>

        <div className="cs-preview-label">{t.preview_title}</div>
        <div className="cs-preview-grid">
          {t.preview_items.map((item, i) => (
            <div key={i} className="cs-preview-item" style={{borderColor: item.color}}>
              <div className="cs-preview-type" style={{color: item.color}}>{item.type}</div>
              <div className="cs-preview-desc">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="cs-related-label">{t.related_title}</div>
        <div className="cs-related-list">
          {t.related.map((r, i) => (
            <Link key={i} href={r.href} className="cs-related-link">
              <span>{r.label}</span>
              <span>→</span>
            </Link>
          ))}
        </div>
      </div></div>
    </>
  );
}

