"use client";

import { IRMSaveButton } from "@/components/irm/IRMSaveButton";

import { useState } from "react";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const IRM5 = "#B8860B";
const IRM5L = "#FDF6E3";

// ── Risk profile data ─────────────────────────────────────────────────────────
const profiles: Record<string, Record<Lang, { name: string; desc: string; protocol: string }>> = {
  structured: {
    en: { name: "Structured Risk", desc: "The decision has genuine optionality. Risk is present but manageable within normal decision processes. Coupling is loose, inertia is low, reversibility is real.", protocol: "Standard C³R protocol. Proceed with designed monitoring and explicit reversal triggers." },
    de: { name: "Strukturiertes Risiko", desc: "Die Entscheidung hat echte Optionalität. Das Risiko ist vorhanden aber mit normalen Prozessen handhabbar.", protocol: "Standard C³R-Protokoll. Mit Überwachung und expliziten Umkehrauslösern fortfahren." },
    zh: { name: "结构性风险", desc: "这个决策有真正的选择权。风险存在但在正常决策流程内可管理。耦合性低，惯性低，可逆性真实。", protocol: "标准C³R协议。带着设计好的监测和明确的撤销触发条件继续。" },
  },
  coupling: {
    en: { name: "Coupling Risk", desc: "Failure propagation is the primary risk. The decision may be individually sound but systemically dangerous. A local error becomes a systemic event.", protocol: "Circuit breaker design required before commitment. Map propagation paths explicitly. Pre-design intervention triggers with named owners and pre-allocated resources." },
    de: { name: "Kopplungsrisiko", desc: "Fehlerausbreitung ist das primäre Risiko. Die Entscheidung kann individuell vernünftig aber systemisch gefährlich sein.", protocol: "Schutzschalterdesign vor Verpflichtung erforderlich. Ausbreitungspfade explizit kartieren." },
    zh: { name: "耦合性风险", desc: "失效传播是主要风险。这个决策可能个体上合理但系统性危险。局部错误变成系统性事件。", protocol: "在承诺前需要断路器设计。明确绘制传播路径。预先设计具有指定负责人和预先分配资源的干预触发条件。" },
  },
  window: {
    en: { name: "Window Risk", desc: "The adjustment window is narrowing or closing. The primary risk is not making a bad decision — it is being unable to correct it. Every day of delay increases the exit cost.", protocol: "Immediate window assessment. Calculate exit cost now vs. in 6 and 12 months. If the window is still open: structure and use it before it closes. Design the exit before it becomes a crisis." },
    de: { name: "Fensterrisiko", desc: "Das Anpassungsfenster schließt sich. Das primäre Risiko ist nicht eine schlechte Entscheidung zu treffen — es ist sie nicht korrigieren zu können.", protocol: "Sofortige Fensterbewertung. Exit-Kosten jetzt vs. in 6 und 12 Monaten berechnen. Wenn das Fenster noch offen ist: jetzt nutzen." },
    zh: { name: "窗口风险", desc: "调整窗口正在收窄或关闭。主要风险不是做了一个坏决定——而是无法纠正它。每天的延迟都在增加退出成本。", protocol: "立即进行窗口评估。现在与6个月和12个月后的退出成本计算。如果窗口仍然开放：在它关闭之前构建并使用它。在变成危机之前设计退出。" },
  },
  bias: {
    en: { name: "Bias Risk", desc: "The evaluation process itself is contaminated. The scores in other dimensions may be unreliable because the inputs are biased. The most dangerous state: high confidence in a framework that has already been compromised.", protocol: "Process interruption required before any commitment. Structured adversarial review: assign someone to argue the strongest case against this decision. Revisit Groups 01–03 after the bias intervention." },
    de: { name: "Verzerrungsrisiko", desc: "Der Bewertungsprozess selbst ist kontaminiert. Die Scores in anderen Dimensionen können unzuverlässig sein.", protocol: "Prozessunterbrechung vor jeder Verpflichtung erforderlich. Strukturierte kontradiktorische Überprüfung: jemanden zuweisen der den stärksten Fall gegen diese Entscheidung argumentiert." },
    zh: { name: "偏误风险", desc: "评估过程本身已被污染。其他维度的分数可能不可靠，因为输入是偏误的。最危险的状态：对已经被破坏的框架有高度信心。", protocol: "在任何承诺前需要流程中断。结构化对抗性审查：指派某人论证反对这个决策的最强案例。在偏误干预后重新审视第01-03组。" },
  },
  critical: {
    en: { name: "Critical Risk", desc: "Multiple risk dimensions are simultaneously elevated. Tight coupling, closing adjustment window, structural irreversibility, and active bias contamination are compounding. This is the Normal Accidents profile: high complexity, tight coupling, with cognitive filters preventing recognition.", protocol: "Full stop before commitment. This decision requires: (1) structured adversarial review, (2) explicit exit mechanism design, (3) coupling circuit breaker analysis, (4) independent assessment of whether the adjustment window is already closed." },
    de: { name: "Kritisches Risiko", desc: "Mehrere Risikodimensionen gleichzeitig erhöht. Dies ist das Normalunfall-Profil.", protocol: "Vollständiger Stop vor Verpflichtung. Diese Entscheidung erfordert: (1) kontradiktorische Überprüfung, (2) Ausstiegsmechanismus-Design, (3) Kopplungsschutzschalter-Analyse, (4) unabhängige Bewertung." },
    zh: { name: "临界风险", desc: "多个风险维度同时升高。紧密耦合、关闭中的调整窗口、结构性不可逆性和活跃的偏误污染在复合叠加。这是正常事故档案。", protocol: "在承诺前完全停止。这个决策需要：(1)结构化对抗性审查，(2)明确的退出机制设计，(3)耦合断路器分析，(4)对调整窗口是否已经关闭的独立评估。" },
  },
};

