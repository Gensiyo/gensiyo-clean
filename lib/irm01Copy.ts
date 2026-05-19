// src/lib/irm01Copy.ts
export type Lang = "en" | "de" | "zh";

export const IRM_COPY = {
  en: {
    product: "GEN-Cog-Mirror™",
    subtitle: "Irreversible Risk Mirror · IRM-01",
    startTitle: "Decision Risk Mirror",
    startSub:
      "A quiet system for checking whether it is safe to proceed with an irreversible decision.",
    whatIs: "What this is",
    whatIsBody:
      "This check reflects decision conditions, not people. It does not judge intent, rate personality, or tell you what to decide.",
    boundary: "Boundary note",
    boundaryBody:
      "This mirror is designed to slow decisions, not justify them. It should not be used to pressure agreement or assign blame.",
    begin: "Begin",
    reset: "Reset",

    m1Title: "Decision Pace & Pressure",
    m1Sub: "These items reflect urgency, pressure, and emotional acceleration.",
    m1a: "The decision is framed as urgent or time-critical",
    m1b: "There is repeated emphasis on “now or never”",
    m1c: "Uncertainty is treated as delay or lack of commitment",
    m1d: "Emotional language dominates recent discussions",
    m1e: "There is pressure to conclude before full information is available",
    paceStable: "Pace appears stable.",
    paceAccel: "Decision pace is accelerating. Slower conditions may improve clarity.",
    paceHigh:
      "High acceleration detected. This condition is not suitable for irreversible decisions.",

    m2Title: "Influence & Consequences",
    m2Sub: "This checks whether decision influence and consequence-bearing are aligned.",
    qAuthority: "Who has primary decision authority?",
    qDirect: "Who bears the immediate consequences?",
    qLong: "Who bears the long-term consequences?",
    aligned: "Influence and consequences appear aligned.",
    partial: "Partial responsibility mismatch detected.",
    mismatch:
      "Decision influence and consequences are significantly misaligned. Risk is often underestimated in this condition.",

    m3Title: "Exit & Reversibility",
    m3Sub:
      "These items check whether reversal or exit is realistically available if outcomes are unfavorable.",
    qR1: "Can the decision be reversed within 6–12 months without severe damage?",
    qR2: "Would reversal threaten livelihoods, legal status, or core survival?",
    qR3: "Would exiting this decision lead to moral, political, or reputational punishment?",
    revOk: "Reversal appears feasible.",
    revCost: "Reversal is possible but costly.",
    revNo: "Practical exit or reversal is not available. Irreversible risk conditions detected.",

    m4Title: "Polarization Signals",
    m4Sub: "These signals indicate whether disagreement is shifting into system-level escalation.",
    p1: "Emotional tone has intensified",
    p2: "Language has become simplified or binary",
    p3: "Responsibility is framed abstractly (“circumstances”, “history”)",
    p4: "Neutral or cautious positions are stigmatized",
    p5: "Decision speed is emphasized over deliberation",
    polNormal: "Normal disagreement conditions.",
    polWarm: "Warming phase detected.",
    polRisk: "Escalation risk detected. System reversibility may be degrading.",

    gateTitle: "Decision Condition Summary",
    gateSub:
      "This summary reflects whether current conditions are suitable for proceeding with irreversible decisions.",
    proceedTitle: "☐ Proceedable (Current Conditions)",
    proceedBody: "Current conditions do not indicate elevated irreversible risk.",
    coolTitle: "☐ Cooling Recommended",
    coolBody: "Conditions suggest acceleration or misalignment. Slower pacing may reduce irreversible risk.",
    safeTitle: "☐ Safeguards Required",
    safeBody:
      "Current conditions are not suitable for irreversible decisions. Protective measures should be activated.",
    footerNote:
      "This output does not judge the decision itself. It reflects whether proceeding now may amplify irreversible harm.",
    back: "Back",
    cont: "Continue",
    refresh: "Refresh",
    export: "Export JSON",
    restart: "Restart",
  },

  de: {
    product: "GEN-Cog-Mirror™",
    subtitle: "Irreversible Risk Mirror · IRM-01",
    startTitle: "Entscheidungsrisiko-Spiegel",
    startSub:
      "Ein ruhiges System, das prüft, ob es sicher ist, mit einer irreversiblen Entscheidung fortzufahren.",
    whatIs: "Was das ist",
    whatIsBody:
      "Dieser Check spiegelt Entscheidungsbedingungen, nicht Personen. Er bewertet keine Absichten, erstellt keine Persönlichkeits-Scores und sagt dir nicht, was du entscheiden sollst.",
    boundary: "Grenz-Hinweis",
    boundaryBody:
      "Dieser Spiegel dient dazu, Entscheidungen zu verlangsamen – nicht sie zu rechtfertigen. Er darf nicht genutzt werden, um Zustimmung zu erzwingen oder Schuld zuzuweisen.",
    begin: "Start",
    reset: "Zurücksetzen",

    m1Title: "Tempo & Druck",
    m1Sub: "Diese Punkte spiegeln Dringlichkeit, Druck und emotionale Beschleunigung wider.",
    m1a: "Die Entscheidung wird als dringend oder zeitkritisch gerahmt",
    m1b: "Es gibt wiederholt „jetzt oder nie“-Rhetorik",
    m1c: "Ungewissheit wird als Verzögerung oder mangelndes Commitment interpretiert",
    m1d: "Emotionale Sprache dominiert die Diskussion",
    m1e: "Es gibt Druck, abzuschließen, bevor vollständige Informationen vorliegen",
    paceStable: "Das Tempo wirkt stabil.",
    paceAccel: "Das Tempo beschleunigt. Langsamere Bedingungen können Klarheit erhöhen.",
    paceHigh: "Hohe Beschleunigung erkannt. Diese Bedingung ist für irreversible Entscheidungen ungeeignet.",

    m2Title: "Einfluss & Folgen",
    m2Sub: "Prüft, ob Entscheidungseinfluss und Folgen-Trägerschaft ausgerichtet sind.",
    qAuthority: "Wer hat die primäre Entscheidungshoheit?",
    qDirect: "Wer trägt die unmittelbaren Folgen?",
    qLong: "Wer trägt die langfristigen Folgen?",
    aligned: "Einfluss und Folgen wirken ausgerichtet.",
    partial: "Teilweise Fehl-Ausrichtung erkannt.",
    mismatch:
      "Einfluss und Folgen sind deutlich fehl-ausgerichtet. Risiken werden unter dieser Bedingung oft unterschätzt.",

    m3Title: "Exit & Reversibilität",
    m3Sub: "Prüft, ob Umkehr oder Exit realistisch möglich ist, falls Ergebnisse ungünstig sind.",
    qR1: "Kann die Entscheidung innerhalb von 6–12 Monaten ohne schweren Schaden rückgängig gemacht werden?",
    qR2: "Würde eine Umkehr Lebensgrundlagen, Rechtsstatus oder das Überleben gefährden?",
    qR3: "Würde ein Exit moralisch, politisch oder reputativ bestraft?",
    revOk: "Umkehr wirkt machbar.",
    revCost: "Umkehr ist möglich, aber teuer.",
    revNo: "Praktischer Exit/Umkehr ist nicht verfügbar. Irreversible Risikobedingungen erkannt.",

    m4Title: "Polarisations-Signale",
    m4Sub: "Signale dafür, dass Dissens in systemische Eskalation kippt.",
    p1: "Der emotionale Ton hat sich intensiviert",
    p2: "Sprache wurde vereinfacht oder binär",
    p3: "Verantwortung wird abstrakt gerahmt („Umstände“, „Geschichte“)",
    p4: "Neutrale/vorsichtige Positionen werden stigmatisiert",
    p5: "Tempo wird über Abwägung gestellt",
    polNormal: "Normale Dissens-Bedingungen.",
    polWarm: "Aufwärmphase erkannt.",
    polRisk: "Eskalationsrisiko erkannt. Reversibilität kann abnehmen.",

    gateTitle: "Zusammenfassung der Bedingungen",
    gateSub: "Diese Zusammenfassung spiegelt, ob die Bedingungen für irreversible Entscheidungen geeignet sind.",
    proceedTitle: "☐ Fortsetzbar (aktuelle Bedingungen)",
    proceedBody: "Keine Hinweise auf erhöhtes irreversibles Risiko.",
    coolTitle: "☐ Abkühlen empfohlen",
    coolBody: "Beschleunigung oder Fehl-Ausrichtung erkennbar. Langsameres Vorgehen kann Risiko reduzieren.",
    safeTitle: "☐ Schutzmechanismen erforderlich",
    safeBody: "Bedingungen sind für irreversible Entscheidungen ungeeignet. Schutzmechanismen sollten aktiviert werden.",
    footerNote:
      "Dieses Ergebnis bewertet nicht die Entscheidung selbst. Es spiegelt, ob Fortfahren jetzt irreparablen Schaden verstärken könnte.",
    back: "Zurück",
    cont: "Weiter",
    refresh: "Aktualisieren",
    export: "JSON exportieren",
    restart: "Neu starten",
  },

  zh: {
    product: "GEN-Cog-Mirror™",
    subtitle: "不可逆风险镜像 · IRM-01",
    startTitle: "决策风险镜子",
    startSub: "一个安静的系统，用来检查：在不可逆决策前，现在是否适合继续推进。",
    whatIs: "它是什么",
    whatIsBody:
      "它反映的是“决策条件”，不是“你这个人”。不评判动机、不贴人格标签、不告诉你该选什么。",
    boundary: "边界提示",
    boundaryBody:
      "它用于减速，而不是为行动辩护。不得用于逼迫同意、加速结论或分配责任。",
    begin: "开始",
    reset: "重置",

    m1Title: "节奏与压力",
    m1Sub: "这些选项反映紧迫感、压力与情绪加速。",
    m1a: "决策被要求“尽快完成”或被定义为时间紧迫",
    m1b: "反复出现“现在不做就来不及”的叙事",
    m1c: "不确定性被视为拖延或不忠诚",
    m1d: "讨论中情绪语言占主导",
    m1e: "在信息不完整前被施压要求定案",
    paceStable: "节奏看起来稳定。",
    paceAccel: "节奏正在加速。更慢的条件可能带来更高的清晰度。",
    paceHigh: "检测到高强度加速：此状态不适合不可逆决策。",

    m2Title: "影响力与后果",
    m2Sub: "检查：决策影响力与后果承担者是否对齐。",
    qAuthority: "谁拥有主要决策权？",
    qDirect: "谁承担直接后果？",
    qLong: "谁承担长期后果？",
    aligned: "影响力与后果看起来对齐。",
    partial: "检测到部分错位。",
    mismatch: "影响力与后果明显错位：在这种条件下，风险往往被系统性低估。",

    m3Title: "退出与可逆性",
    m3Sub: "检查：若结果不利，现实中的退出/回滚是否存在。",
    qR1: "是否能在 6–12 个月内撤回且不造成严重损害？",
    qR2: "撤回是否会威胁生存、法律身份或核心运转？",
    qR3: "退出是否会遭遇道德/政治/声誉惩罚？",
    revOk: "回滚看起来可行。",
    revCost: "回滚可能存在，但成本较高。",
    revNo: "现实退出/回滚不可得：已进入不可逆风险条件。",

    m4Title: "极化信号",
    m4Sub: "检查：分歧是否正在走向系统级升级。",
    p1: "情绪密度明显上升",
    p2: "语言被简化为二元/阵营化",
    p3: "责任被抽象化（“形势/历史/大局”）",
    p4: "中立或谨慎被道德化/污名化",
    p5: "速度被当作压倒性理由",
    polNormal: "正常分歧条件。",
    polWarm: "检测到升温阶段。",
    polRisk: "检测到升级风险：系统回滚能力可能正在下降。",

    gateTitle: "决策条件汇总",
    gateSub: "该汇总反映：当前条件是否适合推进不可逆决策。",
    proceedTitle: "☐ 可继续（当前条件）",
    proceedBody: "当前条件未显示显著的不可逆风险上升。",
    coolTitle: "☐ 建议冷却",
    coolBody: "检测到加速或错位信号。减速可能降低不可逆风险。",
    safeTitle: "☐ 必须进入防护流程",
    safeBody: "当前条件不适合不可逆决策。应启动防护机制。",
    footerNote:
      "该输出不评判决策本身；它只反映：此刻推进是否会把错误放大到不可承受。",
    back: "返回",
    cont: "继续",
    refresh: "刷新",
    export: "导出 JSON",
    restart: "重新开始",
  },
} as const;

export function copy(lang: Lang) {
  return IRM_COPY[lang] ?? IRM_COPY.en;
}

