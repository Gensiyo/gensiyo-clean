// app/learn/foundations/irreversible-harm/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 基础",
    badge: "学习中心 · 基础 · 不可逆伤害",
    title: "什么是不可逆伤害",
    tagline: "不可逆伤害不是结果不好。",
    tagline2: "它是那种无法通过道歉、努力或时间来修复的损失。",
    examples_title: "例子",
    examples: [
      "一条未来路径被永久关闭",
      "退出选项被移除",
      "尊严被转化为永久记录",
      "家庭稳定性被破坏且无法复位",
    ],
    underest_title: "为什么会被低估",
    underest_intro: "因为人们依赖：",
    underest_items: [
      { label: "意图", desc: "我们是善意的" },
      { label: "平均值", desc: "多数人没事" },
      { label: "幸存者", desc: "你看赢家" },
      { label: "速度", desc: "必须马上行动" },
    ],
    underest_close: "而不可逆性不吃这一套。",
    rule_title: "核心规则",
    rule_body: "当下行风险不可逆时，决策阈值必须上调。",
    next_label: "继续",
    next: "Biases →",
    next_href: "/learn/biases",
    prev: "← 基础",
    prev_href: "/learn/foundations",
  },
  en: {
    back: "← Foundations",
    badge: "Learning Center · Foundations · Irreversible Harm",
    title: "What is Irreversible Harm",
    tagline: "Irreversible harm is not 'a bad outcome'.",
    tagline2: "It is a loss that cannot be repaired through apology, effort, or time.",
    examples_title: "Examples",
    examples: [
      "A future path is permanently closed",
      "Exit options are removed",
      "Dignity is converted into a permanent record",
      "Family stability is broken and cannot be 'reset'",
    ],
    underest_title: "Why It Gets Underestimated",
    underest_intro: "Because people rely on:",
    underest_items: [
      { label: "Intent", desc: '"We meant well"' },
      { label: "Averages", desc: '"Most people are fine"' },
      { label: "Survivors", desc: '"Look at the winners"' },
      { label: "Speed", desc: '"We must act now"' },
    ],
    underest_close: "But irreversibility is immune to all of these.",
    rule_title: "Core Rule",
    rule_body: "When downside risk is irreversible, the decision threshold must be raised.",
    next_label: "Continue",
    next: "Biases →",
    next_href: "/learn/biases",
    prev: "← Foundations",
    prev_href: "/learn/foundations",
  },
  de: {
    back: "← Grundlagen",
    badge: "Lernzentrum · Grundlagen · Irreversibler Schaden",
    title: "Was ist irreversibler Schaden",
    tagline: "Irreversibler Schaden ist kein 'schlechtes Ergebnis'.",
    tagline2: "Es ist ein Verlust, der nicht durch Entschuldigung, Anstrengung oder Zeit repariert werden kann.",
    examples_title: "Beispiele",
    examples: [
      "Ein zukünftiger Pfad wird dauerhaft geschlossen",
      "Ausstiegsoptionen werden entfernt",
      "Würde wird in eine permanente Aufzeichnung umgewandelt",
      "Familienstabilität wird zerstört und kann nicht 'zurückgesetzt' werden",
    ],
    underest_title: "Warum es unterschätzt wird",
    underest_intro: "Weil Menschen sich verlassen auf:",
    underest_items: [
      { label: "Absicht", desc: '"Wir meinten es gut"' },
      { label: "Durchschnittswerte", desc: '"Den meisten geht es gut"' },
      { label: "Überlebende", desc: '"Schau auf die Gewinner"' },
      { label: "Geschwindigkeit", desc: '"Wir müssen jetzt handeln"' },
    ],
    underest_close: "Aber Irreversibilität ist immun gegen all das.",
    rule_title: "Kernregel",
    rule_body: "Wenn das Abwärtsrisiko irreversibel ist, muss die Entscheidungsschwelle angehoben werden.",
    next_label: "Weiter",
    next: "Biases →",
    next_href: "/learn/biases",
    prev: "← Grundlagen",
    prev_href: "/learn/foundations",
  },
};

