"use client";
// app/organizations/quick-scan/result/page.tsx

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { OrgSaveButton } from "@/components/org/OrgSaveButton";
import type { Lang } from "@/lib/lang";

function scoreLevel(score: number): "critical" | "low" | "medium" | "high" {
  if (score <= 2) return "critical";
  if (score <= 4) return "low";
  if (score <= 6) return "medium";
  return "high";
}

const LEVEL_COLORS = {
  critical: "#f87171",
  low: "#fbbf24",
  medium: "#60a5fa",
  high: "#34d399",
};

const DATA = {
  zh: {
    CSI: {
      name: "内核稳定指数",
      critical: { label:"极高风险", summary:"组织内核已不稳定。坏消息被压制，质疑文化缺失，连续失败无法系统性消化。", actions:["建立匿名信息上报通道","在决策会议中设立魔鬼代言人角色","将失败复盘从问责导向转为系统学习"] },
      low:      { label:"高风险",   summary:"稳定性不足，信息流动受阻，质疑文化薄弱，压力下容易判断失误。", actions:["定期举行结构性回顾会议","建立心理安全感评估机制","领导层率先示范承认错误"] },
      medium:   { label:"中等",     summary:"基本稳定，但仍有脆弱点。部分情境下信息流动良好，压力下可能失稳。", actions:["强化已有的良好机制","识别并修复信息流动的瓶颈节点"] },
      high:     { label:"健康",     summary:"内核稳定。坏消息可快速上达，质疑被制度化，失败被系统性消化。", actions:["持续维护并将此文化显性化","在扩张期主动防止此能力退化"] },
    },
    II: {
      name: "洞察指数",
      critical: { label:"极高风险", summary:"组织几乎无法区分事件与结构。决策依赖情绪，复盘停留表面。这是战略盲区的典型特征。", actions:["引入结构性数据审查流程","培训区分现象与模式的分析能力","建立强制性假设验证机制"] },
      low:      { label:"高风险",   summary:"洞察力不足，倾向用短期刺激回应结构性问题，无法持续追踪趋势。", actions:["建立定期市场结构分析报告","区分KPI下滑的事件性与结构性原因"] },
      medium:   { label:"中等",     summary:"部分洞察能力。能识别一些模式，但分析深度和系统性有待提升。", actions:["提升数据分析的结构化程度","建立更完整的复盘框架"] },
      high:     { label:"健康",     summary:"洞察力强。能系统性分析结构，持续监测趋势，决策建立在真实数据上。", actions:["将洞察能力制度化和文档化","建立知识管理系统防止洞察流失"] },
    },
    DFL: {
      name: "决策自由度",
      critical: { label:"极高风险", summary:"决策自由度严重收窄。没有选择意味着沉没成本正在主导决策。", actions:["立即进行战略选项审计","引入外部视角评估真实退出成本","下一个决策强制要求至少3个备选方案"] },
      low:      { label:"高风险",   summary:"选择空间收窄，调整成本上升。组织正在失去战略灵活性。", actions:["建立定期战略选项盘点","在承诺之前评估决策的可逆性"] },
      medium:   { label:"中等",     summary:"保留了一定战略灵活性，但需要主动维护。当前有备选路径，需防止缩减。", actions:["将保持选择作为显性战略目标","建立退出条件的预设机制"] },
      high:     { label:"健康",     summary:"决策自由度高。持续构建多路径，具备回撤机制，文化上鼓励枚举选项。", actions:["将此能力作为竞争优势显性化","在扩张时主动防止自由度退化"] },
    },
  },
  en: {
    CSI: {
      name: "Core Stability Index",
      critical: { label:"Critical", summary:"The organizational core is unstable. Bad news suppressed, questioning culture absent.", actions:["Establish anonymous reporting channels","Create Devil\'s Advocate role in meetings","Shift failure reviews to system learning"] },
      low:      { label:"High Risk", summary:"Insufficient stability. Information flow blocked, questioning culture weak.", actions:["Hold regular structural reviews","Build psychological safety mechanisms","Leadership models admitting mistakes"] },
      medium:   { label:"Moderate", summary:"Basically stable but with vulnerabilities.", actions:["Reinforce existing good mechanisms","Fix bottleneck nodes in information flow"] },
      high:     { label:"Healthy",  summary:"Core is stable. Bad news escalates quickly, questioning institutionalized.", actions:["Maintain and make this culture explicit","Prevent degradation during expansion"] },
    },
    II: {
      name: "Insight Index",
      critical: { label:"Critical", summary:"Organization can barely distinguish events from structures.", actions:["Introduce structured data review","Train pattern vs. phenomena analysis","Build mandatory hypothesis validation"] },
      low:      { label:"High Risk", summary:"Insufficient insight. Responds to structural problems with short-term stimuli.", actions:["Build regular market structure reports","Distinguish event vs. structural causes"] },
      medium:   { label:"Moderate", summary:"Partial insight capability. Can identify some patterns.", actions:["Increase structural quality of data analysis","Build more complete retrospective framework"] },
      high:     { label:"Healthy",  summary:"Strong insight. Systematically analyzes structure, continuously monitors trends.", actions:["Institutionalize and document insight","Build knowledge management systems"] },
    },
    DFL: {
      name: "Decision Freedom Level",
      critical: { label:"Critical", summary:"Decision freedom severely narrowed. Sunk cost is driving decisions.", actions:["Immediately conduct strategic options audit","Get external perspective on exit costs","Mandate 3+ alternatives for next decision"] },
      low:      { label:"High Risk", summary:"Option space narrowing, adjustment costs rising.", actions:["Build regular strategic options inventory","Evaluate reversibility before committing"] },
      medium:   { label:"Moderate", summary:"Some flexibility remains but needs active maintenance.", actions:["Make keeping options an explicit goal","Build preset exit condition mechanisms"] },
      high:     { label:"Healthy",  summary:"High decision freedom. Multiple paths, rollback mechanisms, options culture.", actions:["Make this an explicit competitive advantage","Prevent freedom degradation during expansion"] },
    },
  },
  de: {
    CSI: {
      name: "Kernstabilitätsindex",
      critical: { label:"Kritisch",   summary:"Der Kern ist instabil. Schlechte Nachrichten unterdrückt, Hinterfragungskultur fehlt.", actions:["Anonyme Meldekanäle einrichten","Advocatus Diaboli Rolle einführen","Fehlerüberprüfung auf Systemlernen ausrichten"] },
      low:      { label:"Hohes Risiko", summary:"Unzureichende Stabilität. Informationsfluss blockiert.", actions:["Regelmäßige strukturelle Überprüfungen","Psychologische Sicherheitsmechanismen aufbauen"] },
      medium:   { label:"Moderat",   summary:"Grundlegend stabil aber mit Schwachstellen.", actions:["Bestehende Mechanismen stärken"] },
      high:     { label:"Gesund",    summary:"Kern ist stabil. Schlechte Nachrichten eskalieren schnell.", actions:["Kultur explizit machen und pflegen"] },
    },
    II: {
      name: "Einblicksindex",
      critical: { label:"Kritisch",   summary:"Kann kaum Ereignisse von Strukturen unterscheiden.", actions:["Strukturierte Datenüberprüfung einführen","Muster vs. Phänomene trainieren"] },
      low:      { label:"Hohes Risiko", summary:"Unzureichender Einblick.", actions:["Marktstrukturanalyseberichte erstellen"] },
      medium:   { label:"Moderat",   summary:"Teilweise Einblicksfähigkeit.", actions:["Strukturqualität der Datenanalyse erhöhen"] },
      high:     { label:"Gesund",    summary:"Starker Einblick. Systematische Strukturanalyse.", actions:["Einblicksfähigkeit institutionalisieren"] },
    },
    DFL: {
      name: "Entscheidungsfreiheit",
      critical: { label:"Kritisch",   summary:"Entscheidungsfreiheit stark verengt. Versunkene Kosten treiben Entscheidungen.", actions:["Strategischen Optionsaudit durchführen","Externe Perspektive einführen"] },
      low:      { label:"Hohes Risiko", summary:"Optionsraum verengt sich.", actions:["Regelmäßiges Optionsinventar aufbauen"] },
      medium:   { label:"Moderat",   summary:"Etwas Flexibilität bleibt.", actions:["Optionen offen halten als explizites Ziel"] },
      high:     { label:"Gesund",    summary:"Hohe Entscheidungsfreiheit.", actions:["Als Wettbewerbsvorteil explizit machen"] },
    },
  },
};

