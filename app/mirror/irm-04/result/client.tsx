"use client";

import { IRMSaveButton } from "@/components/irm/IRMSaveButton";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

// ─── IRM-04 Result ────────────────────────────────────────────────────────────
// Save as: app/mirror/irm-04/result/page.tsx

const triggerData: Record<string, Record<Lang, { name: string; desc: string; strength: string; risk: string }>> = {
  data_driven: {
    en:{name:"Data-Driven Trigger",desc:"You move when the evidence base reaches a threshold you feel confident in. This creates high-quality decisions in information-rich environments.",strength:"Decisions are well-justified and explainable. Low false-positive rate in structured environments.",risk:"Systematic delay in fast-moving situations. May require more information than is actually available — leading to either paralysis or forced late action."},
    de:{name:"Datengetriebener Auslöser",desc:"Sie handeln wenn die Beweisbasis einen Schwellenwert erreicht dem Sie vertrauen. Das schafft hochwertige Entscheidungen in informationsreichen Umgebungen.",strength:"Entscheidungen sind gut begründet und erklärbar. Niedrige Falsch-Positiv-Rate in strukturierten Umgebungen.",risk:"Systematische Verzögerung in schnelllebigen Situationen. Kann mehr Informationen erfordern als tatsächlich verfügbar sind."},
    zh:{name:"数据驱动触发",desc:"当证据基础达到你有信心的阈值时你行动。这在信息丰富的环境中创造高质量决策。",strength:"决策有充分理由且可解释。在结构化环境中假阳性率低。",risk:"在快速变化的情境中系统性延迟。可能需要比实际可用更多的信息——导致要么瘫痪要么被迫迟到行动。"},
  },
  cost_aware: {
    en:{name:"Cost-Aware Trigger",desc:"You calibrate your action threshold to the comparative cost of waiting versus acting. This is the most structurally aligned trigger type with C³R principles.",strength:"Optimal in dynamic environments. Prevents both premature and excessive delay. Naturally incorporates opportunity cost.",risk:"Requires accurate cost modeling — systematic underestimation of waiting costs leads to premature action; overestimation leads to delay."},
    de:{name:"Kostenbewusster Auslöser",desc:"Sie kalibrieren Ihren Handlungsschwellenwert auf die vergleichenden Kosten des Wartens versus des Handelns. Dies ist der am stärksten strukturell ausgerichtete Auslösertyp mit C³R-Prinzipien.",strength:"Optimal in dynamischen Umgebungen. Verhindert sowohl vorzeitiges als auch übermäßiges Verzögern.",risk:"Erfordert genaue Kostenmodellierung — systematische Unterschätzung der Wartekosten führt zu vorzeitigem Handeln."},
    zh:{name:"成本意识型触发",desc:"你将行动阈值校准到等待与行动的比较成本。这是与C³R原则最结构性一致的触发类型。",strength:"在动态环境中最优。防止过早和过度延迟。自然地纳入机会成本。",risk:"需要准确的成本建模——系统性低估等待成本导致过早行动；高估导致延迟。"},
  },
  intuitive: {
    en:{name:"Intuitive Trigger",desc:"You move when your felt sense of the situation becomes strong enough to trust. This works well within your domain of expertise and poorly outside it.",strength:"Exceptional speed. Integrates complex multi-dimensional signals efficiently. Often ahead of analytical reasoning in familiar contexts.",risk:"Highly domain-dependent. Can misfire badly in unfamiliar contexts where intuitive pattern recognition has no valid foundation."},
    de:{name:"Intuitiver Auslöser",desc:"Sie handeln wenn Ihr Gefühl für die Situation stark genug wird um ihm zu vertrauen. Das funktioniert gut in Ihrem Fachgebiet und schlecht außerhalb.",strength:"Außergewöhnliche Geschwindigkeit. Integriert komplexe mehrdimensionale Signale effizient.",risk:"Hochgradig domänenabhängig. Kann in unbekannten Kontexten stark fehlschlagen wo intuitive Mustererkennung keine gültige Grundlage hat."},
    zh:{name:"直觉型触发",desc:"当你对情况的感受变得足够强烈可以信任时你行动。这在你的专业领域内效果很好，在外面效果差。",strength:"卓越速度。高效整合复杂多维信号。在熟悉情境中通常领先于分析推理。",risk:"高度领域依赖。在没有有效直觉模式识别基础的不熟悉情境中可能严重失灵。"},
  },
  reactive: {
    en:{name:"Reactive Trigger",desc:"External pressure is a significant driver of when you act. Your decision timing is substantially influenced by deadlines, others' demands, or circumstantial forcing.",strength:"Efficient resource use — you don't over-invest in low-priority decisions. Pragmatic about what requires depth and what doesn't.",risk:"Primary risk is systematic underprioritization of important-but-non-urgent decisions. Also susceptible to artificial deadline pressure that creates suboptimal timing."},
    de:{name:"Reaktiver Auslöser",desc:"Externer Druck ist ein wesentlicher Treiber dafür wann Sie handeln. Ihr Entscheidungstiming wird erheblich durch Fristen Anforderungen anderer oder situative Zwänge beeinflusst.",strength:"Effiziente Ressourcennutzung — Sie investieren nicht zu viel in Entscheidungen mit niedrigem Priorität.",risk:"Primäres Risiko ist systematische Unterpriorisierung wichtiger-aber-nicht-dringlicher Entscheidungen."},
    zh:{name:"被动反应型触发",desc:"外部压力是你何时行动的重要驱动力。你的决策时机受截止日期、他人要求或情况强制的实质性影响。",strength:"高效资源使用——你不会过度投资于低优先级决策。对什么需要深度、什么不需要持务实态度。",risk:"主要风险是重要但不紧急决策的系统性低优先化。也容易受到创造次优时机的人工截止日期压力的影响。"},
  },
  risk_anchored: {
    en:{name:"Risk-Anchored Trigger",desc:"You move when you've identified a worst-case scenario you can accept. This is a structurally sound approach with strong alignment to C³R's Repairability principle.",strength:"Natural protection against catastrophic irreversible decisions. High clarity about decision conditions. Resilient under uncertainty.",risk:"Can become paralyzed when worst-case scenarios are genuinely unacceptable — which may be the most important situations to navigate. May also over-anchor on tail risks."},
    de:{name:"Risikogeveankert Auslöser",desc:"Sie handeln wenn Sie ein Worst-Case-Szenario identifiziert haben das Sie akzeptieren können. Dies ist ein strukturell solider Ansatz mit starker Ausrichtung auf C³Rs Reparabilitätsprinzip.",strength:"Natürlicher Schutz gegen katastrophale irreversible Entscheidungen. Hohe Klarheit über Entscheidungsbedingungen.",risk:"Kann gelähmt werden wenn Worst-Case-Szenarien wirklich inakzeptabel sind — was die wichtigsten zu navigierenden Situationen sein können."},
    zh:{name:"风险锚定型触发",desc:"当你确定了一个可以接受的最坏情况时你行动。这是一个与C³R可修复性原则高度对齐的结构性合理方法。",strength:"对灾难性不可逆决策的天然保护。对决策条件有高度清晰认识。在不确定性下具有韧性。",risk:"当最坏情况真正不可接受时可能瘫痪——这可能是最需要导航的情境。也可能过度锚定在尾部风险上。"},
  },
};

