import type { Lang } from "@/lib/lang";

export type IRM01Driver =
  | "gain"
  | "loss"
  | "social"
  | "authority"
  | "curiosity"
  | "habit";

export type IRM01Level = "micro" | "meso" | "macro";

export const mirrorIRM01: Record<Lang, {
  title: string;
  subtitle: string;
  start: string;
  submit: string;
  selectLevel: string;
  
  levels: Record<IRM01Level, { name: string; desc: string; examples: string }>;
  
  primaryDriver: string;
  riskLevel: string;
  
  drivers: Record<IRM01Driver, { name: string; reason: string }>;
  
  questions: Array<{
    id: IRM01Driver;
    text: string;
    context: Record<IRM01Level, string>;
  }>;
  
  riskLevels: {
    low: string;
    medium: string;
    high: string;
    critical: string;
  };
}> = {
  zh: {
    title: "IRM-01 — 决策驱动力",
    subtitle: "识别主导你的内在吸引子（∇Φ）",
    start: "开始检测",
    submit: "查看结果",
    selectLevel: "选择决策层级",
    
    levels: {
      micro: {
        name: "Micro - 个人层面",
        desc: "可修正，影响范围小",
        examples: "例：养宠物、换工作、学习新技能"
      },
      meso: {
        name: "Meso - 组织/关系层面",
        desc: "难撤回，影响他人",
        examples: "例：创业、合伙、团队重组、结婚"
      },
      macro: {
        name: "Macro - 系统/制度层面",
        desc: "不可逆，系统性影响",
        examples: "例：政策制定、重大投资、战略转型"
      }
    },
    
    primaryDriver: "主导驱动力",
    riskLevel: "风险等级",
    
    drivers: {
      gain: { 
        name: "增益寻求", 
        reason: "追求积极结果可能掩盖下行风险。" 
      },
      loss: { 
        name: "损失规避", 
        reason: "对损失的恐惧会放大不可逆承诺。" 
      },
      social: { 
        name: "社会从众", 
        reason: "群体压力可能扭曲个人判断。" 
      },
      authority: { 
        name: "权威服从", 
        reason: "制度要求可能限制灵活性。" 
      },
      curiosity: { 
        name: "好奇探索", 
        reason: "探索冲动可能延迟必要决策。" 
      },
      habit: { 
        name: "习惯惯性", 
        reason: "路径依赖可能阻碍必要变革。" 
      },
    },
    
    questions: [
      {
        id: "gain",
        text: "我主要是为了获得积极结果和收益。",
        context: {
          micro: "个人层面的收益追求相对安全。",
          meso: "⚠️ 组织层面，过度追求收益可能忽视风险。",
          macro: "🔴 系统层面，单纯增益驱动可能造成结构失衡。"
        }
      },
      {
        id: "loss",
        text: "我主要是为了避免损失和麻烦。",
        context: {
          micro: "个人决策的损失规避相对安全，因为多数可以重来。",
          meso: "⚠️ 组织中过度规避可能错失增长机会，影响竞争力。",
          macro: "🔴 系统性防御决策容易锁死未来可能性，难以修正。"
        }
      },
      {
        id: "social",
        text: "我主要是为了符合团队或他人的期待。",
        context: {
          micro: "个人可以逐步调整与外部期待的关系。",
          meso: "⚠️ 组织中，外部压力可能导致过度迎合市场。",
          macro: "🔴 系统决策受外部压力主导会失去战略自主。"
        }
      },
      {
        id: "authority",
        text: "我主要是在遵循制度或程序要求。",
        context: {
          micro: "个人层面的制度遵守通常风险较低。",
          meso: "⚠️ 组织中，过度遵循程序可能阻碍创新。",
          macro: "🔴 系统层面，僵化的制度遵从会造成适应困难。"
        }
      },
      {
        id: "curiosity",
        text: "我主要是出于好奇和理解的需要。",
        context: {
          micro: "个人探索成本低，试错空间大。",
          meso: "⚠️ 组织中，过度探索可能延误执行时机。",
          macro: "🔴 系统层面，无限探索会造成决策瘫痪。"
        }
      },
      {
        id: "habit",
        text: "我主要是习惯性地重复以往的行为。",
        context: {
          micro: "个人习惯相对容易调整。",
          meso: "⚠️ 组织中，路径依赖可能阻碍必要变革。",
          macro: "🔴 系统层面，惯性思维会造成结构僵化。"
        }
      }
    ],
    
    riskLevels: {
      low: "🟢 低风险 - 相对安全",
      medium: "🟡 中等风险 - 需要注意",
      high: "🟠 高风险 - 建议暂缓",
      critical: "🔴 极高风险 - 强制暂停"
    }
  },
  
  en: {
    title: "IRM-01 — Decision Driver",
    subtitle: "Detect the dominant internal attractor",
    start: "Start Check",
    submit: "See Result",
    selectLevel: "Select Decision Level",
    
    levels: {
      micro: {
        name: "Micro - Personal",
        desc: "Reversible, small impact",
        examples: "e.g., pet, job change, learning"
      },
      meso: {
        name: "Meso - Organizational",
        desc: "Hard to reverse, affects others",
        examples: "e.g., startup, partnership, restructuring"
      },
      macro: {
        name: "Macro - Systemic",
        desc: "Irreversible, systemic impact",
        examples: "e.g., policy, major investment, transformation"
      }
    },
    
    primaryDriver: "Primary Driver",
    riskLevel: "Risk Level",
    
    drivers: {
      gain: { 
        name: "Gain Pursuit", 
        reason: "Pursuing gains may hide downside risks." 
      },
      loss: { 
        name: "Loss Avoidance", 
        reason: "Fear of loss amplifies irreversible commitments." 
      },
      social: { 
        name: "Social Conformity", 
        reason: "Group pressure may distort judgment." 
      },
      authority: { 
        name: "Authority Compliance", 
        reason: "Institutional requirements may limit flexibility." 
      },
      curiosity: { 
        name: "Curiosity", 
        reason: "Exploration may delay necessary decisions." 
      },
      habit: { 
        name: "Habit", 
        reason: "Path dependence may block change." 
      },
    },
    
    questions: [
      {
        id: "gain",
        text: "I'm mainly pursuing positive outcomes and gains.",
        context: {
          micro: "Personal gain pursuit is relatively safe.",
          meso: "⚠️ Org: excessive gain focus may ignore risks.",
          macro: "🔴 System: pure gain drive may cause imbalance."
        }
      },
      {
        id: "loss",
        text: "I'm mainly trying to avoid loss and trouble.",
        context: {
          micro: "Personal loss avoidance is safe - reversible.",
          meso: "⚠️ Org: excessive avoidance may miss growth.",
          macro: "🔴 System: defensive decisions lock possibilities."
        }
      },
      {
        id: "social",
        text: "I'm mainly meeting others' expectations.",
        context: {
          micro: "Personal expectations are adjustable.",
          meso: "⚠️ Org: pressure may lead to over-adaptation.",
          macro: "🔴 System: pressure-driven loses autonomy."
        }
      },
      {
        id: "authority",
        text: "I'm mainly following procedures.",
        context: {
          micro: "Personal compliance is usually low risk.",
          meso: "⚠️ Org: excessive procedure blocks innovation.",
          macro: "🔴 System: rigid compliance causes rigidity."
        }
      },
      {
        id: "curiosity",
        text: "I'm mainly driven by curiosity.",
        context: {
          micro: "Personal exploration has low cost.",
          meso: "⚠️ Org: over-exploration may delay execution.",
          macro: "🔴 System: endless exploration causes paralysis."
        }
      },
      {
        id: "habit",
        text: "I'm mainly repeating past behaviors.",
        context: {
          micro: "Personal habits are easy to adjust.",
          meso: "⚠️ Org: path dependence blocks change.",
          macro: "🔴 System: inertial thinking causes rigidity."
        }
      }
    ],
    
    riskLevels: {
      low: "🟢 Low Risk",
      medium: "🟡 Medium Risk",
      high: "🟠 High Risk",
      critical: "🔴 Critical Risk"
    }
  },
  
  de: {
    title: "IRM-01 — Entscheidungs-Treiber",
    subtitle: "Erkennt den dominanten Attraktor",
    start: "Check starten",
    submit: "Ergebnis ansehen",
    selectLevel: "Ebene wählen",
    
    levels: {
      micro: {
        name: "Micro - Persönlich",
        desc: "Korrigierbar, kleine Wirkung",
        examples: "z.B. Haustier, Jobwechsel, Lernen"
      },
      meso: {
        name: "Meso - Organisatorisch",
        desc: "Schwer rückgängig, betrifft andere",
        examples: "z.B. Gründung, Partnerschaft, Umstrukturierung"
      },
      macro: {
        name: "Macro - Systemisch",
        desc: "Irreversibel, systemische Wirkung",
        examples: "z.B. Politik, große Investition, Transformation"
      }
    },
    
    primaryDriver: "Primärer Treiber",
    riskLevel: "Risikostufe",
    
    drivers: {
      gain: { name: "Gewinnstreben", reason: "Gewinnsuche kann Risiken verdecken." },
      loss: { name: "Verlustvermeidung", reason: "Verlustangst verstärkt Commitments." },
      social: { name: "Soziale Konformität", reason: "Gruppendruck verzerrt Urteil." },
      authority: { name: "Autoritätsgehorsam", reason: "Institutionen begrenzen Flexibilität." },
      curiosity: { name: "Neugier", reason: "Exploration verzögert Entscheidungen." },
      habit: { name: "Gewohnheit", reason: "Pfadabhängigkeit blockiert Veränderung." },
    },
    
    questions: [
      { id: "gain", text: "Ich strebe hauptsächlich positive Ergebnisse an.", context: { micro: "Persönlich relativ sicher.", meso: "⚠️ Org: übermäßiger Fokus ignoriert Risiken.", macro: "🔴 System: reiner Gewinn verursacht Ungleichgewicht." }},
      { id: "loss", text: "Ich vermeide hauptsächlich Verluste.", context: { micro: "Persönlich sicher - umkehrbar.", meso: "⚠️ Org: übermäßige Vermeidung verpasst Wachstum.", macro: "🔴 System: defensive Entscheidungen sperren Möglichkeiten." }},
      { id: "social", text: "Ich erfülle hauptsächlich Erwartungen anderer.", context: { micro: "Persönlich anpassbar.", meso: "⚠️ Org: Druck führt zu Überanpassung.", macro: "🔴 System: druckgetrieben verliert Autonomie." }},
      { id: "authority", text: "Ich folge hauptsächlich Verfahren.", context: { micro: "Persönlich meist niedriges Risiko.", meso: "⚠️ Org: übermäßige Verfahren blockieren Innovation.", macro: "🔴 System: starre Compliance verursacht Starrheit." }},
      { id: "curiosity", text: "Ich bin hauptsächlich neugierig getrieben.", context: { micro: "Persönlich niedrige Kosten.", meso: "⚠️ Org: Überexploration verzögert Ausführung.", macro: "🔴 System: endlose Exploration verursacht Lähmung." }},
      { id: "habit", text: "Ich wiederhole hauptsächlich vergangene Verhaltensweisen.", context: { micro: "Persönlich leicht anpassbar.", meso: "⚠️ Org: Pfadabhängigkeit blockiert Veränderung.", macro: "🔴 System: träges Denken verursacht Starrheit." }}
    ],
    
    riskLevels: {
      low: "🟢 Niedriges Risiko",
      medium: "🟡 Mittleres Risiko",
      high: "🟠 Hohes Risiko",
      critical: "🔴 Kritisches Risiko"
    }
  }
};
