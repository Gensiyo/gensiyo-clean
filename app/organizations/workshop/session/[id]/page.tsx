"use client";
// app/organizations/workshop/session/[id]/page.tsx
// Facilitator Mode — host records participant inputs, system surfaces divergence

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { createClient } from "@/lib/supabase/client";
import type { Lang } from "@/lib/lang";

// ── Stage definitions ────────────────────────────────────────────────────────
const STAGES = {
  zh: [
    {
      n: "01", key: "framing", label: "问题定义",
      desc: "定义真实问题——而非症状。",
      question: "真实问题是什么？（不是症状）",
      placeholder: "例：我们的核心业务正在失去竞争力，但还没有找到新的增长路径。",
      prompt: "引导提示：避免描述症状（如'收入下降'），描述结构性原因（如'商业模式失去护城河'）。",
      subq: "为什么现在必须解决？",
      subph: "时间压力的来源——外部环境变化，还是内部资源约束？",
      trains: "哲学推理",
    },
    {
      n: "02", key: "mapping", label: "系统映射",
      desc: "识别塑造这个问题的关键变量。",
      question: "列出3-5个关键变量（区分内部/外部）：",
      placeholder: "内部变量（可控）：\n1. \n2. \n\n外部变量（不可控）：\n1. \n2. ",
      prompt: "引导提示：未知成本往往隐藏在外部变量中。哪个变量的不确定性最高？",
      subq: "哪个变量是未知成本的主要来源？",
      subph: "这是你们目前还看不见的风险所在。",
      trains: "问题分解",
    },
    {
      n: "03", key: "constraints", label: "约束分析",
      desc: "什么不能改变？什么是假设但不确定的？",
      question: "区分硬约束和软约束：",
      placeholder: "硬约束（不可变）：\n- \n- \n\n软约束（可挑战的假设）：\n- \n- ",
      prompt: "引导提示：很多'硬约束'实际是软约束——是习惯或叙事造成的。找到一个可以挑战的假设，就是 Option B 的入口。",
      subq: "去掉哪个'硬约束'，决策空间会最大改变？",
      subph: "这个问题帮助识别隐性的路径锁定（lock-in）。",
      trains: "决策逻辑",
    },
    {
      n: "04", key: "concept", label: "概念构建",
      desc: "提出一个在约束内有效的战略概念。",
      question: "战略概念描述：",
      placeholder: "概念名称：\n\n核心思路：\n\n关键行动：\n1. \n2. \n3. ",
      prompt: "引导提示：一个好的战略概念同时降低 lock-in 风险并保留选择权。它是否让组织仍然有退路？",
      subq: "这个概念如何保留了未来的选择权？",
      subph: "生存优先：确认这个概念不会把组织推向不可承受的边界。",
      trains: "结构化表达",
    },
    {
      n: "05", key: "risks", label: "风险分析",
      desc: "这个概念为什么可能失败？",
      question: "最可能失败的3个场景：",
      placeholder: "场景1：\n条件：\n后果：\n\n场景2：\n条件：\n后果：\n\n场景3：\n条件：\n后果：",
      prompt: "引导提示：关注之前识别的'未知成本'区域。最坏情况发生时，组织是否仍在生存边界内？",
      subq: "如果最坏情况发生，组织还在生存边界内吗？",
      subph: "这是最关键的检验：战略必须在最坏情况下也不突破生存约束。",
      trains: "反事实思考",
    },
    {
      n: "06", key: "proposal", label: "战略提案",
      desc: "动态调整机制——不把自己锁死。",
      question: "何时需要重新评估这个战略？",
      placeholder: "触发重新评估的信号：\n1. 当___发生时\n2. 当___达到___时\n\nOption B（备选路径）：\n\n最早评估节点：\n最晚决策截止：",
      prompt: "引导提示：战略不是一次性决策，而是动态系统。预设调整触发点是'不把自己锁死'的关键机制。",
      subq: "Option B 是什么？",
      subph: "在主战略不成功的情况下，最小可逆承诺的备选路径是什么？",
      trains: "预测与规划",
    },
  ],
  en: [
    {
      n: "01", key: "framing", label: "Problem Framing",
      desc: "Define the real problem — not the symptom.",
      question: "What is the real problem? (Not the symptom)",
      placeholder: "E.g.: Our core business is losing competitive advantage, but we haven't found a new growth path.",
      prompt: "Facilitator: Avoid symptoms (e.g. 'revenue declining'). Describe structural causes.",
      subq: "Why must this be solved now?",
      subph: "Source of time pressure — external environment or internal resource constraints?",
      trains: "Philosophical Reasoning",
    },
    {
      n: "02", key: "mapping", label: "System Mapping",
      desc: "Identify key variables shaping this problem.",
      question: "List 3-5 key variables (internal / external):",
      placeholder: "Internal (controllable):\n1. \n2. \n\nExternal (uncontrollable):\n1. \n2. ",
      prompt: "Facilitator: Unknown costs hide in external variables. Which variable has highest uncertainty?",
      subq: "Which variable is the main source of unknown costs?",
      subph: "This is where your invisible risks originate.",
      trains: "Problem Decomposition",
    },
    {
      n: "03", key: "constraints", label: "Constraint Analysis",
      desc: "What cannot change? What is assumed but uncertain?",
      question: "Hard constraints vs soft constraints:",
      placeholder: "Hard constraints (unchangeable):\n- \n- \n\nSoft constraints (challengeable):\n- \n- ",
      prompt: "Facilitator: Many 'hard' constraints are actually soft — created by habit or narrative. Finding one to challenge opens Option B.",
      subq: "Remove which constraint would most expand the decision space?",
      subph: "This reveals hidden path lock-in.",
      trains: "Decision Logic",
    },
    {
      n: "04", key: "concept", label: "Concept Building",
      desc: "Propose a strategic concept that works within constraints.",
      question: "Describe the strategic concept:",
      placeholder: "Concept name:\n\nCore idea:\n\nKey actions:\n1. \n2. \n3. ",
      prompt: "Facilitator: A good concept reduces lock-in risk AND preserves optionality. Does it keep the organization's exit path open?",
      subq: "How does this concept preserve future optionality?",
      subph: "Survival first: confirm this doesn't push the org toward an unacceptable boundary.",
      trains: "Structured Expression",
    },
    {
      n: "05", key: "risks", label: "Risk Analysis",
      desc: "Why might this concept fail?",
      question: "3 most likely failure scenarios:",
      placeholder: "Scenario 1:\nCondition:\nConsequence:\n\nScenario 2:\nCondition:\nConsequence:\n\nScenario 3:\nCondition:\nConsequence:",
      prompt: "Facilitator: Focus on unknown cost areas identified earlier. In worst case — is the org still within survival boundary?",
      subq: "If worst case occurs, is the org still within survival boundary?",
      subph: "Critical test: strategy must not breach survival constraints even in worst case.",
      trains: "Counterfactual Thinking",
    },
    {
      n: "06", key: "proposal", label: "Strategic Proposal",
      desc: "Dynamic adjustment mechanism — don't lock yourself in.",
      question: "When should this strategy be re-evaluated?",
      placeholder: "Signals triggering re-evaluation:\n1. When ___ happens\n2. When ___ reaches ___\n\nOption B (fallback):\n\nEarliest review:\nLatest decision deadline:",
      prompt: "Facilitator: Strategy is a dynamic system, not a one-time decision. Pre-set adjustment triggers to avoid lock-in.",
      subq: "What is Option B?",
      subph: "Minimum reversible commitment fallback path if primary strategy fails.",
      trains: "Forecasting & Planning",
    },
  ],
  de: [
    {
      n: "01", key: "framing", label: "Problem Framing",
      desc: "Definieren Sie das echte Problem.",
      question: "Was ist das echte Problem? (Kein Symptom)",
      placeholder: "Strukturelle Ursache beschreiben, nicht Symptome.",
      prompt: "Moderator: Symptome vermeiden. Strukturelle Ursachen beschreiben.",
      subq: "Warum muss es jetzt gelöst werden?",
      subph: "Quelle des Zeitdrucks.",
      trains: "Philosophisches Denken",
    },
    {
      n: "02", key: "mapping", label: "System Mapping",
      desc: "Schlüsselvariablen identifizieren.",
      question: "3-5 Schlüsselvariablen (intern/extern):",
      placeholder: "Intern:\n1. \n\nExtern:\n1. ",
      prompt: "Moderator: Unbekannte Kosten verstecken sich in externen Variablen.",
      subq: "Welche Variable ist Hauptquelle unbekannter Kosten?",
      subph: "Hier liegt das unsichtbare Risiko.",
      trains: "Problemzerlegung",
    },
    {
      n: "03", key: "constraints", label: "Constraint-Analyse",
      desc: "Was kann nicht geändert werden?",
      question: "Harte vs. weiche Constraints:",
      placeholder: "Hart:\n- \n\nWeich:\n- ",
      prompt: "Moderator: Viele 'harte' Constraints sind weich — durch Gewohnheit erzeugt.",
      subq: "Welcher Constraint würde den Entscheidungsraum am meisten öffnen?",
      subph: "Versteckte Pfadabhängigkeiten aufdecken.",
      trains: "Entscheidungslogik",
    },
    {
      n: "04", key: "concept", label: "Concept Building",
      desc: "Strategisches Konzept vorschlagen.",
      question: "Konzeptbeschreibung:",
      placeholder: "Name:\n\nKernidee:\n\nSchritte:\n1. \n2. ",
      prompt: "Moderator: Gutes Konzept reduziert Lock-in UND erhält Optionalität.",
      subq: "Wie erhält dieses Konzept zukünftige Optionalität?",
      subph: "Überleben zuerst: nicht an untragbare Grenze schieben.",
      trains: "Strukturierte Expression",
    },
    {
      n: "05", key: "risks", label: "Risikoanalyse",
      desc: "Warum könnte das Konzept scheitern?",
      question: "3 wahrscheinlichste Misserfolgsszenarien:",
      placeholder: "Szenario 1:\nBedingung:\nFolge:\n\nSzenario 2:\nBedingung:\nFolge:",
      prompt: "Moderator: Liegt die Org im schlimmsten Fall noch innerhalb der Überlebensgrenze?",
      subq: "Im schlimmsten Fall — liegt Org noch in Überlebensgrenze?",
      subph: "Kritischer Test: Strategie darf Überlebensgrenze nicht überschreiten.",
      trains: "Kontrafaktisches Denken",
    },
    {
      n: "06", key: "proposal", label: "Strategic Proposal",
      desc: "Dynamischer Anpassungsmechanismus.",
      question: "Wann neu bewerten?",
      placeholder: "Signale:\n1. Wenn ___\n\nOption B:\n\nFrühester Überprüfungspunkt:",
      prompt: "Moderator: Strategie ist dynamisches System. Anpassungsauslöser vorher festlegen.",
      subq: "Was ist Option B?",
      subph: "Minimaler reversibler Fallback-Pfad.",
      trains: "Prognose & Planung",
    },
  ],
};