// ── Bias descriptions ─────────────────────────────────────────────────────────
const biasDesc: Record<string, Record<Lang, { name: string; signal: string; intervention: string }>> = {
  sunk: {
    en: { name:"Sunk Cost", signal:"Continuation is partly justified by past investment rather than future value.", intervention:"Reframe: if you had not made the prior investment, would you make this decision today based only on its future value?" },
    de: { name:"Sunk Cost", signal:"Fortsetzung teilweise durch vergangene Investitionen gerechtfertigt.", intervention:"Umrahmung: Würden Sie diese Entscheidung ohne Vorinvestition treffen?" },
    zh: { name:"沉没成本", signal:"继续部分由过去的投资而不是未来价值证明是合理的。", intervention:"重新框架：如果你没有做过先前的投资，你今天仅基于其未来价值会做这个决定吗？" },
  },
  overconfidence: {
    en: { name:"Overconfidence", signal:"Downside scenarios have not received serious analytical attention. Intervention capacity is assumed rather than verified.", intervention:"Pre-mortem: assume the decision has failed badly in 18 months. Work backwards — what happened? Which coupling path did the failure take?" },
    de: { name:"Übervertrauen", signal:"Downside-Szenarien haben keine ernste Analyseaufmerksamkeit erhalten.", intervention:"Pre-mortem: Annehmen die Entscheidung ist in 18 Monaten gescheitert. Rückwärts arbeiten." },
    zh: { name:"过度自信", signal:"下行情景没有得到认真的分析关注。干预能力是假设的而非经过验证的。", intervention:"事前复盘：假设决策在18个月内严重失败。向后推断——发生了什么？失败走了哪条耦合路径？" },
  },
  normalcy: {
    en: { name:"Normalcy Bias", signal:"Warning signals in the environment are being interpreted as normal variation rather than structural indicators.", intervention:"Name the signals explicitly. For each signal, ask: what would it look like if this was the beginning of a structural shift rather than normal variation?" },
    de: { name:"Normalitätsverzerrung", signal:"Warnsignale werden als normale Variation interpretiert.", intervention:"Signale explizit benennen. Für jedes Signal fragen: Wie würde es aussehen wenn dies der Beginn einer Strukturverschiebung wäre?" },
    zh: { name:"正常化偏误", signal:"环境中的预警信号被解读为正常波动而不是结构性指标。", intervention:"明确命名这些信号。对每个信号问：如果这是结构性转变的开始而不是正常波动，它会是什么样子？" },
  },
  escalation: {
    en: { name:"Escalation of Commitment", signal:"Success criteria have moved, or the primary justification for continuing is the prior investment rather than forward value.", intervention:"Set a hard exit trigger now — a specific, observable condition that would cause you to exit regardless of sunk cost. Write it down before it is needed." },
    de: { name:"Eskalation der Verpflichtung", signal:"Erfolgskriterien haben sich verschoben oder Hauptrechtfertigung ist Vorinvestition.", intervention:"Jetzt einen harten Ausstiegsauslöser setzen — eine spezifische beobachtbare Bedingung." },
    zh: { name:"承诺升级", signal:"成功标准已经移动，或继续的主要理由是先前投资而不是未来价值。", intervention:"现在设定一个硬性退出触发条件——一个具体的、可观察的条件，无论沉没成本如何都会导致你退出。在需要之前把它写下来。" },
  },
  groupthink: {
    en: { name:"Groupthink", signal:"No genuine skeptic has had meaningful airtime. The group has developed false consensus through social pressure rather than analytical convergence.", intervention:"Assign a devil's advocate with explicit mandate to produce the strongest case against this decision. Their job is not to be convinced — it is to find what the group cannot see." },
    de: { name:"Gruppendenken", signal:"Kein echter Skeptiker hatte bedeutungsvolle Sendezeit.", intervention:"Einen Advocatus Diaboli mit explizitem Mandat zuweisen." },
    zh: { name:"集体思维", signal:"没有真正的怀疑者得到有意义的发言时间。该群体通过社会压力而不是分析收敛发展出虚假共识。", intervention:"指定一个恶魔代言人，明确授权提出反对这个决策的最强案例。他们的工作不是被说服——而是找到群体看不见的东西。" },
  },
  planning: {
    en: { name:"Planning Fallacy", signal:"Exit timeline and cost estimates are based on optimistic projections rather than comparable historical cases.", intervention:"Reference class forecasting: find the most comparable past decision exit. What did it actually take? Use that as the baseline, not the hoped-for timeline." },
    de: { name:"Planungsfehlschluss", signal:"Exit-Schätzungen basieren auf optimistischen Projektionen.", intervention:"Referenzklassen-Prognose: vergleichbaren vergangenen Entscheidungsausstieg finden." },
    zh: { name:"计划谬误", signal:"退出时间线和成本估计基于乐观预测而不是可比历史案例。", intervention:"参考类预测：找到最可比的过去决策退出案例。它实际上花了多少？用它作为基准，而不是希望的时间线。" },
  },
  status: {
    en: { name:"Status Quo Bias", signal:"The cost of inaction has not been seriously analyzed. The current state feels safe primarily because it is current, not because it has been evaluated.", intervention:"Inversion: analyze the decision as if the current state is the proposed action and the change is the status quo. What are the costs of 'doing nothing' as if it were a new proposal?" },
    de: { name:"Status-quo-Verzerrung", signal:"Kosten der Untätigkeit nicht ernsthaft analysiert.", intervention:"Inversion: Entscheidung analysieren als ob Untätigkeit die vorgeschlagene Aktion wäre." },
    zh: { name:"现状偏见", signal:"不行动的成本没有被认真分析。当前状态感觉安全主要是因为它是当前的，而不是因为它已被评估过。", intervention:"反转：分析决策，好像当前状态是提议的行动而改变是现状。'什么都不做'的成本如果是一个新提案会是什么？" },
  },
};

