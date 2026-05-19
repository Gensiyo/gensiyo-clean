// app/api/irm09/analyze/route.ts
import { NextResponse } from "next/server";

type Lang = "zh" | "en" | "de";

const TEMPLATES: Record<string, Record<string, number>> = {
  "career": { timeHorizon:4, reversibility:3, dependency:3, resourceCommitment:3, skillTransferability:2, environmentalUncertainty:3 },
  "house": { timeHorizon:5, reversibility:4, dependency:4, resourceCommitment:5, skillTransferability:1, environmentalUncertainty:3 },
  "investment": { timeHorizon:4, reversibility:3, dependency:3, resourceCommitment:4, skillTransferability:2, environmentalUncertainty:4 },
  "relocation": { timeHorizon:4, reversibility:3, dependency:3, resourceCommitment:4, skillTransferability:2, environmentalUncertainty:3 },
  "education": { timeHorizon:4, reversibility:2, dependency:3, resourceCommitment:3, skillTransferability:3, environmentalUncertainty:2 },
  "startup": { timeHorizon:4, reversibility:4, dependency:4, resourceCommitment:5, skillTransferability:3, environmentalUncertainty:5 },
  "org_strategy": { timeHorizon:5, reversibility:4, dependency:4, resourceCommitment:5, skillTransferability:2, environmentalUncertainty:4 },
  "market_entry": { timeHorizon:4, reversibility:3, dependency:3, resourceCommitment:4, skillTransferability:2, environmentalUncertainty:4 },
  "tech_decision": { timeHorizon:3, reversibility:3, dependency:4, resourceCommitment:3, skillTransferability:3, environmentalUncertainty:4 },
  "custom": { timeHorizon:3, reversibility:3, dependency:3, resourceCommitment:3, skillTransferability:3, environmentalUncertainty:3 },
};

const REASONING: Record<Lang, Record<string, string[]>> = {
  zh: {
    timeHorizon: ["影响时间较短","影响时间中等","影响时间较长","影响时间很长","影响时间极长"],
    reversibility: ["较容易撤回","撤回需要代价","撤回困难","极难撤回","几乎不可逆"],
    dependency: ["依赖高度分散","有一定集中","依赖较集中","高度依赖单一","极度单一依赖"],
    resourceCommitment: ["轻度资源投入","中等资源投入","较重资源投入","大量资源投入","全力押注"],
    skillTransferability: ["技能高度通用","技能较通用","技能可迁移","技能较专业","技能极度专业"],
    environmentalUncertainty: ["环境非常稳定","环境较稳定","环境有波动","环境较不稳定","环境高度波动"],
  },
  en: {
    timeHorizon: ["Short-term impact","Medium-term impact","Longer-term impact","Long-term impact","Very long-term impact"],
    reversibility: ["Easily reversible","Reversible with cost","Difficult to reverse","Very hard to undo","Nearly irreversible"],
    dependency: ["Highly diversified","Somewhat concentrated","Moderately concentrated","Highly concentrated","Single dependency"],
    resourceCommitment: ["Light commitment","Moderate commitment","Significant commitment","Heavy commitment","All-in commitment"],
    skillTransferability: ["Highly transferable","Mostly transferable","Partially transferable","Specialised","Highly specialised"],
    environmentalUncertainty: ["Very stable","Mostly stable","Some volatility","Unstable","Highly volatile"],
  },
  de: {
    timeHorizon: ["Kurzfristige Auswirkung","Mittelfristige Auswirkung","Längerfristige Auswirkung","Langfristige Auswirkung","Sehr langfristige Auswirkung"],
    reversibility: ["Leicht umkehrbar","Umkehrbar mit Kosten","Schwer umkehrbar","Sehr schwer umkehrbar","Nahezu irreversibel"],
    dependency: ["Stark diversifiziert","Etwas konzentriert","Mäßig konzentriert","Stark konzentriert","Einzelne Abhängigkeit"],
    resourceCommitment: ["Geringes Engagement","Moderates Engagement","Erhebliches Engagement","Starkes Engagement","Volles Engagement"],
    skillTransferability: ["Sehr übertragbar","Überwiegend übertragbar","Teilweise übertragbar","Spezialisiert","Sehr spezialisiert"],
    environmentalUncertainty: ["Sehr stabil","Überwiegend stabil","Etwas volatil","Instabil","Sehr volatil"],
  },
};

