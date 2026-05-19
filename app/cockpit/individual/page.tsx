"use client";
// app/cockpit/individual/page.tsx

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

type Lang = "en" | "de" | "zh";

const T = {
  en: {
    greeting: "Welcome back",
    subtitle: "Your cognitive infrastructure dashboard",
    id_label: "Individual ID",
    nav_mirror: "Mirror", nav_sandbox: "Sandbox", nav_invest: "Gen-Invest", nav_market: "Market",
    section_capability: "Capability Vector",
    section_tasks: "Active Tasks",
    section_signals: "Growth Signals",
    cap_empty: "Complete IRM-01 to see your capability profile.",
    tasks_empty: "No active tasks. Start a Sandbox challenge.",
    signals_empty: "Signals appear after your first assessment.",
    cta_irm: "Start IRM Assessment →",
    cta_sandbox: "Open Sandbox →",
    signout: "Sign out",
    soon: "Soon",
  },
  de: {
    greeting: "Willkommen zurück",
    subtitle: "Ihr kognitives Infrastruktur-Dashboard",
    id_label: "Individual-ID",
    nav_mirror: "Spiegel", nav_sandbox: "Sandbox", nav_invest: "Gen-Invest", nav_market: "Markt",
    section_capability: "Fähigkeitsvektor",
    section_tasks: "Aktive Aufgaben",
    section_signals: "Wachstumssignale",
    cap_empty: "Schließen Sie IRM-01 ab, um Ihr Fähigkeitsprofil zu sehen.",
    tasks_empty: "Keine aktiven Aufgaben. Starten Sie eine Sandbox-Challenge.",
    signals_empty: "Signale erscheinen nach Ihrer ersten Bewertung.",
    cta_irm: "IRM-Bewertung starten →",
    cta_sandbox: "Sandbox öffnen →",
    signout: "Abmelden",
    soon: "Bald",
  },
  zh: {
    greeting: "欢迎回来",
    subtitle: "你的认知基础设施驾驶舱",
    id_label: "个人 ID",
    nav_mirror: "镜像", nav_sandbox: "沙盒", nav_invest: "决策", nav_market: "市场",
    section_capability: "能力向量",
    section_tasks: "进行中任务",
    section_signals: "成长信号",
    cap_empty: "完成 IRM-01 评估后，你的能力档案将显示在这里。",
    tasks_empty: "暂无进行中的任务。去沙盒开始一个挑战。",
    signals_empty: "完成第一次评估后，成长信号将显示在这里。",
    cta_irm: "开始 IRM 评估 →",
    cta_sandbox: "打开沙盒 →",
    signout: "退出登录",
    soon: "即将上线",
  },
};

function generateId(email: string): string {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = ((hash << 5) - hash) + email.charCodeAt(i);
    hash |= 0;
  }
  return `i${Math.abs(hash) % 9000000 + 1000000}`;
}

const DIMS = [
  { key: "core",       label: { en: "Core Stability",   de: "Kernstabilität",    zh: "内核稳定" },   color: "#a78bfa" },
  { key: "analytical", label: { en: "Analytical",        de: "Analytisch",        zh: "结构分析" },   color: "#60a5fa" },
  { key: "decision",   label: { en: "Decision",          de: "Entscheidung",      zh: "决策能力" },   color: "#34d399" },
  { key: "awareness",  label: { en: "Self-Awareness",    de: "Selbstwahrnehmung", zh: "系统自觉" },   color: "#f59e0b" },
];

