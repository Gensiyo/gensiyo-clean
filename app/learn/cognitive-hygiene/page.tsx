// app/learn/cognitive-hygiene/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Learn",
    badge: "学习中心 · 认知卫生",
    title: "认知卫生",
    tagline: "认知卫生不是自我提升。",
    tagline2: "它是决策安全教育：在承诺发生之前，保护注意力、觉察与心理能量。",
    loop_title: "闭环",
    loop_desc: "这条闭环只有一个目的：\n不让未来为今天的冲动买单。",
    support_title: "它如何支撑 GENSIYO",
    support: [
      { module: "Learn",  color: "#a78bfa", desc: "建立认知前提" },
      { module: "Mirror", color: "#60a5fa", desc: "映射当前状态是否满足前提" },
      { module: "Method", color: "#34d399", desc: "当后果可能不可逆时，为行动托底" },
    ],
    start_title: "开始",
    pages: [
      { href: "/learn/cognitive-hygiene/attention",     label: "注意力",  num: "01", desc: "注意力是认知资本的基础资源" },
      { href: "/learn/cognitive-hygiene/metacognition", label: "元认知",  num: "02", desc: "对自己思维过程的认知" },
      { href: "/learn/cognitive-hygiene/decision",      label: "决策",    num: "03", desc: "决策不是时刻，而是路径" },
    ],
    next: "进入 Method 之前 →",
    next_href: "/method/before-you-begin",
  },
  en: {
    back: "← Learn",
    badge: "Learning Center · Cognitive Hygiene",
    title: "Cognitive Hygiene",
    tagline: "Cognitive hygiene is not self-improvement.",
    tagline2: "It is decision safety education: protecting attention, awareness, and mental energy before commitment occurs.",
    loop_title: "The Loop",
    loop_desc: "This loop has one purpose:\nDon't let the future pay for today's impulse.",
    support_title: "How it supports GENSIYO",
    support: [
      { module: "Learn",  color: "#a78bfa", desc: "Establishes cognitive prerequisites" },
      { module: "Mirror", color: "#60a5fa", desc: "Maps whether current state meets prerequisites" },
      { module: "Method", color: "#34d399", desc: "Provides a floor for action when consequences may be irreversible" },
    ],
    start_title: "Start",
    pages: [
      { href: "/learn/cognitive-hygiene/attention",     label: "Attention",     num: "01", desc: "Attention is the foundational resource of cognitive capital" },
      { href: "/learn/cognitive-hygiene/metacognition", label: "Metacognition",  num: "02", desc: "Awareness of your own thinking process" },
      { href: "/learn/cognitive-hygiene/decision",      label: "Decision",       num: "03", desc: "A decision is not a moment — it's a path" },
    ],
    next: "Before You Enter Method →",
    next_href: "/method/before-you-begin",
  },
  de: {
    back: "← Lernen",
    badge: "Lernzentrum · Kognitive Hygiene",
    title: "Kognitive Hygiene",
    tagline: "Kognitive Hygiene ist keine Selbstverbesserung.",
    tagline2: "Sie ist Entscheidungssicherheitsbildung: Schutz von Aufmerksamkeit, Bewusstsein und mentaler Energie vor der Verpflichtung.",
    loop_title: "Der Kreislauf",
    loop_desc: "Dieser Kreislauf hat einen Zweck:\nDie Zukunft soll nicht für den heutigen Impuls bezahlen.",
    support_title: "Wie es GENSIYO unterstützt",
    support: [
      { module: "Learn",  color: "#a78bfa", desc: "Stellt kognitive Voraussetzungen her" },
      { module: "Mirror", color: "#60a5fa", desc: "Kartiert, ob der aktuelle Zustand die Voraussetzungen erfüllt" },
      { module: "Method", color: "#34d399", desc: "Bietet einen Boden für Handlungen bei irreversiblen Konsequenzen" },
    ],
    start_title: "Beginnen",
    pages: [
      { href: "/learn/cognitive-hygiene/attention",     label: "Aufmerksamkeit", num: "01", desc: "Aufmerksamkeit ist die grundlegende Ressource" },
      { href: "/learn/cognitive-hygiene/metacognition", label: "Metakognition",  num: "02", desc: "Bewusstsein über den eigenen Denkprozess" },
      { href: "/learn/cognitive-hygiene/decision",      label: "Entscheidung",   num: "03", desc: "Eine Entscheidung ist kein Moment — sie ist ein Pfad" },
    ],
    next: "Bevor Sie Method betreten →",
    next_href: "/method/before-you-begin",
  },
};

