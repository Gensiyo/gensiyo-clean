// app/learn/decision-making-basics/exit/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 决策基础",
    badge: "学习中心 · 决策基础 · 退出",
    title: "退出",
    title_en: "Exit",
    tagline: "任何参与都应该有退出机制。",
    tagline2: "退出意味着保持可逆性。",
    means_title: "退出意味着",
    means: [
      "知道何时离开",
      "识别沉没成本陷阱",
      "不对失败路径保持忠诚",
    ],
    warn_title: "没有退出",
    warn_body: "没有退出的不可逆承诺，会把错误变成灾难。",
    close_title: "核心认知",
    close: "好的决策不是必须终身捍卫的决定，而是仍然可以离开的选择。",
    prev: "← 甄别",
    prev_href: "/learn/decision-making-basics/triage",
    next: "→ 决策基础",
    next_href: "/learn/decision-making-basics",
  },
  en: {
    back: "← Decision-Making Basics",
    badge: "Learning Center · Decision-Making Basics · Exit",
    title: "Exit",
    title_en: "Exit",
    tagline: "Every engagement should have an exit mechanism.",
    tagline2: "Exit means maintaining reversibility.",
    means_title: "Exit means",
    means: [
      "Knowing when to leave",
      "Recognising sunk-cost traps",
      "Not staying loyal to a failing path",
    ],
    warn_title: "Without Exit",
    warn_body: "An irreversible commitment without an exit turns mistakes into disasters.",
    close_title: "Core Insight",
    close: "A good decision is not one you must defend for life — it is one you can still walk away from.",
    prev: "← Triage",
    prev_href: "/learn/decision-making-basics/triage",
    next: "→ Decision-Making Basics",
    next_href: "/learn/decision-making-basics",
  },
  de: {
    back: "← Entscheidungsgrundlagen",
    badge: "Lernzentrum · Entscheidungsgrundlagen · Ausstieg",
    title: "Ausstieg",
    title_en: "Exit",
    tagline: "Jedes Engagement sollte einen Ausstiegsmechanismus haben.",
    tagline2: "Ausstieg bedeutet Reversibilität bewahren.",
    means_title: "Ausstieg bedeutet",
    means: [
      "Wissen, wann man geht",
      "Versunkene-Kosten-Fallen erkennen",
      "Keinem gescheiterten Pfad treu bleiben",
    ],
    warn_title: "Ohne Ausstieg",
    warn_body: "Eine irreversible Verpflichtung ohne Ausstieg verwandelt Fehler in Katastrophen.",
    close_title: "Kernerkenntnis",
    close: "Eine gute Entscheidung ist keine, die man ein Leben lang verteidigen muss — sondern eine, von der man noch weggehen kann.",
    prev: "← Triage",
    prev_href: "/learn/decision-making-basics/triage",
    next: "→ Entscheidungsgrundlagen",
    next_href: "/learn/decision-making-basics",
  },
};

export default async function ExitPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="ex-root">
        <div className="ex-inner">

          <Link href="/learn/decision-making-basics" className="ex-back">{t.back}</Link>

          <span className="ex-badge">{t.badge}</span>
          <h1 className="ex-title">
            {t.title}
            {t.title !== t.title_en && <span className="ex-title-en">{t.title_en}</span>}
          </h1>

          <div className="ex-tagline-block">
            <p className="ex-tagline1">{t.tagline}</p>
            <p className="ex-tagline2">{t.tagline2}</p>
          </div>

          {/* Exit means */}
          <div className="ex-card ex-means-card">
            <div className="ex-card-label">{t.means_title}</div>
            <ul className="ex-list">
              {t.means.map((m, i) => (
                <li key={i} className="ex-means-item">
                  <span className="ex-means-dot">·</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Without exit */}
          <div className="ex-card ex-warn-card">
            <div className="ex-card-label ex-warn-label">{t.warn_title}</div>
            <p className="ex-warn-body">{t.warn_body}</p>
          </div>

          {/* Core insight */}
          <div className="ex-close-block">
            <div className="ex-close-label">{t.close_title}</div>
            <p className="ex-close">{t.close}</p>
          </div>

          <div className="ex-nav">
            <Link href={t.prev_href} className="ex-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="ex-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.ex-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ex-inner{max-width:680px;margin:0 auto}

.ex-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.ex-back:hover{color:#fbbf24}

.ex-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fbbf24;background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.ex-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px;display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.ex-title-en{font-size:18px;font-weight:400;color:#6b7280;letter-spacing:.02em}

.ex-tagline-block{border-left:2px solid rgba(251,191,36,.35);padding-left:18px;margin-bottom:36px}
.ex-tagline1{font-size:17px;font-weight:500;color:#f0f0f8;margin-bottom:6px;line-height:1.6}
.ex-tagline2{font-size:15px;color:#9ca3af;line-height:1.7}

.ex-card{border-radius:16px;padding:28px;margin-bottom:20px}
.ex-means-card{background:#0f0f1a;border:1px solid rgba(96,165,250,.15)}
.ex-warn-card{background:#14100f;border:1px solid rgba(252,165,165,.12)}

.ex-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.ex-warn-label{color:#fca5a5}

.ex-list{list-style:none;display:flex;flex-direction:column;gap:12px}
.ex-means-item{display:flex;align-items:flex-start;gap:12px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.ex-means-dot{color:#60a5fa;font-size:22px;flex-shrink:0;line-height:1.1}

.ex-warn-body{font-size:15px;color:#fca5a5;line-height:1.75;font-weight:500}

.ex-close-block{background:#0f0f0a;border:1px solid rgba(251,191,36,.2);border-radius:16px;padding:24px 28px;margin-bottom:40px;position:relative;overflow:hidden}
.ex-close-block::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(251,191,36,.4),transparent)}
.ex-close-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fbbf24;margin-bottom:12px}
.ex-close{font-size:15px;font-weight:500;color:#f0f0f8;line-height:1.75}

.ex-nav{display:flex;justify-content:space-between;gap:12px}
.ex-nav-prev,.ex-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.ex-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.ex-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.ex-nav-next{color:#fbbf24;border:1px solid rgba(251,191,36,.3);background:rgba(251,191,36,.07)}
.ex-nav-next:hover{background:rgba(251,191,36,.14);border-color:rgba(251,191,36,.5)}

@media(max-width:480px){.ex-card{padding:20px 16px}.ex-nav{flex-direction:column}}
`;

