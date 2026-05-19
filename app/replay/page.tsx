"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const content: Record<Lang, {
  label: string; title: string; subtitle: string;
  whatTitle: string; what: string;
  trackATitle: string; trackADesc: string; trackAItems: string[];
  trackBTitle: string; trackBDesc: string; trackBItems: string[];
  deltaTitle: string; deltaDesc: string;
  whyTitle: string; why: string;
  conditionTitle: string; condition: string;
  cta: string; ctaDesc: string;
  back: string;
}> = {
  en: {
    label: "REPLAY",
    title: "Dual-Track Decision Record",
    subtitle: "What you believe about your decision. What your decision structurally was. The gap between them.",
    whatTitle: "Why single-track recording fails",
    what: "A record that captures only your retrospective assessment of your decisions will accumulate validation bias — the systematic tendency to remember being right, attribute success to judgment, and attribute failure to external factors. The longer the record, the more confidently wrong it becomes. Replay is designed around this problem, not despite it.",
    trackATitle: "Track A — Subjective Assessment",
    trackADesc: "What you believe about your decision, recorded after the outcome.",
    trackAItems: [
      "Outcome quality rating — your assessment of whether the result was good, neutral, or bad",
      "Decision quality rating — your retrospective view of the process, separate from the outcome",
      "Causal attribution — why you believe the outcome occurred",
      "Learning statement — what you take from this decision",
    ],
    trackBTitle: "Track B — Structural Record",
    trackBDesc: "What the decision objectively was, recorded before the outcome through IRM-05.",
    trackBItems: [
      "IRM-05 coupling score — how far failure would have propagated",
      "Inertia level and window phase — how open the adjustment window was",
      "Reversibility quality — whether the exit mechanism was real or assumed",
      "Bias activation map — which biases were active at the moment of commitment",
    ],
    deltaTitle: "Delta — The Gap That Matters",
    deltaDesc: "The computed difference between Track A and Track B is the most valuable data Replay produces. It is the empirical measurement of your validation bias — not as a theoretical concept, but as a personally calibrated number that grows more accurate with every decision recorded.",
    whyTitle: "Track B requires IRM-05",
    why: "Track B must be created before the outcome — at the moment of decision. This is why IRM-05 exists: it is the instrument that creates the structural record while the decision is being made. Without a Track B entry, a Replay record has no calibration baseline. The record exists only as Track A — narrative, not evidence.",
    conditionTitle: "The minimum viable condition",
    condition: "Run IRM-05 before committing to a consequential decision. Save the result as a Track B record. When the outcome becomes visible — weeks, months, or years later — return to this entry and complete the Track A evaluation. The delta between them is your cognitive capital.",
    cta: "Open Replay Records",
    ctaDesc: "View your Track B entries, complete Track A evaluations, and track your delta trajectory",
    back: "← Back to Cockpit",
  },
  de: {
    label: "REPLAY",
    title: "Zweispurige Entscheidungsaufzeichnung",
    subtitle: "Was Sie über Ihre Entscheidung glauben. Was Ihre Entscheidung strukturell war. Die Lücke dazwischen.",
    whatTitle: "Warum einspurige Aufzeichnung scheitert",
    what: "Eine Aufzeichnung die nur Ihre retrospektive Bewertung Ihrer Entscheidungen erfasst wird Bestätigungsverzerrung akkumulieren — die systematische Tendenz sich an das Richtigsein zu erinnern, Erfolg dem Urteil zuzuschreiben und Misserfolg externen Faktoren. Je länger die Aufzeichnung desto selbstsicherer falsch wird sie. Replay ist um dieses Problem herum konzipiert, nicht trotz ihm.",
    trackATitle: "Spur A — Subjektive Bewertung",
    trackADesc: "Was Sie über Ihre Entscheidung glauben, nach dem Ergebnis aufgezeichnet.",
    trackAItems: [
      "Ergebnisqualitätsbewertung — Ihre Einschätzung ob das Ergebnis gut, neutral oder schlecht war",
      "Entscheidungsqualitätsbewertung — Ihre retrospektive Sicht auf den Prozess, getrennt vom Ergebnis",
      "Kausalzuschreibung — warum Sie glauben dass das Ergebnis eingetreten ist",
      "Lernaussage — was Sie aus dieser Entscheidung mitnehmen",
    ],
    trackBTitle: "Spur B — Struktureller Datensatz",
    trackBDesc: "Was die Entscheidung objektiv war, vor dem Ergebnis durch IRM-05 aufgezeichnet.",
    trackBItems: [
      "IRM-05 Kopplungswert — wie weit sich ein Versagen ausgebreitet hätte",
      "Trägheitsniveau und Fensterphase — wie offen das Anpassungsfenster war",
      "Reversibilitätsqualität — ob der Ausstiegsmechanismus real oder angenommen war",
      "Verzerrungsaktivierungskarte — welche Verzerrungen im Moment der Verpflichtung aktiv waren",
    ],
    deltaTitle: "Delta — Die wichtige Lücke",
    deltaDesc: "Die berechnete Differenz zwischen Spur A und Spur B ist die wertvollste Ausgabe die Replay produziert. Es ist die empirische Messung Ihrer Bestätigungsverzerrung — nicht als theoretisches Konzept, sondern als persönlich kalibrierte Zahl die mit jeder aufgezeichneten Entscheidung genauer wird.",
    whyTitle: "Spur B erfordert IRM-05",
    why: "Spur B muss vor dem Ergebnis erstellt werden — zum Zeitpunkt der Entscheidung. Deshalb existiert IRM-05: es ist das Instrument das den strukturellen Datensatz erstellt während die Entscheidung getroffen wird. Ohne einen Spur-B-Eintrag hat ein Replay-Datensatz keine Kalibrierungsbasislinie.",
    conditionTitle: "Die minimale machbare Bedingung",
    condition: "Führen Sie IRM-05 aus bevor Sie sich zu einer folgenreichen Entscheidung verpflichten. Speichern Sie das Ergebnis als Spur-B-Datensatz. Wenn das Ergebnis sichtbar wird — Wochen, Monate oder Jahre später — kehren Sie zu diesem Eintrag zurück und schließen Sie die Spur-A-Bewertung ab.",
    cta: "Replay-Datensätze öffnen",
    ctaDesc: "Sehen Sie Ihre Spur-B-Einträge, schließen Sie Spur-A-Bewertungen ab und verfolgen Sie Ihre Delta-Trajektorie",
    back: "← Zurück zum Cockpit",
  },
  zh: {
    label: "REPLAY",
    title: "双轨决策记录",
    subtitle: "你对决策的认知。决策在结构上实际是什么。两者之间的差距。",
    whatTitle: "为什么单轨记录会失败",
    what: "只记录你对决策的事后评估，会积累验证偏误——系统性地倾向于记住自己正确的时刻、把成功归因于判断、把失败归因于外部因素。记录越长，就越自信地错误。Replay 是围绕这个问题设计的，而不是无视它。",
    trackATitle: "Track A — 主观评估",
    trackADesc: "你对决策的认知，在结果出现后记录。",
    trackAItems: [
      "结果质量评分——你对结果好坏的判断",
      "决策质量评分——你对决策过程的事后看法，独立于结果",
      "因果归因——你认为结果为什么发生",
      "学习陈述——你从这个决策中得到的收获",
    ],
    trackBTitle: "Track B — 结构性记录",
    trackBDesc: "决策在客观上是什么，通过 IRM-05 在结果出现之前记录。",
    trackBItems: [
      "IRM-05 耦合评分——失效会传播多远",
      "惯性水平和窗口阶段——调整窗口有多开放",
      "可逆性质量——退出机制是真实的还是假设性的",
      "偏误激活图谱——承诺时刻哪些偏误是活跃的",
    ],
    deltaTitle: "Delta——重要的差距",
    deltaDesc: "Track A 和 Track B 之间的计算差距是 Replay 产生的最有价值的数据。它是你的验证偏误的实证测量——不是作为理论概念，而是作为个人校准的数字，随着每个记录的决策变得更准确。",
    whyTitle: "Track B 需要 IRM-05",
    why: "Track B 必须在结果之前创建——在决策时刻。这就是 IRM-05 存在的原因：它是在做决策的同时创建结构性记录的工具。没有 Track B 条目，Replay 记录就没有校准基准。记录只存在于 Track A——叙事，而不是证据。",
    conditionTitle: "最小可行条件",
    condition: "在做出重要决策之前运行 IRM-05。将结果保存为 Track B 记录。当结果变得可见——几周、几个月或几年后——回到这条记录完成 Track A 评估。两者之间的差距就是你的认知资本。",
    cta: "打开 Replay 记录",
    ctaDesc: "查看你的 Track B 条目，完成 Track A 评估，并追踪你的 Delta 轨迹",
    back: "← 返回 Cockpit",
  },
};

