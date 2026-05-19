// app/learn/becoming-yourself/identity/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 成为你自己",
    badge: "学习中心 · 成为你自己 · 身份",
    title: "身份",
    tagline: "身份不是口号。",
    tagline2: "它是压力升高时，你仍然愿意守住的约束。",
    questions_title: "核心问题",
    questions: [
      "什么不该被交换？",
      "什么必须保持可逆？",
      "在压力下，你选择成为什么样的人？",
    ],
    next: "→ 边界",
    next_href: "/learn/becoming-yourself/boundary",
    prev: "← 成为你自己",
    prev_href: "/learn/becoming-yourself",
  },
  en: {
    back: "← Becoming Yourself",
    badge: "Learning Center · Becoming Yourself · Identity",
    title: "Identity",
    tagline: "Identity is not a slogan.",
    tagline2: "It is the set of constraints you keep when pressure rises.",
    questions_title: "Core Questions",
    questions: [
      "What will you not trade?",
      "What must remain reversible?",
      "What kind of person do you choose to be under stress?",
    ],
    next: "→ Boundary",
    next_href: "/learn/become-yours/boundary",
    prev: "← Becoming Yourself",
    prev_href: "/learn/become-yours",
  },
  de: {
    back: "← Werde du selbst",
    badge: "Lernzentrum · Werde du selbst · Identität",
    title: "Identität",
    tagline: "Identität ist kein Slogan.",
    tagline2: "Sie ist die Einschränkung, die du bereit bist zu halten, wenn der Druck steigt.",
    questions_title: "Kernfragen",
    questions: [
      "Was wirst du nicht tauschen?",
      "Was muss umkehrbar bleiben?",
      "Welchen Menschen wählst du zu sein, wenn du unter Druck stehst?",
    ],
    next: "→ Grenze",
    next_href: "/learn/becoming-yourself/boundary",
    prev: "← Werde du selbst",
    prev_href: "/learn/becoming-yourself",
  },
};

export default async function IdentityPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="id-root">
        <div className="id-inner">

          <Link href="/learn/become-yours" className="id-back">{t.back}</Link>

          <span className="id-badge">{t.badge}</span>
          <h1 className="id-title">{t.title}</h1>

          <div className="id-tagline-block">
            <p className="id-tagline1">{t.tagline}</p>
            <p className="id-tagline2">{t.tagline2}</p>
          </div>

          {/* Core Questions */}
          <div className="id-card">
            <div className="id-card-label">{t.questions_title}</div>
            <ul className="id-list">
              {t.questions.map((q, i) => (
                <li key={i} className="id-question-item">
                  <span className="id-question-num">0{i + 1}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Prev / Next */}
          <div className="id-nav">
            <Link href={t.prev_href} className="id-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="id-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.id-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.id-inner{max-width:680px;margin:0 auto}

.id-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.id-back:hover{color:#c4b5fd}

.id-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#c4b5fd;background:rgba(196,181,253,.08);border:1px solid rgba(196,181,253,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.id-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px}

.id-tagline-block{border-left:2px solid rgba(167,139,250,.4);padding-left:18px;margin-bottom:40px}
.id-tagline1{font-size:17px;font-weight:400;color:#d1d5db;margin-bottom:6px;line-height:1.6}
.id-tagline2{font-size:17px;font-weight:500;color:#c4b5fd;line-height:1.6}

/* Card */
.id-card{background:#0f0f1a;border:1px solid rgba(167,139,250,.15);border-radius:16px;padding:28px;margin-bottom:40px}
.id-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:22px}

.id-list{list-style:none;display:flex;flex-direction:column;gap:16px}
.id-question-item{display:flex;align-items:flex-start;gap:16px;font-size:15px;color:#e2e8f0;line-height:1.65}
.id-question-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#a78bfa;flex-shrink:0;margin-top:3px;min-width:24px}

/* Prev / Next nav */
.id-nav{display:flex;justify-content:space-between;gap:12px}
.id-nav-prev,.id-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.id-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.id-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.id-nav-next{color:#c4b5fd;border:1px solid rgba(167,139,250,.3);background:rgba(167,139,250,.07)}
.id-nav-next:hover{background:rgba(167,139,250,.14);border-color:rgba(167,139,250,.5)}

@media(max-width:480px){.id-card{padding:20px 16px}.id-nav{flex-direction:column}}
`;

