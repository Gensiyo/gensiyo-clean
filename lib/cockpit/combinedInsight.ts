// src/lib/cockpit/combinedInsight.ts
type Lang = "zh" | "en" | "de";

export interface CombinedInsight {
  readinessScore: number;
  readinessLevel: "ready" | "caution" | "pause";
  mirrorScore: number;
  decisionScore: number;
  capabilityScore: number;
  headline: Record<Lang, string>;
  alerts: Array<{ type: string; text: Record<Lang, string>; color: string }>;
  recommendations: Array<{ text: Record<Lang, string>; href?: string }>;
  mirrorProfile: {
    irm01?: { driver: string; stability: string; metacognition: string };
    irm02?: { blindspot: string; flexibility: string; update: string };
    irm03?: { pref: string; confirmation: string; integration: string };
    irm04?: { trigger: string; attribution: string; reversibility: string };
    irm05?: { coupling: number; inertia: number; revers: number; bias: number };
  };
  completedModules: string[];
}

// ── Mirror score from IRM 01-05 ───────────────────────────────────────────────
function calcMirrorScore(mirror: any[]): number {
  if (mirror.length === 0) return 50;

  let score = 0;
  let count = 0;

  for (const m of mirror) {
    const module = m.module as string;
    const risk = m.riskLevel as string;
    const vec = m.vectorJson ?? {};

    // Risk level baseline
    const riskBase = risk === "low" ? 80 : risk === "medium" ? 60 : risk === "high" ? 35 : risk === "critical" ? 15 : 50;

    // Module-specific bonuses
    let moduleScore = riskBase;

    if (module === "irm-01") {
      // Higher metacognition = better
      if (vec.metacognition === "high") moduleScore += 10;
      if (vec.metacognition === "vlow") moduleScore -= 15;
      // Structural driver = stable
      if (vec.primaryDriver === "structural") moduleScore += 5;
    }

    if (module === "irm-02") {
      // High flexibility = better
      if (vec.flexibilityScore === "high") moduleScore += 10;
      if (vec.flexibilityScore === "low") moduleScore -= 10;
      // Recent update = better
      if (vec.update === "recent" || vec.update === "continuous") moduleScore += 5;
      if (vec.update === "old" || vec.update === "uncertain") moduleScore -= 10;
    }

    if (module === "irm-03") {
      // Meta-aware confirmation = best
      if (vec.confirmation === "meta" || vec.confirmation === "balanced") moduleScore += 10;
      if (vec.confirmation === "high" || vec.confirmation === "unaware") moduleScore -= 15;
    }

    if (module === "irm-04") {
      // Cost-aware trigger = best
      if (vec.trigger === "cost_aware" || vec.trigger === "worst_case") moduleScore += 8;
      if (vec.trigger === "external") moduleScore -= 10;
      // High reversibility awareness = good
      if (vec.reversibility === "high") moduleScore += 8;
      if (vec.reversibility === "anxiety") moduleScore -= 5;
    }

    if (module === "irm-05") {
      // IRM-05 directly measures decision risk — lower scores = better
      const coupling = vec.coupling ?? 12;
      const inertia = vec.inertia ?? 12;
      const revers = vec.revers ?? 10;
      const bias = vec.bias ?? 15;
      const total = coupling + inertia + revers + bias;
      // Scale: min=16 (all 1s) max=100 (all max)
      moduleScore = Math.round(100 - ((total - 16) / 84) * 70);
    }

    score = score + moduleScore;
    count++;
  }

  if (count === 0) return 50;
  return Math.min(100, Math.max(0, Math.round(score / count)));
}

// ── Extract mirror profile ────────────────────────────────────────────────────
function extractMirrorProfile(mirror: any[]): CombinedInsight["mirrorProfile"] {
  const profile: CombinedInsight["mirrorProfile"] = {};
  for (const m of mirror) {
    const vec = m.vectorJson ?? {};
    const ans = m.answersJson ?? {};
    if (m.module === "irm-01") {
      profile.irm01 = {
        driver: vec.primaryDriver ?? "structural",
        stability: vec.stability ?? "medium",
        metacognition: vec.metacognition ?? "medium",
      };
    }
    if (m.module === "irm-02") {
      profile.irm02 = {
        blindspot: vec.blindspot ?? "human_factors",
        flexibility: vec.flexibilityScore ?? "medium",
        update: vec.update ?? "medium",
      };
    }
    if (m.module === "irm-03") {
      profile.irm03 = {
        pref: vec.pref ?? "logic",
        confirmation: vec.confirmation ?? "balanced",
        integration: vec.integration ?? "main_framework",
      };
    }
    if (m.module === "irm-04") {
      profile.irm04 = {
        trigger: vec.trigger ?? "cost_aware",
        attribution: vec.attribution ?? "judgment",
        reversibility: vec.reversibility ?? "medium",
      };
    }
    if (m.module === "irm-05") {
      profile.irm05 = {
        coupling: ans.coupling ?? 12,
        inertia: ans.inertia ?? 12,
        revers: ans.revers ?? 10,
        bias: ans.bias ?? 15,
      };
    }
  }
  return profile;
}