export default async function CognitiveHygienePage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="ch-root">
        <div className="ch-inner">

          <Link href="/learn" className="ch-back">{t.back}</Link>

          <span className="ch-badge">{t.badge}</span>
          <h1 className="ch-title">{t.title}</h1>

          <div className="ch-tagline-block">
            <p className="ch-tagline1">{t.tagline}</p>
            <p className="ch-tagline2">{t.tagline2}</p>
          </div>

          {/* Loop diagram */}
          <div className="ch-loop-card">
            <div className="ch-loop-label">{t.loop_title}</div>
            <div className="ch-loop-nodes">
              {(lang === "zh"
                ? ["注意力", "→", "元认知", "→", "决策"]
                : lang === "de"
                ? ["Aufmerksamkeit", "→", "Metakognition", "→", "Entscheidung"]
                : ["Attention", "→", "Metacognition", "→", "Decision"]
              ).map((item, i) => (
                item === "→"
                  ? <span key={i} className="ch-loop-arrow">→</span>
                  : <span key={i} className="ch-loop-node">{item}</span>
              ))}
            </div>
            <p className="ch-loop-desc">
              {t.loop_desc.split("\n").map((line, i) => (
                <span key={i}>{line}{i === 0 && <br/>}</span>
              ))}
            </p>
          </div>

          {/* How it supports GENSIYO */}
          <div className="ch-support">
            <div className="ch-support-title">{t.support_title}</div>
            <div className="ch-support-grid">
              {t.support.map(s => (
                <div key={s.module} className="ch-support-item">
                  <span className="ch-support-module" style={{ color: s.color }}>{s.module}</span>
                  <span className="ch-support-sep">—</span>
                  <span className="ch-support-desc">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Start: three clickable pages */}
          <div className="ch-start">
            <div className="ch-start-title">{t.start_title}</div>
            <div className="ch-pages">
              {t.pages.map((p, i) => (
                <Link key={p.href} href={p.href} className="ch-page-card">
                  <div className="ch-page-num">{p.num}</div>
                  <div className="ch-page-body">
                    <div className="ch-page-label">{p.label}</div>
                    <div className="ch-page-desc">{p.desc}</div>
                  </div>
                  {i < t.pages.length - 1 && (
                    <div className="ch-page-arrow-right">→</div>
                  )}
                  <div className="ch-page-cta">→</div>
                </Link>
              ))}
            </div>
          </div>

          <Link href={t.next_href} className="ch-next-btn">{t.next}</Link>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.ch-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ch-inner{max-width:720px;margin:0 auto}
.ch-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.ch-back:hover{color:#c4b5fd}
.ch-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#34d399;background:rgba(52,211,153,.08);border:1px solid rgba(52,211,153,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.ch-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px}

.ch-tagline-block{border-left:2px solid rgba(52,211,153,.3);padding-left:18px;margin-bottom:36px}
.ch-tagline1{font-size:16px;font-weight:500;color:#f0f0f8;margin-bottom:8px;line-height:1.6}
.ch-tagline2{font-size:14px;color:#9ca3af;line-height:1.7}

.ch-loop-card{background:#0f0f1a;border:1px solid rgba(167,139,250,.15);border-radius:16px;padding:28px;margin-bottom:32px}
.ch-loop-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.ch-loop-nodes{display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
.ch-loop-node{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#c4b5fd;background:rgba(139,92,246,.1);border:1px solid rgba(139,92,246,.25);padding:7px 18px;border-radius:100px}
.ch-loop-arrow{font-size:18px;color:rgba(167,139,250,.4)}
.ch-loop-desc{font-size:13.5px;color:#6b7280;line-height:1.8;border-top:1px solid rgba(255,255,255,.06);padding-top:16px}

.ch-support{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:24px;margin-bottom:32px}
.ch-support-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:16px}
.ch-support-grid{display:flex;flex-direction:column;gap:12px}
.ch-support-item{display:flex;align-items:flex-start;gap:10px}
.ch-support-module{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;min-width:54px}
.ch-support-sep{color:#374151;font-size:13px}
.ch-support-desc{font-size:13px;color:#9ca3af;line-height:1.6}

.ch-start{margin-bottom:36px}
.ch-start-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.ch-pages{display:flex;flex-direction:column;gap:10px}
.ch-page-card{display:flex;align-items:center;gap:16px;background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:18px 20px;text-decoration:none;color:inherit;transition:all .2s;position:relative}
.ch-page-card:hover{border-color:rgba(52,211,153,.35);background:#13131f;transform:translateX(4px)}
.ch-page-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#374151;min-width:24px}
.ch-page-body{flex:1}
.ch-page-label{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.ch-page-desc{font-size:12.5px;color:#6b7280}
.ch-page-arrow-right{display:none}
.ch-page-cta{font-family:'Syne',sans-serif;font-size:14px;color:#34d399;opacity:.6;transition:opacity .18s}
.ch-page-card:hover .ch-page-cta{opacity:1}

.ch-next-btn{display:inline-block;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#a78bfa;text-decoration:none;padding:11px 22px;border:1px solid rgba(139,92,246,.3);border-radius:10px;background:rgba(139,92,246,.07);transition:all .18s}
.ch-next-btn:hover{background:rgba(139,92,246,.14);border-color:rgba(139,92,246,.5);color:#c4b5fd}

@media(max-width:480px){.ch-loop-nodes{gap:8px}.ch-page-card{padding:14px 16px}}
`;

