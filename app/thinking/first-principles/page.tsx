
// app/thinking/first-principles/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Thinking", badge: "Thinking · 分析工具", id: "T-09",
    title: "第一性原理", subtitle: "从真实约束重新推导",
    tagline: "第一性原理不是打破常规。它是识别哪些约束是真实的，哪些只是习惯——然后只保留真实约束重新推导。",
    what_title: "它实际上做什么",
    what_body: "大多数分析从惯例出发：行业标准、过去的做法、他人的结论。第一性原理要求你退回到最基础的层面: 不依赖类比，不依赖权威，只依赖可以独立验证的事实。",
    misuse_title: "最常见的误用",
    misuse_items: [
      { wrong: "打破常规思考", right: "识别哪些约束是真实的" },
      { wrong: "从零开始想象", right: "只移除习惯性约束，保留真实约束" },
      { wrong: "质疑一切", right: "分层验证，区分假设与事实" },
    ],
    steps_title: "操作步骤",
    steps: [
      { n: "01", label: "列出所有假设", body: "把你对这个问题理所当然的认知全部写出来。不要筛选，先全部列出。" },
      { n: "02", label: "区分真实约束与习惯性约束", body: "真实约束：物理定律、不可更改的制度、已发生的历史。习惯性约束：行业惯例、过去的做法、一直都是这样。" },
      { n: "03", label: "只保留真实约束", body: "移除习惯性约束。剩下的是你真正必须在其内工作的边界。" },
      { n: "04", label: "在真实约束内重新推导", body: "从这些基础出发，重新构建你的分析或方案。不要急着回到原来的结论。" },
    ],
    example_title: "示例",
    example_q: "问题：如何降低成本？",
    example_bad: "习惯性 framing：在现有结构内削减开支",
    example_good: "第一性原理 framing：成本结构的真实约束是什么？哪些是习惯性积累，哪些是不可避免的？",
    sandbox_title: "在 Sandbox 中的用法",
    sandbox_body: "主要支持 Step 2 Problem Framing。用它检查：你认为的问题是真实的结构性挑战，还是一个习惯性假设的产物？",
    sandbox_link: "进入 Sandbox →", sandbox_href: "/sandbox",
    related_title: "相关工具",
    related: [
      { id: "T-10", label: "假设拆解", href: "/thinking/assumption-audit" },
      { id: "T-11", label: "约束识别", href: "/thinking/constraint-map" },
    ],
    prev: "← Thinking", prev_href: "/thinking",
    next: "假设拆解 →", next_href: "/thinking/assumption-audit",
  },
  en: {
    back: "← Thinking", badge: "Thinking · Analysis Tools", id: "T-09",
    title: "First Principles", subtitle: "Re-derive from real constraints",
    tagline: "First principles thinking is not about 'thinking outside the box'. It is about identifying which constraints are real and which are merely habitual — then re-deriving using only the real ones.",
    what_title: "What It Actually Does",
    what_body: "Most analysis starts from convention: industry standards, past practice, others' conclusions. First principles requires stepping back to the most fundamental level — without relying on analogy or authority, only on independently verifiable facts.",
    misuse_title: "Most Common Misuses",
    misuse_items: [
      { wrong: "Think outside the box", right: "Identify which constraints are real" },
      { wrong: "Imagine from zero", right: "Remove only habitual constraints, keep real ones" },
      { wrong: "Question everything", right: "Verify layer by layer, distinguish assumptions from facts" },
    ],
    steps_title: "How to Apply It",
    steps: [
      { n: "01", label: "List all assumptions", body: "Write out everything you take for granted about this problem. Do not filter — list everything first." },
      { n: "02", label: "Distinguish real from habitual constraints", body: "Real: laws of physics, unchangeable institutions, history already happened. Habitual: industry norms, past practice, 'it has always been done this way'." },
      { n: "03", label: "Keep only real constraints", body: "Remove habitual constraints. What remains is the actual boundary within which you must work." },
      { n: "04", label: "Re-derive within real constraints", body: "Starting from these foundations, rebuild your analysis or solution. Do not rush back to your original conclusion." },
    ],
    example_title: "Example",
    example_q: "Question: How do we reduce costs?",
    example_bad: "Habitual framing: Cut spending within the existing structure",
    example_good: "First principles framing: What are the real constraints of this cost structure? Which costs are habitual accumulation, and which are unavoidable?",
    sandbox_title: "Use in Sandbox",
    sandbox_body: "Primarily supports Step 2 Problem Framing. Use it to check: is what you call 'the problem' a genuine structural challenge, or a product of habitual assumption?",
    sandbox_link: "Enter Sandbox →", sandbox_href: "/sandbox",
    related_title: "Related Tools",
    related: [
      { id: "T-10", label: "Assumption Audit", href: "/thinking/assumption-audit" },
      { id: "T-11", label: "Constraint Map", href: "/thinking/constraint-map" },
    ],
    prev: "← Thinking", prev_href: "/thinking",
    next: "Assumption Audit →", next_href: "/thinking/assumption-audit",
  },
  de: {
    back: "← Thinking", badge: "Thinking · Analysewerkzeuge", id: "T-09",
    title: "Erste Prinzipien", subtitle: "Von echten Einschränkungen neu ableiten",
    tagline: "First-Principles-Denken bedeutet nicht 'über den Tellerrand denken'. Es geht darum zu identifizieren, welche Einschränkungen real sind und welche nur gewohnheitsmäßig — und dann nur mit echten Einschränkungen neu abzuleiten.",
    what_title: "Was es tatsächlich tut",
    what_body: "Die meiste Analyse beginnt mit Konventionen: Branchenstandards, vergangene Praxis, Schlussfolgerungen anderer. Erste Prinzipien erfordern, auf die grundlegendste Ebene zurückzugehen — ohne Analogie oder Autorität, nur unabhängig überprüfbare Fakten.",
    misuse_title: "Häufigste Fehlnutzungen",
    misuse_items: [
      { wrong: "Über den Tellerrand denken", right: "Identifizieren, welche Einschränkungen real sind" },
      { wrong: "Von null vorstellen", right: "Nur gewohnheitsmäßige entfernen, echte behalten" },
      { wrong: "Alles hinterfragen", right: "Schicht für Schicht verifizieren" },
    ],
    steps_title: "Anwendung",
    steps: [
      { n: "01", label: "Alle Annahmen auflisten", body: "Alles aufschreiben, was bei diesem Problem als selbstverständlich gilt. Nicht filtern — zuerst alles auflisten." },
      { n: "02", label: "Echte von gewohnheitsmäßigen Einschränkungen unterscheiden", body: "Echte: Naturgesetze, unveränderliche Institutionen, bereits geschehene Geschichte. Gewohnheitsmäßige: Branchennormen, vergangene Praxis." },
      { n: "03", label: "Nur echte Einschränkungen behalten", body: "Gewohnheitsmäßige entfernen. Was bleibt, ist die tatsächliche Arbeitsgrenze." },
      { n: "04", label: "Innerhalb echter Einschränkungen neu ableiten", body: "Von diesen Grundlagen ausgehend neu aufbauen. Nicht zur ursprünglichen Schlussfolgerung zurückeilen." },
    ],
    example_title: "Beispiel",
    example_q: "Frage: Wie senken wir Kosten?",
    example_bad: "Gewohnheitsmäßiges Framing: Ausgaben innerhalb bestehender Struktur kürzen",
    example_good: "First-Principles-Framing: Was sind die echten Einschränkungen dieser Kostenstruktur? Welche sind gewohnheitsmäßig, welche unvermeidlich?",
    sandbox_title: "Verwendung im Sandbox",
    sandbox_body: "Unterstützt hauptsächlich Step 2 Problem Framing. Damit prüfen: Ist das 'Problem' eine echte strukturelle Herausforderung oder ein Produkt gewohnheitsmäßiger Annahmen?",
    sandbox_link: "Sandbox betreten →", sandbox_href: "/sandbox",
    related_title: "Verwandte Werkzeuge",
    related: [
      { id: "T-10", label: "Annahmen-Audit", href: "/thinking/assumption-audit" },
      { id: "T-11", label: "Einschränkungs-Karte", href: "/thinking/constraint-map" },
    ],
    prev: "← Thinking", prev_href: "/thinking",
    next: "Annahmen-Audit →", next_href: "/thinking/assumption-audit",
  },
};