// ── Main function ─────────────────────────────────────────────────────────────
export function generateCombinedInsight(
  mirror: any[],
  irm: any | null,
  sandbox: any[]
): CombinedInsight {

  const mirrorScore = calcMirrorScore(mirror);
  const mirrorProfile = extractMirrorProfile(mirror);
  const completedModules = [...new Set(mirror.map(m => m.module as string))];

  // Decision score from IRM-09
  const s = irm?.scoringJson ?? {};
  const decisionScore = irm
    ? Math.round(((100-(s.lockIn??50)) + (100-(s.fragility??50)) + (s.futureFreedom??50)) / 3)
    : 50;

  // Capability score from Sandbox
  const scores = sandbox.length > 0
    ? Object.values(sandbox[0].stepScoresJson as Record<string,number>).filter(v => typeof v === "number")
    : [];
  const capabilityScore = scores.length > 0
    ? Math.round((scores.reduce((a:number,b:number) => a+b, 0) / scores.length) * 10)
    : 50;

  const readinessScore = Math.round(mirrorScore*0.40 + decisionScore*0.35 + capabilityScore*0.25);
  const readinessLevel = readinessScore >= 70 ? "ready" : readinessScore >= 50 ? "caution" : "pause";

  const headlines: Record<string, Record<Lang, string>> = {
    ready:   { zh:"认知状态良好，可以推进决策", en:"Cognitive state is ready — decision can proceed", de:"Kognitiver Zustand bereit — Entscheidung kann fortgesetzt werden" },
    caution: { zh:"存在结构风险，建议谨慎推进", en:"Structural risks present — proceed with caution", de:"Strukturelle Risiken vorhanden — mit Vorsicht fortfahren" },
    pause:   { zh:"当前状态不适合推进重大决策", en:"Current state not suitable for major decisions", de:"Aktueller Zustand nicht geeignet für wichtige Entscheidungen" },
  };

  const alerts: CombinedInsight["alerts"] = [];

  // IRM-01 alerts
  if (mirrorProfile.irm01) {
    const d = mirrorProfile.irm01.driver;
    if (d === "loss_aversion") {
      alerts.push({ type:"mirror", color:"#f87171", text:{
        zh:"驱动力：损失规避主导——决策可能被恐惧驱动，而非判断",
        en:"Driver: loss aversion dominant — decisions may be fear-driven rather than judgment-driven",
        de:"Treiber: Verlustaversion dominant — Entscheidungen könnten angstgetrieben sein",
      }});
    }
    if (mirrorProfile.irm01.stability === "low" || mirrorProfile.irm01.stability === "none") {
      alerts.push({ type:"mirror", color:"#fbbf24", text:{
        zh:"压力稳定性：低——在压力下判断可能出现系统性变形",
        en:"Pressure stability: low — judgment may systematically deform under pressure",
        de:"Druckstabilität: niedrig — Urteil kann sich unter Druck systematisch verformen",
      }});
    }
  }

  // IRM-02 alerts
  if (mirrorProfile.irm02) {
    if (mirrorProfile.irm02.flexibility === "low") {
      alerts.push({ type:"mirror", color:"#fbbf24", text:{
        zh:"框架弹性：低——遇到反向证据时倾向防御性整合",
        en:"Framework flexibility: low — tends toward defensive integration of counter-evidence",
        de:"Rahmenflexibilität: niedrig — tendiert zu defensiver Integration von Gegenbeweisen",
      }});
    }
    if (mirrorProfile.irm02.update === "old" || mirrorProfile.irm02.update === "uncertain") {
      alerts.push({ type:"mirror", color:"#fbbf24", text:{
        zh:"知识框架更新缓慢——可能存在框架固化风险",
        en:"Knowledge framework updating slowly — possible framework rigidity risk",
        de:"Wissensrahmen aktualisiert langsam — mögliches Rahmen-Starrheitsrisiko",
      }});
    }
  }

  // IRM-03 alerts
  if (mirrorProfile.irm03) {
    if (mirrorProfile.irm03.confirmation === "high" || mirrorProfile.irm03.confirmation === "unaware") {
      alerts.push({ type:"mirror", color:"#f87171", text:{
        zh:"确认偏误风险：高——信息处理可能系统性强化现有判断",
        en:"Confirmation bias risk: high — information processing may systematically reinforce existing judgments",
        de:"Bestätigungsverzerrungsrisiko: hoch — Informationsverarbeitung könnte bestehende Urteile verstärken",
      }});
    }
  }

  // IRM-04 alerts
  if (mirrorProfile.irm04) {
    if (mirrorProfile.irm04.trigger === "external") {
      alerts.push({ type:"mirror", color:"#fbbf24", text:{
        zh:"行动触发：被动反应型——主要由外部压力触发，主动性不足",
        en:"Action trigger: passively reactive — primarily triggered by external pressure, insufficient proactivity",
        de:"Handlungsauslöser: passiv reaktiv — hauptsächlich durch externen Druck ausgelöst",
      }});
    }
    if (mirrorProfile.irm04.attribution === "self_doubt") {
      alerts.push({ type:"mirror", color:"#fbbf24", text:{
        zh:"归因模式：自我否定型——结果不好时容易质疑判断力本身",
        en:"Attribution pattern: self-doubt — poor results tend to trigger questioning of judgment capacity itself",
        de:"Attributionsmuster: Selbstzweifel — schlechte Ergebnisse führen zur Hinterfragung der Urteilsfähigkeit",
      }});
    }
  }

  // IRM-05 alerts
  if (mirrorProfile.irm05) {
    const { coupling, inertia, revers, bias } = mirrorProfile.irm05;
    if (coupling >= 18) {
      alerts.push({ type:"irm05", color:"#f87171", text:{
        zh:"IRM-05：耦合风险高——决策失效可能快速传播到相关系统",
        en:"IRM-05: High coupling risk — decision failure may propagate rapidly to connected systems",
        de:"IRM-05: Hohes Kopplungsrisiko — Entscheidungsversagen könnte sich schnell ausbreiten",
      }});
    }
    if (inertia >= 18) {
      alerts.push({ type:"irm05", color:"#f87171", text:{
        zh:"IRM-05：调整窗口关闭中——惯性积累，退出成本正在快速上升",
        en:"IRM-05: Adjustment window closing — inertia accumulating, exit cost rising rapidly",
        de:"IRM-05: Anpassungsfenster schließt sich — Trägheit akkumuliert, Ausstiegskosten steigen schnell",
      }});
    }
    if (bias >= 21) {
      alerts.push({ type:"irm05", color:"#a78bfa", text:{
        zh:"IRM-05：偏误激活高——评估过程本身可能已被污染",
        en:"IRM-05: High bias activation — the evaluation process itself may be contaminated",
        de:"IRM-05: Hohe Verzerrungsaktivierung — der Bewertungsprozess selbst könnte kontaminiert sein",
      }});
    }
  }

  // Decision score alerts
  if (decisionScore < 50 && irm) {
    alerts.push({ type:"decision", color:"#fbbf24", text:{
      zh:`决策结构风险：锁定 ${s.lockIn??'—'} · 脆弱性 ${s.fragility??'—'} · 未来自由度 ${s.futureFreedom??'—'}`,
      en:`Decision structure risk: Lock-in ${s.lockIn??'—'} · Fragility ${s.fragility??'—'} · Future Freedom ${s.futureFreedom??'—'}`,
      de:`Entscheidungsstrukturrisiko: Bindung ${s.lockIn??'—'} · Fragilität ${s.fragility??'—'} · Zukunftsfreiheit ${s.futureFreedom??'—'}`,
    }});
  }

  // Recommendations based on completed modules
  const recommendations: Array<Record<Lang, string>> = [];
  const missing = ["irm-01","irm-02","irm-03","irm-04"].filter(m => !completedModules.includes(m));

  if (missing.length > 0) {
    recommendations.push({
      text: {
        zh: `建议完成 ${missing[0]} 以获得完整的认知操作系统图谱`,
        en: `Complete ${missing[0]} for a complete cognitive operating system profile`,
        de: `Schließen Sie ${missing[0]} für ein vollständiges kognitives Betriebssystemprofil ab`,
      },
      href: `/mirror/${missing[0]}`,
    });
  }

  if (completedModules.includes("irm-04") && !completedModules.includes("irm-05")) {
    recommendations.push({
      text: {
        zh: "运行 IRM-05 对当前具体决策进行风险架构分析",
        en: "Run IRM-05 to analyse the risk architecture of your current specific decision",
        de: "Führen Sie IRM-05 aus, um die Risikoarchitektur Ihrer aktuellen Entscheidung zu analysieren",
      },
      href: "/mirror/irm-05",
    });
  }

  if (mirrorScore < 60 && sandbox.length === 0) {
    recommendations.push({
      text: {
        zh: "认知状态偏低——进入 Sandbox 进行针对性训练",
        en: "Cognitive state is low — enter Sandbox for targeted training",
        de: "Kognitiver Zustand niedrig — Sandbox für gezieltes Training betreten",
      },
      href: "/sandbox",
    });
  }

  if (mirrorProfile.irm01?.driver === "loss_aversion" && mirrorProfile.irm03?.confirmation === "high") {
    recommendations.push({
      text: {
        zh: "⚠ 驱动力-信息处理耦合警告：损失厌恶 × 高确认偏误 = 系统性过滤反向信号",
        en: "⚠ Drive-processing coupling: loss aversion × high confirmation bias = filters counter-signals",
        de: "⚠ Treiber-Verarbeitungs-Kopplung: Verlustaversion × hoher Bestätigungsbias",
      },
      href: "/mirror/irm-03",
    });
  }

  return {
    readinessScore,
    readinessLevel,
    mirrorScore,
    decisionScore,
    capabilityScore,
    headline: headlines[readinessLevel],
    alerts,
    recommendations,
    mirrorProfile,
    completedModules,
  };
}
