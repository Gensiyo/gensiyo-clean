// app/learn/cognitive-hygiene/attention/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 认知卫生",
    badge: "认知卫生 · 注意力",
    title: "注意力",
    subtitle: "注意力是认知资本的基础资源",
    body: [
      { h: "什么是注意力？", p: "注意力不仅仅是专注。它是一种资源分配机制——决定哪些信息进入你的工作记忆，哪些被过滤掉。在高风险决策中，注意力的分配直接决定了你所看到的现实。" },

      { h: "注意力如何被扭曲", p: "紧迫感、情绪激活、社会压力都会重新分配你的注意力资源。当你感到焦虑时，注意力会窄化——你开始只看到威胁，而忽略机会和退出路径。" },
      { h: "注意力与不可逆决策", p: "不可逆伤害通常在注意力被分散的时刻发生。你以为自己在做决定，实际上你在对注意力的重新分配做出反应。" },
      { h: "如何保护注意力", p: "在高风险决策前，主动创造认知空间：物理离开压力环境、延迟24小时、写下你当前注意到的与你想注意的之间的差距。" },
    ],
    next: "→ 元认知",
    next_href: "/learn/cognitive-hygiene/metacognition",
  },
  en: {
    back: "← Cognitive Hygiene",
    badge: "Cognitive Hygiene · Attention",
    title: "Attention",
    subtitle: "Attention is the foundational resource of cognitive capital",
    body: [
      { h: "What is attention?", p: "Attention is not just focus. It's a resource allocation mechanism — deciding which information enters your working memory and which gets filtered out. In high-stakes decisions, how you allocate attention directly determines the 'reality' you perceive." },
      { h: "How attention gets distorted", p: "Urgency, emotional activation, and social pressure all reallocate your attentional resources. When anxious, attention narrows — you begin to see only threats, missing opportunities and exit paths." },
      { h: "Attention and irreversible decisions", p: "Irreversible harm typically occurs when attention is dispersed. You believe you're deciding; in reality, you're reacting to a reallocation of attention." },
      { h: "How to protect attention", p: "Before high-stakes decisions, actively create cognitive space: physically leave the pressure environment, delay 24 hours, write down the gap between what you currently notice and what you want to notice." },
    ],
    next: "→ Metacognition",
    next_href: "/learn/cognitive-hygiene/metacognition",
  },
  de: {
    back: "← Kognitive Hygiene",
    badge: "Kognitive Hygiene · Aufmerksamkeit",
    title: "Aufmerksamkeit",
    subtitle: "Aufmerksamkeit ist die grundlegende Ressource des kognitiven Kapitals",
    body: [
      { h: "Was ist Aufmerksamkeit?", p: "Aufmerksamkeit ist nicht nur Konzentration. Sie ist ein Ressourcenzuweisungsmechanismus — der entscheidet, welche Informationen in Ihr Arbeitsgedächtnis gelangen." },
      { h: "Wie Aufmerksamkeit verzerrt wird", p: "Dringlichkeit, emotionale Aktivierung und sozialer Druck verteilen Ihre Aufmerksamkeitsressourcen neu." },
      { h: "Aufmerksamkeit und irreversible Entscheidungen", p: "Irreversibler Schaden entsteht typischerweise, wenn die Aufmerksamkeit zerstreut ist." },
      { h: "Wie man Aufmerksamkeit schützt", p: "Schaffen Sie vor riskanten Entscheidungen kognitiven Raum: Verlassen Sie die Druckumgebung, verzögern Sie 24 Stunden." },
    ],
    next: "→ Metakognition",
    next_href: "/learn/cognitive-hygiene/metacognition",
  },
};

export default async function AttentionPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="art-root">
        <div className="art-inner">
          <Link href="/learn/cognitive-hygiene" className="art-back">{t.back}</Link>
          <span className="art-badge">{t.badge}</span>
          <h1 className="art-title">{t.title}</h1>
          <p className="art-subtitle">{t.subtitle}</p>
          <div className="art-divider"/>
          {t.body.map((s,i) => (
            <div key={i} className="art-section">
              <h2 className="art-h2">{s.h}</h2>
              <p className="art-p">{s.p}</p>
            </div>
          ))}
          <Link href={t.next_href} className="art-next">{t.next}</Link>
        </div>
      </div>
    </>
  );
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.art-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.art-inner{max-width:720px;margin:0 auto}
.art-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.art-back:hover{color:#c4b5fd}
.art-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#34d399;background:rgba(52,211,153,.08);border:1px solid rgba(52,211,153,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.art-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:12px}
.art-subtitle{font-size:15px;color:#6b7280;line-height:1.7;margin-bottom:32px}
.art-divider{height:1px;background:rgba(255,255,255,.07);margin-bottom:40px}
.art-section{margin-bottom:36px}
.art-h2{font-family:'Syne',sans-serif;font-size:17px;font-weight:700;color:#f0f0f8;margin-bottom:12px}
.art-p{font-size:14.5px;color:#9ca3af;line-height:1.8}
.art-next{display:inline-block;margin-top:20px;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#34d399;text-decoration:none;padding:10px 20px;border:1px solid rgba(52,211,153,.3);border-radius:10px;background:rgba(52,211,153,.06);transition:all .18s}
.art-next:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.5)}
`;