export default function IndividualCockpit() {
  const { data: session, status } = useSession();
  const router  = useRouter();
  const [lang, setLang] = useState<Lang>("zh");

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/anmelden");
  }, [status, router]);

  if (status === "loading" || !session) return null;

  const t    = T[lang];
  const user = session.user as any;
  const id   = generateId(user?.email ?? "");
  const name = user?.name ?? user?.email ?? "—";

  return (
    <>
      <style>{CSS}</style>
      <div className="ck-root">

        {/* Sidebar */}
        <aside className="ck-sidebar">
          <Link href="/" className="ck-sidebar-logo">
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
              <polygon points="11,1 21,6 21,16 11,21 1,16 1,6" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
              <polygon points="11,5 17,8.5 17,13.5 11,17 5,13.5 5,8.5" stroke="#a78bfa" strokeWidth="1" fill="rgba(139,92,246,0.12)"/>
              <circle cx="11" cy="11" r="2" fill="#a78bfa"/>
            </svg>
            GENSIYO
          </Link>

          <nav className="ck-nav">
            <Link href="/cockpit/individual" className="ck-nav-item active">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
              Cockpit
            </Link>
            <Link href="/mirror" className="ck-nav-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              {t.nav_mirror}
            </Link>
            <Link href="/connect/sandbox" className="ck-nav-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
              {t.nav_sandbox}
            </Link>
            <Link href="/gen-invest" className="ck-nav-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              {t.nav_invest}
            </Link>
            <span className="ck-nav-item disabled">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/></svg>
              {t.nav_market}
              <span className="ck-soon">{t.soon}</span>
            </span>
          </nav>

          <div className="ck-sidebar-bottom">
            <div className="ck-user-row">
              <div className="ck-avatar">{name.charAt(0).toUpperCase()}</div>
              <div>
                <div className="ck-user-name">{name}</div>
                <div className="ck-user-id">{id}</div>
              </div>
            </div>
            <div className="ck-lang-row">
              {(["en","de","zh"] as Lang[]).map(l => (
                <button key={l} className={`ck-lp${lang===l?" on":""}`} onClick={() => setLang(l)}>
                  {l==="zh"?"中文":l.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="ck-signout" onClick={() => signOut({ callbackUrl: "/anmelden" })}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
              </svg>
              {t.signout}
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="ck-main">

          {/* Header */}
          <div className="ck-header">
            <div>
              <div className="ck-greeting">{t.greeting}, {name.split(" ")[0]} 👋</div>
              <div className="ck-subtitle">{t.subtitle}</div>
            </div>
            <div className="ck-id-chip">
              <span className="ck-id-label">{t.id_label}</span>
              <span className="ck-id-val">{id}</span>
            </div>
          </div>

          {/* Capability Vector */}
          <section className="ck-section">
            <div className="ck-section-head">
              <h2 className="ck-section-title">{t.section_capability}</h2>
            </div>
            <div className="ck-cap-grid">
              {DIMS.map(dim => (
                <div key={dim.key} className="ck-cap-card">
                  <div className="ck-cap-label">{dim.label[lang]}</div>
                  <div className="ck-cap-bar-wrap">
                    <div className="ck-cap-bar" style={{ background: `${dim.color}22`, border: `1px solid ${dim.color}33` }}>
                      <div className="ck-cap-fill" style={{ width: "0%", background: dim.color }}/>
                    </div>
                    <span className="ck-cap-score" style={{ color: dim.color }}>—</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="ck-empty-hint">{t.cap_empty}</p>
            <Link href="/mirror" className="ck-cta">{t.cta_irm}</Link>
          </section>

          {/* Tasks + Signals */}
          <div className="ck-two-col">
            <section className="ck-section">
              <h2 className="ck-section-title">{t.section_tasks}</h2>
              <p className="ck-empty-hint">{t.tasks_empty}</p>
              <Link href="/connect/sandbox" className="ck-cta">{t.cta_sandbox}</Link>
            </section>
            <section className="ck-section">
              <h2 className="ck-section-title">{t.section_signals}</h2>
              <p className="ck-empty-hint">{t.signals_empty}</p>
            </section>
          </div>

        </main>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.ck-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;display:flex}

/* Sidebar */
.ck-sidebar{width:220px;flex-shrink:0;background:#0d0d16;border-right:1px solid rgba(255,255,255,.06);display:flex;flex-direction:column;padding:24px 16px;position:sticky;top:0;height:100vh}
.ck-sidebar-logo{display:flex;align-items:center;gap:8px;text-decoration:none;font-family:'Syne',sans-serif;font-size:14px;font-weight:800;letter-spacing:.07em;color:#f0f0f8;margin-bottom:32px;padding:0 4px}
.ck-nav{display:flex;flex-direction:column;gap:2px;flex:1}
.ck-nav-item{display:flex;align-items:center;gap:9px;padding:9px 12px;border-radius:9px;font-size:13px;font-weight:500;color:#6b7280;text-decoration:none;transition:all .18s;cursor:pointer;border:none;background:transparent;width:100%;text-align:left}
.ck-nav-item:hover{background:rgba(255,255,255,.05);color:#d1d5db}
.ck-nav-item.active{background:rgba(139,92,246,.1);color:#c4b5fd;border:1px solid rgba(139,92,246,.2)}
.ck-nav-item.disabled{opacity:.4;cursor:default;pointer-events:none}
.ck-soon{font-family:'Syne',sans-serif;font-size:8.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:rgba(245,158,11,.12);color:#fbbf24;border:1px solid rgba(245,158,11,.2);padding:2px 6px;border-radius:100px;margin-left:auto}
.ck-sidebar-bottom{display:flex;flex-direction:column;gap:10px;padding-top:16px;border-top:1px solid rgba(255,255,255,.06)}
.ck-user-row{display:flex;align-items:center;gap:10px;padding:4px 0}
.ck-avatar{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#a78bfa);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#fff;flex-shrink:0}
.ck-user-name{font-size:12.5px;font-weight:500;color:#d1d5db;line-height:1}
.ck-user-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#a78bfa;letter-spacing:.04em;margin-top:3px}
.ck-lang-row{display:flex;gap:3px}
.ck-lp{font-family:'Syne',sans-serif;font-size:9.5px;font-weight:700;letter-spacing:.07em;background:transparent;border:1px solid transparent;color:#6b7280;padding:3px 7px;border-radius:100px;cursor:pointer;transition:all .18s}
.ck-lp:hover{color:#d1d5db}
.ck-lp.on{background:rgba(167,139,250,.1);border-color:rgba(167,139,250,.3);color:#c4b5fd}
.ck-signout{display:flex;align-items:center;gap:7px;padding:8px 12px;border-radius:9px;background:transparent;border:1px solid rgba(255,255,255,.07);color:#6b7280;font-size:12px;cursor:pointer;transition:all .18s;width:100%}
.ck-signout:hover{background:rgba(248,113,113,.08);border-color:rgba(248,113,113,.2);color:#fca5a5}

/* Main */
.ck-main{flex:1;padding:36px 40px;overflow-y:auto;min-height:100vh}
.ck-header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:36px;gap:16px;flex-wrap:wrap}
.ck-greeting{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:#f0f0f8;margin-bottom:4px}
.ck-subtitle{font-size:13px;color:#6b7280}
.ck-id-chip{background:rgba(139,92,246,.08);border:1px solid rgba(139,92,246,.22);border-radius:12px;padding:10px 16px;text-align:right}
.ck-id-label{display:block;font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:4px}
.ck-id-val{font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:#c4b5fd;letter-spacing:.04em}

/* Sections */
.ck-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:24px;margin-bottom:20px}
.ck-section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.ck-section-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:16px}
.ck-cap-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}
.ck-cap-card{padding:12px 14px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.06);border-radius:10px}
.ck-cap-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.06em;color:#9ca3af;margin-bottom:8px}
.ck-cap-bar-wrap{display:flex;align-items:center;gap:8px}
.ck-cap-bar{flex:1;height:5px;border-radius:100px;overflow:hidden}
.ck-cap-fill{height:100%;border-radius:100px;transition:width .6s ease}
.ck-cap-score{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;min-width:20px;text-align:right}
.ck-empty-hint{font-size:12.5px;color:#4b5563;line-height:1.6;margin-bottom:14px}
.ck-cta{display:inline-block;font-family:'Syne',sans-serif;font-size:12px;font-weight:700;letter-spacing:.04em;color:#a78bfa;text-decoration:none;padding:7px 16px;border-radius:9px;border:1px solid rgba(139,92,246,.3);background:rgba(139,92,246,.08);transition:all .18s}
.ck-cta:hover{background:rgba(139,92,246,.15);border-color:rgba(139,92,246,.5);color:#c4b5fd}
.ck-two-col{display:grid;grid-template-columns:1fr 1fr;gap:20px}
@media(max-width:1024px){.ck-two-col{grid-template-columns:1fr}}
@media(max-width:768px){.ck-sidebar{display:none}.ck-main{padding:24px 20px}}
`;


