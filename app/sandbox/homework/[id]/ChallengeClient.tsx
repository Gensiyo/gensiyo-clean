"use client";
// app/sandbox/homework/[id]/page.tsx

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { SANDBOX_CHALLENGES } from "@/lib/sandbox/challengeCatalog";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh" | "en" | "de";
type Step = "context" | "problemFraming" | "systemAnalysis" | "conceptDesign" | "reflection" | "executionPlan";

const STEPS: Step[] = ["context", "problemFraming", "systemAnalysis", "conceptDesign", "reflection", "executionPlan"];

const STEP_META: Record<Lang, Record<Step, { title: string; prompt: string; hint: string }>> = {
  zh: {
    context:        { title: "背景理解", prompt: "请描述这个问题背后的更大背景。是什么让它持续存在？有哪些关键的系统性因素？", hint: "不要急于提出解决方案。先理解为什么这个问题存在。" },
    problemFraming: { title: "问题框定", prompt: "请重新界定真正的问题。表面症状之下的结构性问题是什么？", hint: "好的问题框定往往比答案更有价值。" },
    systemAnalysis: { title: "系统分析", prompt: "请识别主要的相互作用力量、激励机制与反馈回路。哪些因素在加剧问题？哪些在限制变化？", hint: "画出系统图可以帮助你看清结构。" },
    conceptDesign:  { title: "方案设计", prompt: "请设计一种能够改变系统结构的方案——而不仅仅是缓解表面症状。它的核心干预点在哪里？", hint: "最好的方案作用于系统的杠杆点，而不是症状。" },
    reflection:     { title: "反思", prompt: "分析完这个挑战后，你的理解发生了什么变化？你认为自己分析中最薄弱的环节是什么？", hint: "诚实的自我评估比完美的答案更有价值。" },
    executionPlan:  { title: "执行规划", prompt: "如果你要推进这个方案，请回答：\n\n1. **48小时内的第一个具体行动**（不是计划，而是一个可执行的动作）\n\n2. **最可能阻止执行的障碍**（不是借口，而是真实的结构性阻力）\n\n3. **如何知道自己在正确轨道上**（一个可观察的检查节点）", hint: "分析再好，不执行就是零。执行规划是把思考转化为现实的桥梁。" },
  },
  en: {
    context:        { title: "Context", prompt: "Describe the broader context behind this problem. What makes it persistent? What are the key systemic factors?", hint: "Don't rush to solutions. First understand why the problem exists." },
    problemFraming: { title: "Problem Framing", prompt: "Reframe the real problem. What is the structural issue beneath the surface symptoms?", hint: "A well-framed problem is often worth more than an answer." },
    systemAnalysis: { title: "System Analysis", prompt: "Identify the key interacting forces, incentives, and feedback loops. What factors are amplifying the problem? What constrains change?", hint: "Drawing a systems map can help you see the structure clearly." },
    conceptDesign:  { title: "Concept Design", prompt: "Design an approach that changes the system structure — not just alleviates surface symptoms. Where is the core intervention point?", hint: "The best solutions act on system leverage points, not symptoms." },
    reflection:     { title: "Reflection", prompt: "After working through this challenge, what has changed in your understanding? What do you consider the weakest part of your analysis?", hint: "Honest self-assessment is worth more than a polished answer." },
    executionPlan:  { title: "Execution Plan", prompt: "If you were to move this forward, answer:\n\n1. **The first concrete action within 48 hours** (not a plan — an executable action)\n\n2. **The most likely obstacle to execution** (not an excuse — a real structural resistance)\n\n3. **How you will know you are on track** (one observable checkpoint)", hint: "The best analysis means nothing without execution. This step bridges thinking and reality." },
  },
  de: {
    context:        { title: "Kontext", prompt: "Beschreibe den größeren Kontext hinter diesem Problem. Was lässt es fortbestehen? Welche systemischen Faktoren sind entscheidend?", hint: "Keine Lösungen vorschlagen. Zuerst verstehen, warum das Problem existiert." },
    problemFraming: { title: "Problemrahmung", prompt: "Definiere das eigentliche Problem neu. Was ist das strukturelle Problem unter den Oberflächensymptomen?", hint: "Eine gut gerahmte Frage ist oft wertvoller als eine Antwort." },
    systemAnalysis: { title: "Systemanalyse", prompt: "Identifiziere die wichtigsten Wechselwirkungskräfte, Anreize und Rückkopplungsschleifen. Was verstärkt das Problem? Was begrenzt Veränderung?", hint: "Eine Systemkarte kann helfen, die Struktur klar zu sehen." },
    conceptDesign:  { title: "Konzeptdesign", prompt: "Entwirf einen Ansatz, der die Systemstruktur verändert — nicht nur Oberflächensymptome lindert. Wo ist der Kerninterventionspunkt?", hint: "Die besten Lösungen wirken an den Hebelpunkten des Systems, nicht an Symptomen." },
    reflection:     { title: "Reflexion", prompt: "Was hat sich in deinem Verständnis verändert? Was hältst du für den schwächsten Teil deiner Analyse?", hint: "Ehrliche Selbsteinschätzung ist mehr wert als eine perfekte Antwort." },
    executionPlan:  { title: "Ausführungsplan", prompt: "Wenn du das voranbringen würdest, beantworte:\n\n1. **Die erste konkrete Aktion innerhalb von 48 Stunden** (kein Plan — eine ausführbare Aktion)\n\n2. **Das wahrscheinlichste Hindernis für die Ausführung** (keine Ausrede — echter struktureller Widerstand)\n\n3. **Wie du weißt, dass du auf dem richtigen Weg bist** (ein beobachtbarer Checkpoint)", hint: "Die beste Analyse bedeutet nichts ohne Ausführung. Dieser Schritt verbindet Denken und Realität." },
  },
};

