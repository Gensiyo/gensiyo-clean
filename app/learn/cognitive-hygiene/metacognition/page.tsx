// app/learn/cognitive-hygiene/metacognition/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 认知卫生",
    badge: "认知卫生 · 元认知",
    title: "元认知",
    subtitle: "对自己思维过程的认知",
    body: [
      { h: "元认知是什么", p: "元认知是对思维的思维——观察自己在想什么、为什么这样想、以及这些想法有多可靠。它不是更多知识，而是对知识来源和质量的监控。" },
      { h: "为什么它在决策中关键", p: "大多数决策错误不来自信息不足，而来自对自己判断质量的错误评估。元认知帮助你识别：我现在是在推理，还是在合理化？" },
      { h: "元认知缺失的信号", p: "当你感到'我就是知道这是对的'、当你停止质疑自己的前提、当反驳显得越来越像威胁——这些都是元认知关闭的信号。" },
      { h: "如何培养元认知", p: "在做出重要决策前，写下三件事：你假设什么是真的、如果你错了会看到什么证据、谁会和你持不同意见以及为什么。" },
    ],
    prev: "← 注意力",
    prev_href: "/learn/cognitive-hygiene/attention",
    next: "→ 决策",
    next_href: "/learn/cognitive-hygiene/decision",
  },
  en: {
    back: "← Cognitive Hygiene",
    badge: "Cognitive Hygiene · Metacognition",
    title: "Metacognition",
    subtitle: "Awareness of your own thinking process",
    body: [
      { h: "What is metacognition?", p: "Metacognition is 'thinking about thinking' — observing what you think, why you think it, and how reliable those thoughts are. It's not more knowledge; it's monitoring the source and quality of knowledge." },
      { h: "Why it's critical in decisions", p: "Most decision errors don't come from insufficient information, but from misjudging the quality of your own judgment. Metacognition helps you identify: am I reasoning, or rationalizing?" },
      { h: "Signals of metacognitive failure", p: "When you feel 'I just know this is right', when you stop questioning your own premises, when counterarguments feel like threats — these are signals that metacognition has shut down." },
      { h: "How to cultivate metacognition", p: "Before important decisions, write three things: what you're assuming is true, what evidence would show you're wrong, and who would disagree with you and why." },
    ],
    prev: "← Attention",
    prev_href: "/learn/cognitive-hygiene/attention",
    next: "→ Decision",
    next_href: "/learn/cognitive-hygiene/decision",
  },
  de: {
    back: "← Kognitive Hygiene",
    badge: "Kognitive Hygiene · Metakognition",
    title: "Metakognition",
    subtitle: "Bewusstsein über den eigenen Denkprozess",
    body: [
      { h: "Was ist Metakognition?", p: "Metakognition ist 'Denken über das Denken' — Beobachten, was man denkt, warum man es denkt und wie zuverlässig diese Gedanken sind." },
      { h: "Warum sie bei Entscheidungen entscheidend ist", p: "Die meisten Entscheidungsfehler entstehen nicht aus unzureichenden Informationen, sondern aus der Fehleinschätzung der eigenen Urteilsqualität." },
      { h: "Signale für metakognitive Fehler", p: "Wenn Sie das Gefühl haben 'Ich weiß einfach, dass das richtig ist', wenn Gegenargumente wie Bedrohungen wirken." },
      { h: "Wie man Metakognition kultiviert", p: "Schreiben Sie vor wichtigen Entscheidungen drei Dinge auf: was Sie als wahr annehmen, welche Beweise zeigen würden, dass Sie falsch liegen." },
    ],
    prev: "← Aufmerksamkeit",
    prev_href: "/learn/cognitive-hygiene/attention",
    next: "→ Entscheidung",
    next_href: "/learn/cognitive-hygiene/decision",
  },
};

export default async function MetacognitionPage() {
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
          <div className="art-nav">
            <Link href={t.prev_href} className="art-prev">{t.prev}</Link>
            <Link href={t.next_href} className="art-next">{t.next}</Link>
          </div>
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
.art-nav{display:flex;gap:12px;margin-top:20px}
.art-prev{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#6b7280;text-decoration:none;padding:10px 20px;border:1px solid rgba(255,255,255,.1);border-radius:10px;transition:all .18s}
.art-prev:hover{color:#d1d5db;border-color:rgba(255,255,255,.2)}
.art-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#34d399;text-decoration:none;padding:10px 20px;border:1px solid rgba(52,211,153,.3);border-radius:10px;background:rgba(52,211,153,.06);transition:all .18s}
.art-next:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.5)}
`;


