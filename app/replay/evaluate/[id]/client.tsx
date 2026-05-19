"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

interface TrackBData {
  coupling: string; inertia: string; revers: string;
  bias: string; activeBiases: string; q19: string; profileKey: string;
}

interface ReplayEntry {
  id: string; type: string; timestamp: string;
  data: TrackBData; status: string;
  trackA?: any; decisionTitle?: string;
}

// ── Delta calculation ─────────────────────────────────────────────────────────
function computeFullDelta(trackA: {outcomeRating:number;decisionQuality:number;attribution:string;confidence:number}, trackB: TrackBData) {
  const bias = Number(trackB.bias);
  const coupling = Number(trackB.coupling);
  const revers = Number(trackB.revers);
  const q19 = Number(trackB.q19);

  // Structural risk: how dangerous this decision actually was
  const structuralRisk = (bias/30)*0.4 + (coupling/25)*0.35 + (revers/20)*0.25;

  // Self-quality claim: how good the user thinks the process was
  const selfClaim = trackA.decisionQuality / 5;

  // Attribution asymmetry
  const attrScore = {self:1, mixed:0.5, external:0}[trackA.attribution] ?? 0.5;

  // Confidence calibration vs structural reality
  const confidenceGap = Math.abs((trackA.confidence/5) - (1 - structuralRisk));

  // Overall delta: higher = wider gap between self-perception and structural reality
  const raw = (structuralRisk * selfClaim * 0.5) + (attrScore * 0.3) + (confidenceGap * 0.2);
  const deltaScore = Math.round(Math.min(100, Math.max(0, raw * 100)));

  // Specific bias dimensions
  const attributionBias = Math.round(attrScore * 100);
  const couplingPerception = Math.round(Math.max(0, (1 - coupling/25) * selfClaim * 100));
  const reversibilityOptimism = Math.round((revers/20) * selfClaim * 100);
  const q19Signal = q19 >= 4 ? "high" : q19 >= 3 ? "moderate" : "low";

  return { deltaScore, attributionBias, couplingPerception, reversibilityOptimism, q19Signal, structuralRisk: Math.round(structuralRisk*100) };
}

