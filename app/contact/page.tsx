// app/contact/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← GENSIYO", badge: "联系", title: "联系我们",
    subtitle: "我们会认真阅读每一封邮件。",
    channels: [
      { label: "一般咨询", value: "hello@gensiyo.com", note: "关于平台、合作或其他问题" },
      { label: "隐私问题", value: "privacy@gensiyo.com", note: "数据访问、删除或 GDPR 相关请求" },
      { label: "组织合作", value: "org@gensiyo.com", note: "工作坊、团队方案或定制服务" },
    ],
    response: "我们通常在 2 个工作日内回复。",
    note_title: "在联系之前",
    note_body: "如果您有关于平台使用的问题，请先查阅学习中心——大多数常见问题在那里已有解答。",
    learn_link: "前往学习中心 →",
    learn_href: "/learn",
  },
  en: {
    back: "← GENSIYO", badge: "Contact", title: "Contact",
    subtitle: "We read every message carefully.",
    channels: [
      { label: "General enquiries", value: "hello@gensiyo.com", note: "Platform questions, partnerships, or anything else" },
      { label: "Privacy", value: "privacy@gensiyo.com", note: "Data access, deletion, or GDPR requests" },
      { label: "Organisations", value: "org@gensiyo.com", note: "Workshops, team plans, or custom services" },
    ],
    response: "We typically respond within 2 business days.",
    note_title: "Before reaching out",
    note_body: "If you have questions about using the platform, please check the Learn centre first — most common questions are answered there.",
    learn_link: "Go to Learn →",
    learn_href: "/learn",
  },
  de: {
    back: "← GENSIYO", badge: "Kontakt", title: "Kontakt",
    subtitle: "Wir lesen jede Nachricht sorgfältig.",
    channels: [
      { label: "Allgemeine Anfragen", value: "hello@gensiyo.com", note: "Plattformfragen, Partnerschaften oder sonstiges" },
      { label: "Datenschutz", value: "privacy@gensiyo.com", note: "Datenzugriff, Löschung oder DSGVO-Anfragen" },
      { label: "Organisationen", value: "org@gensiyo.com", note: "Workshops, Teampläne oder individuelle Dienste" },
    ],
    response: "Wir antworten in der Regel innerhalb von 2 Werktagen.",
    note_title: "Vor der Kontaktaufnahme",
    note_body: "Wenn Sie Fragen zur Nutzung der Plattform haben, schauen Sie bitte zuerst in das Lernzentrum — die meisten häufigen Fragen sind dort bereits beantwortet.",
    learn_link: "Zum Lernzentrum →",
    learn_href: "/learn",
  },
};

export default async function ContactPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        .ct-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
        .ct-inner{max-width:640px;margin:0 auto}
        .ct-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
        .ct-back:hover{color:#f0f0f8}
        .ct-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
        .ct-title{font-family:'Syne',sans-serif;font-size:clamp(32px,6vw,56px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:10px}
        .ct-subtitle{font-size:14px;color:#6b7280;margin-bottom:48px;line-height:1.7}
        .ct-channels{display:flex;flex-direction:column;gap:2px;margin-bottom:24px}
        .ct-channel{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:20px 22px}
        .ct-channel-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:8px}
        .ct-channel-value{font-size:15px;font-weight:500;color:#c8a96e;margin-bottom:5px;font-family:'DM Sans',sans-serif}
        .ct-channel-note{font-size:12.5px;color:#4b5563;line-height:1.6}
        .ct-response{font-size:13px;color:#6b7280;margin-bottom:36px;padding-left:4px}
        .ct-note-block{background:#0e0e16;border:1px solid rgba(200,169,110,.1);border-radius:12px;padding:20px 22px}
        .ct-note-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:10px}
        .ct-note-body{font-size:13px;color:#6b7280;line-height:1.75;margin-bottom:12px}
        .ct-learn-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#c8a96e;text-decoration:none;transition:opacity .18s}
        .ct-learn-link:hover{opacity:.7}
      `}</style>
      <div className="ct-root"><div className="ct-inner">
        <Link href="/" className="ct-back">{t.back}</Link>
        <div className="ct-badge">{t.badge}</div>
        <h1 className="ct-title">{t.title}</h1>
        <p className="ct-subtitle">{t.subtitle}</p>
        <div className="ct-channels">
          {t.channels.map((c, i) => (
            <div key={i} className="ct-channel">
              <div className="ct-channel-label">{c.label}</div>
              <div className="ct-channel-value">{c.value}</div>
              <div className="ct-channel-note">{c.note}</div>
            </div>
          ))}
        </div>
        <p className="ct-response">{t.response}</p>
        <div className="ct-note-block">
          <div className="ct-note-title">{t.note_title}</div>
          <p className="ct-note-body">{t.note_body}</p>
          <Link href={t.learn_href} className="ct-learn-link">{t.learn_link}</Link>
        </div>
      </div></div>
    </>
  );
}

