// app/learn/decision-making-basics/triage/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 决策基础",
    badge: "学习中心 · 决策基础 · 甄别",
    title: "甄别",
    title_en: "Triage",
    tagline: "并非所有问题都值得介入。",
    tagline2: "甄别是一种决策纪律。",
    questions_title: "核心三问",
    questions: [
      "这个问题是否真实存在？",
      "是否真的需要我介入？",
      "代价是否可以承受？",
    ],
    without_title: "没有甄别",
    without_items: [
      "注意力被消耗",
      "道德压力取代理性",
      "紧迫感压倒判断",
    ],
    key_q_title: "行动前，先问一句",
    key_q: "如果我什么都不做，真正会发生什么？",
    close: "有时，克制才是最理性的选择。",
    next: "→ 退出",
    next_href: "/learn/decision-making-basics/exit",
    prev: "← 决策基础",
    prev_href: "/learn/decision-making-basics",
  },
  en: {
    back: "← Decision-Making Basics",
    badge: "Learning Center · Decision-Making Basics · Triage",
    title: "Triage",
    title_en: "Triage",
    tagline: "Not every problem deserves intervention.",
    tagline2: "Triage is a discipline of decision-making.",
    questions_title: "Three Core Questions",
    questions: [
      "Does this problem actually exist?",
      "Do I actually need to intervene?",
      "Is the cost bearable?",
    ],
    without_title: "Without Triage",
    without_items: [
      "Attention gets consumed",
      "Moral pressure replaces rational judgment",
      "Urgency overrides deliberation",
    ],
    key_q_title: "Before acting, ask",
    key_q: "If I do nothing, what will actually happen?",
    close: "Sometimes, restraint is the most rational choice.",
    next: "→ Exit",
    next_href: "/learn/decision-making-basics/exit",
    prev: "← Decision-Making Basics",
    prev_href: "/learn/decision-making-basics",
  },
  de: {
    back: "← Entscheidungsgrundlagen",
    badge: "Lernzentrum · Entscheidungsgrundlagen · Triage",
    title: "Triage",
    title_en: "Triage",
    tagline: "Nicht jedes Problem verdient einen Eingriff.",
    tagline2: "Triage ist eine Entscheidungsdisziplin.",
    questions_title: "Drei Kernfragen",
    questions: [
      "Existiert dieses Problem tatsächlich?",
      "Muss ich wirklich eingreifen?",
      "Ist der Preis tragbar?",
    ],
    without_title: "Ohne Triage",
    without_items: [
      "Aufmerksamkeit wird verbraucht",
      "Moralischer Druck ersetzt rationales Urteil",
      "Dringlichkeit überwältigt Überlegung",
    ],
    key_q_title: "Vor dem Handeln fragen",
    key_q: "Wenn ich nichts tue, was wird wirklich passieren?",
    close: "Manchmal ist Zurückhaltung die rationalste Wahl.",
    next: "→ Ausstieg",
    next_href: "/learn/decision-making-basics/exit",
    prev: "← Entscheidungsgrundlagen",
    prev_href: "/learn/decision-making-basics",
  },
};

export default async function TriagePage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="tr-root">
        <div className="tr-inner">

          <Link href="/learn/decision-making-basics" className="tr-back">{t.back}</Link>

          <span className="tr-badge">{t.badge}</span>
          <h1 className="tr-title">
            {t.title}
            {t.title !== t.title_en && <span className="tr-title-en">{t.title_en}</span>}
          </h1>

          <div className="tr-tagline-block">
            <p className="tr-tagline1">{t.tagline}</p>
            <p className="tr-tagline2">{t.tagline2}</p>
          </div>

          {/* Three questions */}
          <div className="tr-card tr-q-card">
            <div className="tr-card-label">{t.questions_title}</div>
            <ul className="tr-list">
              {t.questions.map((q, i) => (
                <li key={i} className="tr-q-item">
                  <span className="tr-q-num">0{i + 1}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Without triage */}
          <div className="tr-card tr-warn-card">
            <div className="tr-card-label tr-warn-label">{t.without_title}</div>
            <ul className="tr-list">
              {t.without_items.map((w, i) => (
                <li key={i} className="tr-warn-item">
                  <span className="tr-warn-dot">—</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key question */}
          <div className="tr-key-block">
            <div className="tr-key-label">{t.key_q_title}</div>
            <p className="tr-key-q">"{t.key_q}"</p>
            <p className="tr-close">{t.close}</p>
          </div>

          <div className="tr-nav">
            <Link href={t.prev_href} className="tr-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="tr-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.tr-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.tr-inner{max-width:680px;margin:0 auto}

.tr-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.tr-back:hover{color:#fbbf24}

.tr-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fbbf24;background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.tr-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px;display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.tr-title-en{font-size:18px;font-weight:400;color:#6b7280;letter-spacing:.02em}

.tr-tagline-block{border-left:2px solid rgba(251,191,36,.35);padding-left:18px;margin-bottom:36px}
.tr-tagline1{font-size:17px;font-weight:500;color:#f0f0f8;margin-bottom:6px;line-height:1.6}
.tr-tagline2{font-size:15px;color:#9ca3af;line-height:1.7}

.tr-card{border-radius:16px;padding:28px;margin-bottom:20px}
.tr-q-card{background:#0f0f1a;border:1px solid rgba(167,139,250,.15)}
.tr-warn-card{background:#14100f;border:1px solid rgba(252,165,165,.12)}

.tr-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.tr-warn-label{color:#fca5a5}

.tr-list{list-style:none;display:flex;flex-direction:column;gap:12px}
.tr-q-item{display:flex;align-items:flex-start;gap:14px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.tr-q-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#a78bfa;flex-shrink:0;margin-top:2px;min-width:22px}

.tr-warn-item{display:flex;align-items:flex-start;gap:12px;font-size:14px;color:#d1d5db;line-height:1.65}
.tr-warn-dot{color:#fca5a5;font-weight:700;flex-shrink:0}

.tr-key-block{background:#0f0f0a;border:1px solid rgba(251,191,36,.2);border-radius:16px;padding:24px 28px;margin-bottom:40px}
.tr-key-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fbbf24;margin-bottom:12px}
.tr-key-q{font-size:16px;font-weight:500;color:#f0f0f8;line-height:1.7;margin-bottom:14px;font-style:italic}
.tr-close{font-size:13.5px;color:#fbbf24;line-height:1.7;opacity:.8}

.tr-nav{display:flex;justify-content:space-between;gap:12px}
.tr-nav-prev,.tr-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.tr-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.tr-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.tr-nav-next{color:#fbbf24;border:1px solid rgba(251,191,36,.3);background:rgba(251,191,36,.07)}
.tr-nav-next:hover{background:rgba(251,191,36,.14);border-color:rgba(251,191,36,.5)}

@media(max-width:480px){.tr-card{padding:20px 16px}.tr-nav{flex-direction:column}}
`;