export default function ReplayEvaluatePage() {
  const { lang } = useLang();
  const router = useRouter();
  const params = useParams();
  const entryId = params?.id as string;
  console.log("[Evaluate] entryId:", entryId);

  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC',Georgia,serif" : "'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";
  const TA = "#6A5A8A";
  const TB = "#4A7A6A";
  const TD = "#8A5A3A";

  const [entry, setEntry] = useState<ReplayEntry|null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    outcomeRating: 0,
    decisionQuality: 0,
    attribution: "",
    learning: "",
    confidence: 0,
  });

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

      // Fallback to localStorage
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
      label: "REPLAY — Track A Evaluation",
      back: "← Back to records",
      steps: ["Outcome", "Process", "Attribution", "Learning", "Result"],
      outcomeQ: "How did the outcome compare to your expectation at the time of the decision?",
      outcomeOpts: ["Much worse than expected","Worse than expected","About as expected","Better than expected","Much better than expected"],
      qualityQ: "Independent of the outcome — how would you rate the quality of your decision process?",
      qualityOpts: ["Poor process — I see clear errors in how I decided","Below average","Adequate","Good process","Excellent process — I would decide the same way again"],
      attrQ: "Why did this outcome occur?",
      attrOpts: [
        {val:"self", label:"Primarily my judgment — the process quality determined the outcome"},
        {val:"mixed", label:"Both my judgment and external factors contributed meaningfully"},
        {val:"external", label:"Primarily external factors — the outcome was largely outside my control"},
      ],
      learningQ: "What do you take from this decision? Be specific about what you would do differently, or why you would do the same.",
      learningPlaceholder: "Write what you actually learned — not what sounds good to learn...",
      confidenceQ: "How has this outcome changed your confidence in your judgment capacity?",
      confidenceOpts: ["Significantly reduced","Somewhat reduced","No change","Somewhat increased","Significantly increased"],
      next: "Continue →", finish: "Complete Track A →",
      saving: "Saving...",
    },
    de: {
      label: "REPLAY — Spur-A-Bewertung",
      back: "← Zurück zu Aufzeichnungen",
      steps: ["Ergebnis","Prozess","Zuschreibung","Lernen","Ergebnis"],
      outcomeQ: "Wie hat das Ergebnis Ihre Erwartung zum Zeitpunkt der Entscheidung übertroffen?",
      outcomeOpts: ["Viel schlechter als erwartet","Schlechter als erwartet","Etwa wie erwartet","Besser als erwartet","Viel besser als erwartet"],
      qualityQ: "Unabhängig vom Ergebnis — wie würden Sie die Qualität Ihres Entscheidungsprozesses bewerten?",
      qualityOpts: ["Schlechter Prozess — ich sehe klare Fehler","Unterdurchschnittlich","Angemessen","Guter Prozess","Ausgezeichneter Prozess"],
      attrQ: "Warum ist dieses Ergebnis eingetreten?",
      attrOpts: [
        {val:"self", label:"Hauptsächlich mein Urteil — die Prozessqualität bestimmte das Ergebnis"},
        {val:"mixed", label:"Sowohl mein Urteil als auch externe Faktoren trugen wesentlich bei"},
        {val:"external", label:"Hauptsächlich externe Faktoren — das Ergebnis lag größtenteils außerhalb meiner Kontrolle"},
      ],
      learningQ: "Was nehmen Sie aus dieser Entscheidung mit? Seien Sie spezifisch darüber was Sie anders machen würden.",
      learningPlaceholder: "Schreiben Sie was Sie wirklich gelernt haben...",
      confidenceQ: "Wie hat dieses Ergebnis Ihr Vertrauen in Ihre Urteilsfähigkeit verändert?",
      confidenceOpts: ["Erheblich verringert","Etwas verringert","Keine Veränderung","Etwas erhöht","Erheblich erhöht"],
      next: "Weiter →", finish: "Spur A abschließen →",
      saving: "Speichern...",
    },
    zh: {
      label: "REPLAY — Track A 评估",
      back: "← 返回记录",
      steps: ["结果","过程","归因","学习","完成"],
      outcomeQ: "结果与你做决策时的预期相比如何？",
      outcomeOpts: ["比预期差得多","比预期差","基本符合预期","比预期好","比预期好得多"],
      qualityQ: "独立于结果——你如何评价你的决策过程质量？",
      qualityOpts: ["糟糕的过程——我看到了决策方式中明显的错误","低于平均","充分","好的过程","优秀的过程——我会再次做出同样的决定"],
      attrQ: "这个结果为什么会发生？",
      attrOpts: [
        {val:"self", label:"主要是我的判断——过程质量决定了结果"},
        {val:"mixed", label:"我的判断和外部因素都有实质性贡献"},
        {val:"external", label:"主要是外部因素——结果在很大程度上超出了我的控制"},
      ],
      learningQ: "你从这个决策中得到了什么？具体说明你会做什么不同的事，或者为什么你会做同样的事。",
      learningPlaceholder: "写下你实际学到的东西——不是听起来应该学的东西……",
      confidenceQ: "这个结果如何改变了你对自己判断能力的信心？",
      confidenceOpts: ["显著降低","有所降低","没有变化","有所提高","显著提高"],
      next: "继续 →", finish: "完成 Track A →",
      saving: "保存中...",
    },
  }[safeLang];

  const [saving, setSaving] = useState(false);

  const allAnswered = () => {
    if (step === 0) return answers.outcomeRating > 0;
    if (step === 1) return answers.decisionQuality > 0;
    if (step === 2) return answers.attribution !== "";
    if (step === 3) return answers.learning.trim().length > 10;
    if (step === 4) return answers.confidence > 0;
    return false;
  };

  const handleFinish = async () => {
    if (!entry) return;
    setSaving(true);
    const delta = computeFullDelta({
      outcomeRating: answers.outcomeRating,
      decisionQuality: answers.decisionQuality,
      attribution: answers.attribution,
      confidence: answers.confidence,
    }, entry.track_b || entry.data || {});

    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user && !entryId.startsWith("local_")) {
        await supabase
          .from("replay_entries")
          .update({
            track_a: {
              outcome_rating: answers.outcomeRating,
              decision_quality: answers.decisionQuality,
              attribution: answers.attribution,
              learning: answers.learning,
              confidence: answers.confidence,
            },
            delta: {
              delta_score: delta.deltaScore,
              attribution_bias: delta.attributionBias,
              coupling_perception: delta.couplingPerception,
              reversibility_optimism: delta.reversibilityOptimism,
              q19_signal: delta.q19Signal,
              structural_risk: delta.structuralRisk,
            },
            status: "complete",
          })
          .eq("id", entryId);
      } else {
        // Fallback localStorage
        const raw = localStorage.getItem("gensiyo_replay_v2") || "[]";
        const all: ReplayEntry[] = JSON.parse(raw);
        const updated = all.map(e => e.id === entryId ? {
          ...e, status: "complete", trackA: { ...answers }, delta,
        } : e);
        localStorage.setItem("gensiyo_replay_v2", JSON.stringify(updated));
      }
    } catch {
      // Last resort localStorage
      const raw = localStorage.getItem("gensiyo_replay_v2") || "[]";
      const all: ReplayEntry[] = JSON.parse(raw);
      const updated = all.map(e => e.id === entryId ? {
        ...e, status: "complete", trackA: { ...answers }, delta,
      } : e);
      localStorage.setItem("gensiyo_replay_v2", JSON.stringify(updated));
    }

    await new Promise(r => setTimeout(r, 600));
    router.push(`/replay/delta/${entryId}`);
  };

  if (!entry) return (
    <div style={{background:"#0a0a0f",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <p style={{fontFamily:"'DM Mono',monospace",fontSize:".7rem",color:"#7a7a88",letterSpacing:".15em"}}>
        {isZh?"加载中...":safeLang==="de"?"Laden...":"Loading..."}
      </p>
    </div>
  );

  const ratingOpts = (opts: string[], key: "outcomeRating"|"decisionQuality"|"confidence") => (
    <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
      {opts.map((opt, i) => (
        <button key={i}
          onClick={() => setAnswers(a => ({...a, [key]: i+1}))}
          style={{display:"flex",alignItems:"center",gap:"1rem",padding:"1rem 1.25rem",border:`1px solid ${answers[key]===i+1?"#c8a96e":"#1a1a22"}`,background:answers[key]===i+1?"linear-gradient(135deg,#130f05,#0d0d14)":"#0d0d14",cursor:"pointer",textAlign:"left",transition:"all .15s"}}>
          <div style={{width:16,height:16,border:`1px solid ${answers[key]===i+1?"#c8a96e":"#7a7a88"}`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            {answers[key]===i+1&&<div style={{width:8,height:8,borderRadius:"50%",background:"#c8a96e"}}/>}
          </div>
          <span style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:answers[key]===i+1?"#e8e6e0":"#b0aca4",lineHeight:1.5,letterSpacing:isZh?".03em":".01em",transition:"color .15s"}}>{opt}</span>
        </button>
      ))}
    </div>
  );

  const stepContent = [
    // Step 0: Outcome rating
    <div key={0}>
      <p style={{fontFamily:serif,fontSize:"clamp(1rem,2vw,1.2rem)",fontWeight:300,color:"#e8e6e0",lineHeight:1.55,marginBottom:"1.5rem",letterSpacing:isZh?".02em":"-.01em"}}>{L.outcomeQ}</p>
      {ratingOpts(L.outcomeOpts, "outcomeRating")}
    </div>,

    // Step 1: Decision quality
    <div key={1}>
      <p style={{fontFamily:serif,fontSize:"clamp(1rem,2vw,1.2rem)",fontWeight:300,color:"#e8e6e0",lineHeight:1.55,marginBottom:"1.5rem",letterSpacing:isZh?".02em":"-.01em"}}>{L.qualityQ}</p>
      {ratingOpts(L.qualityOpts, "decisionQuality")}
    </div>,

    // Step 2: Attribution
    <div key={2}>
      <p style={{fontFamily:serif,fontSize:"clamp(1rem,2vw,1.2rem)",fontWeight:300,color:"#e8e6e0",lineHeight:1.55,marginBottom:"1.5rem",letterSpacing:isZh?".02em":"-.01em"}}>{L.attrQ}</p>
      <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
        {L.attrOpts.map(opt => (
          <button key={opt.val}
            onClick={()=>setAnswers(a=>({...a,attribution:opt.val}))}
            style={{display:"flex",alignItems:"flex-start",gap:"1rem",padding:"1.1rem 1.25rem",border:`1px solid ${answers.attribution===opt.val?"#c8a96e":"#1a1a22"}`,background:answers.attribution===opt.val?"linear-gradient(135deg,#130f05,#0d0d14)":"#0d0d14",cursor:"pointer",textAlign:"left",transition:"all .15s"}}>
            <div style={{width:16,height:16,border:`1px solid ${answers.attribution===opt.val?"#c8a96e":"#7a7a88"}`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:".15rem"}}>
              {answers.attribution===opt.val&&<div style={{width:8,height:8,borderRadius:"50%",background:"#c8a96e"}}/>}
            </div>
            <span style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:answers.attribution===opt.val?"#e8e6e0":"#b0aca4",lineHeight:1.6,letterSpacing:isZh?".03em":".01em",transition:"color .15s"}}>{opt.label}</span>
          </button>
        ))}
      </div>
    </div>,

    // Step 3: Learning
    <div key={3}>
      <p style={{fontFamily:serif,fontSize:"clamp(1rem,2vw,1.2rem)",fontWeight:300,color:"#e8e6e0",lineHeight:1.55,marginBottom:"1.5rem",letterSpacing:isZh?".02em":"-.01em"}}>{L.learningQ}</p>
      <textarea
        value={answers.learning}
        onChange={e=>setAnswers(a=>({...a,learning:e.target.value}))}
        placeholder={L.learningPlaceholder}
        style={{width:"100%",minHeight:140,background:"#0d0d14",border:"1px solid #1a1a22",color:"#e8e6e0",padding:"1rem 1.25rem",fontFamily:isZh?serif:mono,fontSize:".82rem",lineHeight:1.7,letterSpacing:isZh?".03em":".02em",resize:"vertical",outline:"none",transition:"border-color .2s"}}
        onFocus={e=>e.target.style.borderColor="rgba(200,169,110,.4)"}
        onBlur={e=>e.target.style.borderColor="#1a1a22"}
      />
      {answers.learning.length > 0 && answers.learning.length < 10 && (
        <p style={{fontFamily:mono,fontSize:".6rem",color:"#4a3a2a",marginTop:".5rem",letterSpacing:".08em"}}>
          {isZh?"请写得更具体一些":safeLang==="de"?"Bitte etwas spezifischer":"Please be more specific"}
        </p>
      )}
    </div>,

    // Step 4: Confidence
    <div key={4}>
      <p style={{fontFamily:serif,fontSize:"clamp(1rem,2vw,1.2rem)",fontWeight:300,color:"#e8e6e0",lineHeight:1.55,marginBottom:"1.5rem",letterSpacing:isZh?".02em":"-.01em"}}>{L.confidenceQ}</p>
      {ratingOpts(L.confidenceOpts, "confidence")}
    </div>,
  ];

  return (
    <div style={{background:"#0a0a0f",color:"#e8e6e0",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
        .rpe-slide{animation:slideIn .35s ease both}
        .rpe-next{display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 2rem;background:#c8a96e;color:#0a0806;font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;font-weight:500;border:none;cursor:pointer;transition:opacity .2s,transform .15s}
        .rpe-next:hover:not(:disabled){opacity:.85;transform:translateY(-1px)}
        .rpe-next:disabled{opacity:.35;cursor:not-allowed}
        .rpe-back-btn{font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.12em;color:#3a3a48;background:transparent;border:none;cursor:pointer;padding:0;transition:color .2s}
        .rpe-back-btn:hover{color:#c8a96e}
        .rpe-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px}
      `}</style>
      <div className="rpe-noise"/>

      {/* Progress bar */}
      <div style={{position:"fixed",top:0,left:0,right:0,height:2,background:"#131318",zIndex:100}}>
        <div style={{height:"100%",width:`${((step+1)/5)*100}%`,background:TA,transition:"width .4s ease"}}/>
      </div>

      {/* Header */}
      <div style={{position:"fixed",top:0,left:0,right:0,padding:"1rem 2rem",background:"rgba(10,10,15,.92)",backdropFilter:"blur(12px)",borderBottom:"1px solid #131318",zIndex:99,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:TA,textTransform:"uppercase"}}>{L.label}</p>
        <div style={{display:"flex",gap:"4px"}}>
          {[0,1,2,3,4].map(i => <div key={i} style={{width:24,height:3,background:i<=step?TA:"#1a1a22",transition:"background .3s"}}/>)}
        </div>
        <button className="rpe-back-btn" onClick={()=>router.push("/replay/records")}>{L.back}</button>
      </div>

      <div style={{maxWidth:720,margin:"0 auto",padding:"7rem 2rem 4rem"}}>

        {/* Decision context */}
        <div style={{marginBottom:"2.5rem",padding:"1rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",borderLeft:`2px solid ${TB}`}}>
          <p style={{fontFamily:mono,fontSize:".55rem",letterSpacing:".15em",color:TB,textTransform:"uppercase",marginBottom:".4rem"}}>
            {isZh?"Track B 已记录于":safeLang==="de"?"Spur B aufgezeichnet am":"Track B recorded"}
          </p>
          <p style={{fontFamily:serif,fontSize:".95rem",fontWeight:300,color:"#c8c4bc"}}>
            {entry.decisionTitle || (isZh?"未命名决策":safeLang==="de"?"Unbenannte Entscheidung":"Unnamed decision")}
          </p>
          <p style={{fontFamily:mono,fontSize:".58rem",color:"#7a7a88",marginTop:".3rem"}}>
            {new Date(entry.timestamp).toLocaleDateString()}
          </p>
        </div>

        {/* Step indicator */}
        <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:TA,textTransform:"uppercase",marginBottom:"1.5rem"}}>
          {isZh?`第 ${step+1} 步，共 5 步`:safeLang==="de"?`Schritt ${step+1} von 5`:`Step ${step+1} of 5`}
        </p>

        {/* Question */}
        <div className="rpe-slide" key={step} style={{marginBottom:"3rem"}}>
          {stepContent[step]}
        </div>

        {/* Navigation */}
        <div style={{display:"flex",alignItems:"center",gap:"1rem",paddingTop:"2rem",borderTop:"1px solid #131318"}}>
          {step > 0 && (
            <button className="rpe-back-btn" onClick={()=>setStep(s=>s-1)}>
              {isZh?"← 上一步":safeLang==="de"?"← Zurück":"← Previous"}
            </button>
          )}
          {step < 4 ? (
            <button className="rpe-next" onClick={()=>setStep(s=>s+1)} disabled={!allAnswered()}>
              {L.next}
            </button>
          ) : (
            <button className="rpe-next" onClick={handleFinish} disabled={!allAnswered()||saving}>
              {saving ? L.saving : L.finish}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}


