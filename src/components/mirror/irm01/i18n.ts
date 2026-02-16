import type { Lang } from "@/lib/irm01";

type Dict = Record<string, any>;

export const IRM_COPY: Record<Lang, Dict> = {
  en: {
    start: {
      title: "Decision Check Session",
      sub: "This check reflects decision conditions, not personal traits or intentions.",
      bullets: ["You can stop at any time.", "No personal data is stored."],
      cta: "Begin",
    },
    m1: {
      title: "Decision Pace & Pressure",
      sub: "Check whether urgency or emotional acceleration is shaping the situation.",
      items: [
        ["urgent_framing", "The decision is framed as urgent or time-critical"],
        ["now_or_never", "There is repeated emphasis on “now or never”"],
        ["uncertainty_stigmatized", "Uncertainty is treated as delay or lack of commitment"],
        ["emotional_language_dominant", "Emotional language dominates recent discussions"],
        ["pressure_before_info", "There is pressure to conclude before full information is available"],
      ],
      hint: "Selecting items does not block decisions. It only reflects pace conditions.",
      next: "Continue",
    },
    m2: {
      title: "Influence & Consequences",
      sub: "Check whether decision influence and consequence-bearing are aligned.",
      q1: "Who has primary decision authority?",
      q2: "Who bears the immediate consequences?",
      q3: "Who bears the long-term consequences?",
      next: "Continue",
    },
    m3: {
      title: "Exit & Reversibility",
      sub: "Check whether reversal or exit is realistically available if outcomes are unfavorable.",
      q1: "Can the decision be reversed within 6–12 months without severe damage?",
      q2: "Would reversal threaten livelihoods, legal status, or core operational survival?",
      q3: "Would exiting this decision lead to moral, political, or reputational punishment?",
      next: "Continue",
    },
    m4: {
      title: "Polarization Signals",
      sub: "These signals indicate whether disagreement is shifting into escalation.",
      items: [
        ["emotional_tone_intensified", "Emotional tone has intensified"],
        ["language_simplified_binary", "Language has become simplified or binary"],
        ["responsibility_abstracted", "Responsibility is framed abstractly (e.g. “circumstances”)"],
        ["neutrality_stigmatized", "Neutral or cautious positions are stigmatized"],
        ["speed_over_deliberation", "Decision speed is emphasized over deliberation"],
      ],
      next: "Continue",
    },
    summary: {
      title: "Decision Condition Summary",
      sub: "This summary reflects whether current conditions are suitable for proceeding with irreversible decisions.",
      foot:
        "This output does not judge the decision itself. It reflects whether proceeding now may amplify irreversible harm.",
      restart: "Restart",
      export: "Export (JSON)",
    },
    common: {
      back: "Back",
      cancel: "Cancel",
      yes: "Yes",
      no: "No",
      unsure: "Unsure",
      proceedable: "Proceedable (Current Conditions)",
      cooling: "Cooling Recommended",
      safeguards: "Safeguards Required",
      proceedable_desc: "Current conditions do not indicate elevated irreversible risk.",
      cooling_desc: "Conditions suggest acceleration or misalignment. Slower pacing may reduce irreversible risk.",
      safeguards_desc:
        "Current conditions are not suitable for irreversible decisions. Protective measures should be activated.",
    },
  },

  de: {
    start: {
      title: "Decision Check Session",
      sub: "Dieser Check spiegelt Entscheidungsbedingungen – nicht Persönlichkeit oder Absichten.",
      bullets: ["Du kannst jederzeit stoppen.", "Es werden keine personenbezogenen Daten gespeichert."],
      cta: "Beginnen",
    },
    m1: {
      title: "Tempo & Druck",
      sub: "Prüfe, ob Dringlichkeit oder emotionale Beschleunigung die Situation prägt.",
      items: [
        ["urgent_framing", "Die Entscheidung wird als dringend / zeitkritisch gerahmt"],
        ["now_or_never", "Es wird wiederholt „jetzt oder nie“ betont"],
        ["uncertainty_stigmatized", "Unsicherheit gilt als Verzögerung oder mangelnde Loyalität"],
        ["emotional_language_dominant", "Emotionale Sprache dominiert die Diskussion"],
        ["pressure_before_info", "Es gibt Druck, bevor ausreichende Informationen vorliegen"],
      ],
      hint: "Auswahl blockiert nichts. Sie spiegelt nur die Tempo-Bedingungen.",
      next: "Weiter",
    },
    m2: {
      title: "Einfluss & Konsequenzen",
      sub: "Prüfe, ob Entscheidungseinfluss und Konsequenz-Träger zusammenfallen.",
      q1: "Wer hat die primäre Entscheidungshoheit?",
      q2: "Wer trägt die unmittelbaren Konsequenzen?",
      q3: "Wer trägt die langfristigen Konsequenzen?",
      next: "Weiter",
    },
    m3: {
      title: "Exit & Reversibilität",
      sub: "Prüfe, ob Umkehr oder Exit realistisch möglich ist, falls es ungünstig läuft.",
      q1: "Kann die Entscheidung in 6–12 Monaten ohne schweren Schaden rückgängig gemacht werden?",
      q2: "Würde eine Umkehr Lebensgrundlagen, Rechtsstatus oder das operative Überleben gefährden?",
      q3: "Würde ein Exit moralisch/politisch/reputativ bestraft?",
      next: "Weiter",
    },
    m4: {
      title: "Polarisationssignale",
      sub: "Signale dafür, ob Dissens in eine Eskalation kippt.",
      items: [
        ["emotional_tone_intensified", "Emotionaler Ton hat sich verstärkt"],
        ["language_simplified_binary", "Sprache wurde vereinfacht oder binär"],
        ["responsibility_abstracted", "Verantwortung wird abstrakt gerahmt (z.B. „Umstände“)"],
        ["neutrality_stigmatized", "Neutralität/Vorsicht wird stigmatisiert"],
        ["speed_over_deliberation", "Tempo ist wichtiger als Abwägung"],
      ],
      next: "Weiter",
    },
    summary: {
      title: "Zusammenfassung der Bedingungen",
      sub: "Diese Zusammenfassung spiegelt, ob Bedingungen für irreversible Entscheidungen geeignet sind.",
      foot:
        "Dieses Ergebnis bewertet nicht die Entscheidung selbst. Es spiegelt, ob ein Weitergehen jetzt irreversible Schäden verstärken könnte.",
      restart: "Neustart",
      export: "Export (JSON)",
    },
    common: {
      back: "Zurück",
      cancel: "Abbrechen",
      yes: "Ja",
      no: "Nein",
      unsure: "Unsicher",
      proceedable: "Proceedable (Current Conditions)",
      cooling: "Cooling Recommended",
      safeguards: "Safeguards Required",
      proceedable_desc: "Aktuelle Bedingungen zeigen kein erhöhtes irreversibles Risiko.",
      cooling_desc: "Bedingungen deuten auf Beschleunigung oder Fehlanpassung hin. Langsamer kann Risiko senken.",
      safeguards_desc:
        "Aktuelle Bedingungen sind für irreversible Entscheidungen nicht geeignet. Schutzmechanismen sollten aktiviert werden.",
    },
  },

  zh: {
    start: {
      title: "决策会话",
      sub: "本检查只反映“决策条件”，不反映人格、动机或立场。",
      bullets: ["你可随时停止。", "不保存个人心理数据。"],
      cta: "开始",
    },
    m1: {
      title: "节奏与压力",
      sub: "检查：是否被紧迫感、压力或情绪加速推着走。",
      items: [
        ["urgent_framing", "决策被要求“尽快”或被描述为时间紧迫"],
        ["now_or_never", "反复出现“现在不做就来不及”的表达"],
        ["uncertainty_stigmatized", "不确定性被视为拖延或不忠"],
        ["emotional_language_dominant", "近期讨论情绪化语言明显增多"],
        ["pressure_before_info", "信息不足时仍被要求快速定案"],
      ],
      hint: "勾选不会阻止决策，只反映当前节奏条件。",
      next: "继续",
    },
    m2: {
      title: "影响力与后果",
      sub: "检查：决策影响力与后果承担者是否对齐。",
      q1: "谁拥有主要决策权？",
      q2: "谁承担直接后果？",
      q3: "谁承担长期后果？",
      next: "继续",
    },
    m3: {
      title: "退出与可逆性",
      sub: "检查：当结果不利时，是否存在现实可用的撤回/退出路径。",
      q1: "是否可在 6–12 个月内撤回且不造成严重损害？",
      q2: "撤回是否会威胁生计、法律身份或组织生存？",
      q3: "退出是否会带来道德/政治/声誉惩罚？",
      next: "继续",
    },
    m4: {
      title: "极化信号",
      sub: "信号提示：分歧是否正在进入系统性升级。",
      items: [
        ["emotional_tone_intensified", "情绪密度明显上升"],
        ["language_simplified_binary", "语言变得简化或二元化"],
        ["responsibility_abstracted", "责任被抽象化（“形势所迫”等）"],
        ["neutrality_stigmatized", "中立/谨慎被道德化或污名化"],
        ["speed_over_deliberation", "速度被强调高于审慎讨论"],
      ],
      next: "继续",
    },
    summary: {
      title: "条件汇总",
      sub: "该汇总反映：当前条件是否适合推进不可逆决策。",
      foot: "该输出不评价决策本身，只反映：此刻继续是否可能把错误放大为不可承受的不可逆伤害。",
      restart: "重来",
      export: "导出（JSON）",
    },
    common: {
      back: "返回",
      cancel: "取消",
      yes: "是",
      no: "否",
      unsure: "不确定",
      proceedable: "☐ 可继续（当前条件）",
      cooling: "☐ 建议冷却 / 降速",
      safeguards: "☐ 必须进入防护流程",
      proceedable_desc: "当前条件未显示出明显的不可逆风险升高信号。",
      cooling_desc: "条件提示存在加速或错位。减速可能降低不可逆风险。",
      safeguards_desc: "当前条件不适合推进不可逆决策。应当启动防护机制。",
    },
  },
};

export const OPTIONS = {
  authority: [
    ["board_executive", { en: "Board / Executive", de: "Board / Executive", zh: "董事会/高层" }],
    ["management", { en: "Management", de: "Management", zh: "管理层" }],
    ["committee", { en: "Committee", de: "Komitee", zh: "委员会" }],
    ["unclear", { en: "Unclear", de: "Unklar", zh: "不确定" }],
  ],
  bearer: [
    ["decision_makers", { en: "Decision-makers", de: "Entscheider", zh: "决策者" }],
    ["employees", { en: "Employees", de: "Mitarbeitende", zh: "员工" }],
    ["users_clients", { en: "Users / Clients", de: "Nutzer/Kunden", zh: "用户/客户" }],
    ["third_parties", { en: "Third parties", de: "Dritte", zh: "第三方" }],
    ["society_external", { en: "Society / External", de: "Gesellschaft/Extern", zh: "社会/外部" }],
    ["unclear", { en: "Unclear", de: "Unklar", zh: "不确定" }],
  ],
} as const;