export default async function IrreversibleHarmPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="ih-root">
        <div className="ih-inner">

          <Link href="/learn/foundations" className="ih-back">{t.back}</Link>

          <span className="ih-badge">{t.badge}</span>
          <h1 className="ih-title">{t.title}</h1>

          <div className="ih-tagline-block">
            <p className="ih-tagline1">{t.tagline}</p>
            <p className="ih-tagline2">{t.tagline2}</p>
          </div>

          {/* Examples */}
          <div className="ih-card ih-examples-card">
            <div className="ih-card-label">{t.examples_title}</div>
            <ul className="ih-list">
              {t.examples.map((ex, i) => (
                <li key={i} className="ih-example-item">
                  <span className="ih-example-num">0{i + 1}</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why underestimated */}
          <div className="ih-card ih-underest-card">
            <div className="ih-card-label ih-warn-label">{t.underest_title}</div>
            <p className="ih-underest-intro">{t.underest_intro}</p>
            <div className="ih-underest-grid">
              {t.underest_items.map((item, i) => (
                <div key={i} className="ih-underest-item">
                  <span className="ih-underest-label">{item.label}</span>
                  <span className="ih-underest-desc">{item.desc}</span>
                </div>
              ))}
            </div>
            <p className="ih-card-close">{t.underest_close}</p>
          </div>

          {/* Core rule */}
          <div className="ih-rule-block">
            <div className="ih-rule-label">{t.rule_title}</div>
            <p className="ih-rule-body">{t.rule_body}</p>
          </div>

          {/* Continue */}
          <div className="ih-continue">
            <span className="ih-continue-label">{t.next_label}</span>
            <Link href={t.next_href} className="ih-continue-link">{t.next}</Link>
          </div>

          {/* Prev / Next nav */}
          <div className="ih-nav">
            <Link href={t.prev_href} className="ih-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="ih-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.ih-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ih-inner{max-width:680px;margin:0 auto}

.ih-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.ih-back:hover{color:#fca5a5}

.ih-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fca5a5;background:rgba(252,165,165,.08);border:1px solid rgba(252,165,165,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.ih-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px;line-height:1.15}

.ih-tagline-block{border-left:2px solid rgba(252,165,165,.35);padding-left:18px;margin-bottom:36px}
.ih-tagline1{font-size:17px;font-weight:500;color:#f0f0f8;margin-bottom:6px;line-height:1.6}
.ih-tagline2{font-size:15px;color:#9ca3af;line-height:1.7}

/* Cards */
.ih-card{border-radius:16px;padding:28px;margin-bottom:20px}
.ih-examples-card{background:#0f0f1a;border:1px solid rgba(167,139,250,.15)}
.ih-underest-card{background:#14100f;border:1px solid rgba(252,165,165,.15)}

.ih-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.ih-warn-label{color:#fca5a5}

/* Examples list */
.ih-list{list-style:none;display:flex;flex-direction:column;gap:14px}
.ih-example-item{display:flex;align-items:flex-start;gap:14px;font-size:14.5px;color:#d1d5db;line-height:1.65}
.ih-example-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#a78bfa;flex-shrink:0;margin-top:2px;min-width:22px}

/* Underestimated */
.ih-underest-intro{font-size:13.5px;color:#9ca3af;margin-bottom:16px;line-height:1.7}
.ih-underest-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}
@media(max-width:480px){.ih-underest-grid{grid-template-columns:1fr}}
.ih-underest-item{background:#0a0a12;border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:12px 14px}
.ih-underest-label{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#fca5a5;display:block;margin-bottom:4px;letter-spacing:.06em}
.ih-underest-desc{font-size:12.5px;color:#6b7280;line-height:1.5}
.ih-card-close{font-size:13px;color:#6b7280;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:14px;font-style:italic}

/* Core rule */
.ih-rule-block{background:#0f0a0a;border:1px solid rgba(252,165,165,.2);border-radius:16px;padding:24px 28px;margin-bottom:32px;position:relative;overflow:hidden}
.ih-rule-block::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(252,165,165,.4),transparent)}
.ih-rule-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fca5a5;margin-bottom:12px}
.ih-rule-body{font-size:16px;font-weight:500;color:#f0f0f8;line-height:1.7}

/* Continue */
.ih-continue{display:flex;align-items:center;gap:12px;margin-bottom:32px}
.ih-continue-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#4b5563}
.ih-continue-link{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#a78bfa;text-decoration:none;padding:8px 18px;border:1px solid rgba(167,139,250,.3);border-radius:8px;background:rgba(167,139,250,.07);transition:all .18s}
.ih-continue-link:hover{background:rgba(167,139,250,.14);border-color:rgba(167,139,250,.5)}

/* Nav */
.ih-nav{display:flex;justify-content:space-between;gap:12px}
.ih-nav-prev,.ih-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.ih-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.ih-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.ih-nav-next{color:#fca5a5;border:1px solid rgba(252,165,165,.3);background:rgba(252,165,165,.07)}
.ih-nav-next:hover{background:rgba(252,165,165,.14);border-color:rgba(252,165,165,.5)}

@media(max-width:480px){.ih-card{padding:20px 16px}.ih-nav{flex-direction:column}}
`;