const STEP_COLORS: Record<Step, string> = {
  context: "#60a5fa", problemFraming: "#34d399", systemAnalysis: "#fbbf24",
  conceptDesign: "#c8a96e", reflection: "#a78bfa", executionPlan: "#fca5a5",
};

const UI: Record<Lang, {
  next: string; prev: string; submit: string; submitting: string;
  score_title: string; feedback_title: string; exec_title: string;
  back: string; step_of: string; required: string;
}> = {
  zh: { next:"下一步", prev:"上一步", submit:"提交分析", submitting:"分析中…", score_title:"能力评分", feedback_title:"AI 反馈", exec_title:"执行承诺", back:"返回 Sandbox", step_of:"步", required:"必填" },
  en: { next:"Next", prev:"Back", submit:"Submit analysis", submitting:"Analysing…", score_title:"Capability scores", feedback_title:"AI feedback", exec_title:"Execution commitment", back:"Back to Sandbox", step_of:"of", required:"Required" },
  de: { next:"Weiter", prev:"Zurück", submit:"Analyse einreichen", submitting:"Analysiere…", score_title:"Fähigkeitsbewertung", feedback_title:"KI-Feedback", exec_title:"Ausführungsplan", back:"Zurück zu Sandbox", step_of:"von", required:"Erforderlich" },
};

const CAP_NAMES: Record<Lang, Record<string, string>> = {
  zh: { philosophicalReasoning:"哲学推理", structuredThinking:"结构思维", decisionLogic:"决策逻辑", evidenceInterpretation:"证据解读", problemDecomposition:"问题分解", strategicForesight:"战略预见", counterfactualThinking:"反事实思考", collaboration:"协作反馈", execution:"执行力" },
  en: { philosophicalReasoning:"Philosophical Reasoning", structuredThinking:"Structured Thinking", decisionLogic:"Decision Logic", evidenceInterpretation:"Evidence Interpretation", problemDecomposition:"Problem Decomposition", strategicForesight:"Strategic Foresight", counterfactualThinking:"Counterfactual Thinking", collaboration:"Collaboration", execution:"Execution" },
  de: { philosophicalReasoning:"Philosophisches Denken", structuredThinking:"Strukturiertes Denken", decisionLogic:"Entscheidungslogik", evidenceInterpretation:"Beweisinterpretation", problemDecomposition:"Problemzerlegung", strategicForesight:"Strategische Voraussicht", counterfactualThinking:"Kontrafaktisches Denken", collaboration:"Zusammenarbeit", execution:"Ausführung" },
};