// ── IRM 01-04 cross-reference ─────────────────────────────────────────────────
const crossRef: Record<Lang, { title: string; intro: string; items: { signal: string; amplifies: string; why: string }[] }> = {
  en: {
    title: "Your IRM profile × this decision",
    intro: "Cross-referencing your IRM 01–04 profile with this decision's risk architecture identifies which biases are specifically amplified by who you are in this context.",
    items: [
      { signal: "IRM-01 Loss-averse drive", amplifies: "Sunk cost + Escalation", why: "Loss aversion makes acknowledging a sunk loss psychologically more costly — the drive to avoid loss becomes a drive to avoid acknowledging that the prior investment was a loss." },
      { signal: "IRM-01 Identity drive", amplifies: "Escalation + Groupthink", why: "When professional identity is coupled to a decision's validity, questioning the decision means questioning the person — producing both individual escalation and social pressure to suppress dissent." },
      { signal: "IRM-02 Low framework elasticity", amplifies: "Normalcy bias + Overconfidence", why: "A rigid framework systematically interprets disconfirming signals as noise — normalcy bias is the experiential form of framework rigidity operating on the adjustment window." },
      { signal: "IRM-03 High confirmation bias", amplifies: "Normalcy bias + Status quo", why: "The filter that selects confirming information also systematically excludes adjustment window signals — the two biases are functionally coupled through the same information processing architecture." },
      { signal: "IRM-03 Social pressure breakdown", amplifies: "Groupthink + Status quo", why: "Social pressure sensitivity makes it structurally difficult to maintain a dissenting position — the path of least social resistance is continuation, regardless of the analytical case for exit." },
      { signal: "IRM-04 Reactive trigger", amplifies: "Planning fallacy + Escalation", why: "Reactive decision-making means adjustment happens in response to crisis — by which point the planning fallacy about exit cost has been validated, and escalation has already consumed most of the available adjustment capacity." },
    ]
  },
  de: {
    title: "Ihr IRM-Profil × diese Entscheidung",
    intro: "Kreuzreferenzierung Ihres IRM 01-04-Profils mit der Risikoarchitektur dieser Entscheidung.",
    items: [
      { signal: "IRM-01 Verlustscheuer Antrieb", amplifies: "Sunk Cost + Eskalation", why: "Verlustaversion macht das Anerkennen eines versunkenen Verlusts psychologisch kostspieliger." },
      { signal: "IRM-01 Identitätsantrieb", amplifies: "Eskalation + Gruppendenken", why: "Wenn professionelle Identität an eine Entscheidung gekoppelt ist, bedeutet sie zu hinterfragen die Person zu hinterfragen." },
      { signal: "IRM-02 Niedrige Rahmenelastizität", amplifies: "Normalitätsverzerrung + Übervertrauen", why: "Ein starrer Rahmen interpretiert widerlegende Signale systematisch als Rauschen." },
      { signal: "IRM-03 Hoher Bestätigungsbias", amplifies: "Normalitätsverzerrung + Status quo", why: "Der Filter der bestätigende Informationen auswählt schließt auch Anpassungsfenstersignale aus." },
      { signal: "IRM-03 Sozialer Druckzusammenbruch", amplifies: "Gruppendenken + Status quo", why: "Soziale Druckempfindlichkeit macht es strukturell schwierig eine abweichende Position beizubehalten." },
      { signal: "IRM-04 Reaktiver Auslöser", amplifies: "Planungsfehlschluss + Eskalation", why: "Reaktive Entscheidungsfindung bedeutet Anpassung als Reaktion auf Krise." },
    ]
  },
  zh: {
    title: "你的IRM档案 × 这个决策",
    intro: "将你的IRM 01-04档案与这个决策的风险架构交叉参考，识别哪些偏误被你在这个情境中是谁而特别放大。",
    items: [
      { signal: "IRM-01 损失厌恶驱动力", amplifies: "沉没成本 + 承诺升级", why: "损失厌恶使承认沉没损失在心理上代价更高——避免损失的驱动力变成避免承认先前投资是损失的驱动力。" },
      { signal: "IRM-01 身份驱动力", amplifies: "承诺升级 + 集体思维", why: "当职业身份与决策的有效性耦合时，质疑决策意味着质疑这个人——同时产生个人升级和压制异见的社会压力。" },
      { signal: "IRM-02 框架弹性低", amplifies: "正常化偏误 + 过度自信", why: "僵化的框架系统性地将否定性信号解读为噪音——正常化偏误是框架僵化在调整窗口上运作的体验形式。" },
      { signal: "IRM-03 确认偏误激活高", amplifies: "正常化偏误 + 现状偏见", why: "选择确认信息的过滤器也系统性地排除调整窗口信号——两种偏误通过相同的信息处理架构功能性耦合。" },
      { signal: "IRM-03 社会压力崩溃", amplifies: "集体思维 + 现状偏见", why: "社会压力敏感性使维持异见立场在结构上变得困难——社会阻力最小的路径是继续，不管退出的分析案例如何。" },
      { signal: "IRM-04 被动反应型触发", amplifies: "计划谬误 + 承诺升级", why: "被动反应型决策意味着调整作为对危机的响应发生——届时关于退出成本的计划谬误已经被验证，升级已经消耗了大部分可用的调整能力。" },
    ]
  },
};