const L = {
  zh: {
    title: "战略研讨会", badge: "ORGANIZATIONS · WORKSHOP · 主持人模式",
    stage: "阶段", of: "/", facilitator: "主持人模式",
    video_label: "外部视频会议链接（可选）",
    video_ph: "Zoom / Teams / Google Meet 链接",
    participants_label: "参与者观点记录",
    add_participant: "+ 添加参与者",
    participant_ph: "参与者姓名或角色",
    input_ph: "输入该参与者的观点、判断或分歧点...",
    divergence: "系统识别到的分歧点",
    no_divergence: "填写2个以上参与者后，系统将自动识别分歧结构",
    facilitator_note: "主持人综合记录",
    note_ph: "综合团队讨论后的共识或结论...",
    next: "下一阶段 →", prev: "← 上一阶段",
    complete: "完成研讨会 →", saving: "保存中...",
    cognitive: "认知训练维度",
    system_prompt: "引导提示",
    remove: "移除",
  },
  en: {
    title: "Strategic Workshop", badge: "ORGANIZATIONS · WORKSHOP · FACILITATOR MODE",
    stage: "Stage", of: "of", facilitator: "Facilitator Mode",
    video_label: "External video call link (optional)",
    video_ph: "Zoom / Teams / Google Meet link",
    participants_label: "Participant Input Recording",
    add_participant: "+ Add Participant",
    participant_ph: "Participant name or role",
    input_ph: "Record this participant's perspective, judgment, or divergence point...",
    divergence: "System-identified divergence points",
    no_divergence: "Add 2+ participants to see divergence structure",
    facilitator_note: "Facilitator's consolidated note",
    note_ph: "Consensus or conclusion after team discussion...",
    next: "Next Stage →", prev: "← Previous",
    complete: "Complete Workshop →", saving: "Saving...",
    cognitive: "Cognitive dimension",
    system_prompt: "Facilitator Prompt",
    remove: "Remove",
  },
  de: {
    title: "Strategischer Workshop", badge: "ORGANISATIONEN · WORKSHOP · MODERATOR-MODUS",
    stage: "Phase", of: "von", facilitator: "Moderator-Modus",
    video_label: "Externer Video-Link (optional)",
    video_ph: "Zoom / Teams / Google Meet Link",
    participants_label: "Teilnehmer-Eingaben",
    add_participant: "+ Teilnehmer hinzufügen",
    participant_ph: "Name oder Rolle",
    input_ph: "Perspektive, Urteil oder Divergenzpunkt des Teilnehmers...",
    divergence: "Divergenzpunkte (System-Identifikation)",
    no_divergence: "2+ Teilnehmer eingeben für Divergenzstruktur",
    facilitator_note: "Moderator-Zusammenfassung",
    note_ph: "Konsens oder Schlussfolgerung nach Teamdiskussion...",
    next: "Nächste Phase →", prev: "← Vorherige",
    complete: "Workshop abschließen →", saving: "Speichern...",
    cognitive: "Kognitive Dimension",
    system_prompt: "Moderator-Hinweis",
    remove: "Entfernen",
  },
};