function ResultContent() {
  const params = useSearchParams();
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang) ? lang as Lang : "zh";
  const csi = Number(params.get("csi") ?? 0);
  const ii  = Number(params.get("ii")  ?? 0);
  const dfl = Number(params.get("dfl") ?? 0);
  const total = csi + ii + dfl;
  const T = DATA[safeLang];
  const mono = "\'DM Mono\', monospace";
  const serif = "\'Fraunces\', Georgia, serif";
  const gold = "#c8a96e";

  const dims = [
    { key:"CSI", score:csi, color:"#60a5fa", ...T.CSI },
    { key:"II",  score:ii,  color:"#a78bfa", ...T.II  },
    { key:"DFL", score:dfl, color:gold,      ...T.DFL },
  ];

  const overallColor = total >= 18 ? "#34d399" : total >= 12 ? "#fbbf24" : "#f87171";

  return (
    <>
      <style>{`
        @import url(\'https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300&family=DM+Mono:wght@300;400&display=swap\');
      `}</style>
      <div style={{ background:"#09090f", minHeight:"100vh", color:"#e8e6e0", fontFamily:mono }}>
        <div style={{ maxWidth:720, margin:"0 auto", padding:"5rem 2rem 4rem" }}>

          <Link href="/organizations/quick-scan" style={{ fontSize:".6rem", letterSpacing:".15em", color:"#3a3a48", textDecoration:"none", display:"inline-block", marginBottom:"2.5rem" }}>
            {safeLang==="zh" ? "← 重新扫描" : safeLang==="de" ? "← Erneut scannen" : "← Scan again"}
          </Link>

          <p style={{ fontFamily:mono, fontSize:".55rem", letterSpacing:".25em", color:gold, textTransform:"uppercase", marginBottom:".75rem" }}>
            OCE™ · {safeLang==="zh" ? "组织认知健康档案" : safeLang==="de" ? "Organisationaler Kognitiver Gesundheitsbericht" : "Organizational Cognitive Health Profile"}
          </p>

          <h1 style={{ fontFamily:serif, fontSize:"2.5rem", fontWeight:200, color:"#f0ede6", marginBottom:"2rem", letterSpacing:"-.01em" }}>
            {safeLang==="zh" ? "快速扫描结果" : safeLang==="de" ? "Quick Scan Ergebnis" : "Quick Scan Result"}
          </h1>

          {/* Overall */}
          <div style={{ display:"flex", alignItems:"center", gap:"1.5rem", padding:"1.25rem 1.75rem", border:`1px solid ${overallColor}33`, background:`${overallColor}08`, marginBottom:"2.5rem" }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontFamily:serif, fontSize:"2.5rem", fontWeight:200, color:overallColor, lineHeight:1 }}>{total}</div>
              <div style={{ fontSize:".55rem", letterSpacing:".12em", color:"#3a3a48", marginTop:".2rem" }}>/ 27</div>
            </div>
            <div style={{ flex:1, height:1, background:"#1a1a22" }} />
            <div style={{ fontFamily:serif, fontSize:"1.1rem", fontWeight:300, color:"#f0ede6" }}>
              {total >= 18 ? (safeLang==="zh"?"认知健康":safeLang==="de"?"Kognitiv Gesund":"Cognitively Healthy") :
               total >= 12 ? (safeLang==="zh"?"需要关注":safeLang==="de"?"Aufmerksamkeit":"Needs Attention") :
               (safeLang==="zh"?"紧急干预":safeLang==="de"?"Dringende Intervention":"Urgent Intervention")}
            </div>
          </div>

          {/* Three dims */}
          {dims.map(dim => {
            const level = scoreLevel(dim.score);
            const interp = (dim as any)[level] as { label:string; summary:string; actions:string[] };
            const lc = LEVEL_COLORS[level];
            return (
              <div key={dim.key} style={{ marginBottom:"2rem", padding:"1.5rem 1.75rem", border:"1px solid #1a1a22", background:"#0d0d14" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1rem" }}>
                  <div>
                    <div style={{ display:"flex", alignItems:"baseline", gap:".75rem", marginBottom:".4rem" }}>
                      <span style={{ fontSize:".55rem", letterSpacing:".2em", color:dim.color }}>{dim.key}</span>
                      <span style={{ fontFamily:serif, fontSize:"1.1rem", fontWeight:300, color:"#f0ede6" }}>{dim.name}</span>
                    </div>
                    <span style={{ fontSize:".6rem", letterSpacing:".1em", color:lc, padding:"2px 8px", border:`1px solid ${lc}44`, background:`${lc}10` }}>
                      {interp.label}
                    </span>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontFamily:serif, fontSize:"2rem", fontWeight:200, color:lc, lineHeight:1 }}>{dim.score}</div>
                    <div style={{ fontSize:".55rem", color:"#3a3a48" }}>/ 9</div>
                  </div>
                </div>
                <div style={{ height:2, background:"#1a1a22", marginBottom:"1rem" }}>
                  <div style={{ height:"100%", width:`${Math.round(dim.score/9*100)}%`, background:lc }} />
                </div>
                <p style={{ fontSize:".78rem", color:"#9a9890", lineHeight:1.8, marginBottom:"1rem" }}>{interp.summary}</p>
                <div style={{ borderTop:"1px solid #1a1a22", paddingTop:".75rem" }}>
                  {interp.actions.map((a, i) => (
                    <div key={i} style={{ display:"flex", gap:".6rem", marginBottom:".4rem" }}>
                      <span style={{ fontSize:".6rem", color:dim.color, flexShrink:0 }}>→</span>
                      <span style={{ fontSize:".73rem", color:"#6b6860", lineHeight:1.6 }}>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* CTA */}
          <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", alignItems:"center", marginTop:"2rem", paddingTop:"2rem", borderTop:"1px solid #1a1a22" }}>
            <OrgSaveButton csi={csi} ii={ii} dfl={dfl} lang={safeLang} />
            <Link href="/cockpit/org" style={{ fontFamily:mono, fontSize:".65rem", letterSpacing:".12em", color:"#60a5fa", textDecoration:"none", border:"1px solid rgba(96,165,250,.3)", padding:".7rem 1.5rem" }}>
              {safeLang==="zh" ? "进入 Meso Cockpit →" : safeLang==="de" ? "Meso Cockpit öffnen →" : "Open Meso Cockpit →"}
            </Link>
            <Link href="/organizations/quick-scan" style={{ fontFamily:mono, fontSize:".65rem", letterSpacing:".12em", color:"#3a3a48", textDecoration:"none" }}>
              {safeLang==="zh" ? "重新扫描" : safeLang==="de" ? "Erneut scannen" : "Scan again"}
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}

export default function QuickScanResult() {
  return (
    <Suspense fallback={
      <div style={{ background:"#09090f", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <p style={{ fontFamily:"\'DM Mono\',monospace", fontSize:".6rem", color:"#3a3a48", letterSpacing:".15em" }}>Loading...</p>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