// ── Window phase ──────────────────────────────────────────────────────────────
function windowPhase(inertia: number, lang: Lang): { phase: string; color: string; desc: string } {
  const phases = {
    en: [
      { phase:"Open",       color:"#4A8A5A", desc:"Adjustment is feasible at moderate cost. This is the optimal moment — it will not feel this way again." },
      { phase:"Narrowing",  color:IRM5,      desc:"Adjustment cost is rising. The window is still open, but not for much longer. Use it deliberately." },
      { phase:"Closing",    color:"#8A5A3A", desc:"Adjustment cost has become severe. Exit requires crisis-level commitment. Act on what window remains." },
      { phase:"Closed",     color:"#8A3A3A", desc:"The adjustment window has effectively closed. Irreversible harm is now probable without extraordinary intervention." },
    ],
    de: [
      { phase:"Offen",        color:"#4A8A5A", desc:"Anpassung ist zu moderaten Kosten machbar." },
      { phase:"Verengend",    color:IRM5,      desc:"Anpassungskosten steigen. Fenster noch offen — jetzt nutzen." },
      { phase:"Schließend",   color:"#8A5A3A", desc:"Anpassungskosten sind schwerwiegend geworden." },
      { phase:"Geschlossen",  color:"#8A3A3A", desc:"Das Anpassungsfenster ist effektiv geschlossen." },
    ],
    zh: [
      { phase:"开放",   color:"#4A8A5A", desc:"调整在中等成本下是可行的。这是最佳时机——不会再有这种感觉了。" },
      { phase:"收窄中", color:IRM5,      desc:"调整成本在上升。窗口仍然开放，但不会太久。刻意地使用它。" },
      { phase:"关闭中", color:"#8A5A3A", desc:"调整成本已经变得严重。退出需要危机级别的承诺。利用剩余的窗口行动。" },
      { phase:"已关闭", color:"#8A3A3A", desc:"调整窗口已经实际关闭。如果没有非凡的干预，不可逆伤害现在是可能的。" },
    ],
  }[lang];
  if (inertia <= 10) return phases[0];
  if (inertia <= 15) return phases[1];
  if (inertia <= 20) return phases[2];
  return phases[3];
}

// ── Main component ────────────────────────────────────────────────────────────
// ── Track B Save Button ───────────────────────────────────────────────────────
interface TrackBSaveProps {
  lang: Lang; isZh: boolean; serif: string; mono: string;
  params: Record<string,string>;
}

