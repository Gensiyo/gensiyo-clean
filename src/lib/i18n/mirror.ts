// src/lib/i18n/mirror.ts
import type { Lang } from "@/lib/mdx";

export type MirrorHomeDict = {
  title: string;
  philosophy: string;
  meta: string;
  micro: string;
  ctaStart: string;
  ctaFoundation: string;

  card1Title: string;
  card1Body: string;
  card2Title: string;
  card2Body: string;
  card3Title: string;
  card3Body: string;

  footerHint: string;
};

export type IRM01IntroDict = {
  brandLine: string;
  title: string;
  subtitle: string;

  whatTitle: string;
  whatBody: string;

  boundaryTitle: string;
  boundaryBody: string;

  exitTitle: string;
  exitBody: string;

  startTitle: string;
  startBody: string;

  begin: string;
  whatIsIrreversible: string;
  back: string;

  disclaimer: string;
};

export function getMirrorHomeDict(lang: Lang): MirrorHomeDict {
  if (lang === "de") {
    return {
      title: "Mirror",
      philosophy: "Vor irreversiblen Schritten: Bedingungen prüfen, nicht Menschen.",
      meta: "IRM-01 · Irreversible Risk Mirror",
      micro: "2–3 Minuten. Status nur. Keine Scores.",
      ctaStart: "2-Minuten-Check starten →",
      ctaFoundation: "Was ist „irreversibler Schaden“? →",

      card1Title: "Kein Test",
      card1Body: "Keine Diagnose. Keine Labels. Nur Bedingungen, die Entscheidungssicherheit beeinflussen.",
      card2Title: "Warum das zählt",
      card2Body: "Irreversibilität ignoriert Absicht, Durchschnitt und Tempo. Sie zählt nur Schaden.",
      card3Title: "Was als Nächstes passiert",
      card3Body: "Nach dem Check kannst du deine Cognitive Map öffnen und den sichersten Einstieg wählen.",

      footerHint: "Ein kognitiver Sicherheits-Spiegel — für Ruhe, nicht Vergleich.",
    };
  }

  if (lang === "zh") {
    return {
      title: "Mirror",
      philosophy: "在不可逆之前：检查条件，而不是评判人。",
      meta: "IRM-01 · Irreversible Risk Mirror",
      micro: "2–3 分钟。仅状态，不显示分数。",
      ctaStart: "开始 2 分钟检查 →",
      ctaFoundation: "什么是“不可逆伤害”？ →",

      card1Title: "不是测试",
      card1Body: "不诊断、不贴标签。只反映影响决策安全的条件。",
      card2Title: "为何重要",
      card2Body: "不可逆不看意图、不看平均、不看速度——只看伤害是否无法修复。",
      card3Title: "接下来做什么",
      card3Body: "完成检查后，打开 Cognitive Map，系统会标亮你的瓶颈与安全起步点。",

      footerHint: "这是认知安全镜像：为宁静，不为比较。",
    };
  }

  return {
    title: "Mirror",
    philosophy: "Before irreversible steps: check conditions, not people.",
    meta: "IRM-01 · Irreversible Risk Mirror",
    micro: "2–3 minutes. Status only. No scores.",
    ctaStart: "Start the 2-minute check →",
    ctaFoundation: "What is “irreversible harm”? →",

    card1Title: "Not a test",
    card1Body: "No diagnosis. No labels. Only conditions that affect decision safety.",
    card2Title: "Why it matters",
    card2Body: "Irreversibility ignores intent, averages, and speed. It only cares about damage.",
    card3Title: "What happens next",
    card3Body: "After the check, open your Cognitive Map to see the safest starting point.",

    footerHint: "A cognitive safety mirror — designed for calm, not comparison.",
  };
}

export function getIRM01IntroDict(lang: Lang): IRM01IntroDict {
  if (lang === "de") {
    return {
      brandLine: "GEN-Cog-Mirror™",
      title: "Irreversible Risk Mirror · IRM-01",
      subtitle: "2–3 Minuten. Status nur. Entwickelt, um Entscheidungen vor Irreversibilität zu verlangsamen.",

      whatTitle: "Was das ist",
      whatBody:
        "Dieser Check spiegelt Entscheidungsbedingungen wider, nicht Menschen. Er bewertet keine Absicht, ordnet keine Persönlichkeit ein und sagt dir nicht, was du entscheiden sollst.",

      boundaryTitle: "Grenznotiz",
      boundaryBody:
        "Dieser Spiegel ist dafür da, Entscheidungen zu verlangsamen — nicht sie zu rechtfertigen. Er darf nicht benutzt werden, um Zustimmung zu erzwingen oder Schuld zuzuweisen.",

      exitTitle: "Exit-Prinzip",
      exitBody:
        "Wenn du dich gedrängt, gehetzt oder unsicher fühlst: Pause. Du kannst ohne Nachteil aussteigen.",

      startTitle: "Start",
      startBody: "Du erhältst eine Stabilitätsprüfung, eine Risiko-Flagge und einen sicheren nächsten Schritt.",

      begin: "IRM-01 starten →",
      whatIsIrreversible: "Was ist „irreversibler Schaden“? →",
      back: "Zurück →",

      disclaimer: "Hinweis: Keine medizinische, rechtliche oder psychologische Diagnose.",
    };
  }

  if (lang === "zh") {
    return {
      brandLine: "GEN-Cog-Mirror™",
      title: "Irreversible Risk Mirror · IRM-01",
      subtitle: "2–3 分钟。仅状态，不显示分数。用于在不可逆前放慢决策。",

      whatTitle: "这是什么",
      whatBody:
        "这项检查反映的是“决策条件”，不是“人的好坏”。它不评判意图、不评估人格，也不会告诉你该做什么决定。",

      boundaryTitle: "边界说明",
      boundaryBody:
        "这个镜像是用来放慢决策，而不是用来为决策辩护。不得用于施压达成一致或分配责任。",

      exitTitle: "退出原则",
      exitBody:
        "如果你感到被催促、被迫或不安全：先暂停。你可以无代价退出。",

      startTitle: "开始",
      startBody: "你将得到：稳定性检查、风险旗标，以及一个安全的下一步。",

      begin: "开始 IRM-01 →",
      whatIsIrreversible: "什么是“不可逆伤害”？ →",
      back: "返回 →",

      disclaimer: "提示：这不是医疗/法律/心理诊断工具。",
    };
  }

  return {
    brandLine: "GEN-Cog-Mirror™",
    title: "Irreversible Risk Mirror · IRM-01",
    subtitle: "2–3 minutes. Status only. Designed to slow decisions before they become irreversible.",

    whatTitle: "What this is",
    whatBody:
      "This check reflects decision conditions, not people. It does not judge intent, rate personality, or tell you what to decide.",

    boundaryTitle: "Boundary note",
    boundaryBody:
      "This mirror is designed to slow decisions, not justify them. It should not be used to pressure agreement or assign blame.",

    exitTitle: "Exit principle",
    exitBody:
      "If you feel pushed, rushed, or unsafe: pause. You can exit without penalty.",

    startTitle: "Start",
    startBody: "You’ll receive a stability check, a risk flag, and a safe next step.",

    begin: "Begin IRM-01 →",
    whatIsIrreversible: "What is “irreversible harm”? →",
    back: "Back →",

    disclaimer: "Note: This is not medical, legal, or psychological diagnosis.",
  };
}