export default async function FirstPrinciplesPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="fp-root"><div className="fp-inner">
        <Link href="/thinking" className="fp-back">{t.back}</Link>
        <div className="fp-header-top">
          <span className="fp-badge">{t.badge}</span>
          <span className="fp-id">{t.id}</span>
        </div>
        <h1 className="fp-title">{t.title}</h1>
        <p className="fp-subtitle">{t.subtitle}</p>
        <div className="fp-tagline-block"><p className="fp-tagline">{t.tagline}</p></div>

        <div className="fp-section">
          <div className="fp-label">{t.what_title}</div>
          <p className="fp-body">{t.what_body}</p>
        </div>

        <div className="fp-section fp-misuse-section">
          <div className="fp-label" style={{color:"#fca5a5"}}>{t.misuse_title}</div>
          <div className="fp-misuse-grid">
            {t.misuse_items.map((item,i)=>(
              <div key={i} className="fp-misuse-row">
                <div className="fp-misuse-wrong"><span className="fp-mx">×</span><span>{item.wrong}</span></div>
                <div className="fp-misuse-arrow">→</div>
                <div className="fp-misuse-right"><span className="fp-mc">✓</span><span>{item.right}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="fp-section">
          <div className="fp-label">{t.steps_title}</div>
          <div className="fp-steps">
            {t.steps.map((step,i)=>(
              <div key={i} className="fp-step">
                <div className="fp-step-num">{step.n}</div>
                <div><div className="fp-step-label">{step.label}</div><p className="fp-step-body">{step.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="fp-example-block">
          <div className="fp-label">{t.example_title}</div>
          <p className="fp-example-q">{t.example_q}</p>
          <div className="fp-ex-bad"><span className="fp-mx">×</span><span>{t.example_bad}</span></div>
          <div className="fp-ex-good"><span className="fp-mc">✓</span><span>{t.example_good}</span></div>
        </div>

        <div className="fp-sandbox-block">
          <div className="fp-label" style={{color:"#fbbf24"}}>{t.sandbox_title}</div>
          <p className="fp-body" style={{marginBottom:"14px"}}>{t.sandbox_body}</p>
          <Link href={t.sandbox_href} className="fp-sandbox-link">{t.sandbox_link}</Link>
        </div>

        <div className="fp-section">
          <div className="fp-label">{t.related_title}</div>
          <div className="fp-related">
            {t.related.map((r,i)=>(
              <Link key={i} href={r.href} className="fp-related-item">
                <span className="fp-related-id">{r.id}</span>
                <span className="fp-related-label">{r.label}</span>
                <span style={{color:"#6b7280"}}>→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="fp-nav">
          <Link href={t.prev_href} className="fp-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="fp-nav-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.fp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.fp-inner{max-width:720px;margin:0 auto}
.fp-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.fp-back:hover{color:#f0f0f8}
.fp-header-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.fp-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.fp-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}
.fp-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.fp-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.fp-tagline-block{border-left:2px solid rgba(167,139,250,.4);padding-left:18px;margin-bottom:28px}
.fp-tagline{font-size:15px;color:#d1d5db;line-height:1.75;font-weight:500}
.fp-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:14px}
.fp-misuse-section{background:#100a0a;border-color:rgba(252,165,165,.1)}
.fp-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.fp-body{font-size:13.5px;color:#9ca3af;line-height:1.8}
.fp-misuse-grid{display:flex;flex-direction:column;gap:8px}
.fp-misuse-row{display:grid;grid-template-columns:1fr 24px 1fr;gap:8px;align-items:center;padding:10px 12px;background:#0a0a0a;border-radius:8px}
@media(max-width:520px){.fp-misuse-row{grid-template-columns:1fr;gap:4px}}
.fp-misuse-wrong,.fp-misuse-right{display:flex;align-items:flex-start;gap:8px;font-size:13px;line-height:1.6}
.fp-misuse-wrong{color:#9ca3af}.fp-misuse-right{color:#d1d5db}
.fp-mx{color:#fca5a5;flex-shrink:0}.fp-mc{color:#34d399;flex-shrink:0}
.fp-misuse-arrow{color:#374151;font-size:15px;text-align:center}
.fp-steps{display:flex;flex-direction:column;gap:10px}
.fp-step{display:flex;gap:14px;padding:14px 16px;background:#0a0a12;border-radius:10px}
.fp-step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#a78bfa;flex-shrink:0;min-width:22px;margin-top:2px}
.fp-step-label{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:5px;letter-spacing:.02em}
.fp-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.fp-example-block{background:#0f0a0f;border:1px solid rgba(167,139,250,.15);border-radius:14px;padding:22px;margin-bottom:14px}
.fp-example-q{font-size:14px;font-weight:500;color:#f0f0f8;margin-bottom:12px}
.fp-ex-bad,.fp-ex-good{display:flex;align-items:flex-start;gap:9px;font-size:13px;line-height:1.65;padding:10px 12px;border-radius:8px;margin-bottom:8px}
.fp-ex-bad{background:#140a0a;color:#9ca3af}.fp-ex-good{background:#0a100a;color:#d1d5db}
.fp-sandbox-block{background:#100f0a;border:1px solid rgba(251,191,36,.12);border-radius:14px;padding:22px;margin-bottom:14px}
.fp-sandbox-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;color:#fbbf24;border:1px solid rgba(251,191,36,.3);padding:8px 16px;border-radius:8px;display:inline-block;transition:all .18s}
.fp-sandbox-link:hover{background:rgba(251,191,36,.1)}
.fp-related{display:flex;flex-direction:column;gap:8px}
.fp-related-item{display:flex;align-items:center;gap:12px;padding:11px 14px;background:#0a0a12;border-radius:8px;text-decoration:none;transition:background .18s}
.fp-related-item:hover{background:#111120}
.fp-related-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#a78bfa;min-width:34px}
.fp-related-label{font-size:13.5px;color:#d1d5db;flex:1}
.fp-nav{display:flex;justify-content:space-between;gap:12px;margin-top:8px}
.fp-nav-prev,.fp-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.fp-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.fp-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.fp-nav-next{color:#a78bfa;border:1px solid rgba(167,139,250,.3);background:rgba(167,139,250,.07)}
.fp-nav-next:hover{background:rgba(167,139,250,.14)}
@media(max-width:480px){.fp-nav{flex-direction:column}}
`;

