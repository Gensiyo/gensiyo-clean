// app/learn/cognitive-hygiene/decision/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 认知卫生",
    badge: "认知卫生 · 决策",
    title: "决策",
    subtitle: "决策不是时刻，而是路径",
    body: [
      { h: "决策的本质误解", p: "大多数人把决策理解为一个时间点——'我做了这个决定'。但真实的决策是一条路径：一系列小选择逐渐缩窄可能性，直到只剩下一个选项。到那时，'决策'早已完成。" },
      { h: "认知卫生如何影响决策", p: "注意力、元认知、以及情绪状态共同决定了你在路径的每个节点上'看到'什么选项。认知卫生不是帮你做出更好的决定——它帮你看到你实际上有哪些决定可以做。" },
      { h: "决策路径与不可逆性", p: "GENSIYO 的核心洞见是：决策路径相似，但不可逆伤害的程度不相等。两个看起来类似的选择可能有完全不同的退出成本。认知卫生帮助你在路径被锁定之前识别这个差距。" },
      { h: "下一步", p: "如果你理解了认知卫生的三个层次，你已经准备好进入 Method。但先停一下：Method 不是 Learn 的延伸。它对某些决策会设置刻意的阻力。" },
    ],
    prev: "← 元认知",
    prev_href: "/learn/cognitive-hygiene/metacognition",
    next: "→ 进入 Method 之前",
    next_href: "/method/before-you-begin",
  },
  en: {
    back: "← Cognitive Hygiene",
    badge: "Cognitive Hygiene · Decision",
    title: "Decision",
    subtitle: "A decision is not a moment — it's a path",
    body: [
      { h: "The core misunderstanding", p: "Most people understand decisions as a point in time — 'I made this decision.' But real decisions are paths: a series of small choices that progressively narrow possibilities until only one option remains. By then, the 'decision' was already made." },
      { h: "How cognitive hygiene affects decisions", p: "Attention, metacognition, and emotional state together determine what options you 'see' at each node of the path. Cognitive hygiene doesn't help you make better decisions — it helps you see what decisions you actually have." },
      { h: "Decision paths and irreversibility", p: "GENSIYO's core insight: decision paths look similar, but the degree of irreversible harm is not equal. Two seemingly similar choices may have very different exit costs. Cognitive hygiene helps you identify this gap before the path is locked." },
      { h: "Next step", p: "If you understand these three layers of cognitive hygiene, you're ready for Method. But pause first: Method is not an extension of Learn. It sets deliberate friction on certain decisions." },
    ],
    prev: "← Metacognition",
    prev_href: "/learn/cognitive-hygiene/metacognition",
    next: "→ Before You Enter Method",
    next_href: "/method/before-you-begin",
  },
  de: {
    back: "← Kognitive Hygiene",
    badge: "Kognitive Hygiene · Entscheidung",
    title: "Entscheidung",
    subtitle: "Eine Entscheidung ist kein Moment — sie ist ein Pfad",
    body: [
      { h: "Das grundlegende Missverständnis", p: "Die meisten Menschen verstehen Entscheidungen als einen Zeitpunkt. Aber echte Entscheidungen sind Pfade: eine Reihe kleiner Entscheidungen, die die Möglichkeiten schrittweise einengen." },
      { h: "Wie kognitive Hygiene Entscheidungen beeinflusst", p: "Aufmerksamkeit, Metakognition und emotionaler Zustand bestimmen gemeinsam, welche Optionen Sie an jedem Knotenpunkt des Pfades 'sehen'." },
      { h: "Entscheidungspfade und Irreversibilität", p: "GENSIYOs Kernerkenntnis: Entscheidungspfade sehen ähnlich aus, aber der Grad des irreversiblen Schadens ist nicht gleich." },
      { h: "Nächster Schritt", p: "Wenn Sie die drei Schichten kognitiver Hygiene verstehen, sind Sie bereit für die Methode. Aber halten Sie kurz inne: Method ist keine Erweiterung von Learn." },
    ],
    prev: "← Metakognition",
    prev_href: "/learn/cognitive-hygiene/metacognition",
    next: "→ Bevor Sie Method betreten",
    next_href: "/method/before-you-begin",
  },
};

export default async function DecisionPage() {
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
.art-nav{display:flex;gap:12px;margin-top:20px;flex-wrap:wrap}
.art-prev{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#6b7280;text-decoration:none;padding:10px 20px;border:1px solid rgba(255,255,255,.1);border-radius:10px;transition:all .18s}
.art-prev:hover{color:#d1d5db;border-color:rgba(255,255,255,.2)}
.art-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#34d399;text-decoration:none;padding:10px 20px;border:1px solid rgba(52,211,153,.3);border-radius:10px;background:rgba(52,211,153,.06);transition:all .18s}
.art-next:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.5)}
`;

