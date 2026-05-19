// app/learn/decision-making-basics/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Learn",
    badge: "学习中心 · 决策基础",
    title: "决策基础",
    tagline: "不可逆选择前的最低可用结构。",
    pages: [
      { href: "/learn/decision-making-basics/triage", num: "01", label: "甄别", label_en: "Triage", desc: "并非所有问题都值得介入" },
      { href: "/learn/decision-making-basics/exit",   num: "02", label: "退出", label_en: "Exit",   desc: "任何参与都应该有退出机制" },
    ],
    prev: "← Learn",
    prev_href: "/learn",
  },
  en: {
    back: "← Learn",
    badge: "Learning Center · Decision-Making Basics",
    title: "Decision-Making Basics",
    tagline: "The minimum viable structure before irreversible choices.",
    pages: [
      { href: "/learn/decision-making-basics/triage", num: "01", label: "Triage", label_en: "Triage", desc: "Not every problem deserves intervention" },
      { href: "/learn/decision-making-basics/exit",   num: "02", label: "Exit",   label_en: "Exit",   desc: "Every engagement should have an exit mechanism" },
    ],
    prev: "← Learn",
    prev_href: "/learn",
  },
  de: {
    back: "← Lernen",
    badge: "Lernzentrum · Entscheidungsgrundlagen",
    title: "Entscheidungsgrundlagen",
    tagline: "Die minimale verfügbare Struktur vor irreversiblen Entscheidungen.",
    pages: [
      { href: "/learn/decision-making-basics/triage", num: "01", label: "Triage",   label_en: "Triage", desc: "Nicht jedes Problem verdient einen Eingriff" },
      { href: "/learn/decision-making-basics/exit",   num: "02", label: "Ausstieg", label_en: "Exit",   desc: "Jedes Engagement sollte einen Ausstiegsmechanismus haben" },
    ],
    prev: "← Lernen",
    prev_href: "/learn",
  },
};

export default async function DecisionMakingBasicsPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="dmb-root">
        <div className="dmb-inner">

          <Link href="/learn" className="dmb-back">{t.back}</Link>

          <span className="dmb-badge">{t.badge}</span>
          <h1 className="dmb-title">{t.title}</h1>

          <div className="dmb-tagline-block">
            <p className="dmb-tagline">{t.tagline}</p>
          </div>

          <div className="dmb-pages">
            {t.pages.map((p) => (
              <Link key={p.href} href={p.href} className="dmb-page-card">
                <div className="dmb-page-num">{p.num}</div>
                <div className="dmb-page-body">
                  <div className="dmb-page-label">
                    {p.label}
                    {p.label !== p.label_en && (
                      <span className="dmb-page-label-en">{p.label_en}</span>
                    )}
                  </div>
                  <div className="dmb-page-desc">{p.desc}</div>
                </div>
                <div className="dmb-page-cta">→</div>
              </Link>
            ))}
          </div>

          <div className="dmb-nav">
            <Link href={t.prev_href} className="dmb-nav-prev">{t.prev}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.dmb-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.dmb-inner{max-width:680px;margin:0 auto}

.dmb-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.dmb-back:hover{color:#fbbf24}

.dmb-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fbbf24;background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.dmb-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:24px}

.dmb-tagline-block{border-left:2px solid rgba(251,191,36,.3);padding-left:18px;margin-bottom:40px}
.dmb-tagline{font-size:15px;color:#9ca3af;line-height:1.75}

.dmb-pages{display:flex;flex-direction:column;gap:12px;margin-bottom:40px}
.dmb-page-card{display:flex;align-items:center;gap:18px;background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:20px 22px;text-decoration:none;color:inherit;transition:all .2s}
.dmb-page-card:hover{border-color:rgba(251,191,36,.35);background:#13120a;transform:translateX(4px)}
.dmb-page-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#374151;min-width:24px}
.dmb-page-body{flex:1}
.dmb-page-label{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#f0f0f8;margin-bottom:4px;display:flex;align-items:center;gap:8px}
.dmb-page-label-en{font-size:12px;font-weight:400;color:#6b7280;letter-spacing:.04em}
.dmb-page-desc{font-size:13px;color:#6b7280;line-height:1.5}
.dmb-page-cta{font-size:14px;color:#fbbf24;opacity:.6;transition:opacity .18s}
.dmb-page-card:hover .dmb-page-cta{opacity:1}

.dmb-nav{display:flex}
.dmb-nav-prev{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;color:#6b7280;border:1px solid rgba(255,255,255,.08);transition:all .18s}
.dmb-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}

@media(max-width:480px){.dmb-page-card{padding:16px 16px}}
`;

