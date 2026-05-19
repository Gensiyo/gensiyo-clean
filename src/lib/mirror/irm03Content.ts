import type { Lang } from "@/lib/lang";

export const mirrorIRM03Content: Record<Lang, {
  title: string;
  subtitle: string;
  questions: {
    emotional: string;
    cognitive: string;
    resilience: string;
  };
  descriptions: {
    emotional: string;
    cognitive: string;
    resilience: string;
  };
}> = {
  zh: {
    title: "IRM-03 — 认知稳定性",
    subtitle: "评估你的认知系统稳定程度（S）",
    questions: {
      emotional: "你现在的情绪稳定度如何？",
      cognitive: "你觉得当前的认知负荷如何？",
      resilience: "你对当前任务的调整能力如何？"
    },
    descriptions: {
      emotional: "情绪波动强度、压力下的情绪控制能力",
      cognitive: "信息处理负荷、多任务处理压力",
      resilience: "元认知能力、自我调整能力、恢复能力"
    }
  },
  
  en: {
    title: "IRM-03 — Cognitive Stability",
    subtitle: "Assess your cognitive system stability (S)",
    questions: {
      emotional: "How stable is your emotional state now?",
      cognitive: "How would you rate your current cognitive load?",
      resilience: "How well can you adjust to the current task?"
    },
    descriptions: {
      emotional: "Emotional volatility, stress emotion control",
      cognitive: "Information processing load, multitasking pressure",
      resilience: "Meta-cognitive ability, self-adjustment, recovery capability"
    }
  },
  
  de: {
    title: "IRM-03 — Kognitive Stabilität",
    subtitle: "Bewerten Sie Ihre kognitive Systemstabilität (S)",
    questions: {
      emotional: "Wie stabil ist Ihr emotionaler Zustand jetzt?",
      cognitive: "Wie würden Sie Ihre aktuelle kognitive Belastung bewerten?",
      resilience: "Wie gut können Sie sich an die aktuelle Aufgabe anpassen?"
    },
    descriptions: {
      emotional: "Emotionale Volatilität, Stress-Emotionskontrolle",
      cognitive: "Informationsverarbeitungsbelastung, Multitasking-Druck",
      resilience: "Metakognitive Fähigkeit, Selbstanpassung, Erholungsfähigkeit"
    }
  }
};
