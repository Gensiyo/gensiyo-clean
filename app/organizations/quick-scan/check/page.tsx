"use client";
// app/organizations/quick-scan/check/page.tsx

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const QUESTIONS = {
  zh: [
    // CSI 内核稳定指数
    {
      dim: "CSI", dimName: "内核稳定指数",
      q: "当出现坏消息时：",
      opts: ["倾向隐瞒或延迟上报", "个别人敢说，但气氛紧张", "大部分情况下可快速上达", "坏消息被视为系统信号，鼓励公开"],
    },
    {
      dim: "CSI", dimName: "内核稳定指数",
      q: "在重大决策会议中：",
      opts: ["几乎无人公开质疑", "偶有异议，但容易被压制", "结构性讨论存在", "质疑是制度化角色的一部分"],
    },
    {
      dim: "CSI", dimName: "内核稳定指数",
      q: "面对连续失败时：",
      opts: ["迅速寻找责任人", "情绪明显影响判断", "能复盘但偏事件层", "稳定结构复盘，调整系统"],
    },
    // II 洞察指数
    {
      dim: "II", dimName: "洞察指数",
      q: "KPI 下滑时，常见反应是：",
      opts: ["「销售不够努力」", "增加短期刺激措施", "讨论市场与结构因素", "系统分析商业模型与长期影响"],
    },
    {
      dim: "II", dimName: "洞察指数",
      q: "过去 6 个月：",
      opts: ["几乎没有结构性复盘", "复盘但偏表面", "能识别部分模式", "持续监测趋势与结构变化"],
    },
    {
      dim: "II", dimName: "洞察指数",
      q: "战略决策时：",
      opts: ["高度依赖情绪与叙事", "部分参考数据", "结构分析与风险枚举", "强制性长期成本评估"],
    },
    // DFL 决策自由度
    {
      dim: "DFL", dimName: "决策自由度",
      q: "当前重大决策：",
      opts: ["「别无选择」", "选择有限且高风险", "存在 2–3 备选路径", "多路径 + 可回撤机制"],
    },
    {
      dim: "DFL", dimName: "决策自由度",
      q: "过去一年：",
      opts: ["战略方向单一化", "调整成本显著上升", "保留一定调头空间", "持续增加战略可选项"],
    },
    {
      dim: "DFL", dimName: "决策自由度",
      q: "组织文化中常听到：",
      opts: ["「现在必须赌一把」", "「我们已经投入太多了」", "「还有其他可能吗？」", "「让我们枚举所有选项」"],
    },
  ],
  en: [
    { dim: "CSI", dimName: "Core Stability Index", q: "When bad news emerges:", opts: ["Tendency to hide or delay reporting", "A few dare to speak, but atmosphere is tense", "Most situations escalate quickly", "Bad news is treated as a system signal, openly encouraged"] },
    { dim: "CSI", dimName: "Core Stability Index", q: "In major decision meetings:", opts: ["Almost no one openly questions", "Occasional dissent, easily suppressed", "Structural discussion exists", "Questioning is an institutionalized role"] },
    { dim: "CSI", dimName: "Core Stability Index", q: "Facing consecutive failures:", opts: ["Quickly search for who's responsible", "Emotions clearly affect judgment", "Can review but stays at event level", "Stable structural review, system adjustment"] },
    { dim: "II", dimName: "Insight Index", q: "When KPIs decline, the common reaction is:", opts: ['"Sales isn\'t working hard enough"', "Add short-term incentives", "Discuss market and structural factors", "Systematic analysis of business model and long-term impact"] },
    { dim: "II", dimName: "Insight Index", q: "In the past 6 months:", opts: ["Almost no structural retrospectives", "Retrospectives but surface-level", "Can identify some patterns", "Continuously monitoring trends and structural changes"] },
    { dim: "II", dimName: "Insight Index", q: "When making strategic decisions:", opts: ["Highly dependent on emotion and narrative", "Partially references data", "Structural analysis and risk enumeration", "Mandatory long-term cost evaluation"] },
    { dim: "DFL", dimName: "Decision Freedom Level", q: "Current major decisions:", opts: ['"No choice"', "Options limited and high-risk", "2–3 alternative paths exist", "Multiple paths + reversible mechanisms"] },
    { dim: "DFL", dimName: "Decision Freedom Level", q: "In the past year:", opts: ["Strategic direction has narrowed", "Adjustment costs have risen significantly", "Some room to pivot remains", "Continuously increasing strategic options"] },
    { dim: "DFL", dimName: "Decision Freedom Level", q: "Commonly heard in organizational culture:", opts: ['"We must bet everything now"', '"We\'ve already invested too much"', '"Are there other possibilities?"', '"Let\'s enumerate all options"'] },
  ],
  de: [
    { dim: "CSI", dimName: "Kernstabilitätsindex", q: "Wenn schlechte Nachrichten auftauchen:", opts: ["Tendenz zur Verheimlichung oder Verzögerung", "Einige trauen sich, aber Atmosphäre ist angespannt", "Meistens schnelle Eskalation", "Schlechte Nachrichten als Systemsignal behandelt"] },
    { dim: "CSI", dimName: "Kernstabilitätsindex", q: "In wichtigen Entscheidungstreffen:", opts: ["Kaum jemand stellt offen in Frage", "Gelegentlicher Dissens, leicht unterdrückt", "Strukturelle Diskussion vorhanden", "Hinterfragen ist eine institutionalisierte Rolle"] },
    { dim: "CSI", dimName: "Kernstabilitätsindex", q: "Bei aufeinanderfolgenden Misserfolgen:", opts: ["Schnell nach Verantwortlichen suchen", "Emotionen beeinflussen die Beurteilung", "Kann retrospektiv denken, bleibt aber oberflächlich", "Stabile strukturelle Überprüfung, Systemanpassung"] },
    { dim: "II", dimName: "Einblicksindex", q: "Wenn KPIs sinken, die häufige Reaktion:", opts: ['"Vertrieb arbeitet nicht hart genug"', "Kurzfristige Anreize hinzufügen", "Markt- und Strukturfaktoren diskutieren", "Systematische Analyse des Geschäftsmodells"] },
    { dim: "II", dimName: "Einblicksindex", q: "In den letzten 6 Monaten:", opts: ["Fast keine strukturellen Retrospektiven", "Retrospektiven aber oberflächlich", "Kann einige Muster erkennen", "Kontinuierliche Überwachung von Trends"] },
    { dim: "II", dimName: "Einblicksindex", q: "Bei strategischen Entscheidungen:", opts: ["Stark von Emotionen und Narrativen abhängig", "Teilweise Datenbezug", "Strukturanalyse und Risikoaufzählung", "Obligatorische Langzeitkostenbewertung"] },
    { dim: "DFL", dimName: "Entscheidungsfreiheit", q: "Aktuelle wichtige Entscheidungen:", opts: ['"Keine Wahl"', "Optionen begrenzt und hochriskant", "2–3 alternative Pfade vorhanden", "Mehrere Pfade + rückgängig machbare Mechanismen"] },
    { dim: "DFL", dimName: "Entscheidungsfreiheit", q: "Im vergangenen Jahr:", opts: ["Strategische Richtung hat sich verengt", "Anpassungskosten sind deutlich gestiegen", "Etwas Spielraum zum Schwenken bleibt", "Strategische Optionen kontinuierlich erweitern"] },
    { dim: "DFL", dimName: "Entscheidungsfreiheit", q: "In der Organisationskultur häufig zu hören:", opts: ['"Wir müssen jetzt alles riskieren"', '"Wir haben schon zu viel investiert"', '"Gibt es andere Möglichkeiten?"', '"Lassen Sie uns alle Optionen aufzählen"'] },
  ],
};