// ── Divergence detection ─────────────────────────────────────────────────────
function detectDivergence(inputs: {name: string; text: string}[], lang: Lang): string[] {
  if (inputs.filter(i => i.text.trim()).length < 2) return [];
  const texts = inputs.map(i => i.text.toLowerCase());
  const signals: string[] = [];

  const riskWords = { zh: ["风险","不确定","担心","问题","危险"], en: ["risk","uncertain","worry","concern","danger"], de: ["risiko","unsicher","sorge","problem","gefahr"] };
  const oppWords  = { zh: ["机会","增长","潜力","优势","可以"], en: ["opportunity","growth","potential","advantage","can"], de: ["chance","wachstum","potenzial","vorteil","können"] };
  const timeWords = { zh: ["立即","马上","紧急","快速","现在"], en: ["immediately","urgent","fast","now","quick"], de: ["sofort","dringend","schnell","jetzt","eilig"] };

  const riskCount = texts.filter(t => riskWords[lang].some(w => t.includes(w))).length;
  const oppCount  = texts.filter(t => oppWords[lang].some(w => t.includes(w))).length;
  const timeCount = texts.filter(t => timeWords[lang].some(w => t.includes(w))).length;

  if (riskCount > 0 && oppCount > 0) {
    signals.push(lang === "zh" ? `风险感知分歧：${riskCount}人强调风险，${oppCount}人强调机会——这是最常见的认知系统差异`
      : lang === "de" ? `Risikowahrnehmung: ${riskCount} betonen Risiko, ${oppCount} Chancen`
      : `Risk perception divergence: ${riskCount} emphasize risk, ${oppCount} emphasize opportunity`);
  }
  if (timeCount > 0 && inputs.length - timeCount > 0) {
    signals.push(lang === "zh" ? `时间紧迫感分歧：部分成员感受到强烈的时间压力，但并非所有人一致`
      : lang === "de" ? `Zeitdruck-Divergenz: Unterschiedliche Wahrnehmung der Dringlichkeit`
      : `Time urgency divergence: Some members feel strong time pressure, others do not`);
  }
  if (inputs.length >= 3) {
    signals.push(lang === "zh" ? `已记录 ${inputs.length} 个视角——系统建议重点讨论分歧最大的变量`
      : lang === "de" ? `${inputs.length} Perspektiven erfasst — Diskussion der Hauptdivergenz empfohlen`
      : `${inputs.length} perspectives recorded — system suggests focusing on highest-divergence variable`);
  }
  return signals;
}