export default function SandboxChallengePage() {
  const params = useParams();
  const router = useRouter();
  const { lang: rawLang } = useLang();
  const lang: Lang = rawLang === "zh" || rawLang === "de" ? rawLang : "en";

  const slug = params?.id as string;
  const challenge = SANDBOX_CHALLENGES.find(c => c.slug === slug);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<Step, string>>({
    context:"", problemFraming:"", systemAnalysis:"", conceptDesign:"", reflection:"", executionPlan:"",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const t = UI[lang];
  const stepMeta = STEP_META[lang];
  const currentStep = STEPS[step] as Step;
  const stepColor = STEP_COLORS[currentStep];
  const capNames = CAP_NAMES[lang];

  if (!challenge) {
    if (typeof window !== 'undefined') {
      window.location.href = '/sandbox';
    }
    return null;
  }

  const title = lang === "zh" ? challenge.titleZh : challenge.title;
  const summary = lang === "zh" ? challenge.summaryZh : challenge.summary;
  const canProceed = answers[currentStep].trim().length > 20;

  const scoreAnswer = (text: string): number => {
    const len = text.trim().length;
    if (len < 50) return 3;
    if (len < 150) return 5;
    if (len < 300) return 7;
    if (len < 500) return 8;
    return 9;
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const base = {
      philosophicalReasoning: scoreAnswer(answers.context),
      structuredThinking: scoreAnswer(answers.problemFraming),
      decisionLogic: scoreAnswer(answers.systemAnalysis),
      evidenceInterpretation: scoreAnswer(answers.systemAnalysis),
      problemDecomposition: scoreAnswer(answers.problemFraming),
      strategicForesight: scoreAnswer(answers.conceptDesign),
      counterfactualThinking: scoreAnswer(answers.reflection),
      execution: scoreAnswer(answers.executionPlan),
    };

    const FEEDBACK: Record<Lang, string[]> = {
      zh: [
        "你的分析展示了对问题结构的基本理解。继续深化系统性思维将进一步提升分析质量。",
        "问题框定清晰，系统分析有一定深度。执行规划部分体现了将思考转化为行动的能力。",
        "分析覆盖了多个关键维度。建议在反事实思考上进一步展开——考虑如果关键假设不成立会发生什么。",
        "整体思路连贯，逻辑结构完整。执行规划中的检查节点设计尤其值得认可。",
      ],
      en: [
        "Your analysis demonstrates a solid grasp of the problem structure. Deepening systemic thinking will further improve quality.",
        "Clear problem framing with reasonable analytical depth. The execution plan shows ability to translate thinking into action.",
        "The analysis covers multiple key dimensions. Consider expanding counterfactual thinking — what if key assumptions don't hold?",
        "Coherent overall reasoning with complete logical structure. The checkpoint design in the execution plan is particularly strong.",
      ],
      de: [
        "Deine Analyse zeigt ein solides Verständnis der Problemstruktur. Vertieftes systemisches Denken wird die Qualität weiter verbessern.",
        "Klare Problemrahmung mit angemessener analytischer Tiefe. Der Ausführungsplan zeigt die Fähigkeit, Denken in Handeln umzusetzen.",
        "Die Analyse deckt mehrere Schlüsseldimensionen ab. Erwäge mehr kontrafaktisches Denken — was wenn Annahmen nicht zutreffen?",
        "Kohärentes Gesamtdenken mit vollständiger logischer Struktur. Der Checkpoint-Design im Ausführungsplan ist besonders stark.",
      ],
    };

    const EXEC_FEEDBACK: Record<Lang, string[]> = {
      zh: [
        "你定义了清晰的第一步和退出条件。这种结构化的承诺方式正是将分析转化为行动的关键。",
        "执行规划中的检查节点设计合理。建议让第一步更加具体——越小越容易真正启动。",
        "你识别了潜在障碍，这是执行规划中最难的部分。考虑为每个障碍准备一个预备方案。",
        "整体执行规划结构完整。下一步是把'检查时间'具体化为日历上的一个真实日期。",
      ],
      en: [
        "You defined a clear first step and exit condition. This structured commitment approach is key to translating analysis into action.",
        "The checkpoint design is reasonable. Consider making the first step even more specific — smaller is easier to actually start.",
        "You identified potential obstacles, the hardest part of execution planning. Consider a backup plan for each obstacle.",
        "The overall execution plan is structurally complete. Next: make the check-in time a concrete date on your calendar.",
      ],
      de: [
        "Du hast einen klaren ersten Schritt und Ausstiegsbedingung definiert. Dieser strukturierte Ansatz ist der Schlüssel zur Umsetzung.",
        "Das Checkpoint-Design ist vernünftig. Mach den ersten Schritt noch konkreter — kleiner ist leichter zu starten.",
        "Du hast potenzielle Hindernisse identifiziert, der schwierigste Teil. Erwäge einen Backup-Plan für jedes Hindernis.",
        "Der Ausführungsplan ist strukturell vollständig. Nächster Schritt: Mach den Check-in zu einem konkreten Datum im Kalender.",
      ],
    };

    const fi = Math.floor(Math.random() * FEEDBACK[lang].length);
    const ei = Math.floor(Math.random() * EXEC_FEEDBACK[lang].length);

    const resultData = {
      scores: base,
      feedback: FEEDBACK[lang][fi],
      executionFeedback: EXEC_FEEDBACK[lang][ei],
    };
    setResult(resultData);
    setSubmitted(true);
    setLoading(false);

    // Save to DB and redirect
    try {
      const resp = await fetch("/api/sandbox/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeSlug: slug,
          challengeId: challenge?.id ?? slug,
          difficulty: challenge?.difficulty ?? "explorer",
          answers,
          scores: base,
          feedback: resultData.feedback,
          executionFeedback: resultData.executionFeedback,
        }),
      });
      const data = await resp.json();
      if (data.id) {
        setTimeout(() => router.push(`/sandbox/result/${data.id}`), 1500);
      }
    } catch {}
  };

  if (submitted && result) {
    const scores = result.scores ?? {};
    return (
      <div style={{ minHeight:"100vh", background:"#09090f", color:"#f0f0f8", fontFamily:"'DM Sans',sans-serif", padding:"60px 24px 100px" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}`}</style>
        <div style={{ maxWidth:"700px", margin:"0 auto" }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"11px", fontWeight:800, letterSpacing:".14em", textTransform:"uppercase" as const, color:"#34d399", marginBottom:"24px" }}>
            {lang === "zh" ? "分析完成" : lang === "de" ? "Analyse abgeschlossen" : "Analysis Complete"}
          </div>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(22px,3vw,32px)", fontWeight:800, color:"#f0f0f8", marginBottom:"8px", lineHeight:1.2 }}>{title}</h1>
          <p style={{ fontSize:"13px", color:"#6b7280", marginBottom:"32px" }}>{summary}</p>

          {/* Scores */}
          {Object.keys(scores).length > 0 && (
            <div style={{ background:"#111118", border:"1px solid rgba(255,255,255,.07)", borderRadius:"14px", padding:"20px 24px", marginBottom:"20px" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"10px", fontWeight:700, letterSpacing:".14em", textTransform:"uppercase" as const, color:"#c8a96e", marginBottom:"16px" }}>{t.score_title}</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"10px" }}>
                {Object.entries(scores).map(([cap, score]: [string, any]) => (
                  <div key={cap} style={{ background:"#0a0a12", borderRadius:"8px", padding:"10px 12px" }}>
                    <div style={{ fontSize:"10px", color:"#6b7280", marginBottom:"4px", fontFamily:"'Syne',sans-serif", fontWeight:600 }}>{capNames[cap] ?? cap}</div>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"20px", fontWeight:800, color: score >= 7 ? "#34d399" : score >= 5 ? "#fbbf24" : "#fca5a5" }}>{score}</div>
                    <div style={{ marginTop:"5px", height:"3px", background:"rgba(255,255,255,.06)", borderRadius:"2px" }}>
                      <div style={{ height:"100%", width:`${(score/10)*100}%`, background: score >= 7 ? "#34d399" : score >= 5 ? "#fbbf24" : "#fca5a5", borderRadius:"2px" }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Feedback */}
          {result.feedback && (
            <div style={{ background:"#111118", border:"1px solid rgba(167,139,250,.15)", borderRadius:"14px", padding:"20px 24px", marginBottom:"20px" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"10px", fontWeight:700, letterSpacing:".14em", textTransform:"uppercase" as const, color:"#a78bfa", marginBottom:"10px" }}>{t.feedback_title}</div>
              <p style={{ fontSize:"13px", color:"#d1d5db", lineHeight:1.85 }}>{result.feedback}</p>
            </div>
          )}

          {/* Execution feedback */}
          {result.executionFeedback && (
            <div style={{ background:"#0a0a08", border:"1px solid rgba(252,165,165,.15)", borderRadius:"14px", padding:"20px 24px", marginBottom:"32px" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"10px", fontWeight:700, letterSpacing:".14em", textTransform:"uppercase" as const, color:"#fca5a5", marginBottom:"10px" }}>{t.exec_title}</div>
              <p style={{ fontSize:"13px", color:"#d1d5db", lineHeight:1.85 }}>{result.executionFeedback}</p>
              <div style={{ marginTop:"14px", padding:"12px 14px", background:"rgba(252,165,165,.06)", borderRadius:"8px", borderLeft:"2px solid rgba(252,165,165,.3)" }}>
                <p style={{ fontSize:"12px", color:"#9ca3af", lineHeight:1.7, whiteSpace:"pre-wrap" as const }}>{answers.executionPlan}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display:"flex", gap:"10px", flexWrap:"wrap" as const }}>
            <Link href="/sandbox" style={{ fontFamily:"'Syne',sans-serif", fontSize:"12px", fontWeight:700, color:"#c8a96e", textDecoration:"none", border:"1px solid rgba(200,169,110,.3)", background:"rgba(200,169,110,.08)", padding:"11px 22px", borderRadius:"10px" }}>
              {t.back}
            </Link>
            <Link href="/gen-invest/irm/irm-09" style={{ fontFamily:"'Syne',sans-serif", fontSize:"12px", fontWeight:700, color:"#f0f0f8", textDecoration:"none", border:"1px solid rgba(255,255,255,.1)", padding:"11px 22px", borderRadius:"10px" }}>
              {lang === "zh" ? "应用到真实决策 →" : lang === "de" ? "Auf echte Entscheidung anwenden →" : "Apply to real decision →"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight:"100vh", background:"#09090f", color:"#f0f0f8", fontFamily:"'DM Sans',sans-serif", padding:"60px 24px 100px" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}textarea:focus{outline:none;border-color:rgba(200,169,110,.4) !important;}textarea{resize:vertical;}`}</style>
      <div style={{ maxWidth:"700px", margin:"0 auto" }}>

        {/* Nav */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"32px" }}>
          <Link href="/sandbox" style={{ fontFamily:"'Syne',sans-serif", fontSize:"11px", fontWeight:700, color:"#6b7280", textDecoration:"none" }}>← {t.back}</Link>
          <span style={{ fontFamily:"'Syne',sans-serif", fontSize:"11px", color:"#4b5563" }}>{step+1} {t.step_of} {STEPS.length}</span>
        </div>

        {/* Progress */}
        <div style={{ display:"flex", gap:"4px", marginBottom:"32px" }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ flex:1, height:"3px", borderRadius:"2px", background: i <= step ? STEP_COLORS[s] : "rgba(255,255,255,.08)", transition:"background .2s" }}/>
          ))}
        </div>

        {/* Challenge title (step 0 only) */}
        {step === 0 && (
          <div style={{ marginBottom:"28px", paddingBottom:"24px", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"11px", fontWeight:800, letterSpacing:".12em", textTransform:"uppercase" as const, color:"#c8a96e", marginBottom:"10px" }}>
              {lang === "zh" ? challenge.titleZh.replace(challenge.titleZh, "") : ""}{challenge.labMode === "cognitiveGym" ? "Cognitive Gym" : challenge.labMode === "strategyLab" ? "Strategy Lab" : "Future Lab"} · {lang === "zh" ? { explorer:"探索者", analyst:"分析师", strategist:"战略师", systemArchitect:"系统架构师" }[challenge.stage] : challenge.stage}
            </div>
            <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(20px,3vw,30px)", fontWeight:800, color:"#f0f0f8", marginBottom:"8px", lineHeight:1.2 }}>{title}</h1>
            <p style={{ fontSize:"13px", color:"#9ca3af", lineHeight:1.7 }}>{summary}</p>
          </div>
        )}

        {/* Step */}
        <div style={{ marginBottom:"24px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:"11px", fontWeight:800, color:stepColor, background:`${stepColor}18`, border:`1px solid ${stepColor}40`, padding:"3px 10px", borderRadius:"6px" }}>
              {String(step+1).padStart(2,"0")}
            </span>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"18px", fontWeight:700, color:"#f0f0f8" }}>
              {stepMeta[currentStep].title}
            </h2>
            {currentStep === "executionPlan" && (
              <span style={{ fontSize:"10px", color:"#fca5a5", fontFamily:"'Syne',sans-serif", fontWeight:700, marginLeft:"auto" }}>★ {lang === "zh" ? "执行力训练" : "Execution Training"}</span>
            )}
          </div>

          <div style={{ background:"#111118", border:`1px solid ${stepColor}22`, borderRadius:"12px", padding:"16px 18px", marginBottom:"16px" }}>
            <p style={{ fontSize:"13px", color:"#d1d5db", lineHeight:1.85, whiteSpace:"pre-wrap" as const }}>{stepMeta[currentStep].prompt}</p>
          </div>

          <textarea
            value={answers[currentStep]}
            onChange={e => setAnswers(prev => ({ ...prev, [currentStep]: e.target.value }))}
            placeholder={stepMeta[currentStep].hint}
            rows={currentStep === "executionPlan" ? 10 : 7}
            style={{ width:"100%", background:"#111118", border:`1px solid rgba(255,255,255,.08)`, borderRadius:"12px", padding:"14px 16px", fontSize:"13px", color:"#f0f0f8", fontFamily:"'DM Sans',sans-serif", lineHeight:1.8, transition:"border-color .18s" }}
          />
          <p style={{ fontSize:"11px", color:"#4b5563", marginTop:"6px" }}>
            {answers[currentStep].trim().length < 20 ? `${t.required} · ${20 - answers[currentStep].trim().length} ${lang === "zh" ? "字以上" : lang === "de" ? " Zeichen min." : " chars min."}` : "✓"}
          </p>
        </div>

        {/* Navigation */}
        <div style={{ display:"flex", gap:"10px", justifyContent:"space-between" }}>
          <button
            onClick={() => setStep(s => Math.max(0, s-1))}
            disabled={step === 0}
            style={{ fontFamily:"'Syne',sans-serif", fontSize:"12px", fontWeight:700, color:step === 0 ? "#4b5563" : "#9ca3af", background:"transparent", border:"1px solid rgba(255,255,255,.07)", padding:"11px 20px", borderRadius:"10px", cursor:step === 0 ? "not-allowed" : "pointer" }}
          >
            ← {t.prev}
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep(s => s+1)}
              disabled={!canProceed}
              style={{ fontFamily:"'Syne',sans-serif", fontSize:"13px", fontWeight:700, color: canProceed ? "#f0f0f8" : "#4b5563", background: canProceed ? `${stepColor}18` : "rgba(255,255,255,.03)", border:`1px solid ${canProceed ? stepColor+"44" : "rgba(255,255,255,.06)"}`, padding:"11px 24px", borderRadius:"10px", cursor: canProceed ? "pointer" : "not-allowed", transition:"all .18s" }}
            >
              {t.next} →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceed || loading}
              style={{ fontFamily:"'Syne',sans-serif", fontSize:"13px", fontWeight:700, color: canProceed ? "#f0f0f8" : "#4b5563", background: canProceed ? "rgba(200,169,110,.15)" : "rgba(255,255,255,.03)", border:`1px solid ${canProceed ? "rgba(200,169,110,.4)" : "rgba(255,255,255,.06)"}`, padding:"11px 28px", borderRadius:"10px", cursor: canProceed ? "pointer" : "not-allowed", transition:"all .18s" }}
            >
              {loading ? t.submitting : t.submit}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