export function IRM04ResultClient() {
  const { lang } = useLang();
  const params = useSearchParams();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const isZh = safeLang==="zh";
  const serif = isZh?"'Noto Serif SC',Georgia,serif":"'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";

  const triggerType = params.get("triggerType")||"data_driven";
  const riskSens = params.get("primaryRiskSensitivity")||"loss_averse";
  const dynamicAdj = params.get("dynamicAdjustment")||"structured";
  const accumPattern = params.get("accumulationPattern")||"organic";
  const reversScore = Number(params.get("reversibilityScore")||55);

  const tData = triggerData[triggerType]?.[safeLang]||triggerData.data_driven[safeLang];

  const riskLabels: Record<string, Record<Lang,string>> = {
    loss_averse:{en:"Loss Aversion",de:"Verlustaversion",zh:"损失厌恶"},
    opportunity_averse:{en:"Opportunity Aversion",de:"Chancenaversion",zh:"机会厌恶"},
    uncertainty_averse:{en:"Uncertainty Aversion",de:"Unsicherheitsaversion",zh:"不确定性厌恶"},
    accountability_driven:{en:"Accountability-Driven",de:"Rechenschaftsgetrieben",zh:"问责驱动"},
    irreversibility_sensitive:{en:"Irreversibility Sensitive",de:"Irreversibilitätssensitiv",zh:"不可逆性敏感"},
  };

  const adjLabels: Record<string, Record<Lang,string>> = {
    continuous:{en:"Continuous Calibration",de:"Kontinuierliche Kalibrierung",zh:"持续校准"},
    stable:{en:"Stable Execution",de:"Stabile Ausführung",zh:"稳定执行"},
    structured:{en:"Structured Review",de:"Strukturierte Überprüfung",zh:"结构化复盘"},
    delegated:{en:"Feedback-Delegated",de:"Feedback-Delegiert",zh:"反馈委托"},
    execution_blind:{en:"Execution Blind Spot",de:"Ausführungsblindspot",zh:"执行盲区"},
  };

  const accLabels: Record<string, Record<Lang,string>> = {
    systematic:{en:"Systematic",de:"Systematisch",zh:"系统性"},
    organic:{en:"Organic",de:"Organisch",zh:"有机积累"},
    observational:{en:"Observational",de:"Beobachtend",zh:"观察性"},
    failure_driven:{en:"Failure-Driven",de:"Fehlergetrieben",zh:"失败驱动"},
    minimal:{en:"Minimal",de:"Minimal",zh:"极少"},
  };

  const L = {
    en:{label:"IRM-04 — Result",primary:"Your decision trigger type",metrics:"Decision metrics",riskTitle:"Primary risk sensitivity",adjTitle:"Dynamic adjustment style",accTitle:"Experience accumulation",revTitle:"Reversibility awareness",strength:"Structural strength",risk:"Blind spot risk",irmSummary:"IRM 01–04 Complete",summaryDesc:"Your cognitive operating system is now mapped. The next step is to apply it to a real decision.",cockpit:"View Full Profile →",irm5Title:"Scan a real decision →",irm5Desc:"Use IRM-05 to create your first Track B record — the foundation of genuine cognitive capital accumulation.",irm5Label:"Recommended next step",sandbox:"Enter Sandbox →",sandboxDesc:"Begin capability training based on your complete IRM profile",retake:"Retake IRM-04"},
    de:{label:"IRM-04 — Ergebnis",primary:"Ihr Entscheidungsauslösertyp",metrics:"Entscheidungsmetriken",riskTitle:"Primäre Risikosensitivität",adjTitle:"Dynamischer Anpassungsstil",accTitle:"Erfahrungsakkumulation",revTitle:"Reversibilitätsbewusstsein",strength:"Strukturelle Stärke",risk:"Blindspot-Risiko",irmSummary:"IRM 01–04 Vollständig",summaryDesc:"Ihr kognitives Betriebssystem ist jetzt kartiert. Der nächste Schritt ist es auf eine echte Entscheidung anzuwenden.",cockpit:"Vollständiges Profil ansehen →",irm5Title:"Echte Entscheidung scannen →",irm5Desc:"Verwenden Sie IRM-05 um Ihren ersten Track-B-Datensatz zu erstellen — die Grundlage echter kognitiver Kapitalakkumulation.",irm5Label:"Empfohlener nächster Schritt",sandbox:"Sandbox betreten →",sandboxDesc:"Beginnen Sie das Fähigkeitstraining basierend auf Ihrem vollständigen IRM-Profil",retake:"IRM-04 wiederholen"},
    zh:{label:"IRM-04 — 结果",primary:"你的决策触发类型",metrics:"决策指标",riskTitle:"主要风险敏感性",adjTitle:"动态调整风格",accTitle:"经验积累方式",revTitle:"可逆性意识",strength:"结构性优势",risk:"盲区风险",irmSummary:"IRM 01–04 完成",summaryDesc:"你的认知操作系统已经完整映射。下一步是把它用于一个真实的决策。",cockpit:"查看完整档案 →",irm5Title:"扫描一个真实决策 →",irm5Desc:"使用 IRM-05 创建你的第一条 Track B 记录——这是真正的认知资本积累的起点。",irm5Label:"推荐下一步",sandbox:"进入 Sandbox →",sandboxDesc:"基于你的完整 IRM 档案开始能力训练",retake:"重新完成 IRM-04"},
  }[safeLang];

  return (
    <div style={{background:"#0a0a0f",color:"#e8e6e0",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .r4-f1{animation:fadeUp .7s ease both}.r4-f2{animation:fadeUp .7s .1s ease both}.r4-f3{animation:fadeUp .7s .2s ease both}.r4-f4{animation:fadeUp .7s .3s ease both}.r4-f5{animation:fadeUp .7s .4s ease both}
        .r4-bar{height:3px;background:#131318;margin-top:.6rem}.r4-fill{height:100%;background:#c8a96e;transition:width 1s ease .5s}
        .r4-card{display:block;padding:1.5rem 1.75rem;border:1px solid #1a1a22;background:#0d0d14;text-decoration:none;transition:border-color .25s,background .25s;position:relative;overflow:hidden}
        .r4-card::before{content:'';position:absolute;top:0;left:0;width:2px;height:0;background:#c8a96e;transition:height .3s}
        .r4-card:hover::before{height:100%}.r4-card:hover{border-color:rgba(200,169,110,.3);background:linear-gradient(135deg,#100e06,#0d0d14)}
        .r4-gold-card{display:block;padding:2rem 2.5rem;border:1px solid rgba(200,169,110,.3);background:linear-gradient(160deg,#120f06,#0a0a0f);text-decoration:none;transition:border-color .25s;position:relative;overflow:hidden}
        .r4-gold-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#c8a96e,transparent)}
        .r4-gold-card:hover{border-color:rgba(200,169,110,.5)}
        .r4-ghost{display:inline-flex;align-items:center;gap:.5rem;padding:.75rem 1.5rem;background:transparent;color:#5a5850;border:1px solid #2a2a38;font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:border-color .2s,color .2s}
        .r4-ghost:hover{border-color:#3a3a48;color:#9a9890}
        .r4-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px;}
        .r4-grid2{display:grid;grid-template-columns:1fr 1fr;gap:2px}.r4-grid4{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:2px}
        @media(max-width:700px){.r4-grid2,.r4-grid4{grid-template-columns:1fr}}
      `}</style>
      <div className="r4-noise"/>
      <div style={{maxWidth:860,margin:"0 auto",padding:"6rem 2rem 5rem"}}>

        <div className="r4-f1" style={{marginBottom:"2.5rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".28em",color:"#c8a96e",textTransform:"uppercase"}}>{L.label}</p>
        </div>

        <div className="r4-f2" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.primary}</p>
          <div style={{padding:"2.5rem",border:"1px solid rgba(200,169,110,.3)",background:"linear-gradient(160deg,#120f06,#0a0a0f)",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#c8a96e,transparent)"}}/>
            <h2 style={{fontFamily:serif,fontSize:"clamp(1.6rem,3.5vw,2.5rem)",fontWeight:200,letterSpacing:isZh?".02em":"-.02em",color:"#f0ede6",marginBottom:"1.25rem",lineHeight:1.1}}>{tData.name}</h2>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".85rem",color:"#9a9890",lineHeight:1.85,letterSpacing:isZh?".04em":".02em",maxWidth:560}}>{tData.desc}</p>
          </div>
        </div>

        <div className="r4-f3 r4-grid4" style={{marginBottom:"3rem"}}>
          {[
            {title:L.riskTitle,val:riskLabels[riskSens]?.[safeLang]||riskSens,pct:65},
            {title:L.adjTitle,val:adjLabels[dynamicAdj]?.[safeLang]||dynamicAdj,pct:dynamicAdj==="continuous"?85:dynamicAdj==="structured"?65:45},
            {title:L.accTitle,val:accLabels[accumPattern]?.[safeLang]||accumPattern,pct:accumPattern==="systematic"?85:accumPattern==="organic"?55:35},
            {title:L.revTitle,val:`${reversScore}`,pct:reversScore},
          ].map((m,i) => (
            <div key={i} style={{padding:"1.25rem",border:"1px solid #1a1a22",background:"#0d0d14"}}>
              <p style={{fontFamily:mono,fontSize:".55rem",letterSpacing:".15em",color:"#3a3a48",textTransform:"uppercase",marginBottom:".5rem"}}>{m.title}</p>
              <p style={{fontFamily:isZh?serif:serif,fontSize:"1rem",fontWeight:300,color:m.pct>=60?"#c8a96e":"#8a6a4a",letterSpacing:isZh?".02em":"-.01em",lineHeight:1.2}}>{m.val}</p>
              <div className="r4-bar"><div className="r4-fill" style={{width:`${m.pct}%`}}/></div>
            </div>
          ))}
        </div>

        <div className="r4-f3" style={{marginBottom:"3rem"}}>
          {[
            {label:L.strength,text:tData.strength,color:"#4a8a5a"},
            {label:L.risk,text:tData.risk,color:"#8a5a3a"},
          ].map((item,i) => (
            <div key={i} style={{padding:"1.25rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${item.color}`,marginBottom:"2px"}}>
              <p style={{fontFamily:mono,fontSize:".56rem",letterSpacing:".16em",color:item.color,textTransform:"uppercase",marginBottom:".5rem"}}>{item.label}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#7a7870",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>{item.text}</p>
            </div>
          ))}
        </div>

        {/* IRM Complete — next step is IRM-05 */}
        <div className="r4-f4" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".22em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.irmSummary}</p>
          <p style={{fontFamily:isZh?serif:mono,fontSize:".82rem",color:"#5a5850",lineHeight:1.7,letterSpacing:isZh?".04em":".02em",marginBottom:"1.5rem"}}>{L.summaryDesc}</p>
          <Link href="/mirror/irm-05" style={{display:"block",padding:"2rem 2.5rem",border:"1px solid rgba(184,134,11,.35)",background:"linear-gradient(160deg,#130f04,#0a0a0f)",textDecoration:"none",position:"relative",overflow:"hidden",marginBottom:"2px",transition:"border-color .25s"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#B8860B,transparent)"}}/>
            <p style={{fontFamily:mono,fontSize:".55rem",letterSpacing:".2em",color:"#B8860B",textTransform:"uppercase",marginBottom:".75rem"}}>{L.irm5Label}</p>
            <p style={{fontFamily:serif,fontSize:"1.2rem",fontWeight:200,color:"#f0ede6",letterSpacing:isZh?".02em":"-.01em",marginBottom:".6rem"}}>{L.irm5Title}</p>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#7a7870",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}>{L.irm5Desc}</p>
          </Link>
        </div>

        <div className="r4-f5">
          <div style={{display:"flex",flexDirection:"column",gap:"2px",marginBottom:"1.5rem"}}>
            <Link href="/cockpit" className="r4-card">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#3a5a8a",textTransform:"uppercase",marginBottom:".5rem"}}>{L.cockpit}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#5a5850",letterSpacing:isZh?".03em":".01em"}}>
                {isZh?"查看你的完整认知档案":safeLang==="de"?"Ihr vollständiges kognitives Profil ansehen":"View your complete cognitive profile"}
              </p>
            </Link>
            <Link href="/sandbox" className="r4-card">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#c8a96e",textTransform:"uppercase",marginBottom:".5rem"}}>{L.sandbox}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#5a5850",letterSpacing:isZh?".03em":".01em"}}>{L.sandboxDesc}</p>
            </Link>
          </div>
          <div style={{marginBottom:"1rem"}}>
            <IRMSaveButton
              module="irm-04"
              data={{ triggerType, riskSens, dynamicAdj, accumPattern, reversScore }}
              vectorJson={{
                trigger: triggerType,
                attribution: accumPattern,
                reversibility: reversScore > 60 ? "high" : reversScore > 40 ? "medium" : "low",
              }}
              lang={safeLang}
              isZh={isZh}
              serif={serif}
              mono={mono}
            />
          </div>
          <Link href="/mirror/irm-04/check" className="r4-ghost">{L.retake}</Link>
        </div>

        <p style={{marginTop:"4rem",fontFamily:mono,fontSize:".58rem",color:"#1e1e28",letterSpacing:".15em"}}>GENSIYO · IRM-04 · Decision Pattern Analysis · IRM Series Complete</p>
      </div>
    </div>
  );
}

