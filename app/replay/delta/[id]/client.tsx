"use client";
import React from "react";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

interface ReplayEntry {
  id: string; timestamp: string; decisionTitle?: string;
  data: { coupling:string; inertia:string; revers:string; bias:string; activeBiases:string; q19:string; profileKey:string };
  status: string;
  trackA?: { outcomeRating:number; decisionQuality:number; attribution:string; learning:string; confidence:number };
  delta?: { deltaScore:number; attributionBias:number; couplingPerception:number; reversibilityOptimism:number; q19Signal:string; structuralRisk:number };
}

export default function ReplayDeltaPage() {
  const { lang } = useLang();
  const params = useParams();
  const entryId = params?.id as string;
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC',Georgia,serif" : "'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";
  const TA = "#6A5A8A";
  const TB = "#4A7A6A";
  const TD = "#8A5A3A";

  const [entry, setEntry] = useState<ReplayEntry|null>(null);
  const [deltaSaved, setDeltaSaved] = useState<"idle"|"saving"|"done"|"error">("idle");

  useEffect(() => {
    async function loadEntry() {
      try {
        const { createClient } = await import("@/lib/supabase/client");
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const { data } = await supabase
            .from("replay_entries")
            .select("*")
            .eq("id", entryId)
            .single();
          if (data) { setEntry(data as ReplayEntry); return; }
        }
      } catch {}

      // Fallback localStorage
      const raw = localStorage.getItem("gensiyo_replay_v2");
      if (raw) {
        const all: ReplayEntry[] = JSON.parse(raw);
        const found = all.find(e => e.id === entryId);
        if (found) setEntry(found);
      }
    }
    loadEntry();
  }, [entryId]);

  const L = {
    en: {
      label:"REPLAY — Delta Analysis",
      back:"← Back to records",
      deltaTitle:"Validation Bias Score",
      trackBTitle:"Structural record (Track B)",
      trackATitle:"Your assessment (Track A)",
      gapTitle:"The gap — what it reveals",
      attrTitle:"Attribution pattern",
      couplingTitle:"Coupling perception",
      reversTitle:"Reversibility assessment",
      q19Title:"Continuation signal",
      learningTitle:"Your learning statement",
      insightTitle:"What the structural record shows instead",
      nextTitle:"Next steps",
      retake:"Run IRM-05 on another decision →",
      replay:"Back to all records →",
      cockpit:"View in Cockpit →",
      deltaLabels: ["Narrow — well calibrated","Moderate — calibrating","Wide — validation bias active","Very wide — significant bias"],
      attrLabels: { self:"Self-attribution dominant — success claimed as judgment", mixed:"Mixed attribution — balanced assessment", external:"External attribution dominant — failure distanced" },
      couplingLabels: ["Coupling underestimated","Coupling reasonably perceived","Coupling well perceived"],
      reversLabels: ["Reversibility overestimated","Reversibility reasonably assessed","Reversibility well assessed"],
      q19Labels: { high:"Continuation driven by inertia — window closing", moderate:"Mixed signal on continuation", low:"Continuation driven by analysis" },
      trackBItems: ["Coupling","Inertia","Reversibility","Bias activation"],
      trackAItems: ["Outcome rating","Process quality","Attribution","Confidence change"],
      outcomeLabels:["Much worse","Worse","As expected","Better","Much better"],
      qualityLabels:["Poor process","Below average","Adequate","Good","Excellent"],
      confidenceLabels:["Much lower","Lower","Unchanged","Higher","Much higher"],
    },
    de: {
      label:"REPLAY — Delta-Analyse",
      back:"← Zurück zu Aufzeichnungen",
      deltaTitle:"Bestätigungsverzerrungswert",
      trackBTitle:"Struktureller Datensatz (Spur B)",
      trackATitle:"Ihre Bewertung (Spur A)",
      gapTitle:"Die Lücke — was sie offenbart",
      attrTitle:"Zuschreibungsmuster",
      couplingTitle:"Kopplungswahrnehmung",
      reversTitle:"Reversibilitätsbewertung",
      q19Title:"Fortsetzungssignal",
      learningTitle:"Ihre Lernaussage",
      insightTitle:"Was der strukturelle Datensatz stattdessen zeigt",
      nextTitle:"Nächste Schritte",
      retake:"IRM-05 für eine andere Entscheidung ausführen →",
      replay:"Zurück zu allen Aufzeichnungen →",
      cockpit:"Im Cockpit ansehen →",
      deltaLabels:["Klein — gut kalibriert","Moderat — kalibriert sich","Groß — Bestätigungsverzerrung aktiv","Sehr groß — erhebliche Verzerrung"],
      attrLabels:{self:"Selbstzuschreibung dominant",mixed:"Gemischte Zuschreibung",external:"Externe Zuschreibung dominant"},
      couplingLabels:["Kopplung unterschätzt","Kopplung angemessen wahrgenommen","Kopplung gut wahrgenommen"],
      reversLabels:["Reversibilität überschätzt","Reversibilität angemessen bewertet","Reversibilität gut bewertet"],
      q19Labels:{high:"Fortsetzung durch Trägheit getrieben",moderate:"Gemischtes Fortsetzungssignal",low:"Fortsetzung durch Analyse getrieben"},
      trackBItems:["Kopplung","Trägheit","Reversibilität","Verzerrungsaktivierung"],
      trackAItems:["Ergebnisbewertung","Prozessqualität","Zuschreibung","Vertrauensänderung"],
      outcomeLabels:["Viel schlechter","Schlechter","Wie erwartet","Besser","Viel besser"],
      qualityLabels:["Schlechter Prozess","Unterdurchschnittlich","Angemessen","Gut","Ausgezeichnet"],
      confidenceLabels:["Viel niedriger","Niedriger","Unverändert","Höher","Viel höher"],
    },
    zh: {
      label:"REPLAY — Delta 分析",
      back:"← 返回记录",
      deltaTitle:"验证偏误分数",
      trackBTitle:"结构性记录（Track B）",
      trackATitle:"你的评估（Track A）",
      gapTitle:"差距——它揭示了什么",
      attrTitle:"归因模式",
      couplingTitle:"耦合性感知",
      reversTitle:"可逆性评估",
      q19Title:"继续信号",
      learningTitle:"你的学习陈述",
      insightTitle:"结构性记录显示的实际情况",
      nextTitle:"下一步",
      retake:"对另一个决策运行 IRM-05 →",
      replay:"返回所有记录 →",
      cockpit:"在 Cockpit 中查看 →",
      deltaLabels:["差距小——校准良好","差距中等——校准中","差距大——验证偏误激活","差距很大——显著偏误"],
      attrLabels:{self:"自我归因主导——把成功归因于判断",mixed:"混合归因——平衡评估",external:"外部归因主导——把失败与自己拉开距离"},
      couplingLabels:["耦合性被低估","耦合性感知合理","耦合性感知良好"],
      reversLabels:["可逆性被高估","可逆性评估合理","可逆性评估良好"],
      q19Labels:{high:"继续由惯性驱动——窗口正在关闭",moderate:"继续信号混合",low:"继续由分析驱动"},
      trackBItems:["耦合性","惯性","可逆性","偏误激活"],
      trackAItems:["结果评分","过程质量","归因","信心变化"],
      outcomeLabels:["差得多","差","符合预期","好","好得多"],
      qualityLabels:["糟糕过程","低于平均","充分","好","优秀"],
      confidenceLabels:["低得多","低","不变","高","高得多"],
    },
  }[safeLang];

  if (!entry || !entry.delta || (!entry.trackA && !entry.track_a)) {
    return (
      <div style={{background:"#0a0a0f",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{textAlign:"center"}}>
          <p style={{fontFamily:mono,fontSize:".7rem",color:"#7a7a88",letterSpacing:".15em",marginBottom:"1rem"}}>
            {isZh?"记录不完整":safeLang==="de"?"Eintrag unvollständig":"Entry incomplete"}
          </p>
          <Link href="/replay/records" style={{fontFamily:mono,fontSize:".65rem",color:"#c8a96e",textDecoration:"none",letterSpacing:".1em"}}>{L.back}</Link>
        </div>
      </div>
    );
  }

  const deltaData = entry.delta as any;
  const deltaScore = deltaData?.deltaScore ?? deltaData?.delta_score ?? 0;
  const attributionBias = deltaData?.attributionBias ?? deltaData?.attribution_bias ?? 0;
  const couplingPerception = deltaData?.couplingPerception ?? deltaData?.coupling_perception ?? 0;
  const reversibilityOptimism = deltaData?.reversibilityOptimism ?? deltaData?.reversibility_optimism ?? 0;
  const q19Signal = deltaData?.q19Signal ?? deltaData?.q19_signal ?? "low";
  const structuralRisk = deltaData?.structuralRisk ?? deltaData?.structural_risk ?? 0;
  const tA = (entry.trackA || entry.track_a) as any;
  const tB = (entry.track_b || entry.data) as any;

  const deltaColor = deltaScore >= 70 ? "#8A3A3A" : deltaScore >= 40 ? TD : "#4A8A5A";
  const deltaLabel = deltaScore >= 70 ? L.deltaLabels[3] : deltaScore >= 55 ? L.deltaLabels[2] : deltaScore >= 35 ? L.deltaLabels[1] : L.deltaLabels[0];

  // Structural insights based on gap
  const couplingGap = Number(tB.coupling) >= 15 && tA.decisionQuality >= 4;
  const reversGap = Number(tB.revers) >= 12 && tA.decisionQuality >= 3;
  const attrGap = tA.attribution === "self" && tA.outcomeRating >= 4;
  const attrFailGap = tA.attribution === "external" && tA.outcomeRating <= 2;

  return (
    <div style={{background:"#0a0a0f",color:"#e8e6e0",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        .rpd-f1{animation:fadeUp .6s ease both}.rpd-f2{animation:fadeUp .6s .1s ease both}
        .rpd-f3{animation:fadeUp .6s .2s ease both}.rpd-f4{animation:fadeUp .6s .3s ease both}
        .rpd-f5{animation:fadeUp .6s .4s ease both}
        .rpd-bar{height:4px;background:#131318;margin-top:.75rem;overflow:hidden}
        .rpd-fill{height:100%;transition:width 1.2s ease .4s}
        .rpd-link{display:block;padding:1.25rem 1.5rem;border:1px solid #1a1a22;background:#0d0d14;text-decoration:none;transition:border-color .2s,background .2s;position:relative;overflow:hidden}
        .rpd-link::before{content:'';position:absolute;top:0;left:0;width:2px;height:0;background:#c8a96e;transition:height .3s}
        .rpd-link:hover::before{height:100%}.rpd-link:hover{border-color:rgba(200,169,110,.3);background:linear-gradient(135deg,#100e06,#0d0d14)}
        .rpd-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px}
        .rpd-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px}
        @media(max-width:640px){.rpd-grid{grid-template-columns:1fr}}
      `}</style>
      <div className="rpd-noise"/>
      <div style={{maxWidth:880,margin:"0 auto",padding:"6rem 2rem 5rem"}}>

        {/* Label + back */}
        <div className="rpd-f1" style={{marginBottom:"2.5rem",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".28em",color:"#c8a96e",textTransform:"uppercase"}}>{L.label}</p>
          <Link href="/replay/records" style={{fontFamily:mono,fontSize:".62rem",color:"#7a7a88",textDecoration:"none",letterSpacing:".1em",transition:"color .2s"}}
            onMouseEnter={e=>(e.target as HTMLElement).style.color="#c8a96e"}
            onMouseLeave={e=>(e.target as HTMLElement).style.color="#7a7a88"}>{L.back}</Link>
        </div>

        {/* Decision title */}
        <div className="rpd-f1" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:serif,fontSize:"clamp(1.4rem,3vw,2rem)",fontWeight:200,letterSpacing:isZh?".02em":"-.02em",color:"#f0ede6",lineHeight:1.1,marginBottom:".5rem"}}>
            {entry.decisionTitle || (isZh?"未命名决策":safeLang==="de"?"Unbenannte Entscheidung":"Unnamed decision")}
          </p>
          <p style={{fontFamily:mono,fontSize:".58rem",color:"#7a7a88",letterSpacing:".1em"}}>
            {new Date(entry.timestamp).toLocaleDateString()}
          </p>
        </div>

        {/* Delta score — hero */}
        <div className="rpd-f2" style={{padding:"2.5rem",border:`1px solid ${deltaColor}44`,background:"linear-gradient(160deg,#120f06,#0a0a0f)",position:"relative",overflow:"hidden",marginBottom:"3rem"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${deltaColor},transparent)`}}/>
          <div style={{display:"grid",gridTemplateColumns:"120px 1fr",gap:"2rem",alignItems:"center"}}>
            <div style={{textAlign:"center"}}>
              <p style={{fontFamily:mono,fontSize:"3.5rem",color:deltaColor,lineHeight:1,fontWeight:300}}>Δ</p>
              <p style={{fontFamily:mono,fontSize:"1.8rem",color:deltaColor,lineHeight:1,marginTop:".25rem"}}>{deltaScore}</p>
              <p style={{fontFamily:mono,fontSize:".5rem",color:"#4a4a48",letterSpacing:".1em",marginTop:".3rem"}}>/ 100</p>
            </div>
            <div>
              <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#7a7a88",textTransform:"uppercase",marginBottom:".6rem"}}>{L.deltaTitle}</p>
              <p style={{fontFamily:serif,fontSize:"1.25rem",fontWeight:200,color:deltaColor,letterSpacing:isZh?".02em":"-.01em",marginBottom:".75rem"}}>{deltaLabel}</p>
              <div className="rpd-bar"><div className="rpd-fill" style={{width:`${deltaScore}%`,background:deltaColor}}/></div>
            </div>
          </div>
        </div>

        {/* Track A × Track B comparison */}
        <div className="rpd-f3 rpd-grid" style={{marginBottom:"3rem"}}>
          {/* Track B */}
          <div style={{padding:"1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TB}`}}>
            <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".15em",color:TB,textTransform:"uppercase",marginBottom:"1rem"}}>{L.trackBTitle}</p>
            {[
              {label:L.trackBItems[0], val:`${tB.coupling}/25`, note: Number(tB.coupling)>=18?"→ High":"→ Low"},
              {label:L.trackBItems[1], val:`${tB.inertia}/25`, note: Number(tB.inertia)>=15?"→ Window closing":"→ Window open"},
              {label:L.trackBItems[2], val:`${tB.revers}/20`, note: Number(tB.revers)>=14?"→ Low":"→ Good"},
              {label:L.trackBItems[3], val:`${tB.bias}/30`, note: Number(tB.bias)>=21?"→ High":"→ Low"},
            ].map((item,i) => (
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",padding:".5rem 0",borderBottom:i<3?"1px solid #131318":"none"}}>
                <span style={{fontFamily:mono,fontSize:".62rem",color:"#c8c4bc",letterSpacing:".06em"}}>{item.label}</span>
                <div style={{textAlign:"right"}}>
                  <span style={{fontFamily:mono,fontSize:".75rem",color:TB}}>{item.val}</span>
                  <span style={{fontFamily:mono,fontSize:".58rem",color:"#7a7a88",marginLeft:".5rem"}}>{item.note}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Track A */}
          <div style={{padding:"1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TA}`}}>
            <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".15em",color:TA,textTransform:"uppercase",marginBottom:"1rem"}}>{L.trackATitle}</p>
            {[
              {label:L.trackAItems[0], val:L.outcomeLabels[tA.outcomeRating-1]||"—"},
              {label:L.trackAItems[1], val:L.qualityLabels[tA.decisionQuality-1]||"—"},
              {label:L.trackAItems[2], val:L.attrLabels[tA.attribution as keyof typeof L.attrLabels]||tA.attribution},
              {label:L.trackAItems[3], val:L.confidenceLabels[tA.confidence-1]||"—"},
            ].map((item,i) => (
              <div key={i} style={{padding:".5rem 0",borderBottom:i<3?"1px solid #131318":"none"}}>
                <p style={{fontFamily:mono,fontSize:".62rem",color:"#c8c4bc",letterSpacing:".06em",marginBottom:".25rem"}}>{item.label}</p>
                <p style={{fontFamily:isZh?serif:mono,fontSize:".72rem",color:TA,lineHeight:1.5,letterSpacing:isZh?".03em":".01em"}}>{item.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gap analysis */}
        <div className="rpd-f4" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#7a7a88",textTransform:"uppercase",marginBottom:"1rem"}}>{L.gapTitle}</p>
          <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>

            {/* Attribution */}
            <div style={{padding:"1.25rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${attrGap||attrFailGap?"#8A3A3A":"#4A8A5A"}`}}>
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".12em",color:attrGap||attrFailGap?"#8A3A3A":"#4A8A5A",textTransform:"uppercase",marginBottom:".5rem"}}>{L.attrTitle}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#b0aca4",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}>
                {attrGap
                  ? isZh?"你把成功主要归因于自己的判断——但 Track B 显示这个决策的耦合性高且偏误激活。成功可能部分来自有利的环境条件，而不只是判断质量。"
                  :safeLang==="de"?"Sie schrieben den Erfolg hauptsächlich Ihrem Urteil zu — aber Spur B zeigt hohe Kopplung und Verzerrungsaktivierung. Der Erfolg könnte teilweise günstigen Bedingungen geschuldet sein."
                  :"You attributed success primarily to your own judgment — but Track B shows high coupling and bias activation. The success may partly reflect favorable conditions rather than process quality."
                  : attrFailGap
                  ? isZh?"你把失败主要归因于外部因素——但 Track B 在决策时显示了高偏误激活。结构性记录表明认知过滤器可能影响了决策过程本身。"
                  :safeLang==="de"?"Sie schrieben den Misserfolg hauptsächlich externen Faktoren zu — aber Spur B zeigt hohe Verzerrungsaktivierung zum Zeitpunkt der Entscheidung."
                  :"You attributed failure primarily to external factors — but Track B shows high bias activation at the time of decision. The structural record suggests cognitive filters may have affected the process itself."
                  : isZh?"归因模式看起来合理——与结构性记录一致。"
                  :safeLang==="de"?"Das Zuschreibungsmuster erscheint angemessen — konsistent mit dem strukturellen Datensatz."
                  :"Attribution pattern appears reasonable — consistent with the structural record."}
              </p>
            </div>

            {/* Coupling perception */}
            <div style={{padding:"1.25rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${couplingGap?"#8A5A3A":"#4A8A5A"}`}}>
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".12em",color:couplingGap?"#8A5A3A":"#4A8A5A",textTransform:"uppercase",marginBottom:".5rem"}}>{L.couplingTitle}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#b0aca4",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}>
                {couplingGap
                  ? isZh?`Track B 显示耦合分数为 ${tB.coupling}/25——中高耦合。但你对过程质量的评估是"${L.qualityLabels[tA.decisionQuality-1]}"。这个差距表明你可能低估了这个决策连接到多少其他系统。`
                  :safeLang==="de"?`Spur B zeigt Kopplungswert ${tB.coupling}/25. Ihre Prozessbewertung war "${L.qualityLabels[tA.decisionQuality-1]}". Diese Lücke deutet auf eine Unterschätzung der Kopplungstiefe hin.`
                  :`Track B shows coupling score ${tB.coupling}/25 — moderate-high coupling. Your process quality assessment was "${L.qualityLabels[tA.decisionQuality-1]}". This gap suggests possible underestimation of how many systems this decision was connected to.`
                  : isZh?"耦合性感知与结构性记录合理一致。"
                  :safeLang==="de"?"Kopplungswahrnehmung ist angemessen konsistent mit dem strukturellen Datensatz."
                  :"Coupling perception is reasonably consistent with the structural record."}
              </p>
            </div>

            {/* Reversibility */}
            <div style={{padding:"1.25rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${reversGap?"#7A8A3A":"#4A8A5A"}`}}>
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".12em",color:reversGap?"#7A8A3A":"#4A8A5A",textTransform:"uppercase",marginBottom:".5rem"}}>{L.reversTitle}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#b0aca4",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}>
                {reversGap
                  ? isZh?`Track B 可逆性分数为 ${tB.revers}/20——显示结构性不可逆风险。结合你对过程质量的正面评估，这表明可逆性可能被高估了——计划谬误在起作用。`
                  :safeLang==="de"?`Spur B Reversibilitätswert ${tB.revers}/20 zeigt strukturelles Irreversibilitätsrisiko. Kombiniert mit Ihrer positiven Prozessbewertung deutet dies auf Überoptimismus bei der Reversibilität hin.`
                  :`Track B reversibility score ${tB.revers}/20 shows structural irreversibility risk. Combined with your positive process assessment, this suggests reversibility may have been overestimated — planning fallacy in action.`
                  : isZh?"可逆性评估与结构性记录合理一致。"
                  :safeLang==="de"?"Reversibilitätsbewertung ist angemessen konsistent."
                  :"Reversibility assessment is reasonably consistent with the structural record."}
              </p>
            </div>

            {/* Q19 signal */}
            <div style={{padding:"1.25rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${q19Signal==="high"?"#8A3A3A":q19Signal==="moderate"?"#B8860B":"#4A8A5A"}`}}>
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".12em",color:q19Signal==="high"?"#8A3A3A":q19Signal==="moderate"?"#B8860B":"#4A8A5A",textTransform:"uppercase",marginBottom:".5rem"}}>{L.q19Title}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#b0aca4",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}>
                {L.q19Labels[q19Signal as keyof typeof L.q19Labels]}
              </p>
            </div>
          </div>
        </div>

        {/* Learning statement */}
        <div className="rpd-f4" style={{marginBottom:"3rem"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px"}}>
            <div style={{padding:"1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TA}`}}>
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".12em",color:TA,textTransform:"uppercase",marginBottom:".75rem"}}>{L.learningTitle}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#c8c4bc",lineHeight:1.75,letterSpacing:isZh?".04em":".02em",fontStyle:"italic"}}>"{tA.learning}"</p>
            </div>
            <div style={{padding:"1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderTop:`3px solid ${TB}`}}>
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".12em",color:TB,textTransform:"uppercase",marginBottom:".75rem"}}>{L.insightTitle}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>
                {deltaScore >= 55
                  ? isZh?"学习陈述可能部分由验证偏误形成——检查它是否在强化现有判断模式，还是真正在更新认知框架。问：'这个学习改变了我将来如何识别类似风险吗？'"
                  :safeLang==="de"?"Die Lernaussage könnte teilweise durch Bestätigungsverzerrung geformt sein. Prüfen Sie ob sie bestehende Muster verstärkt oder den Rahmen wirklich aktualisiert."
                  :"The learning statement may be partly shaped by validation bias — check whether it reinforces existing judgment patterns or genuinely updates the framework. Ask: 'Does this learning change how I would recognize similar risks in the future?'"
                  : isZh?"学习陈述与结构性记录一致——这个洞察看起来是基于准确的因果分析。"
                  :safeLang==="de"?"Die Lernaussage ist konsistent mit dem strukturellen Datensatz — diese Erkenntnis scheint auf genauer Kausalanalyse zu basieren."
                  :"The learning statement is consistent with the structural record — this insight appears grounded in accurate causal analysis."}
              </p>
            </div>
          </div>
        </div>

        {/* Next steps */}
        <div className="rpd-f5">
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#7a7a88",textTransform:"uppercase",marginBottom:"1rem"}}>{L.nextTitle}</p>
          <div style={{display:"flex",flexDirection:"column",gap:"2px",marginBottom:"1rem"}}>
            {/* Save Delta to Cockpit */}
            {entry && entry.status === "complete" && (
              deltaSaved === "done" ? (
                <div style={{padding:"1rem 1.5rem",fontFamily:mono,fontSize:".6rem",color:"#4A8A5A",letterSpacing:".1em",marginBottom:"4px"}}>✓ {isZh?"已保存到 Cockpit":safeLang==="de"?"Im Cockpit gespeichert":"Saved to Cockpit"}</div>
              ) : (
                <button onClick={async () => {
                  setDeltaSaved("saving");
                  try {
                    const { createClient } = await import("@/lib/supabase/client");
                    const sb = createClient();
                    const { data: { user } } = await sb.auth.getUser();
                    const d = (entry.delta || entry.track_b) as any;
                    await sb.from("mirror_assessments").insert({
                      id: `replay_delta_${Date.now()}`,
                      user_id: user?.id ?? null,
                      module: "replay-delta",
                      risk_level: (d?.delta_score ?? d?.deltaScore ?? 0) > 60 ? "high" : (d?.delta_score ?? d?.deltaScore ?? 0) > 40 ? "medium" : "low",
                      answers_json: entry.track_a || {},
                      vector_json: entry.delta || {},
                      top_drivers_json: {},
                      signals_json: {},
                    });
                    setDeltaSaved("done");
                  } catch { setDeltaSaved("error"); }
                }}
                disabled={deltaSaved==="saving"}
                style={{display:"block",width:"100%",padding:"1rem 1.5rem",background:deltaSaved==="error"?"#8A3A3A":"#c8a96e",color:"#0a0806",fontFamily:mono,fontSize:".6rem",letterSpacing:".12em",textTransform:"uppercase",border:"none",cursor:"pointer",marginBottom:"4px",opacity:deltaSaved==="saving"?0.5:1,textAlign:"left"}}>
                  {deltaSaved==="saving"?(isZh?"保存中...":safeLang==="de"?"Speichern...":"Saving...")
                   :deltaSaved==="error"?(isZh?"保存失败":safeLang==="de"?"Fehler":"Error")
                   :(isZh?"保存 Delta 到 Cockpit →":safeLang==="de"?"Delta im Cockpit speichern →":"Save Delta to Cockpit →")}
                </button>
              )
            )}
            
            <Link href="/mirror/irm-05" className="rpd-link">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#c8a96e",textTransform:"uppercase",marginBottom:".4rem"}}>{L.retake}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".75rem",color:"#c8c4bc",letterSpacing:isZh?".03em":".01em"}}>
                {isZh?"每个 IRM-05 扫描都是一条 Track B 记录。你的 Delta 轨迹随着每个条目变得更准确。"
                :safeLang==="de"?"Jeder IRM-05-Scan ist ein Spur-B-Datensatz. Ihre Delta-Trajektorie wird mit jedem Eintrag genauer."
                :"Every IRM-05 scan is a Track B record. Your delta trajectory becomes more accurate with each entry."}
              </p>
            </Link>
            <Link href="/replay/records" className="rpd-link">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#6A5A8A",textTransform:"uppercase",marginBottom:".4rem"}}>{L.replay}</p>
            </Link>
            <Link href="/cockpit" className="rpd-link">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#3a5a8a",textTransform:"uppercase",marginBottom:".4rem"}}>{L.cockpit}</p>
            </Link>
          </div>
        </div>

        <p style={{marginTop:"4rem",fontFamily:mono,fontSize:".58rem",color:"#1e1e28",letterSpacing:".15em"}}>
          GENSIYO · REPLAY · Delta Analysis
        </p>

      </div>
    </div>
  );
}


