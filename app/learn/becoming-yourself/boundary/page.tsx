// app/learn/becoming-yourself/boundary/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 成为你自己",
    badge: "学习中心 · 成为你自己 · 边界",
    title: "边界",
    tagline: "边界不是攻击。",
    tagline2: "边界是自我保护。",
    warning_title: "危险信号",
    warnings: [
      "不进入就被道德化",
      "退出被视为不忠",
      "拒绝被视为软弱",
    ],
    warning_close: "这些不是合作环境，而是吞噬结构。",
    rational_title: "理性原则",
    rationals: [
      "不是每个系统都值得进入",
      "不是每个机会都需要回应",
      "不参与，是一种判断",
    ],
    method_title: "与 Method 的关系",
    method_body: "没有边界，Method 只会告诉你如何更高效地服从。",
    next: "→ 能力",
    next_href: "/learn/becoming-yourself/capability",
    prev: "← 身份",
    prev_href: "/learn/becoming-yourself/identity",
  },
  en: {
    back: "← Becoming Yourself",
    badge: "Learning Center · Becoming Yourself · Boundary",
    title: "Boundary",
    tagline: "Boundaries are not attacks.",
    tagline2: "Boundaries are self-protection.",
    warning_title: "Warning Signs",
    warnings: [
      "Moralised for not entering",
      "Exit treated as betrayal",
      "Refusal treated as weakness",
    ],
    warning_close: "These are not cooperative environments — they are absorbing structures.",
    rational_title: "Rational Principles",
    rationals: [
      "Not every system is worth entering",
      "Not every opportunity requires a response",
      "Non-participation is a form of judgment",
    ],
    method_title: "Relation to Method",
    method_body: "Without boundaries, Method only tells you how to comply more efficiently.",
    next: "→ Capability",
    next_href: "/learn/becoming-yourself/capability",
    prev: "← Identity",
    prev_href: "/learn/becoming-yourself/identity",
  },
  de: {
    back: "← Werde du selbst",
    badge: "Lernzentrum · Werde du selbst · Grenze",
    title: "Grenze",
    tagline: "Grenzen sind keine Angriffe.",
    tagline2: "Grenzen sind Selbstschutz.",
    warning_title: "Warnsignale",
    warnings: [
      "Moralisiert für Nichteintreten",
      "Austritt wird als Verrat behandelt",
      "Ablehnung wird als Schwäche behandelt",
    ],
    warning_close: "Das sind keine kooperativen Umgebungen — das sind absorbierende Strukturen.",
    rational_title: "Rationale Prinzipien",
    rationals: [
      "Nicht jedes System ist es wert, einzutreten",
      "Nicht jede Gelegenheit erfordert eine Antwort",
      "Nicht-Teilnahme ist eine Form des Urteils",
    ],
    method_title: "Beziehung zu Method",
    method_body: "Ohne Grenzen sagt Method dir nur, wie du effizienter gehorchst.",
    next: "→ Fähigkeit",
    next_href: "/learn/becoming-yourself/capability",
    prev: "← Identität",
    prev_href: "/learn/becoming-yourself/identity",
  },
};

export default async function BoundaryPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="bd-root">
        <div className="bd-inner">

          <Link href="/learn/becoming-yourself" className="bd-back">{t.back}</Link>

          <span className="bd-badge">{t.badge}</span>
          <h1 className="bd-title">{t.title}</h1>

          <div className="bd-tagline-block">
            <p className="bd-tagline1">{t.tagline}</p>
            <p className="bd-tagline2">{t.tagline2}</p>
          </div>

          {/* Warning Signs */}
          <div className="bd-card bd-warn-card">
            <div className="bd-card-label bd-warn-label">{t.warning_title}</div>
            <ul className="bd-list">
              {t.warnings.map((w, i) => (
                <li key={i} className="bd-warn-item">
                  <span className="bd-warn-dot">—</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
            <p className="bd-card-close">{t.warning_close}</p>
          </div>

          {/* Rational Principles */}
          <div className="bd-card bd-rational-card">
            <div className="bd-card-label">{t.rational_title}</div>
            <ul className="bd-list">
              {t.rationals.map((r, i) => (
                <li key={i} className="bd-rational-item">
                  <span className="bd-rational-dot">·</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Method relation */}
          <div className="bd-method-block">
            <div className="bd-method-label">{t.method_title}</div>
            <p className="bd-method-body">{t.method_body}</p>
          </div>

          {/* Prev / Next */}
          <div className="bd-nav">
            <Link href={t.prev_href} className="bd-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="bd-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.bd-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.bd-inner{max-width:680px;margin:0 auto}

.bd-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.bd-back:hover{color:#86efac}

.bd-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#86efac;background:rgba(134,239,172,.08);border:1px solid rgba(134,239,172,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.bd-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px}

.bd-tagline-block{border-left:2px solid rgba(134,239,172,.4);padding-left:18px;margin-bottom:36px}
.bd-tagline1{font-size:18px;font-weight:500;color:#f0f0f8;margin-bottom:6px;line-height:1.5}
.bd-tagline2{font-size:16px;color:#86efac;line-height:1.6}

/* Cards */
.bd-card{border-radius:16px;padding:28px;margin-bottom:20px}
.bd-warn-card{background:#140f0f;border:1px solid rgba(252,165,165,.15)}
.bd-rational-card{background:#0f1410;border:1px solid rgba(134,239,172,.12)}

.bd-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.bd-warn-label{color:#fca5a5}

.bd-list{list-style:none;display:flex;flex-direction:column;gap:12px;margin-bottom:18px}

.bd-warn-item{display:flex;align-items:flex-start;gap:12px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.bd-warn-dot{color:#fca5a5;font-weight:700;flex-shrink:0;font-size:16px}

.bd-rational-item{display:flex;align-items:flex-start;gap:12px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.bd-rational-dot{color:#86efac;font-size:22px;flex-shrink:0;line-height:1.1}

.bd-card-close{font-size:13px;color:#6b7280;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:14px;font-style:italic}

/* Method block */
.bd-method-block{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:24px 28px;margin-bottom:40px}
.bd-method-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.bd-method-body{font-size:14px;color:#9ca3af;line-height:1.8}

/* Prev / Next nav */
.bd-nav{display:flex;justify-content:space-between;gap:12px}
.bd-nav-prev,.bd-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.bd-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.bd-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.bd-nav-next{color:#86efac;border:1px solid rgba(134,239,172,.3);background:rgba(134,239,172,.07)}
.bd-nav-next:hover{background:rgba(134,239,172,.14);border-color:rgba(134,239,172,.5)}

@media(max-width:480px){.bd-card{padding:20px 16px}.bd-nav{flex-direction:column}}
`;