function TrackBSaveButton({ lang, isZh, serif, mono, params }: TrackBSaveProps) {
  const [saved, setSaved] = useState<"idle"|"saving"|"done"|"error">("idle");
  const [decisionTitle, setDecisionTitle] = useState("");
  const IRM5 = "#B8860B";

  const L = {
    en: {
      title: "Save as Track B Record",
      desc: "This IRM-05 scan is the structural record of your decision — created before the outcome. Saving it starts your cognitive capital accumulation loop.",
      btn: "Save Track B Record",
      saving: "Saving...",
      done: "Saved — Track B record created",
      doneDesc: "This decision is now in your Replay module with full structural calibration.",
      error: "Could not save — try again",
      what: "What gets saved",
      items: ["Decision risk architecture: coupling · inertia · reversibility · bias activation", "Adjustment window phase and time pressure assessment", "Your IRM 01–04 profile snapshot at this moment", "Timestamp — immune to retrospective revision"],
    },
    de: {
      title: "Als Track-B-Datensatz speichern",
      desc: "Dieser IRM-05-Scan ist der strukturelle Datensatz Ihrer Entscheidung — erstellt vor dem Ergebnis. Das Speichern startet Ihre kognitive Kapitalakkumulationsschleife.",
      btn: "Track-B-Datensatz speichern",
      saving: "Speichern...",
      done: "Gespeichert — Track-B-Datensatz erstellt",
      doneDesc: "Diese Entscheidung ist jetzt in Ihrem Replay-Modul mit vollständiger struktureller Kalibrierung.",
      error: "Konnte nicht gespeichert werden — erneut versuchen",
      what: "Was gespeichert wird",
      items: ["Entscheidungsrisikoarchitektur: Kopplung · Trägheit · Reversibilität · Verzerrungsaktivierung", "Anpassungsfensterphase und Zeitdruckbewertung", "Ihr IRM 01–04-Profilschnappschuss in diesem Moment", "Zeitstempel — immun gegen nachträgliche Revision"],
    },
    zh: {
      title: "保存为 Track B 记录",
      desc: "这次 IRM-05 扫描是你决策的结构性记录——在结果出现之前创建。保存它将启动你的认知资本积累循环。",
      btn: "保存 Track B 记录",
      saving: "保存中...",
      done: "已保存——Track B 记录已创建",
      doneDesc: "这个决策现在在你的 Replay 模块中，带有完整的结构性校准。",
      error: "无法保存——请重试",
      what: "保存的内容",
      items: ["决策风险架构：耦合性 · 惯性 · 可逆性 · 偏误激活", "调整窗口阶段和时间压力评估", "此刻你的 IRM 01–04 档案快照", "时间戳——不可事后修改"],
    },
  }[lang];

  const handleSave = async () => {
    setSaved("saving");
    console.log("[TrackB] handleSave called, params:", params);
    try {
      const trackB = {
        coupling: Number(params.coupling),
        inertia: Number(params.inertia),
        revers: Number(params.revers),
        bias: Number(params.bias),
        active_biases: params.activeBiases ? params.activeBiases.split(",").filter(Boolean) : [],
        q19: Number(params.q19),
        profile_key: params.profileKey || "",
      };

      // Try Supabase first (authenticated users)
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { error } = await supabase
          .from("replay_entries")
          .insert({
            user_id: user.id,
            decision_title: decisionTitle.trim() || null,
            track_b: trackB,
            status: "track_b_only",
          });
        if (error) throw error;
      } else {
        // Fallback to localStorage
        const entry = {
          id: `local_${Date.now()}`,
          user_id: "local",
          created_at: new Date().toISOString(),
          track_b: trackB,
          status: "track_b_only",
        };
        const existing = JSON.parse(localStorage.getItem("gensiyo_replay_v2") || "[]");
        existing.push(entry);
        localStorage.setItem("gensiyo_replay_v2", JSON.stringify(existing));
      }

      await new Promise(r => setTimeout(r, 600));
      setSaved("done");
    } catch {
      setSaved("error");
    }
  };

  return (
    <div style={{border:`1px solid ${IRM5}44`,background:"linear-gradient(160deg,#130f04,#0a0a0f)",padding:"2rem 2.5rem",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${IRM5},transparent)`}}/>

      {saved === "done" ? (
        <div>
          <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:"1rem"}}>
            <div style={{width:20,height:20,borderRadius:"50%",background:"#4A8A5A",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span style={{color:"#fff",fontSize:".7rem"}}>✓</span>
            </div>
            <p style={{fontFamily:mono,fontSize:".65rem",letterSpacing:".12em",color:"#4A8A5A",textTransform:"uppercase"}}>{L.done}</p>
          </div>
          <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#b0aca4",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}>{L.doneDesc}</p>
        </div>
      ) : (
        <div>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:IRM5,textTransform:"uppercase",marginBottom:".75rem"}}>{L.title}</p>
          <input
            type="text"
            value={decisionTitle}
            onChange={e => setDecisionTitle(e.target.value)}
            placeholder={isZh ? "为这个决策命名（可选）" : lang === "de" ? "Entscheidung benennen (optional)" : "Name this decision (optional)"}
            style={{width:"100%",padding:".6rem .9rem",background:"rgba(255,255,255,.04)",border:"1px solid rgba(184,134,11,.3)",borderRadius:"6px",color:"#e8e6e0",fontFamily:mono,fontSize:".75rem",marginBottom:".75rem",outline:"none",boxSizing:"border-box" as const}}
          />
          <p style={{fontFamily:isZh?serif:mono,fontSize:".82rem",color:"#c8c4bc",lineHeight:1.75,letterSpacing:isZh?".04em":".02em",marginBottom:"1.5rem"}}>{L.desc}</p>

          {/* What gets saved */}
          <div style={{marginBottom:"1.5rem"}}>
            <p style={{fontFamily:mono,fontSize:".55rem",letterSpacing:".15em",color:"#8a8870",textTransform:"uppercase",marginBottom:".6rem"}}>{L.what}</p>
            <div style={{display:"flex",flexDirection:"column",gap:"4px"}}>
              {L.items.map((item,i) => (
                <div key={i} style={{display:"flex",alignItems:"flex-start",gap:".6rem"}}>
                  <span style={{fontFamily:mono,fontSize:".55rem",color:IRM5,flexShrink:0,marginTop:".2rem"}}>→</span>
                  <span style={{fontFamily:isZh?serif:mono,fontSize:".75rem",color:"#a0a098",lineHeight:1.6,letterSpacing:isZh?".03em":".01em"}}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saved==="saving"}
            style={{display:"inline-flex",alignItems:"center",gap:".6rem",padding:".9rem 2rem",background:saved==="error"?"#8A3A3A":IRM5,color:"#0a0806",fontFamily:mono,fontSize:".7rem",letterSpacing:".12em",textTransform:"uppercase",fontWeight:500,border:"none",cursor:saved==="saving"?"not-allowed":"pointer",opacity:saved==="saving"?.6:1,transition:"opacity .2s,transform .15s"}}
          >
            {saved==="saving" ? L.saving : saved==="error" ? L.error : L.btn}
          </button>
        </div>
      )}
    </div>
  );
}


export function IRM05ResultClient() {
  const { lang } = useLang();
  const params = useSearchParams();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const isZh = safeLang==="zh";
  const serif = isZh?"'Noto Serif SC',Georgia,serif":"'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";

  const coupling = Number(params.get("coupling")||12);
  const inertia  = Number(params.get("inertia")||12);
  const revers   = Number(params.get("revers")||10);
  const bias     = Number(params.get("bias")||15);
  const activeBiases = (params.get("activeBiases")||"").split(",").filter(Boolean);
  const q19 = Number(params.get("q19")||2);

  // Determine primary risk profile
  const isCritical = (coupling>=18||inertia>=18)&&(revers>=14)&&(bias>=21);
  const isBias     = bias>=21;
  const isWindow   = inertia>=18||revers>=14;
  const isCoupling = coupling>=18;
  const profileKey = isCritical?"critical":isBias?"bias":isWindow?"window":isCoupling?"coupling":"structured";
  const profile = profiles[profileKey][safeLang];
  const winPhase = windowPhase(inertia, safeLang);
  const cross = crossRef[safeLang];

  const profileColors: Record<string,string> = {
    structured:"#4A8A5A", coupling:IRM5, window:"#8A5A3A", bias:"#6A5A8A", critical:"#8A3A3A"
  };
  const profileColor = profileColors[profileKey];

  const L = {
    en: { label:"IRM-05 — Result", primary:"Decision risk profile", dims:"Dimensional scores", coupling:"Coupling tightness", inertia:"Inertia level", revers:"Reversibility quality", bias:"Bias activation", window:"Adjustment window", windowPhase:"Window phase", activeBiases:"Active biases", protocol:"Intervention protocol", crossTitle:cross.title, crossIntro:cross.intro, q19Title:"Pivot question signal", pivotHigh:"Q19 score indicates the decision evaluation may be significantly backward-looking. Continuation is at least partly driven by prior investment, not current analysis.", pivotLow:"Q19 score indicates the decision evaluation appears forward-looking. Continuation is driven by current analysis rather than prior investment.", sandbox:"Enter Sandbox →", sandboxDesc:"Train on the specific capability gaps this risk profile reveals", cockpit:"View in Cockpit →", retake:"Retake IRM-05" },
    de: { label:"IRM-05 — Ergebnis", primary:"Entscheidungsrisikoprofil", dims:"Dimensionale Scores", coupling:"Kopplungsgrad", inertia:"Trägheitsniveau", revers:"Reversibilitätsqualität", bias:"Verzerrungsaktivierung", window:"Anpassungsfenster", windowPhase:"Fensterphase", activeBiases:"Aktive Verzerrungen", protocol:"Interventionsprotokoll", crossTitle:cross.title, crossIntro:cross.intro, q19Title:"Pivotfrage-Signal", pivotHigh:"Q19-Score weist darauf hin dass die Bewertung rückwärtsgerichtet sein kann.", pivotLow:"Q19-Score deutet darauf hin dass die Bewertung vorwärtsgerichtet erscheint.", sandbox:"Sandbox betreten →", sandboxDesc:"Fähigkeitslücken trainieren die dieses Risikoprofil aufzeigt", cockpit:"Im Cockpit ansehen →", retake:"IRM-05 wiederholen" },
    zh: { label:"IRM-05 — 结果", primary:"决策风险档案", dims:"维度评分", coupling:"耦合紧密度", inertia:"惯性水平", revers:"可逆性质量", bias:"偏误激活", window:"调整窗口", windowPhase:"窗口阶段", activeBiases:"活跃偏误", protocol:"干预协议", crossTitle:cross.title, crossIntro:cross.intro, q19Title:"核心问题信号", pivotHigh:"Q19分数表明决策评估可能在很大程度上是向后看的。继续至少部分由先前投资而非当前分析驱动。", pivotLow:"Q19分数表明决策评估看起来是向前看的。继续由当前分析而非先前投资驱动。", sandbox:"进入 Sandbox →", sandboxDesc:"针对这个风险档案揭示的具体能力差距进行训练", cockpit:"在 Cockpit 中查看 →", retake:"重新完成 IRM-05" },
  }[safeLang];

  const dimPct = (score: number, max: number) => Math.round((score/max)*100);

  return (
    <div style={{background:"#0a0a0f",color:"#e8e6e0",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .r5-f1{animation:fadeUp .7s ease both}.r5-f2{animation:fadeUp .7s .1s ease both}
        .r5-f3{animation:fadeUp .7s .2s ease both}.r5-f4{animation:fadeUp .7s .3s ease both}
        .r5-f5{animation:fadeUp .7s .4s ease both}.r5-f6{animation:fadeUp .7s .5s ease both}
        .r5-bar{height:3px;background:#131318;margin-top:.6rem;overflow:hidden}
        .r5-fill{height:100%;transition:width 1.2s ease .5s}
        .r5-card{display:block;padding:1.5rem 1.75rem;border:1px solid #1a1a22;background:#0d0d14;text-decoration:none;transition:border-color .25s,background .25s;position:relative;overflow:hidden}
        .r5-card::before{content:'';position:absolute;top:0;left:0;width:2px;height:0;background:${IRM5};transition:height .3s}
        .r5-card:hover::before{height:100%}.r5-card:hover{border-color:rgba(184,134,11,.3);background:linear-gradient(135deg,#0f0d04,#0d0d14)}
        .r5-ghost{display:inline-flex;align-items:center;gap:.5rem;padding:.75rem 1.5rem;background:transparent;color:#5a5850;border:1px solid #2a2a38;font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:border-color .2s,color .2s}
        .r5-ghost:hover{border-color:#3a3a48;color:#9a9890}
        .r5-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px}
        .r5-grid2{display:grid;grid-template-columns:1fr 1fr;gap:2px}
        @media(max-width:640px){.r5-grid2{grid-template-columns:1fr}}
      `}</style>
      <div className="r5-noise"/>
      <div style={{maxWidth:900,margin:"0 auto",padding:"6rem 2rem 5rem"}}>

        {/* Label */}
        <div className="r5-f1" style={{marginBottom:"2.5rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".28em",color:IRM5,textTransform:"uppercase"}}>{L.label}</p>
        </div>

        {/* Primary profile */}
        <div className="r5-f2" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.primary}</p>
          <div style={{padding:"2.5rem",border:`1px solid ${profileColor}55`,background:"linear-gradient(160deg,#120f04,#0a0a0f)",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${profileColor},transparent)`}}/>
            <div style={{display:"flex",alignItems:"flex-start",gap:"1.5rem",marginBottom:"1.25rem"}}>
              <div style={{width:12,height:12,borderRadius:"50%",background:profileColor,flexShrink:0,marginTop:".4rem"}}/>
              <h2 style={{fontFamily:serif,fontSize:"clamp(1.6rem,3.5vw,2.5rem)",fontWeight:200,letterSpacing:isZh?".02em":"-.02em",color:"#f0ede6",lineHeight:1.1}}>{profile.name}</h2>
            </div>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".85rem",color:"#c8c4bc",lineHeight:1.85,letterSpacing:isZh?".04em":".02em",maxWidth:600,marginBottom:"1.5rem"}}>{profile.desc}</p>
            <div style={{padding:"1rem 1.25rem",background:"#131318",borderLeft:`2px solid ${profileColor}`}}>
              <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".12em",color:profileColor,textTransform:"uppercase",marginBottom:".5rem"}}>{L.protocol}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>{profile.protocol}</p>
            </div>
          </div>
        </div>

        {/* Dimensional scores */}
        <div className="r5-f3" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.dims}</p>
          <div className="r5-grid2">
            {[
              {label:L.coupling, val:coupling, max:25, pct:dimPct(coupling,25), c:coupling>=18?"#8A3A3A":coupling>=11?IRM5:"#4A8A5A"},
              {label:L.inertia,  val:inertia,  max:25, pct:dimPct(inertia,25),  c:inertia>=18?"#8A3A3A":inertia>=11?IRM5:"#4A8A5A"},
              {label:L.revers,   val:revers,   max:20, pct:dimPct(revers,20),   c:revers>=14?"#8A3A3A":revers>=8?IRM5:"#4A8A5A"},
              {label:L.bias,     val:bias,     max:30, pct:dimPct(bias,30),     c:bias>=21?"#8A3A3A":bias>=13?IRM5:"#4A8A5A"},
            ].map((d,i)=>(
              <div key={i} style={{padding:"1.25rem",border:"1px solid #1a1a22",background:"#0d0d14"}}>
                <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".15em",color:"#3a3a48",textTransform:"uppercase",marginBottom:".5rem"}}>{d.label}</p>
                <p style={{fontFamily:serif,fontSize:"1.6rem",fontWeight:200,color:d.c,letterSpacing:"-.01em"}}>{d.val}</p>
                <div className="r5-bar"><div className="r5-fill" style={{width:`${d.pct}%`,background:d.c}}/></div>
              </div>
            ))}
          </div>
        </div>

        {/* Adjustment window */}
        <div className="r5-f3" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.window}</p>
          <div style={{padding:"1.75rem",border:`1px solid ${winPhase.color}44`,background:"#0d0d14",borderLeft:`3px solid ${winPhase.color}`}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:".75rem"}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:winPhase.color}}/>
              <p style={{fontFamily:mono,fontSize:".62rem",letterSpacing:".12em",color:winPhase.color,textTransform:"uppercase"}}>{L.windowPhase}: {winPhase.phase}</p>
            </div>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".82rem",color:"#b0aca4",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>{winPhase.desc}</p>
          </div>
        </div>

        {/* Active biases */}
        {activeBiases.length>0&&(
          <div className="r5-f4" style={{marginBottom:"3rem"}}>
            <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.activeBiases}</p>
            <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
              {activeBiases.map(b=>{
                const d = biasDesc[b]?.[safeLang];
                if (!d) return null;
                const bc = {sunk:"#8A5A3A",overconfidence:"#6A5A8A",normalcy:"#5A7A6A",escalation:"#8A3A3A",groupthink:"#3A5A8A",planning:"#7A8A3A",status:"#6A6A8A"}[b]||IGOLD;
                return (
                  <div key={b} style={{padding:"1.25rem 1.5rem",background:"#0d0d14",borderLeft:`2px solid ${bc}`,border:`1px solid #1a1a22`,borderLeftWidth:2,borderLeftColor:bc}}>
                    <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".1em",color:bc,textTransform:"uppercase",marginBottom:".5rem"}}>{d.name}</p>
                    <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#a0a098",lineHeight:1.65,letterSpacing:isZh?".03em":".01em",marginBottom:".65rem"}}>{d.signal}</p>
                    <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#c8c4bc",lineHeight:1.65,letterSpacing:isZh?".03em":".01em"}}><span style={{fontFamily:mono,fontSize:".55rem",color:bc,letterSpacing:".1em",textTransform:"uppercase",marginRight:".6rem"}}>→</span>{d.intervention}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Q19 pivot signal */}
        <div className="r5-f4" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:"1rem"}}>{L.q19Title}</p>
          <div style={{padding:"1.5rem",background:"#0d0d14",border:`1px solid ${q19>=4?"#8A3A3A":"#1a1a22"}`,borderLeft:`2px solid ${q19>=4?"#8A3A3A":"#4A8A5A"}`}}>
            <p style={{fontFamily:isZh?serif:mono,fontSize:".82rem",color:q19>=4?"#c8a0a0":"#7a9870",lineHeight:1.7,letterSpacing:isZh?".03em":".01em"}}>{q19>=4?L.pivotHigh:L.pivotLow}</p>
          </div>
        </div>

        {/* IRM 01-04 cross-reference */}
        <div className="r5-f5" style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase",marginBottom:".75rem"}}>{L.crossTitle}</p>
          <p style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:"#9a9890",lineHeight:1.7,letterSpacing:isZh?".03em":".01em",marginBottom:"1.25rem"}}>{L.crossIntro}</p>
          <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
            {cross.items.map((item,i)=>(
              <div key={i} style={{padding:"1.1rem 1.5rem",background:"#0d0d14",border:"1px solid #1a1a22",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",alignItems:"start"}}>
                <div>
                  <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".1em",color:IRM5,marginBottom:".35rem"}}>{item.signal}</p>
                  <p style={{fontFamily:mono,fontSize:".62rem",color:"#8A5A3A",letterSpacing:".08em"}}>→ {item.amplifies}</p>
                </div>
                <p style={{fontFamily:isZh?serif:mono,fontSize:".72rem",color:"#9a9890",lineHeight:1.6,letterSpacing:isZh?".03em":".01em"}}>{item.why}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Track B Save — primary action */}
        <div className="r5-f6" style={{marginBottom:"3rem"}}>
          <TrackBSaveButton lang={safeLang} isZh={isZh} serif={serif} mono={mono} params={{
            coupling:String(coupling), inertia:String(inertia),
            revers:String(revers), bias:String(bias),
            activeBiases:activeBiases.join(","),
            q19:String(q19), profileKey
          }}/>
        </div>

        {/* Next steps */}
        <div className="r5-f6">
          <div style={{display:"flex",flexDirection:"column",gap:"2px",marginBottom:"1.5rem"}}>
            <Link href="/replay" className="r5-card">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:IRM5,textTransform:"uppercase",marginBottom:".5rem"}}>
                {isZh?"进入 Replay →":safeLang==="de"?"Replay öffnen →":"Open Replay →"}
              </p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#9a9890",letterSpacing:isZh?".03em":".01em"}}>
                {isZh?"查看你的 Track B 记录和决策历史":safeLang==="de"?"Ihre Track-B-Einträge und Entscheidungshistorie ansehen":"View your Track B records and decision history"}
              </p>
            </Link>
            <Link href="/sandbox" className="r5-card">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#c8a96e",textTransform:"uppercase",marginBottom:".5rem"}}>{L.sandbox}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#9a9890",letterSpacing:isZh?".03em":".01em"}}>{L.sandboxDesc}</p>
            </Link>
            <Link href="/cockpit" className="r5-card">
              <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".18em",color:"#3a5a8a",textTransform:"uppercase",marginBottom:".5rem"}}>{L.cockpit}</p>
              <p style={{fontFamily:isZh?serif:mono,fontSize:".78rem",color:"#9a9890",letterSpacing:isZh?".03em":".01em"}}>
                {isZh?"在 Cockpit 中查看认知档案":safeLang==="de"?"Kognitives Profil im Cockpit ansehen":"View cognitive profile in Cockpit"}
              </p>
            </Link>
          </div>
          <div style={{marginBottom:"1rem"}}>
            <IRMSaveButton
              module="irm-05"
              data={{ coupling, inertia, revers, bias }}
              vectorJson={{ coupling, inertia, revers, bias, q19, profileKey }}
              lang={safeLang}
              isZh={isZh}
              serif={serif}
              mono={mono}
            />
          </div>
          <Link href="/mirror/irm-05" className="r5-ghost">{L.retake}</Link>
        </div>

        <p style={{marginTop:"4rem",fontFamily:mono,fontSize:".58rem",color:"#1e1e28",letterSpacing:".15em"}}>
          GENSIYO · IRM-05 · Decision Risk Architecture
        </p>
      </div>
    </div>
  );
}