const LABELS = {
  zh: { title: "组织认知快速扫描", answered: "已回答", of: "共", back: "← 返回介绍", next: "下一题 →", prev: "← 上一题", submit: "查看结果 →", progress: "进度" },
  en: { title: "Organizational Cognitive Quick Scan", answered: "answered", of: "of", back: "← Back", next: "Next →", prev: "← Prev", submit: "View Results →", progress: "Progress" },
  de: { title: "Organisationaler Kognitiver Quick Scan", answered: "beantwortet", of: "von", back: "← Zurück", next: "Weiter →", prev: "← Zurück", submit: "Ergebnisse ansehen →", progress: "Fortschritt" },
};

const DIM_COLORS: Record<string, string> = {
  CSI: "#60a5fa",
  II:  "#a78bfa",
  DFL: "#c8a96e",
};

export default function QuickScanCheck() {
  const { lang } = useLang();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang) ? lang as Lang : "zh";
  const router = useRouter();
  const questions = QUESTIONS[safeLang];
  const L = LABELS[safeLang];
  const mono = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(9).fill(null));

  const q = questions[current];
  const answered = answers.filter(a => a !== null).length;
  const progress = Math.round((answered / 9) * 100);
  const gold = "#c8a96e";
  const dimColor = DIM_COLORS[q.dim] || gold;

  const handleAnswer = (idx: number) => {
    const newAnswers = [...answers];
    newAnswers[current] = idx;
    setAnswers(newAnswers);
    if (current < 8) {
      setTimeout(() => setCurrent(current + 1), 300);
    }
  };

  const handleSubmit = () => {
    console.log("[QuickScan] answers:", JSON.stringify(answers));
    const csi = answers.slice(0, 3).reduce((s, v) => s + (v ?? 0), 0);
    const ii  = answers.slice(3, 6).reduce((s, v) => s + (v ?? 0), 0);
    const dfl = answers.slice(6, 9).reduce((s, v) => s + (v ?? 0), 0);
    router.push(`/organizations/quick-scan/result?csi=${csi}&ii=${ii}&dfl=${dfl}&lang=${safeLang}`);
  };

  const allAnswered = answers.every(a => a !== null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');
        .qs-opt { transition: border-color .15s, background .15s; cursor: pointer; }
        .qs-opt:hover { border-color: rgba(255,255,255,.2) !important; background: rgba(255,255,255,.04) !important; }
        .qs-opt.selected { border-color: var(--dim-color) !important; background: rgba(var(--dim-rgb),.08) !important; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "4rem 2rem" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
            <Link href="/organizations/quick-scan" style={{ fontSize: ".6rem", letterSpacing: ".12em", color: "#3a3a48", textDecoration: "none" }}>{L.back}</Link>
            <span style={{ fontSize: ".6rem", letterSpacing: ".12em", color: "#5a5850" }}>
              {answered} {L.of} 9 {L.answered}
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ height: 2, background: "#1a1a22", marginBottom: "3rem", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${progress}%`, background: dimColor, transition: "width .4s ease" }} />
            {/* Dim markers */}
            {[33, 66].map(pct => (
              <div key={pct} style={{ position: "absolute", top: -4, left: `${pct}%`, width: 1, height: 10, background: "#2a2a38" }} />
            ))}
          </div>

          {/* Dim indicator */}
          <div style={{ display: "flex", gap: "1.5rem", marginBottom: "2rem" }}>
            {["CSI", "II", "DFL"].map((d, i) => {
              const active = q.dim === d;
              const done = (i === 0 && current >= 3) || (i === 1 && current >= 6) || (i === 2 && current >= 9);
              return (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: ".4rem" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: active ? DIM_COLORS[d] : done ? "#2a4a3a" : "#2a2a38", transition: "background .3s" }} />
                  <span style={{ fontSize: ".55rem", letterSpacing: ".15em", color: active ? DIM_COLORS[d] : "#3a3a48", transition: "color .3s" }}>{d}</span>
                </div>
              );
            })}
          </div>

          {/* Question number */}
          <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: dimColor, marginBottom: ".75rem" }}>
            {current + 1} / 9 · {q.dimName}
          </p>

          {/* Question */}
          <h2 style={{ fontFamily: serif, fontSize: "1.6rem", fontWeight: 300, color: "#f0ede6", lineHeight: 1.4, marginBottom: "2rem", letterSpacing: "-.01em" }}>
            {q.q}
          </h2>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: ".75rem", marginBottom: "3rem" }}>
            {q.opts.map((opt, idx) => {
              const isSelected = answers[current] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`qs-opt${isSelected ? " selected" : ""}`}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: "1rem",
                    padding: "1rem 1.25rem",
                    background: isSelected ? `${dimColor}10` : "#0d0d14",
                    border: `1px solid ${isSelected ? dimColor : "#1a1a22"}`,
                    textAlign: "left", color: "#e8e6e0",
                    "--dim-color": dimColor,
                  } as React.CSSProperties}
                >
                  <span style={{ fontFamily: mono, fontSize: ".6rem", color: isSelected ? dimColor : "#3a3a48", marginTop: "2px", flexShrink: 0, letterSpacing: ".1em" }}>
                    {["A","B","C","D"][idx]}
                  </span>
                  <span style={{ fontSize: ".82rem", lineHeight: 1.6, letterSpacing: ".02em", color: isSelected ? "#f0ede6" : "#9a9890" }}>
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
              style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".12em", color: current === 0 ? "#2a2a38" : "#5a5850", background: "transparent", border: "none", cursor: current === 0 ? "not-allowed" : "pointer" }}
            >
              {L.prev}
            </button>

            {current === 8 && allAnswered ? (
              <button
                onClick={handleSubmit}
                style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".15em", textTransform: "uppercase", padding: ".75rem 2rem", background: gold, color: "#0a0806", border: "none", cursor: "pointer" }}
              >
                {L.submit}
              </button>
            ) : (
              <button
                onClick={() => setCurrent(Math.min(8, current + 1))}
                disabled={answers[current] === null}
                style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".12em", color: answers[current] !== null ? gold : "#3a3a48", background: "transparent", border: "none", cursor: answers[current] !== null ? "pointer" : "not-allowed" }}
              >
                {L.next}
              </button>
            )}
          </div>

          {/* Question dots */}
          <div style={{ display: "flex", gap: ".4rem", justifyContent: "center", marginTop: "2rem" }}>
            {answers.map((a, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{ width: 6, height: 6, borderRadius: "50%", background: i === current ? gold : a !== null ? "#2a4a3a" : "#1a1a22", border: "none", cursor: "pointer", padding: 0, transition: "background .2s" }}
              />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}