const SUMMARIES: Record<Lang, Record<string, string>> = {
  zh: {
    career: "职业转型具有中等锁定性，技能可迁移性是关键缓冲。",
    house: "房产决策高度锁定，资源投入大，需要谨慎评估退出路径。",
    investment: "资产配置面临环境不确定性，分散化是核心保护策略。",
    relocation: "地理迁移影响深远，社会网络重建是最难量化的成本。",
    education: "教育决策可逆性相对较高，但时间机会成本不可忽视。",
    startup: "创业是高锁定、高不确定的决策，退出路径设计至关重要。",
    org_strategy: "组织战略影响深远，资源投入大，错误代价高。",
    market_entry: "市场进入需要平衡资源投入与环境不确定性。",
    tech_decision: "技术决策存在路径依赖风险，需要评估未来迁移成本。",
    custom: "这个决策的核心风险在于可逆性与资源投入的平衡。",
  },
  en: {
    career: "Career transition has moderate lock-in; skill transferability is the key buffer.",
    house: "Property decision is highly locked-in with heavy resource commitment.",
    investment: "Investment faces environmental uncertainty; diversification is key protection.",
    relocation: "Relocation has deep long-term impact; social network rebuilding is hardest to quantify.",
    education: "Education has relatively higher reversibility, but opportunity cost matters.",
    startup: "Startup is high lock-in, high uncertainty; exit path design is critical.",
    org_strategy: "Organisational strategy has deep impact; error costs are high.",
    market_entry: "Market entry requires balancing resource commitment and uncertainty.",
    tech_decision: "Tech decisions carry path dependency risk; future migration costs need assessment.",
    custom: "Core risk lies in balancing reversibility with resource commitment.",
  },
  de: {
    career: "Karrieretransition hat mittleres Lock-in; Fertigkeitsübertragbarkeit ist der Hauptpuffer.",
    house: "Immobilienentscheidung ist stark gesperrt mit hohem Ressourceneinsatz.",
    investment: "Investition steht vor Umweltunsicherheit; Diversifikation ist der Schlüsselschutz.",
    relocation: "Umzug hat tiefgreifende Langzeitwirkung; Netzwerkaufbau ist schwer zu quantifizieren.",
    education: "Bildung hat relativ höhere Umkehrbarkeit, aber Opportunitätskosten zählen.",
    startup: "Startup ist hohes Lock-in, hohe Unsicherheit; Exit-Pfad-Design ist entscheidend.",
    org_strategy: "Organisationsstrategie hat tiefe Wirkung; Fehlerkosten sind hoch.",
    market_entry: "Markteintritt erfordert Balance zwischen Ressourceneinsatz und Unsicherheit.",
    tech_decision: "Technologieentscheidungen tragen Pfadabhängigkeitsrisiko.",
    custom: "Kernrisiko liegt im Ausbalancieren von Umkehrbarkeit und Ressourceneinsatz.",
  },
};

function adjustByContext(base: Record<string, number>, context: string): Record<string, number> {
  const result = { ...base };
  const c = context.toLowerCase();

  if (c.includes("year") || c.includes("年") || c.includes("long") || c.includes("长期")) {
    result.timeHorizon = Math.min(5, result.timeHorizon + 1);
  }
  if (c.includes("irrevers") || c.includes("不可逆") || c.includes("permanent") || c.includes("永久")) {
    result.reversibility = Math.min(5, result.reversibility + 1);
  }
  if (c.includes("risk") || c.includes("风险") || c.includes("uncertain") || c.includes("不确定")) {
    result.environmentalUncertainty = Math.min(5, result.environmentalUncertainty + 1);
  }
  if (c.includes("all") || c.includes("全部") || c.includes("everything") || c.includes("一切")) {
    result.resourceCommitment = Math.min(5, result.resourceCommitment + 1);
  }
  if (c.includes("revers") || c.includes("可逆") || c.includes("flexible") || c.includes("灵活")) {
    result.reversibility = Math.max(1, result.reversibility - 1);
  }

  return result;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { template, context, lang: rawLang } = body;
    const lang: Lang = rawLang === "zh" || rawLang === "de" ? rawLang : "en";

    const slug = (template ?? "custom").replace("-decision", "").replace("_", "_");
    const baseKey = Object.keys(TEMPLATES).find(k => slug.includes(k)) ?? "custom";
    const base = TEMPLATES[baseKey] ?? TEMPLATES.custom;
    const scores = context ? adjustByContext(base, context) : base;

    const reasoning: Record<string, string> = {};
    const r = REASONING[lang];
    for (const key of Object.keys(scores)) {
      const idx = Math.min(4, Math.max(0, (scores[key] ?? 3) - 1));
      reasoning[key] = r[key]?.[idx] ?? "";
    }

    const summary = SUMMARIES[lang][baseKey] ?? SUMMARIES[lang].custom;

    return NextResponse.json({ ...scores, reasoning, summary });
  } catch (e) {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