// ── Component ────────────────────────────────────────────────────────────────
export default function WorkshopSessionPage() {
  const params  = useParams();
  const id      = params?.id as string;
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang) ? lang as Lang : "zh";
  const router  = useRouter();
  const stages  = STAGES[safeLang];
  const t       = L[safeLang];

  const [current, setCurrent]     = useState(0);
  const [answers, setAnswers]     = useState<Record<string, string>>({});
  const [subans, setSubans]       = useState<Record<string, string>>({});
  const [notes, setNotes]         = useState<Record<string, string>>({});
  const [videoLink, setVideoLink] = useState("");
  const [saving, setSaving]       = useState(false);
  const [session, setSession]     = useState<any>(null);

  // Participants per stage
  const [participants, setParticipants] = useState<Record<string, {name: string; text: string}[]>>({});

  const mono  = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";
  const gold  = "#c8a96e";
  const stageColors = ["#60a5fa","#a78bfa","#c8a96e","#34d399","#f97316","#60a5fa"];

  useEffect(() => {
    if (!id) return;
    const supabase = createClient();
    supabase.from("org_irm_sessions").select("*").eq("id", id).single()
      .then(({ data }) => {
        setSession(data);
        if (data?.stage_data) {
          const sd = data.stage_data as any;
          if (sd.answers) setAnswers(sd.answers);
          if (sd.subans)  setSubans(sd.subans);
          if (sd.notes)   setNotes(sd.notes);
          if (sd.participants) setParticipants(sd.participants);
          if (sd.videoLink) setVideoLink(sd.videoLink);
        }
      });
  }, [id]);

  const stage    = stages[current];
  const color    = stageColors[current] ?? gold;
  const progress = Math.round((current / stages.length) * 100);
  const curParts = participants[stage.key] ?? [];
  const divergence = detectDivergence(curParts, safeLang);

  const addParticipant = () => {
    setParticipants(prev => ({
      ...prev,
      [stage.key]: [...(prev[stage.key] ?? []), { name: "", text: "" }]
    }));
  };

  const removeParticipant = (idx: number) => {
    setParticipants(prev => ({
      ...prev,
      [stage.key]: (prev[stage.key] ?? []).filter((_, i) => i !== idx)
    }));
  };

  const updateParticipant = (idx: number, field: "name"|"text", val: string) => {
    setParticipants(prev => {
      const arr = [...(prev[stage.key] ?? [])];
      arr[idx] = { ...arr[idx], [field]: val };
      return { ...prev, [stage.key]: arr };
    });
  };

  const saveProgress = async () => {
    if (!id) return;
    setSaving(true);
    try {
      const supabase = createClient();
      await supabase.from("org_irm_sessions").update({
        stage: current + 2,
        stage_data: { answers, subans, notes, participants, videoLink },
        updated_at: new Date().toISOString(),
      }).eq("id", id);
    } catch {}
    setSaving(false);
  };

  const handleNext = async () => {
    await saveProgress();
    if (current < stages.length - 1) {
      setCurrent(current + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (current > 0) { setCurrent(current - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  const handleComplete = async () => {
    setSaving(true);
    try {
      const supabase = createClient();
      // Build consolidated output
      const output: Record<string, any> = {};
      stages.forEach(s => {
        output[s.key] = answers[s.key] ?? "";
        output[`sub_${s.key}`] = subans[s.key] ?? "";
        output[`note_${s.key}`] = notes[s.key] ?? "";
        output[`participants_${s.key}`] = participants[s.key] ?? [];
      });
      output.videoLink = videoLink;
      await supabase.from("org_irm_sessions").update({
        status: "completed", stage: 6, output,
        stage_data: { answers, subans, notes, participants, videoLink },
        updated_at: new Date().toISOString(),
      }).eq("id", id);
      router.push(`/organizations/workshop/session/${id}/result`);
    } catch {}
    setSaving(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');
        textarea:focus, input:focus { outline: none; border-color: rgba(200,169,110,.45) !important; }
        .rm-btn:hover { color: #f87171 !important; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        {/* Progress */}
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "#1a1a22", zIndex: 100 }}>
          <div style={{ height: "100%", width: `${progress}%`, background: color, transition: "width .4s" }} />
        </div>

        <div style={{ maxWidth: 860, margin: "0 auto", padding: "4rem 2rem 6rem" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: 8 }}>
            <Link href="/organizations/workshop" style={{ fontSize: ".58rem", letterSpacing: ".12em", color: "#6b7280", textDecoration: "none" }}>← {t.title}</Link>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: ".55rem", letterSpacing: ".15em", color: "#a78bfa", border: "1px solid rgba(167,139,250,.25)", padding: "2px 8px", borderRadius: 4 }}>
                {t.facilitator}
              </span>
              <span style={{ fontSize: ".58rem", color: "#4b5563" }}>
                {t.stage} {current + 1} {t.of} {stages.length}
                {saving && <span style={{ marginLeft: 6, color: gold }}>{t.saving}</span>}
              </span>
            </div>
          </div>

          {/* Video link */}
          <div style={{ marginBottom: "1.5rem", padding: "1rem 1.25rem", background: "#0d0d14", border: "1px solid #1a1a22", display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: ".6rem", color: "#4b5563", letterSpacing: ".08em", flexShrink: 0 }}>📹</span>
            <input type="text" value={videoLink} onChange={e => setVideoLink(e.target.value)}
              placeholder={t.video_ph}
              style={{ flex: 1, background: "transparent", border: "none", color: "#9a9890", fontFamily: mono, fontSize: ".72rem", padding: 0 }} />
          </div>

          {/* Stage dots */}
          <div style={{ display: "flex", gap: ".4rem", marginBottom: "1.75rem" }}>
            {stages.map((_, i) => (
              <div key={i} style={{ flex: 1, height: 3, background: i <= current ? stageColors[i] : "#1a1a22", borderRadius: 2, transition: "background .3s" }} />
            ))}
          </div>

          {/* Stage title */}
          {/* Layer 0 — only on first stage */}
          {current === 0 && (
            <div style={{ marginBottom: "2rem", padding: "1.25rem 1.5rem", background: "rgba(248,113,113,.04)", border: "1px solid rgba(248,113,113,.2)", borderRadius: 10 }}>
              <p style={{ fontSize: ".52rem", letterSpacing: ".2em", color: "#f87171", textTransform: "uppercase", marginBottom: ".75rem" }}>
                LAYER 0 · {safeLang === "zh" ? "认知安全层" : safeLang === "de" ? "Kognitive Sicherheitsschicht" : "Cognitive Safety Layer"}
              </p>
              <p style={{ fontSize: ".82rem", color: "#fca5a5", lineHeight: 1.8, marginBottom: "1rem", fontStyle: "italic" }}>
                {safeLang === "zh"
                  ? "今天可能会出现不适感——当一个假设被暴露时，这是正常的。"
                  : safeLang === "de"
                    ? "Heute kann Unbehagen entstehen — wenn eine Annahme sichtbar wird, ist das normal."
                    : "Discomfort may arise today — when an assumption is exposed, that is normal."}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                {[
                  safeLang === "zh" ? "区分人和结构——不是你错了，而是我们使用了不同的结构模型" : "Separate person from structure — not 'you are wrong', but 'we use different structural models'",
                  safeLang === "zh" ? "暴露假设不等于犯错——看见盲区是能力，不是弱点" : "Exposing an assumption is not a mistake — seeing a blind spot is capability, not weakness",
                  safeLang === "zh" ? "没有人需要急于赢——共同现实感比快速共识更有价值" : "No one needs to rush to win — shared reality is more valuable than fast consensus",
                ].map((rule, i) => (
                  <div key={i} style={{ display: "flex", gap: ".5rem", alignItems: "flex-start" }}>
                    <span style={{ color: "#f87171", fontSize: ".6rem", flexShrink: 0, marginTop: "2px" }}>◦</span>
                    <span style={{ fontSize: ".72rem", color: "#9ca3af", lineHeight: 1.6 }}>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p style={{ fontSize: ".52rem", letterSpacing: ".2em", color: color, textTransform: "uppercase", marginBottom: ".4rem" }}>
            {stage.n} · {stage.label}
          </p>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(1.3rem,3vw,1.9rem)", fontWeight: 200, color: "#f0ede6", marginBottom: ".6rem" }}>
            {stage.desc}
          </h2>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "2px 10px", border: `1px solid ${color}33`, background: `${color}08`, borderRadius: 4, marginBottom: "1.75rem" }}>
            <span style={{ fontSize: ".52rem", color: color }}>{t.cognitive}:</span>
            <span style={{ fontSize: ".58rem", color: "#9a9890" }}>{stage.trains}</span>
          </span>

          {/* Two-column layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.5rem" }}>

            {/* Left: main question + facilitator note */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".1em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".5rem" }}>
                  {stage.question}
                </label>
                <textarea value={answers[stage.key] ?? ""} onChange={e => setAnswers(p => ({ ...p, [stage.key]: e.target.value }))}
                  placeholder={stage.placeholder} rows={6}
                  style={{ width: "100%", padding: ".85rem 1rem", background: "#0d0d14", border: "1px solid #1a1a22", color: "#e8e6e0", fontFamily: mono, fontSize: ".73rem", lineHeight: 1.7, resize: "vertical", boxSizing: "border-box" }} />
              </div>

              {/* System prompt */}
              <div style={{ padding: ".85rem 1rem", borderLeft: "2px solid #2a2a38" }}>
                <p style={{ fontSize: ".52rem", letterSpacing: ".1em", color: "#6b7280", textTransform: "uppercase", marginBottom: ".3rem" }}>{t.system_prompt}</p>
                <p style={{ fontSize: ".68rem", color: "#9ca3af", lineHeight: 1.7, fontStyle: "italic" }}>{stage.prompt}</p>
              </div>

              {/* Sub question */}
              <div style={{ padding: "1rem", border: `1px solid ${color}1a`, background: `${color}04` }}>
                <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".1em", color: color, textTransform: "uppercase", marginBottom: ".4rem" }}>{stage.subq}</label>
                <p style={{ fontSize: ".62rem", color: "#6b7280", marginBottom: ".6rem", lineHeight: 1.5 }}>{stage.subph}</p>
                <textarea value={subans[stage.key] ?? ""} onChange={e => setSubans(p => ({ ...p, [stage.key]: e.target.value }))}
                  rows={3}
                  style={{ width: "100%", padding: ".65rem .85rem", background: "#09090f", border: `1px solid ${color}1a`, color: "#e8e6e0", fontFamily: mono, fontSize: ".7rem", lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }} />
              </div>
            </div>

            {/* Right: participant inputs */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label style={{ fontSize: ".58rem", letterSpacing: ".1em", color: "#9a9890", textTransform: "uppercase" }}>
                  {t.participants_label}
                </label>
                <button onClick={addParticipant}
                  style={{ fontSize: ".58rem", color: "#a78bfa", background: "transparent", border: "1px solid rgba(167,139,250,.3)", padding: "3px 10px", cursor: "pointer", fontFamily: mono }}>
                  {t.add_participant}
                </button>
              </div>

              {curParts.length === 0 ? (
                <div style={{ padding: "2rem 1rem", background: "#0d0d14", border: "1px dashed #2a2a38", textAlign: "center" }}>
                  <p style={{ fontSize: ".68rem", color: "#6b7280", lineHeight: 1.6 }}>
                    {safeLang === "zh" ? "点击\"+ 添加参与者\"开始记录\n团队成员的观点和分歧"
                     : safeLang === "de" ? "Klicken Sie auf '+ Teilnehmer' um Teilnehmerperspektiven zu erfassen"
                     : "Click '+ Add Participant' to record\nteam member perspectives"}
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: ".6rem", maxHeight: 420, overflowY: "auto" }}>
                  {curParts.map((p, i) => (
                    <div key={i} style={{ background: "#0d0d14", border: "1px solid #1a1a22", padding: ".75rem .9rem" }}>
                      <div style={{ display: "flex", gap: 6, marginBottom: ".5rem", alignItems: "center" }}>
                        <input type="text" value={p.name} onChange={e => updateParticipant(i, "name", e.target.value)}
                          placeholder={t.participant_ph}
                          style={{ flex: 1, background: "transparent", border: "none", borderBottom: "1px solid #2a2a38", color: "#a78bfa", fontFamily: mono, fontSize: ".65rem", padding: "2px 0" }} />
                        <button onClick={() => removeParticipant(i)} className="rm-btn"
                          style={{ fontSize: ".55rem", color: "#6b7280", background: "transparent", border: "none", cursor: "pointer", flexShrink: 0 }}>
                          {t.remove}
                        </button>
                      </div>
                      <textarea value={p.text} onChange={e => updateParticipant(i, "text", e.target.value)}
                        placeholder={t.input_ph} rows={3}
                        style={{ width: "100%", background: "#09090f", border: "1px solid #1a1a22", color: "#c0bdb5", fontFamily: mono, fontSize: ".68rem", lineHeight: 1.6, resize: "vertical", padding: ".5rem .6rem", boxSizing: "border-box" }} />
                    </div>
                  ))}
                </div>
              )}

              {/* Divergence */}
              <div style={{ padding: ".9rem 1rem", border: "1px solid #1a1a22", background: "#0a0a12" }}>
                <p style={{ fontSize: ".52rem", letterSpacing: ".1em", color: "#4b5563", textTransform: "uppercase", marginBottom: ".5rem" }}>
                  {t.divergence}
                </p>
                {divergence.length === 0 ? (
                  <p style={{ fontSize: ".65rem", color: "#2a2a38", lineHeight: 1.6 }}>{t.no_divergence}</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: ".4rem" }}>
                    {divergence.map((d, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: "#f97316", fontSize: ".62rem", flexShrink: 0 }}>⚡</span>
                        <p style={{ fontSize: ".65rem", color: "#9a9890", lineHeight: 1.6 }}>{d}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Facilitator note */}
              <div>
                <label style={{ display: "block", fontSize: ".55rem", letterSpacing: ".1em", color: gold, textTransform: "uppercase", marginBottom: ".4rem" }}>
                  {t.facilitator_note}
                </label>
                <textarea value={notes[stage.key] ?? ""} onChange={e => setNotes(p => ({ ...p, [stage.key]: e.target.value }))}
                  placeholder={t.note_ph} rows={3}
                  style={{ width: "100%", padding: ".65rem .85rem", background: "#0d0d14", border: `1px solid rgba(200,169,110,.2)`, color: "#e8e6e0", fontFamily: mono, fontSize: ".7rem", lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }} />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "1.5rem", borderTop: "1px solid #1a1a22" }}>
            <button onClick={handlePrev} disabled={current === 0}
              style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".1em", color: current === 0 ? "#2a2a38" : "#6b6860", background: "transparent", border: "none", cursor: current === 0 ? "not-allowed" : "pointer" }}>
              {t.prev}
            </button>
            {current < stages.length - 1 ? (
              <button onClick={handleNext}
                style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", textTransform: "uppercase", padding: ".7rem 1.75rem", background: color, color: "#0a0806", border: "none", cursor: "pointer" }}>
                {t.next}
              </button>
            ) : (
              <button onClick={handleComplete} disabled={saving}
                style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", textTransform: "uppercase", padding: ".7rem 1.75rem", background: saving ? "#1a1a22" : gold, color: saving ? "#3a3a48" : "#0a0806", border: "none", cursor: saving ? "not-allowed" : "pointer" }}>
                {saving ? t.saving : t.complete}
              </button>
            )}
          </div>

          {/* Stage dots */}
          <div style={{ display: "flex", gap: ".5rem", justifyContent: "center", marginTop: "1.5rem" }}>
            {stages.map((_, i) => (
              <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: i === current ? color : i < current ? "#2a4a3a" : "#1a1a22" }} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}


