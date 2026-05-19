// app/learn/become-yours/capability/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 成为你自己",
    badge: "学习中心 · 成为你自己 · 能力",
    title: "能力",
    tagline: "真正的能力，不是做到#",
    tagline2: "而是承受不做的后果。",
    cost_title: "现实代价",
    costs: ["被误解", "被排除", "被贴标签"],
    cost_close: "这些代价无法被消除，只能被承担。",
    mature_title: "成熟标志",
    matures: [
      "不急于证明",
      "不追求立即回报",
      "不用牺牲边界换安全感",
    ],
    mirror_title: "与 Mirror 的关系",
    mirror_body: "Mirror 只显示状态。Capability 决定你是否敢直视它。",
    next: "→ 指标",
    next_href: "/learn/become-yours/metrics",
    prev: "← 边界",
    prev_href: "/learn/become-yours/boundary",
  },
  en: {
    back: "← Becoming Yourself",
    badge: "Learning Center · Becoming Yourself · Capability",
    title: "Capability",
    tagline: "Real capability is not 'getting it done' —",
    tagline2: "it is bearing the consequences of not doing it.",
    cost_title: "Real Costs",
    costs: ["Being misunderstood", "Being excluded", "Being labelled"],
    cost_close: "These costs cannot be eliminated — only carried.",
    mature_title: "Signs of Maturity",
    matures: [
      "No rush to prove",
      "No pursuit of immediate return",
      "No sacrificing boundaries for safety",
    ],
    mirror_title: "Relation to Mirror",
    mirror_body: "Mirror only shows status. Capability determines whether you dare to look at it.",
    next: "→ Metrics",
    next_href: "/learn/become-yours/metrics",
    prev: "← Boundary",
    prev_href: "/learn/become-yours/boundary",
  },
  de: {
    back: "← Werde du selbst",
    badge: "Lernzentrum · Werde du selbst · Fähigkeit",
    title: "Fähigkeit",
    tagline: "Echte Fähigkeit ist nicht 'es schaffen' —",
    tagline2: "es ist die Konsequenzen des Nicht-Tuns zu tragen.",
    cost_title: "Reale Kosten",
    costs: ["Missverstanden werden", "Ausgeschlossen werden", "Etikettiert werden"],
    cost_close: "Diese Kosten können nicht beseitigt werden — nur getragen.",
    mature_title: "Zeichen der Reife",
    matures: [
      "Kein Eilen zum Beweisen",
      "Kein Streben nach sofortiger Rendite",
      "Keine Grenzen für Sicherheit opfern",
    ],
    mirror_title: "Beziehung zu Mirror",
    mirror_body: "Mirror zeigt nur den Status. Fähigkeit bestimmt, ob du es wagst, hinzuschauen.",
    next: "→ Indikatoren",
    next_href: "/learn/become-yours/metrics",
    prev: "← Grenze",
    prev_href: "/learn/become-yours/boundary",
  },
};

export default async function CapabilityPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="cp-root">
        <div className="cp-inner">

          <Link href="/learn/become-yours" className="cp-back">{t.back}</Link>

          <span className="cp-badge">{t.badge}</span>
          <h1 className="cp-title">{t.title}</h1>

          <div className="cp-tagline-block">
            <p className="cp-tagline1">{t.tagline}</p>
            <p className="cp-tagline2">{t.tagline2}</p>
          </div>

          {/* Real Costs */}
          <div className="cp-card cp-cost-card">
            <div className="cp-card-label cp-cost-label">{t.cost_title}</div>
            <ul className="cp-list">
              {t.costs.map((c, i) => (
                <li key={i} className="cp-cost-item">
                  <span className="cp-cost-dot">—</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="cp-card-close">{t.cost_close}</p>
          </div>

          {/* Signs of Maturity */}
          <div className="cp-card cp-mature-card">
            <div className="cp-card-label">{t.mature_title}</div>
            <ul className="cp-list">
              {t.matures.map((m, i) => (
                <li key={i} className="cp-mature-item">
                  <span className="cp-mature-dot">·</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mirror relation */}
          <div className="cp-mirror-block">
            <div className="cp-mirror-label">{t.mirror_title}</div>
            <p className="cp-mirror-body">{t.mirror_body}</p>
          </div>

          {/* Prev / Next */}
          <div className="cp-nav">
            <Link href={t.prev_href} className="cp-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="cp-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.cp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.cp-inner{max-width:680px;margin:0 auto}

.cp-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.cp-back:hover{color:#60a5fa}

.cp-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#60a5fa;background:rgba(96,165,250,.08);border:1px solid rgba(96,165,250,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.cp-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px}

.cp-tagline-block{border-left:2px solid rgba(96,165,250,.4);padding-left:18px;margin-bottom:36px}
.cp-tagline1{font-size:17px;font-weight:400;color:#d1d5db;margin-bottom:6px;line-height:1.6}
.cp-tagline2{font-size:17px;font-weight:600;color:#60a5fa;line-height:1.6}

/* Cards */
.cp-card{border-radius:16px;padding:28px;margin-bottom:20px}
.cp-cost-card{background:#140f0f;border:1px solid rgba(252,165,165,.15)}
.cp-mature-card{background:#0f1014;border:1px solid rgba(96,165,250,.12)}

.cp-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.cp-cost-label{color:#fca5a5}

.cp-list{list-style:none;display:flex;flex-direction:column;gap:12px;margin-bottom:18px}

.cp-cost-item{display:flex;align-items:flex-start;gap:12px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.cp-cost-dot{color:#fca5a5;font-weight:700;flex-shrink:0;font-size:16px}

.cp-mature-item{display:flex;align-items:flex-start;gap:12px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.cp-mature-dot{color:#60a5fa;font-size:22px;flex-shrink:0;line-height:1.1}

.cp-card-close{font-size:13px;color:#6b7280;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:14px;font-style:italic}

/* Mirror block */
.cp-mirror-block{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:24px 28px;margin-bottom:40px}
.cp-mirror-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.cp-mirror-body{font-size:14px;color:#9ca3af;line-height:1.8}

/* Prev / Next nav */
.cp-nav{display:flex;justify-content:space-between;gap:12px}
.cp-nav-prev,.cp-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.cp-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.cp-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.cp-nav-next{color:#60a5fa;border:1px solid rgba(96,165,250,.3);background:rgba(96,165,250,.07)}
.cp-nav-next:hover{background:rgba(96,165,250,.14);border-color:rgba(96,165,250,.5)}

@media(max-width:480px){.cp-card{padding:20px 16px}.cp-nav{flex-direction:column}}
`;