export default function ReplayIntroPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const t = content[safeLang];
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC',Georgia,serif" : "'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";
  const TA = "#6A5A8A";
  const TB = "#4A7A6A";
  const TD = "#8A5A3A";

  return (
    <div style={{background:"#0a0a0f",color:"#e8e6e0",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .rp-f1{animation:fadeUp .7s ease both}.rp-f2{animation:fadeUp .7s .1s ease both}
        .rp-f3{animation:fadeUp .7s .2s ease both}.rp-f4{animation:fadeUp .7s .3s ease both}
        .rp-back{font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.12em;color:#3a3a48;text-decoration:none;transition:color .2s}
        .rp-back:hover{color:#c8a96e}
        .rp-cta{display:inline-flex;align-items:center;gap:.6rem;padding:1rem 2.5rem;background:#c8a96e;color:#0a0806;font-family:'DM Mono',monospace;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:500;text-decoration:none;transition:opacity .2s,transform .15s}
        .rp-cta:hover{opacity:.85;transform:translateY(-1px)}
        .rp-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px}
      `}</style>
      <div className="rp-noise"/>

      <div style={{maxWidth:900,margin:"0 auto",padding:"8rem 2rem 6rem"}}>

        <div className="rp-f1" style={{marginBottom:"3rem"}}>
          <Link href="/cockpit" className="rp-back">{t.back}</Link>
        </div>

        <div className="rp-f2" style={{marginBottom:"4rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".28em",color:"#c8a96e",textTransform:"uppercase",marginBottom:"1rem"}}>{t.label}</p>
          <h1 style={{fontFamily:serif,fontSize:"clamp(2.5rem,5vw,4.5rem)",fontWeight:200,letterSpacing:isZh?".02em":"-.03em",lineHeight:1.0,color:"#f0ede6",marginBottom:"1.25rem"}}>{t.title}</h1>
          <p style={{fontFamily:serif,fontSize:"clamp(1rem,2vw,1.25rem)",fontWeight:300,color:"#c8c4bc",letterSpacing:isZh?".03em":"-.01em",lineHeight:1.55}}>{t.subtitle}</p>
        </div>

        {/* Why single-track fails */}
        <div className="rp-f3" style={{marginBottom:"4rem",borderLeft:"2px solid #c8a96e",paddingLeft:"1.75rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".22em",color:"#7a7a88",textTransform:"uppercase",marginBottom:".75rem"}}>{t.whatTitle}</p>
          <p style={{fontFamily:isZh?serif:mono,fontSize:".85rem",color:"#b0aca4",lineHeight:1.85,letterSpacing:isZh?".04em":".02em"}}>{t.what}</p>
        </div>

        {/* Three tracks */}
        <div className="rp-f4" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px",marginBottom:"4rem"}}>
          {/* Track A */}
          <div style={{padding:"1.75rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TA}`}}>
            <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".15em",color:TA,textTransform:"uppercase",marginBottom:".75rem"}}>{t.trackATitle}</p>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em",marginBottom:"1.25rem"}}>{t.trackADesc}</p>
            <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
              {t.trackAItems.map((item,i) => (
                <div key={i} style={{display:"flex",alignItems:"flex-start",gap:".6rem"}}>
                  <span style={{fontFamily:mono,fontSize:".55rem",color:TA,flexShrink:0,marginTop:".2rem"}}>→</span>
                  <span style={{fontFamily:isZh?serif:mono,fontSize:".72rem",color:"#c8c4bc",lineHeight:1.6,letterSpacing:isZh?".03em":".01em"}}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Track B */}
          <div style={{padding:"1.75rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TB}`}}>
            <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".15em",color:TB,textTransform:"uppercase",marginBottom:".75rem"}}>{t.trackBTitle}</p>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em",marginBottom:"1.25rem"}}>{t.trackBDesc}</p>
            <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
              {t.trackBItems.map((item,i) => (
                <div key={i} style={{display:"flex",alignItems:"flex-start",gap:".6rem"}}>
                  <span style={{fontFamily:mono,fontSize:".55rem",color:TB,flexShrink:0,marginTop:".2rem"}}>→</span>
                  <span style={{fontFamily:isZh?serif:mono,fontSize:".72rem",color:"#c8c4bc",lineHeight:1.6,letterSpacing:isZh?".03em":".01em"}}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Delta — full width */}
          <div style={{gridColumn:"1 / -1",padding:"1.75rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TD}`}}>
            <div style={{display:"grid",gridTemplateColumns:"120px 1fr",gap:"1.5rem",alignItems:"start"}}>
              <div style={{textAlign:"center"}}>
                <p style={{fontFamily:mono,fontSize:"2rem",color:TD,lineHeight:1}}>Δ</p>
                <p style={{fontFamily:mono,fontSize:".55rem",letterSpacing:".15em",color:TD,textTransform:"uppercase",marginTop:".4rem"}}>{t.deltaTitle.split("—")[0].trim()}</p>
              </div>
              <div>
                <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".15em",color:TD,textTransform:"uppercase",marginBottom:".6rem"}}>{t.deltaTitle}</p>
                <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.75,letterSpacing:isZh?".03em":".01em"}}>{t.deltaDesc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Track B requires IRM-05 */}
        <div className="rp-f4" style={{marginBottom:"4rem",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px"}}>
          <div style={{padding:"1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${TB}`}}>
            <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".15em",color:TB,textTransform:"uppercase",marginBottom:".6rem"}}>{t.whyTitle}</p>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>{t.why}</p>
          </div>
          <div style={{padding:"1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid #c8a96e`}}>
            <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".15em",color:"#c8a96e",textTransform:"uppercase",marginBottom:".6rem"}}>{t.conditionTitle}</p>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>{t.condition}</p>
          </div>
        </div>

        {/* CTA */}
        <div style={{paddingTop:"3rem",borderTop:"1px solid #1a1a22",display:"flex",alignItems:"center",gap:"2rem"}}>
          <Link href="/replay/records" className="rp-cta">{t.cta} <span style={{fontSize:"1rem"}}>→</span></Link>
          <p style={{fontFamily:mono,fontSize:".7rem",color:"#7a7a88",letterSpacing:".08em"}}>{t.ctaDesc}</p>
        </div>

      </div>
    </div>
  );
}


