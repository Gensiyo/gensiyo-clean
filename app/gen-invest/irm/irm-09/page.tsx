'use client'
// app/gen-invest/irm/irm-09/page.tsx

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

type Lang = 'zh' | 'en' | 'de'
type Template = 'career' | 'house' | 'investment' | 'relocation' | 'education' | 'startup' | 'org_strategy' | 'market_entry' | 'tech_decision' | 'custom'
type Step = 'template' | 'scenario_a' | 'scenario_b' | 'result'
type FactorKey = 'timeHorizon' | 'reversibility' | 'dependency' | 'resourceCommitment' | 'skillTransferability' | 'environmentalUncertainty' | 'unknownCostExposure' | 'beneficiaryStability' | 'consciousCommitment'
type MetricKey = 'ff' | 'lr' | 'fg'

interface Scores { timeHorizon: number; reversibility: number; dependency: number; resourceCommitment: number; skillTransferability: number; environmentalUncertainty: number; unknownCostExposure: number; beneficiaryStability: number; consciousCommitment: number }
interface Scenario { name: string; description: string; scores: Scores }
interface Result { lockIn: number; futureFreedom: number; fragility: number; lockInQuality: number }

// ─── Benchmarks ───────────────────────────────────────────────────────────────

const BENCHMARKS: Record<Template, Record<MetricKey, [number,number]>> = {
  career:     { ff: [45,65], lr: [35,55], fg: [30,55] },
  house:      { ff: [30,50], lr: [55,75], fg: [25,50] },
  investment: { ff: [40,60], lr: [30,55], fg: [35,60] },
  relocation: { ff: [35,55], lr: [45,65], fg: [25,50] },
  education:  { ff: [50,70], lr: [25,45], fg: [20,40] },
  startup:    { ff: [35,60], lr: [60,80], fg: [45,70] },
  custom:     { ff: [40,60], lr: [40,60], fg: [35,60] },
  org_strategy: { ff: [35,55], lr: [55,75], fg: [40,65] },
  market_entry: { ff: [40,65], lr: [45,70], fg: [45,70] },
  tech_decision: { ff: [30,50], lr: [60,80], fg: [50,75] },
}

const PRESETS: Record<Template, Scores> = {
  career:     { timeHorizon:3, reversibility:3, dependency:3, resourceCommitment:3, skillTransferability:2, environmentalUncertainty:3, unknownCostExposure:2, beneficiaryStability:3, consciousCommitment:4 },
  house:      { timeHorizon:5, reversibility:4, dependency:4, resourceCommitment:5, skillTransferability:3, environmentalUncertainty:2, unknownCostExposure:3, beneficiaryStability:4, consciousCommitment:4 },
  investment: { timeHorizon:4, reversibility:2, dependency:2, resourceCommitment:4, skillTransferability:3, environmentalUncertainty:4, unknownCostExposure:4, beneficiaryStability:3, consciousCommitment:3 },
  relocation: { timeHorizon:4, reversibility:3, dependency:4, resourceCommitment:3, skillTransferability:2, environmentalUncertainty:2, unknownCostExposure:3, beneficiaryStability:3, consciousCommitment:3 },
  education:  { timeHorizon:3, reversibility:2, dependency:2, resourceCommitment:3, skillTransferability:4, environmentalUncertainty:1, unknownCostExposure:2, beneficiaryStability:4, consciousCommitment:4 },
  startup:    { timeHorizon:4, reversibility:4, dependency:4, resourceCommitment:5, skillTransferability:3, environmentalUncertainty:5, unknownCostExposure:5, beneficiaryStability:3, consciousCommitment:3 },
  custom:     { timeHorizon:3, reversibility:3, dependency:3, resourceCommitment:3, skillTransferability:3, environmentalUncertainty:3, unknownCostExposure:3, beneficiaryStability:3, consciousCommitment:3 },
  org_strategy: { timeHorizon:4, reversibility:3, dependency:4, resourceCommitment:4, skillTransferability:3, environmentalUncertainty:3, unknownCostExposure:4, beneficiaryStability:4, consciousCommitment:4 },
  market_entry: { timeHorizon:4, reversibility:3, dependency:3, resourceCommitment:4, skillTransferability:3, environmentalUncertainty:4, unknownCostExposure:4, beneficiaryStability:3, consciousCommitment:3 },
  tech_decision: { timeHorizon:5, reversibility:4, dependency:4, resourceCommitment:5, skillTransferability:2, environmentalUncertainty:5, unknownCostExposure:4, beneficiaryStability:3, consciousCommitment:3 },
}

const DEFAULT_SCORES: Scores = { timeHorizon:3, reversibility:3, dependency:3, resourceCommitment:3, skillTransferability:3, environmentalUncertainty:3, unknownCostExposure:3, beneficiaryStability:3, consciousCommitment:3 }

// ─── Calculation ──────────────────────────────────────────────────────────────

function calc(s: Scores): Result {
  return {
    lockIn:        Math.max(0, Math.min(100, Math.round((0.4*s.reversibility + 0.3*s.dependency + 0.3*s.resourceCommitment)*20))),
    futureFreedom: Math.max(0, Math.min(100, Math.round((5-(0.5*s.dependency + 0.5*s.skillTransferability))*20))),
    // Conscious Lock-in Quality Score — modifies interpretation not raw FF
    lockInQuality: Math.max(0, Math.min(100, Math.round(((s.beneficiaryStability + s.consciousCommitment) / 2) * 20))),
    fragility:     Math.max(0, Math.min(100, Math.round((0.4*s.environmentalUncertainty + 0.3*s.dependency + 0.3*s.resourceCommitment)*20))),
  }
}

function fragColor(v: number) { return v < 40 ? '#34d399' : v < 65 ? '#fbbf24' : '#fca5a5' }
function getBenchmarkStatus(value: number, range: [number,number]): 'above'|'in'|'below' {
  return value > range[1] ? 'above' : value < range[0] ? 'below' : 'in'
}
function getBenchmarkColor(status: 'above'|'in'|'below', metric: MetricKey) {
  if (metric === 'ff') return status==='above'?'#34d399':status==='in'?'#fbbf24':'#fca5a5'
  return status==='below'?'#34d399':status==='in'?'#fbbf24':'#fca5a5'
}

// ─── Explanations ─────────────────────────────────────────────────────────────

const FACTOR_EXPLAIN: Record<Lang, Record<FactorKey, { title: string; what: string; affects: string; axiom: string }>> = {
  zh: {
    timeHorizon: {
      title: '时间跨度',
      what: '衡量这个决策的影响持续多长时间。时间越长，路径锁定的机会越多，回头的代价也越高。',
      affects: '主要影响 Lock-in Risk 的背景权重——时间跨度越长，其他变量的锁定效应被放大。',
      axiom: '公理 3：路径锁定减少未来选择。时间是锁定的乘数。',
    },
    reversibility: {
      title: '可逆程度',
      what: '如果这个决策被证明是错的，你改变方向有多难？包括财务成本、身份认同成本、社会代价。',
      affects: '直接驱动 Lock-in Risk（权重 40%）。可逆性越低，路径锁定风险越高。',
      axiom: '公理 1：决策改变未来选择空间。不可逆决策永久收窄这个空间。',
    },
    dependency: {
      title: '依赖集中度',
      what: '你对单一系统（雇主、行业、地区、技术）的依赖程度。依赖越集中，系统失效时你的选择越少。',
      affects: '同时影响三个指标：Lock-in Risk（30%）、Future Freedom（50%）、Fragility（30%）。是最核心的结构变量。',
      axiom: '公理 9：韧性来自多样性与适应性。单一依赖是韧性的对立面。',
    },
    resourceCommitment: {
      title: '资源投入',
      what: '你在这个决策中投入的金钱、时间和身份认同总量。投入越多，退出越难，因为沉没成本会影响判断。',
      affects: '影响 Lock-in Risk（30%）和 Fragility（30%）。高投入同时提高锁定和脆弱性。',
      axiom: '公理 7：认知决定行动边界。高投入会扭曲后续认知，使人看不到退出路径。',
    },
    skillTransferability: {
      title: '技能可迁移性',
      what: '你在这个决策路径上积累的技能，在其他领域有多大价值？高专业化技能在本领域强大，但在其他方向几乎无用。',
      affects: '直接影响 Future Freedom（50%）。技能越专业化，未来选择空间越窄。',
      axiom: '公理 2：选择空间决定自由度。可迁移技能是未来自由度的基础。',
    },
    environmentalUncertainty: {
      title: '环境不确定性',
      what: '这个决策所处的外部环境有多不稳定？包括行业变化速度、监管风险、技术颠覆可能性、地缘政治因素。',
      affects: '主要驱动 Fragility（40%）。环境越不稳定，系统对冲击的脆弱性越高。',
      axiom: '公理 4：风险往往早已存在。不确定性不会突然出现，它在决策时就已在场。',
    },
    unknownCostExposure: {
      title: '未知成本暴露度',
      what: '这个决策中，你还看不见的风险有多少？包括系统耦合带来的隐性代价、结构性伤害、无法预见的连锁反应。未知成本不是不存在，而是在决策时尚未显现。',
      affects: '影响 Fragility（20%）。未知成本越高，决策的结构性脆弱性越大——不是因为已知风险，而是因为盲区。',
      axiom: '公理 5：所有未知成本来源于系统耦合。看清你暴露在哪个系统中，就能看清你承担的未知代价。',
    },
    beneficiaryStability: {
      title: '受益者需求稳定性',
      what: '这个决策所服务的受益者（用户、患者、客户、社会），其需求长期存在的可能性有多高？受益者需求越稳定，这条赛道的长期价值越可预期。',
      affects: '修正 Lock-in Risk 的解读。高受益者稳定性 + 高锁定 = 战略性路径承诺，而非风险。低受益者稳定性 + 高锁定 = 真实结构性风险。',
      axiom: '公理 6：真正的长期价值不来自保持最多选择权，而来自有意识地被锁定在受益者需求永久存在的地方。',
    },
    consciousCommitment: {
      title: '有意识承诺程度',
      what: '你是主动、清醒地选择进入这条赛道的吗？还是被推入、被迫接受的？有意识的承诺意味着你理解了锁定的代价，并选择接受它。',
      affects: '修正 Future Freedom 的解读。低 FF + 高有意识承诺 = 战略性选择，不是损失。低 FF + 低有意识承诺 = 需要重新评估。',
      axiom: '公理 7：有意识选择的锁定是稳健的。被迫接受的锁定是脆弱的。区别不在于锁定程度，而在于主动性。',
    },
  },
  en: {
    timeHorizon: {
      title: 'Time Horizon',
      what: 'Measures how long the effects of this decision will last. The longer the time horizon, the more opportunities for path lock-in, and the higher the cost of reversing course.',
      affects: 'Primarily affects the contextual weight of Lock-in Risk — a longer time horizon amplifies the lock-in effect of all other variables.',
      axiom: 'Axiom 3: Lock-in reduces future options. Time is the multiplier of lock-in.',
    },
    reversibility: {
      title: 'Reversibility',
      what: 'If this decision turns out to be wrong, how hard is it to change direction? This includes financial costs, identity costs, and social costs of reversal.',
      affects: 'Directly drives Lock-in Risk (weight 40%). Lower reversibility means higher path lock-in risk.',
      axiom: 'Axiom 1: Every decision reshapes the space of future options. Irreversible decisions permanently narrow this space.',
    },
    dependency: {
      title: 'Dependency',
      what: 'How dependent are you on a single system — employer, industry, region, or technology? The more concentrated the dependency, the fewer options you have if that system fails.',
      affects: 'Affects all three indicators: Lock-in Risk (30%), Future Freedom (50%), Fragility (30%). It is the most central structural variable.',
      axiom: 'Axiom 9: Resilience emerges from diversity and adaptability. Single dependency is the opposite of resilience.',
    },
    resourceCommitment: {
      title: 'Resource Commitment',
      what: 'The total money, time, and identity you are committing to this decision. The more you invest, the harder it is to exit — because sunk costs distort future judgment.',
      affects: 'Affects Lock-in Risk (30%) and Fragility (30%). High commitment simultaneously increases lock-in and fragility.',
      axiom: 'Axiom 7: Cognition defines the boundary of possible action. High commitment distorts subsequent cognition, making exit paths invisible.',
    },
    skillTransferability: {
      title: 'Skill Transferability',
      what: 'How valuable are the skills you accumulate on this decision path in other domains? Highly specialised skills are powerful within their domain but nearly useless elsewhere.',
      affects: 'Directly affects Future Freedom (50%). The more specialised the skills, the narrower the future option space.',
      axiom: 'Axiom 2: The size of option space defines strategic freedom. Transferable skills are the foundation of future freedom.',
    },
    environmentalUncertainty: {
      title: 'Environmental Uncertainty',
      what: 'How unstable is the external environment around this decision? This includes the pace of industry change, regulatory risk, likelihood of technological disruption, and geopolitical factors.',
      affects: 'Primarily drives Fragility (40%). The more unstable the environment, the more vulnerable the system is to shocks.',
      axiom: 'Axiom 4: Risk is rarely invisible — it is often unnoticed early. Uncertainty does not appear suddenly; it is already present at the moment of decision.',
    },
    unknownCostExposure: {
      title: "Unknown Cost Exposure",
      what: "How much of this decision's risk is still invisible to you? This includes hidden costs from system coupling, structural harm, and unforeseen chain reactions. Unknown costs don't exist yet — they simply haven't surfaced at decision time.",
      affects: "Affects Fragility (20%). Higher unknown cost exposure means greater structural vulnerability — not from known risks, but from blind spots.",
      axiom: "Axiom 5: All unknown costs originate from system coupling. See clearly which system you are exposed to, and you begin to see the invisible costs you bear.",
    },
     beneficiaryStability: {
      title: "Beneficiary Stability",
      what: "How stable is the long-term demand of those this decision serves — users, patients, clients, society? The more stable the beneficiary need, the more predictable the long-term value of this path.",
      affects: "Modifies the interpretation of Lock-in Risk. High beneficiary stability + high lock-in = strategic path commitment, not risk. Low stability + high lock-in = genuine structural risk.",
      axiom: "Axiom 6: True long-term value comes not from maximum freedom, but from consciously choosing to be bound to something that will always be needed.",
    },
    consciousCommitment: {
      title: "Conscious Commitment",
      what: "Did you actively and clearly choose to enter this path? Or were you pushed into it? Conscious commitment means you understood the cost of lock-in and chose to accept it.",
      affects: "Modifies Future Freedom interpretation. Low FF + high conscious commitment = strategic choice, not loss. Low FF + low conscious commitment = needs re-evaluation.",
      axiom: "Axiom 7: Consciously chosen lock-in is resilient. Forced lock-in is fragile. The difference is not the degree of commitment, but the intentionality behind it.",
    },
 },
  de: {
    timeHorizon: {
      title: 'Zeithorizont',
      what: 'Misst, wie lange die Auswirkungen dieser Entscheidung andauern werden. Je länger der Zeithorizont, desto mehr Möglichkeiten zur Pfadfestigung und desto höher die Kosten der Umkehr.',
      affects: 'Beeinflusst hauptsächlich das kontextuelle Gewicht des Lock-in Risk — ein längerer Zeithorizont verstärkt den Festigungseffekt aller anderen Variablen.',
      axiom: 'Axiom 3: Lock-in reduziert zukünftige Optionen. Zeit ist der Multiplikator von Lock-in.',
    },
    reversibility: {
      title: 'Reversibilität',
      what: 'Wenn sich diese Entscheidung als falsch herausstellt, wie schwer ist es, die Richtung zu ändern? Dies umfasst finanzielle Kosten, Identitätskosten und soziale Kosten der Umkehr.',
      affects: 'Treibt direkt Lock-in Risk (Gewicht 40%). Niedrigere Reversibilität bedeutet höheres Pfadfestigungsrisiko.',
      axiom: 'Axiom 1: Jede Entscheidung verändert den Raum zukünftiger Optionen. Irreversible Entscheidungen verengen diesen Raum dauerhaft.',
    },
    dependency: {
      title: 'Abhängigkeit',
      what: 'Wie abhängig bist du von einem einzigen System — Arbeitgeber, Branche, Region oder Technologie? Je konzentrierter die Abhängigkeit, desto weniger Optionen hast du, wenn dieses System versagt.',
      affects: 'Beeinflusst alle drei Indikatoren: Lock-in Risk (30%), Future Freedom (50%), Fragility (30%). Es ist die zentrale Strukturvariable.',
      axiom: 'Axiom 9: Resilienz entsteht aus Diversität und Anpassungsfähigkeit. Einzelne Abhängigkeit ist das Gegenteil von Resilienz.',
    },
    resourceCommitment: {
      title: 'Ressourceneinsatz',
      what: 'Das gesamte Geld, die Zeit und die Identität, die du in diese Entscheidung investierst. Je mehr du investierst, desto schwerer ist der Ausstieg — weil versunkene Kosten das zukünftige Urteil verzerren.',
      affects: 'Beeinflusst Lock-in Risk (30%) und Fragility (30%). Hoher Einsatz erhöht gleichzeitig Lock-in und Fragilität.',
      axiom: 'Axiom 7: Kognition definiert die Grenze möglicher Handlungen. Hoher Einsatz verzerrt die nachfolgende Kognition und macht Ausstiegspfade unsichtbar.',
    },
    skillTransferability: {
      title: 'Skill-Übertragbarkeit',
      what: 'Wie wertvoll sind die Fähigkeiten, die du auf diesem Entscheidungspfad aufbaust, in anderen Bereichen? Hochspezialisierte Fähigkeiten sind in ihrer Domäne stark, aber in anderen Richtungen kaum nützlich.',
      affects: 'Beeinflusst direkt Future Freedom (50%). Je spezialisierter die Fähigkeiten, desto enger der zukünftige Optionsraum.',
      axiom: 'Axiom 2: Die Größe des Optionsraums bestimmt strategische Freiheit. Übertragbare Fähigkeiten sind die Grundlage zukünftiger Freiheit.',
    },
    environmentalUncertainty: {
      title: 'Umweltunsicherheit',
      what: 'Wie instabil ist das externe Umfeld dieser Entscheidung? Dies umfasst das Tempo des Branchenwandels, regulatorische Risiken, die Wahrscheinlichkeit technologischer Disruption und geopolitische Faktoren.',
      affects: 'Treibt hauptsächlich Fragility (40%). Je instabiler das Umfeld, desto anfälliger ist das System für Schocks.',
      axiom: 'Axiom 4: Risiko ist selten unsichtbar — es wird oft nur früh nicht bemerkt. Unsicherheit erscheint nicht plötzlich; sie ist bereits zum Zeitpunkt der Entscheidung vorhanden.',
    },
    unknownCostExposure: {
      title: 'Unbekannte Kostenexposition',
      what: 'Wie viel Risiko dieser Entscheidung ist noch unsichtbar? Versteckte Kosten aus Systemkopplung, strukturelle Schäden, unvorhergesehene Kettenreaktionen.',
      affects: 'Beeinflusst Fragility (20%). Höhere unbekannte Kostenexposition bedeutet größere strukturelle Verletzlichkeit.',
      axiom: 'Axiom 5: Alle unbekannten Kosten entstehen aus Systemkopplung.',
    },
    beneficiaryStability: {
      title: 'Begünstigten-Stabilität',
      what: 'Wie stabil ist die langfristige Nachfrage derer, denen diese Entscheidung dient? Je stabiler der Bedarf, desto vorhersehbarer der langfristige Wert.',
      affects: 'Modifiziert Lock-in Risk Interpretation. Hohe Stabilität + hoher Lock-in = strategisches Pfadbekenntnis.',
      axiom: 'Axiom 6: Wahrer langfristiger Wert kommt aus bewusster Bindung an etwas, das immer gebraucht wird.',
    },
    consciousCommitment: {
      title: 'Bewusstes Bekenntnis',
      what: 'Haben Sie diesen Pfad aktiv gewählt? Bewusstes Bekenntnis bedeutet, Sie verstanden die Kosten und wählten sie bewusst.',
      affects: 'Modifiziert Future Freedom Interpretation. Niedriger FF + hohes Bekenntnis = strategische Wahl.',
      axiom: 'Axiom 7: Bewusst gewählter Lock-in ist resilient. Erzwungener Lock-in ist fragil.',
    },
  },
}

const METRIC_EXPLAIN: Record<Lang, Record<MetricKey, { title: string; definition: string; formula: string; why: string; good: string; bad: string }>> = {
  zh: {
    ff: {
      title: 'Future Freedom',
      definition: '衡量这个决策之后，你未来可用的选择空间有多大。分数越高，未来路径越开放；分数越低，选择越受限。',
      formula: '计算方式：5 − (依赖集中度 × 0.5 + 技能专业化 × 0.5) × 20\n\n依赖越集中、技能越专业化，未来自由度越低。',
      why: '决策不只产生结果，它改变未来路径。Future Freedom 是衡量这种改变最直接的指标——它问的是：做完这个决策之后，你还有多少路可以走？',
      good: '分数 > 50：未来选择空间健康，保持开放性',
      bad: '分数 < 40：选择空间明显收窄，需要特别注意退出路径',
    },
    lr: {
      title: 'Lock-in Risk',
      definition: '衡量这个决策把你锁定在当前路径上的程度。分数越高，越难改变方向；分数越低，路径保持灵活。',
      formula: '计算方式：(可逆程度 × 0.4 + 依赖集中度 × 0.3 + 资源投入 × 0.3) × 20\n\n三个变量共同决定锁定程度：难以撤回、高度依赖、大量投入。',
      why: '路径锁定是许多长期困境的根源。人们不是不知道方向错了，而是退出的代价太高。Lock-in Risk 提前量化这个代价，让你在承诺之前看清楚。',
      good: '分数 < 40：路径保持灵活，可以根据新信息调整',
      bad: '分数 > 60：锁定风险高，一旦承诺改变方向代价极大',
    },
    fg: {
      title: 'Fragility',
      definition: '衡量这个决策对外部冲击的脆弱程度。分数越高，一旦环境变化系统越容易崩溃；分数越低，系统越有韧性。',
      formula: '计算方式：(环境不确定性 × 0.4 + 依赖集中度 × 0.3 + 资源投入 × 0.3) × 20\n\n脆弱性来自：不稳定环境 × 集中依赖 × 高度投入的组合。',
      why: '脆弱的系统不是一定会崩溃，而是在冲击发生时没有缓冲。Fragility 高的决策在顺境中看起来很好，但当环境突然变化时，它的代价会集中暴露。',
      good: '分数 < 40：系统有韧性，对环境变化有缓冲能力',
      bad: '分数 > 60：系统脆弱，需要建立缓冲机制或分散风险',
    },
  },
  en: {
    ff: {
      title: 'Future Freedom',
      definition: 'Measures how large your available option space will be after this decision. A higher score means more open future paths; a lower score means more constrained choices.',
      formula: 'Calculation: 5 − (Dependency × 0.5 + Skill Specialisation × 0.5) × 20\n\nThe more concentrated the dependency and the more specialised the skills, the lower the future freedom.',
      why: 'Decisions do not only produce outcomes — they reshape future paths. Future Freedom is the most direct measure of this change. It asks: after making this decision, how many paths remain open to you?',
      good: 'Score > 50: Healthy option space, maintaining openness',
      bad: 'Score < 40: Option space significantly narrowing — pay close attention to exit paths',
    },
    lr: {
      title: 'Lock-in Risk',
      definition: 'Measures how much this decision locks you into your current path. A higher score means it is harder to change direction; a lower score means the path remains flexible.',
      formula: 'Calculation: (Reversibility × 0.4 + Dependency × 0.3 + Resource Commitment × 0.3) × 20\n\nThree variables together determine lock-in: hard to undo, high dependency, large investment.',
      why: 'Path lock-in is the root cause of many long-term困境. People are not unaware that a direction is wrong — the exit cost is simply too high. Lock-in Risk quantifies this cost in advance, so you can see it clearly before committing.',
      good: 'Score < 40: Path remains flexible — can adjust with new information',
      bad: 'Score > 60: High lock-in risk — changing direction after committing will be extremely costly',
    },
    fg: {
      title: 'Fragility',
      definition: 'Measures how vulnerable this decision is to external shocks. A higher score means the system is more likely to break under environmental change; a lower score means the system is more resilient.',
      formula: 'Calculation: (Environmental Uncertainty × 0.4 + Dependency × 0.3 + Resource Commitment × 0.3) × 20\n\nFragility comes from the combination of: unstable environment × concentrated dependency × high commitment.',
      why: 'A fragile system does not necessarily collapse — but it has no buffer when a shock occurs. High-Fragility decisions look fine in good conditions, but when the environment suddenly changes, their costs become concentrated and visible all at once.',
      good: 'Score < 40: System is resilient — has buffer capacity for environmental change',
      bad: 'Score > 60: System is fragile — build buffer mechanisms or diversify risk',
    },
    beneficiaryStability: {
      title: "Beneficiary Stability",
      what: "How stable is the long-term demand of those this decision serves — users, patients, clients, society? The more stable the beneficiary need, the more predictable the long-term value of this path.",
      affects: "Modifies the interpretation of Lock-in Risk. High beneficiary stability + high lock-in = strategic path commitment, not risk. Low stability + high lock-in = genuine structural risk.",
      axiom: "Axiom 6: True long-term value comes not from maximum freedom, but from consciously choosing to be bound to something that will always be needed.",
    },
    consciousCommitment: {
      title: "Conscious Commitment",
      what: "Did you actively and clearly choose to enter this path? Or were you pushed into it? Conscious commitment means you understood the cost of lock-in and chose to accept it.",
      affects: "Modifies Future Freedom interpretation. Low FF + high conscious commitment = strategic choice, not loss. Low FF + low conscious commitment = needs re-evaluation.",
      axiom: "Axiom 7: Consciously chosen lock-in is resilient. Forced lock-in is fragile. The difference is not the degree of commitment, but the intentionality behind it.",
    },
  },
  de: {
    ff: {
      title: 'Future Freedom',
      definition: 'Misst, wie groß dein verfügbarer Optionsraum nach dieser Entscheidung sein wird. Ein höherer Wert bedeutet offenere Zukunftspfade; ein niedrigerer Wert bedeutet eingeschränktere Möglichkeiten.',
      formula: 'Berechnung: 5 − (Abhängigkeit × 0,5 + Skill-Spezialisierung × 0,5) × 20\n\nJe konzentrierter die Abhängigkeit und je spezialisierter die Fähigkeiten, desto geringer die Zukunftsfreiheit.',
      why: 'Entscheidungen erzeugen nicht nur Ergebnisse — sie formen zukünftige Pfade. Future Freedom ist das direkteste Maß dieser Veränderung. Es fragt: Wie viele Pfade bleiben nach dieser Entscheidung offen?',
      good: 'Wert > 50: Gesunder Optionsraum, Offenheit wird bewahrt',
      bad: 'Wert < 40: Optionsraum verengt sich deutlich — Ausstiegspfade besonders beachten',
    },
    lr: {
      title: 'Lock-in Risk',
      definition: 'Misst, wie stark diese Entscheidung dich auf deinem aktuellen Pfad festigt. Ein höherer Wert bedeutet, dass es schwerer ist, die Richtung zu ändern; ein niedrigerer Wert bedeutet, dass der Pfad flexibel bleibt.',
      formula: 'Berechnung: (Reversibilität × 0,4 + Abhängigkeit × 0,3 + Ressourceneinsatz × 0,3) × 20\n\nDrei Variablen bestimmen gemeinsam die Festigung: schwer rückgängig zu machen, hohe Abhängigkeit, großer Einsatz.',
      why: 'Pfadfestigung ist die Ursache vieler langfristiger Schwierigkeiten. Menschen wissen oft, dass eine Richtung falsch ist — aber die Ausstiegskosten sind einfach zu hoch. Lock-in Risk quantifiziert diese Kosten im Voraus.',
      good: 'Wert < 40: Pfad bleibt flexibel — kann mit neuen Informationen angepasst werden',
      bad: 'Wert > 60: Hohes Lock-in-Risiko — Richtungsänderung nach dem Commitment sehr kostspielig',
    },
    fg: {
      title: 'Fragility',
      definition: 'Misst, wie anfällig diese Entscheidung gegenüber externen Schocks ist. Ein höherer Wert bedeutet, dass das System bei Umweltveränderungen eher zusammenbricht; ein niedrigerer Wert bedeutet mehr Resilienz.',
      formula: 'Berechnung: (Umweltunsicherheit × 0,4 + Abhängigkeit × 0,3 + Ressourceneinsatz × 0,3) × 20\n\nFragilität entsteht aus: instabiles Umfeld × konzentrierte Abhängigkeit × hoher Einsatz.',
      why: 'Ein fragiles System bricht nicht unbedingt zusammen — aber es hat keinen Puffer, wenn ein Schock auftritt. Hochfragilität-Entscheidungen sehen in guten Zeiten gut aus, aber wenn sich die Umgebung plötzlich ändert, werden ihre Kosten konzentriert sichtbar.',
      good: 'Wert < 40: System ist resilient — hat Pufferkapazität für Umweltveränderungen',
      bad: 'Wert > 60: System ist fragil — Puffermechanismen aufbauen oder Risiko diversifizieren',
    },
  },
}

// ─── Insight generators ───────────────────────────────────────────────────────

function getInsight(r: Result, lang: Lang): string {
  const { lockIn: li, futureFreedom: ff, fragility: fg } = r
  const hl = li>60, lf = ff<=42, hg = fg>60
  const lq = r.lockInQuality ?? 50
  const highQualityLockIn = lq >= 70  // high beneficiary stability + conscious commitment
  if (lang==='zh') {
    // Conscious strategic lock-in — reframe the interpretation
    if (hl&&lf&&highQualityLockIn) return '这是一个有意识的战略性路径承诺。锁定程度高，但受益者需求稳定、承诺是主动选择的——这是深度耦合的稳健结构，不是风险。'
    if (hl&&lf&&hg&&!highQualityLockIn) return '这是一个高度锁定、脆弱的决策。在承诺前，仔细评估退出路径和缓冲机制。'
    if (hl&&lf&&!highQualityLockIn) return '路径锁定高，未来选择空间有限。关键问题：五年后如果情况不如预期，你有什么退出选项？'
    if (hl&&highQualityLockIn) return '高锁定 + 高受益者稳定性 + 有意识承诺。这条赛道看似锁死，但受益者需求长期存在——这是可持续的深度专业化路径。'
    if (hg&&lf) return '环境脆弱性高，同时未来选择受限。分散依赖、保留流动性是首要考虑。'
    if (hl) return '路径锁定较高，但选择空间尚可。在承诺前建立明确的检查点。'
    if (hg) return '外部环境不稳定是主要风险。考虑增加缓冲时间或分阶段推进。'
    if (ff>65&&li<40) return '这个决策保留了较大的未来自由度。结构上是健康的——关键是执行质量。'
    return '结构指标处于中等范围。关注最高分项，它是你最需要管理的风险来源。'
  }
  if (lang==='de') {
    if (hl&&lf&&hg) return 'Dies ist eine stark festigende, fragile Entscheidung. Ausstiegspfade prüfen, bevor Commitments eingegangen werden.'
    if (hl&&lf) return 'Hohes Lock-in bei begrenztem Optionsraum. Welche Ausstiegsmöglichkeiten bestehen in 5 Jahren?'
    if (hg) return 'Externe Volatilität ist das Hauptrisiko. Pufferzeit oder schrittweise Umsetzung erwägen.'
    if (ff>65&&li<40) return 'Diese Entscheidung bewahrt strategische Freiheit. Ausführungsqualität ist entscheidend.'
    return 'Strukturindikatoren im mittleren Bereich. Fokus auf den höchsten Wert als primäre Risikoquelle.'
  }
  if (hl&&lf&&highQualityLockIn) return 'This is a conscious strategic path commitment. High lock-in, but stable beneficiary demand and intentional choice — this is resilient deep coupling, not risk.'
  if (hl&&lf&&hg&&!highQualityLockIn) return 'This is a highly locking, fragile decision. Carefully assess exit paths before committing.'
  if (hl&&lf&&!highQualityLockIn) return 'High lock-in with limited future options. Key question: what are your exit options in five years if things go wrong?'
  if (hl&&highQualityLockIn) return 'High lock-in + stable beneficiary demand + conscious commitment. This path looks constrained, but the need it serves is long-term — a sustainable deep specialization.'
  if (hg&&lf) return 'High environmental fragility with limited options. Diversifying dependencies and preserving liquidity should be the priority.'
  if (hl) return 'Lock-in is elevated but option space is workable. Establish clear checkpoints before committing.'
  if (hg) return 'Environmental instability is the primary risk. Consider adding buffer time or a phased approach.'
  if (ff>65&&li<40) return 'This decision preserves significant future freedom. The structure is healthy — execution quality is the key variable.'
  return 'Structural indicators are in the mid-range. Focus on whichever scores highest — that is your primary risk to manage.'
}

function getCompareInsight(a: Result, b: Result, nA: string, nB: string, lang: Lang): string {
  const sA = a.futureFreedom - a.lockIn - a.fragility*0.5
  const sB = b.futureFreedom - b.lockIn - b.fragility*0.5
  const winner = sA>=sB ? nA : nB
  const loser  = sA>=sB ? nB : nA
  if (lang==='zh') return `从结构角度，「${winner}」的未来自由度更高、路径锁定风险更低。但最终选择取决于你的价值判断——结构只是分析工具，不是答案。`
  if (lang==='de') return `Strukturell hat „${winner}" mehr Zukunftsfreiheit und geringeres Lock-in-Risiko als „${loser}". Die endgültige Wahl hängt von deinen Werten ab — Struktur ist ein Analysewerkzeug, keine Antwort.`
  return `Structurally, "${winner}" preserves more future freedom and carries lower lock-in risk than "${loser}". But the final choice depends on your values — structure is an analysis tool, not an answer.`
}

// ─── Adjustment recommendations ───────────────────────────────────────────────

function getAdjustments(r: Result, lang: Lang, template?: Template | null): { metric: MetricKey; color: string; title: string; items: string[] }[] {
  const out: { metric: MetricKey; color: string; title: string; items: string[] }[] = []

  const isOrg = template === 'org_strategy' || template === 'market_entry' || template === 'tech_decision'

  if (lang === 'zh') {
    if (r.lockIn > 55) out.push({
      metric: 'lr', color: '#fca5a5',
      title: '降低路径锁定',
      items: isOrg ? [
        '分阶段部署：先试点验证，再全面推进，避免一次性全量承诺',
        '在合同中明确加入退出条款、阶段性评审节点和终止触发条件',
        '保留备选供应商或技术路线，不要在验证完成前关闭所有替代方案',
        '建立决策检查点：每季度评估一次，如果关键指标未达到，暂停推进',
      ] : [
        '分阶段承诺：先做最小可验证的承诺，再逐步加深',
        '在协议中明确加入退出条款和触发条件',
        '保留至少一个平行路径，不要在验证之前关闭所有退路',
        '设定明确的检查点：如果 X 没有发生，重新评估是否继续',
      ]
    })
    if (r.fragility > 55) out.push({
      metric: 'fg', color: '#fbbf24',
      title: '增强系统韧性',
      items: isOrg ? [
        '分散关键依赖：避免单一供应商、单一市场、单一核心技术或人才',
        '建立知识管理体系，确保关键流程不依赖少数核心人员',
        '预留 15–20% 资源用于备选方案和应急响应，不要全部押注主路线',
        '设计压力测试场景：如果监管政策突然变化或市场环境恶化，影响几何？',
      ] : [
        '分散关键依赖：避免单一雇主、行业或收入来源',
        '建立财务缓冲，确保至少 6 个月的生活保障不依赖主要收入',
        '预留资源用于技能更新和备选方向探索',
        '定期评估：如果当前路径突然中断，你有多快可以启动备用计划？',
      ]
    })
    if (r.futureFreedom < 45) out.push({
      metric: 'ff', color: '#60a5fa',
      title: '扩展未来选择空间',
      items: isOrg ? [
        '在深化核心业务的同时，保持对相邻市场或技术方向的基础投入',
        '主动建立跨行业的合作网络，避免视野局限在单一生态',
        '能力建设优先选择"平台型"技能——可以在多个方向复用的核心能力',
        '每年评估战略选择空间：可进入的新市场是否在扩展还是在收窄？',
      ] : [
        '在专业化积累的同时，保持对相邻领域的基础投入',
        '主动维护跨领域的人脉和信息网络，不要只待在单一圈子',
        '技能投资优先选择可迁移的底层能力，而不是单一工具或平台',
        '每年评估一次：你的职业选择空间是在扩展还是在收窄？',
      ]
    })
    if (out.length === 0) out.push({
      metric: 'ff', color: '#34d399',
      title: '维持当前结构健康',
      items: isOrg ? [
        '结构指标处于健康范围，重点关注执行质量和团队协同',
        '定期重新评估，确保随着市场变化结构不会悄然恶化',
        '在 Cockpit 中记录这个决策，追踪关键指标的变化趋势',
      ] : [
        '结构指标处于健康范围，关注执行质量而非结构调整',
        '定期重新评估，确保结构不会随时间悄然恶化',
        '在 Cockpit 中记录这个决策，追踪指标变化趋势',
      ]
    })
  } else if (lang === 'en') {
    if (r.lockIn > 55) out.push({
      metric: 'lr', color: '#fca5a5',
      title: 'Reduce lock-in',
      items: isOrg ? [
        'Stage your deployment: pilot first, then scale — avoid full commitment before validation',
        'Include explicit exit clauses, stage-gate reviews, and termination triggers in contracts',
        'Maintain backup suppliers or alternative technology paths until the primary is validated',
        'Set quarterly decision checkpoints: if key metrics are not met, pause and re-evaluate',
      ] : [
        'Stage your commitments: make the smallest verifiable commitment first, deepen gradually',
        'Include explicit exit clauses and trigger conditions in agreements',
        'Keep at least one parallel path open before closing all alternatives',
        'Set clear checkpoints: if X has not happened by date Y, re-evaluate whether to continue',
      ]
    })
    if (r.fragility > 55) out.push({
      metric: 'fg', color: '#fbbf24',
      title: 'Build resilience',
      items: isOrg ? [
        'Diversify key dependencies: avoid single suppliers, single markets, single critical technology or talent',
        'Build knowledge management systems so critical processes do not depend on a few key people',
        'Reserve 15–20% of resources for contingency and alternative path exploration',
        'Design stress-test scenarios: what happens if regulations suddenly change or the market deteriorates?',
      ] : [
        'Diversify key dependencies: avoid single employer, industry, or income source',
        'Build a financial buffer — ensure at least 6 months of living costs independent of primary income',
        'Reserve resources for skill updates and alternative direction exploration',
        'Regularly assess: if your current path suddenly stopped, how quickly could you activate a backup plan?',
      ]
    })
    if (r.futureFreedom < 45) out.push({
      metric: 'ff', color: '#60a5fa',
      title: 'Expand future option space',
      items: isOrg ? [
        'While deepening core business, maintain baseline investment in adjacent markets or technology directions',
        'Actively build cross-industry partnerships to avoid being limited to a single ecosystem',
        'Prioritise capability building in platform skills — core competencies reusable across multiple directions',
        'Annually evaluate strategic option space: are the markets you can enter expanding or contracting?',
      ] : [
        'While deepening specialisation, maintain baseline investment in adjacent domains',
        'Actively maintain cross-domain networks and information sources',
        'Prioritise skill investments in transferable foundational capabilities, not single tools',
        'Evaluate annually: is your career option space expanding or contracting?',
      ]
    })
    if (out.length === 0) out.push({
      metric: 'ff', color: '#34d399',
      title: 'Maintain structural health',
      items: isOrg ? [
        'Structural indicators are healthy — focus on execution quality and team alignment',
        'Re-evaluate periodically as the market evolves to ensure the structure does not quietly deteriorate',
        'Save this decision in Cockpit and track how key indicators change over time',
      ] : [
        'Structural indicators are in a healthy range — focus on execution quality',
        'Re-evaluate periodically to ensure the structure does not quietly deteriorate',
        'Save this decision in Cockpit and track indicator changes over time',
      ]
    })
  } else if (lang === 'de') {
    if (r.lockIn > 55) out.push({
      metric: 'lr', color: '#fca5a5',
      title: 'Lock-in reduzieren',
      items: isOrg ? [
        'Schrittweise Einführung: erst Pilot, dann Skalierung — kein volles Commitment vor Validierung',
        'Explizite Ausstiegsklauseln, Stage-Gate-Reviews und Kündigungsauslöser in Verträgen einbauen',
        'Backup-Lieferanten oder alternative Technologiepfade bis zur Validierung des Hauptpfads offenhalten',
        'Quartalsweise Entscheidungs-Checkpoints: Wenn Kennzahlen nicht erreicht, pausieren und neu bewerten',
      ] : [
        'Schrittweise Commitments: erst minimales Commitment, dann schrittweise vertiefen',
        'Explizite Ausstiegsklauseln und Auslösebedingungen in Vereinbarungen einbauen',
        'Mindestens einen parallelen Pfad offenhalten, bevor alle Alternativen geschlossen werden',
        'Klare Checkpoints setzen: Wenn X nicht eintritt, Entscheidung neu bewerten',
      ]
    })
    if (r.fragility > 55) out.push({
      metric: 'fg', color: '#fbbf24',
      title: 'Systemresilienz stärken',
      items: isOrg ? [
        'Schlüsselabhängigkeiten diversifizieren: keine einzelnen Lieferanten, Märkte, Kerntechnologien oder Talente',
        'Wissensmanagement aufbauen, damit kritische Prozesse nicht von wenigen Schlüsselpersonen abhängen',
        '15–20% der Ressourcen für Notfallpläne und alternative Pfade reservieren',
        'Stresstest-Szenarien entwerfen: Was passiert bei plötzlichen Regulierungsänderungen oder Marktverschlechterung?',
      ] : [
        'Schlüsselabhängigkeiten diversifizieren: kein einzelner Arbeitgeber, keine einzelne Branche',
        'Finanziellen Puffer aufbauen — mindestens 6 Monate Lebenshaltungskosten unabhängig vom Haupteinkommen',
        'Ressourcen für Skill-Updates und alternative Richtungen reservieren',
        'Regelmäßig bewerten: Wie schnell könnte ein Backup-Plan aktiviert werden?',
      ]
    })
    if (r.futureFreedom < 45) out.push({
      metric: 'ff', color: '#60a5fa',
      title: 'Zukünftigen Optionsraum erweitern',
      items: isOrg ? [
        'Neben Kerngeschäft auch Grundinvestitionen in angrenzende Märkte oder Technologierichtungen aufrechterhalten',
        'Branchenübergreifende Partnerschaften aktiv aufbauen, um nicht auf ein einziges Ökosystem beschränkt zu sein',
        'Fähigkeitsaufbau auf Plattformkompetenzen priorisieren — in mehreren Richtungen wiederverwendbar',
        'Jährlich strategischen Optionsraum bewerten: Expandieren oder verengen sich mögliche Märkte?',
      ] : [
        'Neben Spezialisierung auch Grundinvestitionen in angrenzende Bereiche aufrechterhalten',
        'Bereichsübergreifende Netzwerke und Informationsquellen aktiv pflegen',
        'Skill-Investitionen bevorzugt in übertragbare Grundkompetenzen, nicht in Einzeltools',
        'Jährlich bewerten: Erweitert oder verengt sich der berufliche Optionsraum?',
      ]
    })
    if (out.length === 0) out.push({
      metric: 'ff', color: '#34d399',
      title: 'Strukturgesundheit aufrechterhalten',
      items: isOrg ? [
        'Strukturindikatoren gesund — Fokus auf Ausführungsqualität und Teamausrichtung',
        'Regelmäßig neu bewerten, damit die Struktur sich mit dem Markt nicht still verschlechtert',
        'Diese Entscheidung im Cockpit speichern und Entwicklung der Kennzahlen verfolgen',
      ] : [
        'Strukturindikatoren im gesunden Bereich — Fokus auf Ausführungsqualität',
        'Regelmäßig neu bewerten, damit die Struktur sich nicht still verschlechtert',
        'Diese Entscheidung im Cockpit speichern und Trendentwicklung verfolgen',
      ]
    })
  }

  return out
}



// ─── Content ──────────────────────────────────────────────────────────────────

const C: Record<Lang, any> = {
  zh: {
    back:'← IRM', badge:'IRM-09', title:'您的决策分析',
    subtitle:'你现在有一个让你夜里睡不着的决策吗？',
    tagline:'不是分析所有决策——而是看清你此刻真实面对的那一个。在结构清晰之后，有意识地选择承担风险。',
    step1_label:'第一步', step1_title:'这个决策最接近哪种情境？', step1_desc:'选择你现在正在面对的决策类型——不是理论，是你此刻真实的处境。',
    individual_label:'个人决策',
    org_label:'组织决策',
    templates_individual:[
      {id:'career',icon:'◈',label:'职业转型',desc:'换工作、转行、创业或返回学术'},
      {id:'house',icon:'⌂',label:'房产决策',desc:'购房、租房或地理迁移'},
      {id:'investment',icon:'◉',label:'资产配置',desc:'长期投资、流动性与风险敞口'},
      {id:'relocation',icon:'◎',label:'地理迁移',desc:'跨城市或跨国移居'},
      {id:'education',icon:'◑',label:'教育决策',desc:'学位、技能培训或自学路径'},
      {id:'startup',icon:'△',label:'创业决策',desc:'创立公司、加入早期团队'},
      {id:'custom',icon:'○',label:'自定义',desc:'其他复杂决策'},
    ],
    templates_org:[
      {id:'org_strategy',icon:'◫',label:'组织战略',desc:'供应链迁移、制造地转移、组织重组'},
      {id:'market_entry',icon:'◬',label:'市场进入',desc:'新市场、新地区、新客户群、技术跟进'},
      {id:'tech_decision',icon:'⬡',label:'技术决策',desc:'技术路线押注、平台自研、核心能力构建'},
    ],
    scenario_name_label:'方案名称', scenario_desc_label:'决策背景',
    scenario_name_placeholder_a:'例：留在现公司', scenario_name_placeholder_b:'例：接受新工作邀请',
    scenario_desc_placeholder:'用一句话描述这个决策（可选）',
    step2_label:'第二步', step2_title_a:'评估方案 A', step2_title_b:'评估方案 B',
    step2_desc:'每个变量从 1 到 5 评分。点击变量名了解它如何影响三个结构指标。',
    factor_panel_what:'这个变量测量什么', factor_panel_affects:'影响哪些指标', factor_panel_axiom:'背后公理',
    add_b:'+ 添加方案 B 进行对比', remove_b:'移除方案 B',
    step3_label:'决策结构',
    ff_label:'Future Freedom', ff_desc:'未来选择空间',
    lr_label:'Lock-in Risk', lr_desc:'路径锁定程度',
    fg_label:'Fragility', fg_desc:'对冲击的脆弱性',
    metric_panel_def:'定义', metric_panel_formula:'计算方式', metric_panel_why:'为什么重要',
    metric_panel_good:'健康区间', metric_panel_bad:'警戒区间',
    metric_panel_your_score:'你的分数',
    above_range:'高于典型范围', in_range:'处于典型范围', below_range:'低于典型范围',
    benchmark_note:'基于同类决策的典型结构范围',
    insight_title:'结构洞察', compare_title:'方案对比',
    confirm_title:'你的选择',
    confirm_body:'如果你已经理解上述结构，并有意识地选择承担这个风险——这就是一个好的决策。',
    confirm_btn:'我理解这个结构，继续',
    mirror_prompt:'想了解你做这个决策的驱动力？', mirror_link:'前往 Mirror →',
    sandbox_prompt:'想训练应对这类决策的能力？', sandbox_link:'前往 Sandbox →',
    adjust_title:'如何动态调整',
    adjust_subtitle:'针对高风险指标的具体行动建议',
    context_label:'描述你的具体情况',
    context_placeholder:'例：供应链从中国迁移到越南，主要考虑关税风险和交货周期',
    context_hint:'Claude 将根据你的描述，为每个变量推荐评分并说明理由。',
    context_btn:'AI 分析情境',
    context_loading:'正在分析...',
    context_apply:'应用建议值',
    context_adjust:'自己调整',
    context_result_title:'情境分析结果',
    context_reason_label:'理由',
    context_label:'描述你的具体情况',
    context_placeholder:'例：供应链从中国迁移到越南，主要考虑关税风险和交货周期',
    context_hint:'Claude 将根据你的描述，为每个变量推荐评分并说明理由。',
    context_btn:'AI 分析情境',
    context_loading:'正在分析...',
    context_apply:'应用建议值',
    context_adjust:'自己调整',
    context_result_title:'情境分析结果',
    context_reason_label:'理由',
    save_cockpit_btn:'保存到 Cockpit',
    save_cockpit_saving:'保存中...',
    save_cockpit_saved:'已保存 ✓',
    save_cockpit_note:'保存后可在 Cockpit 中追踪决策结构的变化趋势',
    restart:'分析另一个决策',
    map_title:'Strategic Space Map', map_x:'Lock-in Risk →', map_y:'↑ Future Freedom',
    map_zone_free:'战略自由区', map_zone_trap:'战略陷阱区',
    close:'关闭', next:'下一步 →', prev:'← 上一步', view_result:'查看结果 →',
  },
  en: {
    back:'← IRM', badge:'IRM-09', title:'Your Decision Analysis',
    subtitle:'Is there a decision keeping you up at night?',
    tagline:'Not all decisions — just the one you are actually facing right now. See its structure clearly, then choose consciously.',
    step1_label:'Step 1', step1_title:'Choose decision type', step1_desc:'Select the type closest to your current decision.',
    individual_label:'Individual Decisions',
    org_label:'Organisational Decisions',
    templates_individual:[
      {id:'career',icon:'◈',label:'Career Transition',desc:'Change job, industry, freelance, or return to academia'},
      {id:'house',icon:'⌂',label:'House Purchase',desc:'Buy, rent, or relocate'},
      {id:'investment',icon:'◉',label:'Strategic Investment',desc:'Long-term investment, liquidity, risk exposure'},
      {id:'relocation',icon:'◎',label:'Geographic Relocation',desc:'Move to another city or country'},
      {id:'education',icon:'◑',label:'Education Decision',desc:'Degree, training, or self-learning path'},
      {id:'startup',icon:'△',label:'Startup Decision',desc:'Found a company or join an early-stage team'},
      {id:'custom',icon:'○',label:'Custom',desc:'Other complex decisions'},
    ],
    templates_org:[
      {id:'org_strategy',icon:'◫',label:'Organisational Strategy',desc:'Supply chain shift, manufacturing relocation, restructuring'},
      {id:'market_entry',icon:'◬',label:'Market Entry',desc:'New market, region, customer segment, or technology follow-through'},
      {id:'tech_decision',icon:'⬡',label:'Technology Decision',desc:'Technology bet, platform build, core capability construction'},
    ],
    scenario_name_label:'Scenario name', scenario_desc_label:'Decision context',
    scenario_name_placeholder_a:'e.g. Stay at current company', scenario_name_placeholder_b:'e.g. Accept new job offer',
    scenario_desc_placeholder:'Describe this decision in one sentence (optional)',
    step2_label:'Step 2', step2_title_a:'Rate Scenario A', step2_title_b:'Rate Scenario B',
    step2_desc:'Rate each variable from 1 to 5. Click a variable name to understand how it affects the three structural indicators.',
    factor_panel_what:'What this variable measures', factor_panel_affects:'Which indicators it affects', factor_panel_axiom:'Underlying axiom',
    add_b:'+ Add Scenario B for comparison', remove_b:'Remove Scenario B',
    step3_label:'Decision Structure',
    ff_label:'Future Freedom', ff_desc:'Future option space',
    lr_label:'Lock-in Risk', lr_desc:'Path lock-in level',
    fg_label:'Fragility', fg_desc:'Vulnerability to shocks',
    metric_panel_def:'Definition', metric_panel_formula:'Calculation', metric_panel_why:'Why it matters',
    metric_panel_good:'Healthy range', metric_panel_bad:'Caution range',
    metric_panel_your_score:'Your score',
    above_range:'Above typical range', in_range:'Within typical range', below_range:'Below typical range',
    benchmark_note:'Based on typical structure range for this decision type',
    insight_title:'Structural Insight', compare_title:'Scenario Comparison',
    confirm_title:'Your Choice',
    confirm_body:'If you understand the structure above and consciously choose to accept this risk — this is a good decision.',
    confirm_btn:'I understand the structure. Continue.',
    mirror_prompt:'Want to understand what is driving this decision?', mirror_link:'Go to Mirror →',
    sandbox_prompt:'Want to train the capability to handle decisions like this?', sandbox_link:'Go to Sandbox →',
    adjust_title:'How to adjust dynamically',
    adjust_subtitle:'Specific action recommendations for high-risk indicators',
    context_label:'Describe your specific situation',
    context_placeholder:'e.g. Moving supply chain from China to Vietnam, mainly due to tariff risk and delivery lead times',
    context_hint:'Claude will recommend a score for each variable based on your description, with reasoning.',
    context_btn:'AI Analyse Context',
    context_loading:'Analysing...',
    context_apply:'Apply suggested values',
    context_adjust:'Adjust myself',
    context_result_title:'Context Analysis',
    context_reason_label:'Reasoning',
    context_label:'Describe your specific situation',
    context_placeholder:'e.g. Moving supply chain from China to Vietnam, mainly due to tariff risk and delivery lead times',
    context_hint:'Claude will recommend a score for each variable based on your description, with reasoning.',
    context_btn:'AI Analyse Context',
    context_loading:'Analysing...',
    context_apply:'Apply suggested values',
    context_adjust:'Adjust myself',
    context_result_title:'Context Analysis',
    context_reason_label:'Reasoning',
    save_cockpit_btn:'Save to Cockpit',
    save_cockpit_saving:'Saving...',
    save_cockpit_saved:'Saved ✓',
    save_cockpit_note:'After saving, track how your decision structure changes over time in Cockpit',
    restart:'Analyse another decision',
    map_title:'Strategic Space Map', map_x:'Lock-in Risk →', map_y:'↑ Future Freedom',
    map_zone_free:'Strategic Freedom', map_zone_trap:'Strategic Trap',
    close:'Close', next:'Next →', prev:'← Back', view_result:'View results →',
  },
  de: {
    back:'← IRM', badge:'IRM-09', title:'Ihre Entscheidungsanalyse',
    subtitle:'Sieh, wie deine Entscheidung den zukünftigen Optionsraum verändert',
    tagline:'Eine gute Entscheidung ist nicht eine mit gutem Ergebnis — sondern eine, die nach dem Verstehen der Struktur bewusst das Risiko akzeptiert.',
    step1_label:'Schritt 1', step1_title:'Entscheidungstyp wählen', step1_desc:'Wähle den Typ, der deiner Entscheidung am nächsten kommt.',
    individual_label:'Individuelle Entscheidungen',
    org_label:'Organisationsentscheidungen',
    templates_individual:[
      {id:'career',icon:'◈',label:'Karrieretransition',desc:'Job wechseln, Branche wechseln, Freelancer werden'},
      {id:'house',icon:'⌂',label:'Immobilienentscheidung',desc:'Kaufen, mieten oder umziehen'},
      {id:'investment',icon:'◉',label:'Strategische Investition',desc:'Langfristige Investition, Liquidität, Risikoexposition'},
      {id:'relocation',icon:'◎',label:'Geografischer Umzug',desc:'In eine andere Stadt oder ein anderes Land ziehen'},
      {id:'education',icon:'◑',label:'Bildungsentscheidung',desc:'Abschluss, Training oder Selbststudium'},
      {id:'startup',icon:'△',label:'Startup-Entscheidung',desc:'Unternehmen gründen oder frühem Team beitreten'},
      {id:'custom',icon:'○',label:'Benutzerdefiniert',desc:'Andere komplexe Entscheidungen'},
    ],
    templates_org:[
      {id:'org_strategy',icon:'◫',label:'Organisationsstrategie',desc:'Supply-Chain-Verlagerung, Fertigungsverlagerung, Umstrukturierung'},
      {id:'market_entry',icon:'◬',label:'Markteintritt',desc:'Neuer Markt, Region, Kundensegment oder Technologie-Follow-through'},
      {id:'tech_decision',icon:'⬡',label:'Technologieentscheidung',desc:'Technologiewette, Plattformaufbau, Kernkompetenzaufbau'},
    ],
    scenario_name_label:'Szenarioname', scenario_desc_label:'Entscheidungskontext',
    scenario_name_placeholder_a:'z.B. Im aktuellen Unternehmen bleiben', scenario_name_placeholder_b:'z.B. Neues Jobangebot annehmen',
    scenario_desc_placeholder:'Beschreibe diese Entscheidung in einem Satz (optional)',
    step2_label:'Schritt 2', step2_title_a:'Szenario A bewerten', step2_title_b:'Szenario B bewerten',
    step2_desc:'Bewerte jede Variable von 1 bis 5. Klicke auf einen Variablennamen, um zu verstehen, wie er die drei Strukturindikatoren beeinflusst.',
    factor_panel_what:'Was diese Variable misst', factor_panel_affects:'Welche Indikatoren sie beeinflusst', factor_panel_axiom:'Zugrundeliegendes Axiom',
    add_b:'+ Szenario B zum Vergleich hinzufügen', remove_b:'Szenario B entfernen',
    step3_label:'Entscheidungsstruktur',
    ff_label:'Future Freedom', ff_desc:'Zukünftiger Optionsraum',
    lr_label:'Lock-in Risk', lr_desc:'Pfadfestigung',
    fg_label:'Fragility', fg_desc:'Anfälligkeit für Schocks',
    metric_panel_def:'Definition', metric_panel_formula:'Berechnung', metric_panel_why:'Warum es wichtig ist',
    metric_panel_good:'Gesunder Bereich', metric_panel_bad:'Warnbereich',
    metric_panel_your_score:'Dein Wert',
    above_range:'Über typischem Bereich', in_range:'Im typischen Bereich', below_range:'Unter typischem Bereich',
    benchmark_note:'Basierend auf typischem Strukturbereich für diesen Entscheidungstyp',
    insight_title:'Strukturelle Erkenntnis', compare_title:'Szenariovergleich',
    confirm_title:'Deine Wahl',
    confirm_body:'Wenn du die obige Struktur verstehst und bewusst wählst, dieses Risiko zu akzeptieren — ist das eine gute Entscheidung.',
    confirm_btn:'Ich verstehe die Struktur. Weiter.',
    mirror_prompt:'Möchtest du verstehen, was diese Entscheidung antreibt?', mirror_link:'Zu Mirror →',
    sandbox_prompt:'Möchtest du die Fähigkeit trainieren?', sandbox_link:'Zu Sandbox →',
    adjust_title:'Dynamisch anpassen',
    adjust_subtitle:'Konkrete Handlungsempfehlungen für Hochrisiko-Indikatoren',
    context_label:'Beschreibe deine konkrete Situation',
    context_placeholder:'z.B. Supply Chain von China nach Vietnam verlagern, hauptsächlich wegen Zollrisiken',
    context_hint:'Claude empfiehlt basierend auf deiner Beschreibung Werte für jede Variable mit Begründung.',
    context_btn:'KI-Kontext analysieren',
    context_loading:'Analysiere...',
    context_apply:'Vorgeschlagene Werte übernehmen',
    context_adjust:'Selbst anpassen',
    context_result_title:'Kontextanalyse',
    context_reason_label:'Begründung',
    context_label:'Beschreibe deine konkrete Situation',
    context_placeholder:'z.B. Supply Chain von China nach Vietnam verlagern, hauptsächlich wegen Zollrisiken',
    context_hint:'Claude empfiehlt basierend auf deiner Beschreibung Werte für jede Variable mit Begründung.',
    context_btn:'KI-Kontext analysieren',
    context_loading:'Analysiere...',
    context_apply:'Vorgeschlagene Werte übernehmen',
    context_adjust:'Selbst anpassen',
    context_result_title:'Kontextanalyse',
    context_reason_label:'Begründung',
    save_cockpit_btn:'In Cockpit speichern',
    save_cockpit_saving:'Speichern...',
    save_cockpit_saved:'Gespeichert ✓',
    save_cockpit_note:'Nach dem Speichern kannst du die Entwicklung der Entscheidungsstruktur im Cockpit verfolgen',
    restart:'Andere Entscheidung analysieren',
    map_title:'Strategic Space Map', map_x:'Lock-in Risk →', map_y:'↑ Future Freedom',
    map_zone_free:'Strategische Freiheit', map_zone_trap:'Strategische Falle',
    close:'Schließen', next:'Weiter →', prev:'← Zurück', view_result:'Ergebnisse anzeigen →',
  },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div style={{ position:'relative', height:'5px', background:'rgba(255,255,255,.08)', borderRadius:'3px', overflow:'hidden' }}>
      <div style={{ position:'absolute', left:0, top:0, height:'100%', width:`${value}%`, background:color, borderRadius:'3px', transition:'width .6s cubic-bezier(.4,0,.2,1)' }}/>
    </div>
  )
}

function FactorExplainPanel({ factorKey, lang, t, onClose }: { factorKey: FactorKey; lang: Lang; t: any; onClose: () => void }) {
  const exp = FACTOR_EXPLAIN[lang][factorKey]
  return (
    <div className="i9-explain-panel i9-factor-panel">
      <div className="i9-explain-header">
        <span className="i9-explain-title">{exp.title}</span>
        <button onClick={onClose} className="i9-explain-close">{t.close} ×</button>
      </div>
      <div className="i9-explain-section">
        <div className="i9-explain-label">{t.factor_panel_what}</div>
        <p className="i9-explain-body">{exp.what}</p>
      </div>
      <div className="i9-explain-section">
        <div className="i9-explain-label">{t.factor_panel_affects}</div>
        <p className="i9-explain-body i9-explain-affects">{exp.affects}</p>
      </div>
      <div className="i9-explain-section i9-explain-axiom-section">
        <div className="i9-explain-label">{t.factor_panel_axiom}</div>
        <p className="i9-explain-body i9-explain-axiom">{exp.axiom}</p>
      </div>
    </div>
  )
}

function MetricExplainPanel({ metricKey, lang, t, value, onClose }: { metricKey: MetricKey; lang: Lang; t: any; value: number; onClose: () => void }) {
  const exp = METRIC_EXPLAIN[lang][metricKey]
  const color = metricKey==='ff' ? '#60a5fa' : metricKey==='lr' ? '#fca5a5' : fragColor(value)
  return (
    <div className="i9-explain-panel i9-metric-panel" style={{ borderColor:`${color}25` }}>
      <div className="i9-explain-header">
        <span className="i9-explain-title" style={{ color }}>{exp.title}</span>
        <button onClick={onClose} className="i9-explain-close">{t.close} ×</button>
      </div>
      <div className="i9-explain-section">
        <div className="i9-explain-label">{t.metric_panel_def}</div>
        <p className="i9-explain-body">{exp.definition}</p>
      </div>
      <div className="i9-explain-section">
        <div className="i9-explain-label">{t.metric_panel_formula}</div>
        <p className="i9-explain-body i9-explain-formula">{exp.formula}</p>
      </div>
      <div className="i9-explain-section">
        <div className="i9-explain-label">{t.metric_panel_why}</div>
        <p className="i9-explain-body">{exp.why}</p>
      </div>
      <div className="i9-explain-ranges">
        <div className="i9-explain-range i9-range-good">
          <span className="i9-range-dot" style={{ background:'#34d399' }}/>
          <span className="i9-range-label">{t.metric_panel_good}</span>
          <span className="i9-range-text">{exp.good}</span>
        </div>
        <div className="i9-explain-range i9-range-bad">
          <span className="i9-range-dot" style={{ background:'#fca5a5' }}/>
          <span className="i9-range-label">{t.metric_panel_bad}</span>
          <span className="i9-range-text">{exp.bad}</span>
        </div>
      </div>
      <div className="i9-explain-your-score">
        <span className="i9-explain-label">{t.metric_panel_your_score}</span>
        <span className="i9-your-score-val" style={{ color }}>{value}</span>
      </div>
    </div>
  )
}

function SliderInput({ value, onChange, label, low, high, desc, factorKey, lang, t }: {
  value: number; onChange: (v: number) => void
  label: string; low: string; high: string; desc: string
  factorKey: FactorKey; lang: Lang; t: any
}) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
      <div style={{ background:'#111118', border:'1px solid rgba(255,255,255,.07)', borderRadius: open ? '12px 12px 0 0' : '12px', padding:'16px 18px', borderBottom: open ? 'none' : undefined }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'4px' }}>
          <button onClick={() => setOpen(p=>!p)} style={{ background:'none', border:'none', cursor:'pointer', padding:0, display:'flex', alignItems:'center', gap:'6px' }}>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'13px', fontWeight:700, color:'#f0f0f8' }}>{label}</span>
            <span style={{ fontSize:'10px', color:'#c8a96e', fontFamily:"'Syne',sans-serif", fontWeight:700 }}>{open ? '▲' : '▼'}</span>
          </button>
          <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'20px', fontWeight:800, color:'#c8a96e', lineHeight:1 }}>{value}</span>
        </div>
        <p style={{ fontSize:'11.5px', color:'#6b7280', marginBottom:'10px', lineHeight:1.5 }}>{desc}</p>
        <input type="range" min={1} max={5} value={value} onChange={e => onChange(Number(e.target.value))} style={{ width:'100%', cursor:'pointer' }}/>
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:'4px' }}>
          <span style={{ fontSize:'10.5px', color:'#4b5563' }}>{low}</span>
          <span style={{ fontSize:'10.5px', color:'#4b5563' }}>{high}</span>
        </div>
      </div>
      {open && <FactorExplainPanel factorKey={factorKey} lang={lang} t={t} onClose={() => setOpen(false)}/>}
    </div>
  )
}

function IndicatorCard({ label, desc, value, color, benchmark, bLabel, bStatus, metric, lang, t }: {
  label: string; desc: string; value: number; color: string
  benchmark: [number,number]; bLabel: string; bStatus: 'above'|'in'|'below'
  metric: MetricKey; lang: Lang; t: any
}) {
  const [open, setOpen] = useState(false)
  const bc = getBenchmarkColor(bStatus, metric)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
      <div style={{ background:'#111118', border:`1px solid ${color}22`, borderRadius: open ? '12px 12px 0 0' : '12px', padding:'14px', borderBottom: open ? 'none' : undefined }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'3px' }}>
          <button onClick={() => setOpen(p=>!p)} style={{ background:'none', border:'none', cursor:'pointer', padding:0, display:'flex', alignItems:'center', gap:'5px' }}>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'10px', fontWeight:800, letterSpacing:'.04em', color }}>{label}</span>
            <span style={{ fontSize:'9px', color, opacity:.7 }}>{open ? '▲' : '▼'}</span>
          </button>
          <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'26px', fontWeight:800, color, lineHeight:1 }}>{value}</span>
        </div>
        <p style={{ fontSize:'11px', color:'#6b7280', marginBottom:'9px' }}>{desc}</p>
        <ScoreBar value={value} color={color}/>
        <div style={{ marginTop:'7px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:'10px', color:'#4b5563' }}>{benchmark[0]}–{benchmark[1]}</span>
          <span style={{ fontSize:'10px', fontWeight:600, color:bc }}>{bLabel}</span>
        </div>
      </div>
      {open && <MetricExplainPanel metricKey={metric} lang={lang} t={t} value={value} onClose={() => setOpen(false)}/>}
    </div>
  )
}

function StrategicMap({ results, t }: { results:{r:Result;color:string;name:string}[]; t:any }) {
  return (
    <div style={{ marginBottom:'14px' }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'10px', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase' as const, color:'#6b7280', marginBottom:'10px' }}>{t.map_title}</div>
      <div style={{ background:'#0a0a12', border:'1px solid rgba(255,255,255,.07)', borderRadius:'12px', padding:'12px' }}>
        <svg viewBox="0 0 260 210" style={{ width:'100%', display:'block' }}>
          <defs>
            <radialGradient id="ssm-f3" cx="25%" cy="20%" r="55%"><stop offset="0%" stopColor="rgba(52,211,153,.07)"/><stop offset="100%" stopColor="transparent"/></radialGradient>
            <radialGradient id="ssm-t3" cx="75%" cy="85%" r="55%"><stop offset="0%" stopColor="rgba(252,165,165,.05)"/><stop offset="100%" stopColor="transparent"/></radialGradient>
          </defs>
          <rect x="40" y="20" width="175" height="165" fill="url(#ssm-f3)"/>
          <rect x="40" y="20" width="175" height="165" fill="url(#ssm-t3)"/>
          <line x1="40" y1="20" x2="40" y2="185" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
          <line x1="40" y1="185" x2="215" y2="185" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
          <line x1="127" y1="20" x2="127" y2="185" stroke="rgba(255,255,255,.04)" strokeWidth="1" strokeDasharray="3,3"/>
          <line x1="40" y1="102" x2="215" y2="102" stroke="rgba(255,255,255,.04)" strokeWidth="1" strokeDasharray="3,3"/>
          <text x="44" y="36" fontSize="7.5" fill="rgba(52,211,153,.5)" fontFamily="sans-serif">{t.map_zone_free}</text>
          <text x="138" y="178" fontSize="7.5" fill="rgba(252,165,165,.4)" fontFamily="sans-serif">{t.map_zone_trap}</text>
          <text x="42" y="16" fontSize="6.5" fill="rgba(255,255,255,.25)" fontFamily="sans-serif">{t.map_y}</text>
          <text x="168" y="200" fontSize="6.5" fill="rgba(255,255,255,.25)" fontFamily="sans-serif">{t.map_x}</text>
          {results.map(({r,color,name},i) => {
            const dx = 40+(r.lockIn/100)*175
            const dy = 185-(r.futureFreedom/100)*165
            return (
              <g key={i}>
                <circle cx={dx} cy={dy} r="12" fill={color} opacity=".1"><animate attributeName="r" values="8;16;8" dur="2.5s" repeatCount="indefinite"/><animate attributeName="opacity" values=".1;0;.1" dur="2.5s" repeatCount="indefinite"/></circle>
                <circle cx={dx} cy={dy} r="5" fill={color} opacity=".3"/>
                <circle cx={dx} cy={dy} r="3.5" fill={color}/>
                {name && <text x={dx+6} y={dy-6} fontSize="7" fill={color} fontFamily="sans-serif" fontWeight="600">{name.length>10?name.slice(0,10)+'…':name}</text>}
              </g>
            )
          })}
        </svg>
        <div style={{ display:'flex', justifyContent:'center', gap:'16px', marginTop:'4px' }}>
          {results.map(({color,name},i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'10px', color:'#9ca3af' }}>
              <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:color, flexShrink:0 }}/>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────



// ─── Context Analyzer (AI-powered) ───────────────────────────────────────────

interface AIRecommendation {
  timeHorizon: number; reversibility: number; dependency: number
  resourceCommitment: number; skillTransferability: number; environmentalUncertainty: number
  reasoning: Record<string, string>
  summary: string
}

function ContextAnalyzer({ lang, t, template, onApply }: {
  lang: Lang; t: any; template: Template | null
  onApply: (scores: Scores) => void
}) {
  const [context, setContext] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AIRecommendation | null>(null)
  const [error, setError] = useState('')

  const factorNames: Record<Lang, Record<string, string>> = {
    zh: { timeHorizon:'时间跨度', reversibility:'可逆程度', dependency:'依赖集中度', resourceCommitment:'资源投入', skillTransferability:'技能可迁移性', environmentalUncertainty:'环境不确定性' },
    en: { timeHorizon:'Time Horizon', reversibility:'Reversibility', dependency:'Dependency', resourceCommitment:'Resource Commitment', skillTransferability:'Skill Transferability', environmentalUncertainty:'Environmental Uncertainty' },
    de: { timeHorizon:'Zeithorizont', reversibility:'Reversibilität', dependency:'Abhängigkeit', resourceCommitment:'Ressourceneinsatz', skillTransferability:'Skill-Übertragbarkeit', environmentalUncertainty:'Umweltunsicherheit', unknownCostExposure:'Unbekannte Kosten', beneficiaryStability:'Begünstigten-Stabilität', consciousCommitment:'Bewusstes Bekenntnis' },
  }

  const templateNames: Record<Lang, Record<string, string>> = {
    zh: { career:'职业转型', house:'房产决策', investment:'资产配置', relocation:'地理迁移', education:'教育决策', startup:'创业决策', org_strategy:'组织战略', market_entry:'市场进入', tech_decision:'技术决策', custom:'自定义决策' },
    en: { career:'Career Transition', house:'House Purchase', investment:'Strategic Investment', relocation:'Geographic Relocation', education:'Education Decision', startup:'Startup Decision', org_strategy:'Organisational Strategy', market_entry:'Market Entry', tech_decision:'Technology Decision', custom:'Custom Decision' },
    de: { career:'Karrieretransition', house:'Immobilienentscheidung', investment:'Strategische Investition', relocation:'Geografischer Umzug', education:'Bildungsentscheidung', startup:'Startup-Entscheidung', org_strategy:'Organisationsstrategie', market_entry:'Markteintritt', tech_decision:'Technologieentscheidung', custom:'Benutzerdefinierte Entscheidung' },
  }

  const systemPrompts: Record<Lang, string> = {
    zh: `你是 GENSIYO 的决策结构分析师。用户正在使用 IRM-09 工具分析一个决策。

你的任务是根据用户描述的具体情境，为以下六个结构变量推荐 1-5 的评分，并说明理由：
- timeHorizon（时间跨度）：1=影响不到1年，5=影响超过10年
- reversibility（可逆程度）：1=完全可逆，5=极难撤回
- dependency（依赖集中度）：1=高度分散，5=单一依赖
- resourceCommitment（资源投入）：1=轻度投入，5=全力押注
- skillTransferability（技能可迁移性）：1=高度通用，5=极度专业化
- environmentalUncertainty（环境不确定性）：1=稳定环境，5=高度波动

必须以纯 JSON 格式回复，不要任何其他内容：
{
  "timeHorizon": 数字,
  "reversibility": 数字,
  "dependency": 数字,
  "resourceCommitment": 数字,
  "skillTransferability": 数字,
  "environmentalUncertainty": 数字,
  "reasoning": {
    "timeHorizon": "简短理由",
    "reversibility": "简短理由",
    "dependency": "简短理由",
    "resourceCommitment": "简短理由",
    "skillTransferability": "简短理由",
    "environmentalUncertainty": "简短理由"
  },
  "summary": "一句话总结这个决策的核心结构风险"
}`,
    en: `You are a decision structure analyst for GENSIYO. The user is analysing a decision using the IRM-09 tool.

Your task is to recommend scores from 1-5 for the following six structural variables based on the user's described situation, with reasoning:
- timeHorizon: 1=effects last less than 1 year, 5=effects last more than 10 years
- reversibility: 1=fully reversible, 5=very hard to undo
- dependency: 1=highly diversified, 5=single dependency
- resourceCommitment: 1=light commitment, 5=all-in
- skillTransferability: 1=highly transferable, 5=highly specialised
- environmentalUncertainty: 1=stable environment, 5=highly volatile

Reply in pure JSON only, no other content:
{
  "timeHorizon": number,
  "reversibility": number,
  "dependency": number,
  "resourceCommitment": number,
  "skillTransferability": number,
  "environmentalUncertainty": number,
  "reasoning": {
    "timeHorizon": "brief reason",
    "reversibility": "brief reason",
    "dependency": "brief reason",
    "resourceCommitment": "brief reason",
    "skillTransferability": "brief reason",
    "environmentalUncertainty": "brief reason"
  },
  "summary": "One sentence summarising the core structural risk of this decision"
}`,
    de: `Du bist ein Entscheidungsstruktur-Analyst für GENSIYO. Der Nutzer analysiert eine Entscheidung mit dem IRM-09-Tool.

Deine Aufgabe ist es, basierend auf der beschriebenen Situation Werte von 1-5 für die folgenden sechs Strukturvariablen zu empfehlen, mit Begründung:
- timeHorizon: 1=Auswirkungen weniger als 1 Jahr, 5=Auswirkungen mehr als 10 Jahre
- reversibility: 1=vollständig reversibel, 5=sehr schwer rückgängig zu machen
- dependency: 1=hoch diversifiziert, 5=einzelne Abhängigkeit
- resourceCommitment: 1=geringer Einsatz, 5=alles einsetzen
- skillTransferability: 1=hoch übertragbar, 5=hoch spezialisiert
- environmentalUncertainty: 1=stabile Umgebung, 5=hoch volatil

Antworte nur in reinem JSON, kein anderer Inhalt:
{
  "timeHorizon": Zahl,
  "reversibility": Zahl,
  "dependency": Zahl,
  "resourceCommitment": Zahl,
  "skillTransferability": Zahl,
  "environmentalUncertainty": Zahl,
  "reasoning": {
    "timeHorizon": "kurze Begründung",
    "reversibility": "kurze Begründung",
    "dependency": "kurze Begründung",
    "resourceCommitment": "kurze Begründung",
    "skillTransferability": "kurze Begründung",
    "environmentalUncertainty": "kurze Begründung"
  },
  "summary": "Ein Satz, der das Kernstrukturrisiko dieser Entscheidung zusammenfasst"
}`,
  }

  const analyze = async () => {
    if (!context.trim()) return
    setLoading(true)
    setError('')
    setResult(null)

    const tplName = template ? (templateNames[lang][template] || template) : ''
    const userMsg = lang === 'zh'
      ? `决策类型：${tplName}

具体情况：${context}`
      : lang === 'de'
      ? `Entscheidungstyp: ${tplName}

Konkrete Situation: ${context}`
      : `Decision type: ${tplName}

Specific situation: ${context}`

    try {
      const response = await fetch('/api/irm09/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, template, lang }),
      })
      if (!response.ok) throw new Error('server error')
      const parsed: AIRecommendation = await response.json()
      setResult(parsed)
    } catch (e) {
      setError(lang === 'zh' ? '分析失败，请重试' : lang === 'de' ? 'Analyse fehlgeschlagen, bitte erneut versuchen' : 'Analysis failed, please try again')
    } finally {
      setLoading(false)
    }
  }

  const applyResult = () => {
    if (!result) return
    onApply({
      timeHorizon: result.timeHorizon,
      reversibility: result.reversibility,
      dependency: result.dependency,
      resourceCommitment: result.resourceCommitment,
      skillTransferability: result.skillTransferability,
      environmentalUncertainty: result.environmentalUncertainty,
    })
    setResult(null)
    setContext('')
  }

  const fNames = factorNames[lang]

  return (
    <div style={{ background:'#0d0d1a', border:'1px solid rgba(167,139,250,.2)', borderRadius:'14px', padding:'18px', marginBottom:'16px', position:'relative' as const, overflow:'hidden' as const }}>
      <div style={{ position:'absolute' as const, top:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,rgba(167,139,250,.4),transparent)' }}/>

      <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px' }}>
        <span style={{ fontSize:'14px' }}>✦</span>
        <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'11px', fontWeight:800, color:'#a78bfa', letterSpacing:'.08em' }}>AI</span>
        <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'11px', fontWeight:700, color:'#6b7280', letterSpacing:'.06em' }}>{t.context_label}</span>
      </div>

      <textarea
        value={context}
        onChange={e => setContext(e.target.value)}
        placeholder={t.context_placeholder}
        rows={3}
        style={{
          width:'100%', background:'#0a0a12', border:'1px solid rgba(255,255,255,.08)',
          borderRadius:'10px', padding:'11px 14px', fontSize:'13px', color:'#f0f0f8',
          fontFamily:"'DM Sans',sans-serif", outline:'none', resize:'vertical' as const,
          lineHeight:1.7, marginBottom:'10px', transition:'border-color .18s',
        }}
        onFocus={e => e.currentTarget.style.borderColor='rgba(167,139,250,.4)'}
        onBlur={e => e.currentTarget.style.borderColor='rgba(255,255,255,.08)'}
      />

      <p style={{ fontSize:'11.5px', color:'#4b5563', marginBottom:'12px', lineHeight:1.6 }}>{t.context_hint}</p>

      <button
        onClick={analyze}
        disabled={loading || !context.trim()}
        style={{
          fontFamily:"'Syne',sans-serif", fontSize:'12px', fontWeight:700,
          color: loading || !context.trim() ? '#4b5563' : '#a78bfa',
          background: loading || !context.trim() ? 'rgba(255,255,255,.03)' : 'rgba(167,139,250,.1)',
          border: `1px solid ${loading || !context.trim() ? 'rgba(255,255,255,.07)' : 'rgba(167,139,250,.3)'}`,
          padding:'9px 20px', borderRadius:'9px', cursor: loading || !context.trim() ? 'not-allowed' : 'pointer',
          transition:'all .18s', display:'flex', alignItems:'center', gap:'8px',
        }}
      >
        {loading && <span style={{ display:'inline-block', width:'12px', height:'12px', border:'2px solid rgba(167,139,250,.3)', borderTop:'2px solid #a78bfa', borderRadius:'50%', animation:'i9spin .7s linear infinite' }}/>}
        {loading ? t.context_loading : t.context_btn}
      </button>

      {error && <p style={{ fontSize:'12px', color:'#fca5a5', marginTop:'10px' }}>{error}</p>}

      {result && (
        <div style={{ marginTop:'16px', animation:'i9fade .25s ease' }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'10px', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase' as const, color:'#6b7280', marginBottom:'10px' }}>{t.context_result_title}</div>

          {result.summary && (
            <div style={{ background:'rgba(167,139,250,.08)', border:'1px solid rgba(167,139,250,.18)', borderRadius:'10px', padding:'12px 14px', marginBottom:'12px' }}>
              <p style={{ fontSize:'13px', color:'#d1d5db', lineHeight:1.8, fontStyle:'italic' }}>{result.summary}</p>
            </div>
          )}

          <div style={{ display:'flex', flexDirection:'column' as const, gap:'7px', marginBottom:'14px' }}>
            {(Object.keys(fNames) as FactorKey[]).map(key => (
              <div key={key} style={{ display:'grid', gridTemplateColumns:'1fr auto auto', gap:'10px', alignItems:'center', background:'#0a0a12', borderRadius:'8px', padding:'9px 12px' }}>
                <div>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'11px', fontWeight:700, color:'#9ca3af' }}>{fNames[key]}</span>
                  {result.reasoning?.[key] && (
                    <p style={{ fontSize:'11px', color:'#4b5563', marginTop:'2px', lineHeight:1.5 }}>{result.reasoning[key]}</p>
                  )}
                </div>
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'18px', fontWeight:800, color:'#a78bfa', minWidth:'20px', textAlign:'center' as const }}>{result[key]}</span>
              </div>
            ))}
          </div>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' as const }}>
            <button onClick={applyResult} style={{ fontFamily:"'Syne',sans-serif", fontSize:'12px', fontWeight:700, color:'#f0f0f8', background:'rgba(167,139,250,.15)', border:'1px solid rgba(167,139,250,.35)', padding:'9px 18px', borderRadius:'9px', cursor:'pointer', transition:'all .18s', flex:1 }}>
              {t.context_apply}
            </button>
            <button onClick={() => setResult(null)} style={{ fontFamily:"'Syne',sans-serif", fontSize:'12px', fontWeight:700, color:'#6b7280', background:'transparent', border:'1px solid rgba(255,255,255,.08)', padding:'9px 18px', borderRadius:'9px', cursor:'pointer', transition:'all .18s' }}>
              {t.context_adjust}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}


// ─── Context Analyzer (AI-powered) ───────────────────────────────────────────

interface AIRecommendation {
  timeHorizon: number; reversibility: number; dependency: number
  resourceCommitment: number; skillTransferability: number; environmentalUncertainty: number
  reasoning: Record<string, string>
  summary: string
}

function AdjustmentPanel({ result, lang, t, template }: { result: Result; lang: Lang; t: any; template?: Template | null }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const adjustments = getAdjustments(result, lang, template)

  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'10px', fontWeight:700, letterSpacing:'.14em', textTransform:'uppercase' as const, color:'#6b7280', marginBottom:'4px' }}>{t.adjust_title}</div>
      <p style={{ fontSize:'12px', color:'#4b5563', marginBottom:'12px', lineHeight:1.6 }}>{t.adjust_subtitle}</p>
      <div style={{ display:'flex', flexDirection:'column' as const, gap:'8px' }}>
        {adjustments.map((adj, i) => (
          <div key={i} style={{ background:'#111118', border:`1px solid ${adj.color}22`, borderRadius:'12px', overflow:'hidden' }}>
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              style={{ width:'100%', background:'none', border:'none', cursor:'pointer', padding:'14px 16px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'10px' }}
            >
              <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:adj.color, flexShrink:0 }}/>
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'13px', fontWeight:700, color:'#f0f0f8' }}>{adj.title}</span>
              </div>
              <span style={{ fontSize:'10px', color:adj.color, fontFamily:"'Syne',sans-serif", fontWeight:700, flexShrink:0 }}>
                {openIdx === i ? '▲' : '▼'}
              </span>
            </button>
            {openIdx === i && (
              <div style={{ padding:'0 16px 16px', animation:'i9fade .2s ease' }}>
                <div style={{ borderTop:`1px solid ${adj.color}18`, paddingTop:'12px', display:'flex', flexDirection:'column' as const, gap:'10px' }}>
                  {adj.items.map((item, j) => (
                    <div key={j} style={{ display:'flex', gap:'10px', alignItems:'flex-start' }}>
                      <span style={{ color:adj.color, fontSize:'14px', flexShrink:0, marginTop:'1px', lineHeight:1.2 }}>→</span>
                      <span style={{ fontSize:'13px', color:'#d1d5db', lineHeight:1.75 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}


function SaveToCockpit({ result, scenarioName, scenarioDesc, template, lang, t, adjustments, contextSummary, inputScores, insight }: {
  result: Result; scenarioName: string; scenarioDesc: string
  template: string | null; lang: Lang; t: any
  adjustments: any[]; contextSummary: string
  inputScores: Record<string, number>; insight: string
}) {
  const [status, setStatus] = useState<'idle'|'saving'|'saved'|'error'>('idle')
  const router = useRouter()

  const save = async () => {
    setStatus('saving')
    try {
      const res = await fetch('/api/irm09/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateSlug: template ?? 'custom',
          title: scenarioName || null,
          scenarioName,
          scenarioDescription: scenarioDesc,
          inputValues: inputScores,
          scoring: {
            futureFreedom: result.futureFreedom,
            lockIn: result.lockIn,
            fragility: result.fragility,
          },
          insight,
          adjustments,
          contextSummary,
        }),
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setStatus('saved')
      // Redirect to result page after short delay
      setTimeout(() => {
        router.push(`/gen-invest/irm/irm-09/result/${data.id}`)
      }, 800)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <div style={{ background:'#0a0a08', border:'1px solid rgba(200,169,110,.12)', borderRadius:'12px', padding:'16px', marginBottom:'10px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'12px', flexWrap:'wrap' as const }}>
      <p style={{ fontSize:'12px', color:'#6b7280', lineHeight:1.6, flex:1 }}>{t.save_cockpit_note}</p>
      <button
        onClick={save}
        disabled={status==='saving'||status==='saved'}
        style={{
          fontFamily:"'Syne',sans-serif", fontSize:'12px', fontWeight:700,
          color: status==='saved' ? '#34d399' : status==='error' ? '#fca5a5' : '#c8a96e',
          background: status==='saved' ? 'rgba(52,211,153,.1)' : 'rgba(200,169,110,.08)',
          border: `1px solid ${status==='saved'?'rgba(52,211,153,.3)':status==='error'?'rgba(252,165,165,.3)':'rgba(200,169,110,.25)'}`,
          padding:'9px 20px', borderRadius:'9px', cursor: status==='saving'||status==='saved' ? 'not-allowed' : 'pointer',
          transition:'all .18s', whiteSpace:'nowrap' as const, flexShrink:0,
        }}
      >
        {status==='saving' ? t.save_cockpit_saving : status==='saved' ? t.save_cockpit_saved : t.save_cockpit_btn}
      </button>
    </div>
  )
}

export default function IRM09Page() {
  const { lang: rawLang } = useLang()
  const lang: Lang = (rawLang==='zh'||rawLang==='de') ? rawLang : 'en'
  const t = C[lang]

  const [step, setStep] = useState<Step>('template')
  const [template, setTemplate] = useState<Template|null>(null)
  const [hasB, setHasB] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [scenarioA, setScenarioA] = useState<Scenario>({ name:'', description:'', scores:{...DEFAULT_SCORES} })
  const [scenarioB, setScenarioB] = useState<Scenario>({ name:'', description:'', scores:{...DEFAULT_SCORES} })

  const setScoreA = (key: FactorKey, v: number) => setScenarioA(p => ({...p, scores:{...p.scores,[key]:v}}))
  const setScoreB = (key: FactorKey, v: number) => setScenarioB(p => ({...p, scores:{...p.scores,[key]:v}}))

  const selectTemplate = (id: Template) => {
    setTemplate(id)
    const preset = PRESETS[id]
    setScenarioA(p => ({...p, scores:{...preset}}))
    setScenarioB(p => ({...p, scores:{...preset}}))
  }

  const rA = calc(scenarioA.scores)
  const rB = calc(scenarioB.scores)
  const insight = getInsight(rA, lang)
  const bm = template ? BENCHMARKS[template] : BENCHMARKS.custom
  const nameA = scenarioA.name || (lang==='zh'?'方案 A':lang==='de'?'Szenario A':'Scenario A')
  const nameB = scenarioB.name || (lang==='zh'?'方案 B':lang==='de'?'Szenario B':'Scenario B')
  const stepCount = hasB ? 4 : 3
  const stepIdx = step==='template'?0:step==='scenario_a'?1:step==='scenario_b'?2:stepCount-1

  const allTemplates = [...(t.templates_individual ?? []), ...(t.templates_org ?? [])]
  const FACTOR_KEYS: FactorKey[] = ['timeHorizon','reversibility','dependency','resourceCommitment','skillTransferability','environmentalUncertainty','unknownCostExposure','beneficiaryStability','consciousCommitment']
  const FACTOR_LOW: Record<Lang, Record<FactorKey, string>> = {
    zh: { timeHorizon:'影响 < 1年', reversibility:'完全可逆', dependency:'高度分散', resourceCommitment:'轻度投入', skillTransferability:'高度通用', environmentalUncertainty:'极稳定' },
    en: { timeHorizon:'< 1 year', reversibility:'Fully reversible', dependency:'Highly diversified', resourceCommitment:'Light commitment', skillTransferability:'Highly transferable', environmentalUncertainty:'Very stable' },
    de: { timeHorizon:'< 1 Jahr', reversibility:'Vollständig reversibel', dependency:'Stark diversifiziert', resourceCommitment:'Geringes Engagement', skillTransferability:'Sehr übertragbar', environmentalUncertainty:'Sehr stabil' },
  }
  const FACTOR_HIGH: Record<Lang, Record<FactorKey, string>> = {
    zh: { timeHorizon:'影响 > 10年', reversibility:'极难撤回', dependency:'单一依赖', resourceCommitment:'全力押注', skillTransferability:'极度专业', environmentalUncertainty:'极不稳定' },
    en: { timeHorizon:'> 10 years', reversibility:'Nearly irreversible', dependency:'Single dependency', resourceCommitment:'All-in', skillTransferability:'Highly specialised', environmentalUncertainty:'Highly volatile' },
    de: { timeHorizon:'> 10 Jahre', reversibility:'Nahezu irreversibel', dependency:'Einzelabhängigkeit', resourceCommitment:'Volles Engagement', skillTransferability:'Sehr spezialisiert', environmentalUncertainty:'Sehr volatil' },
  }
  const factors: {key:FactorKey;label:string;low:string;high:string;desc:string}[] = FACTOR_KEYS.map(k => ({
    key: k,
    label: FACTOR_EXPLAIN[lang][k].title,
    low: FACTOR_LOW[lang][k],
    high: FACTOR_HIGH[lang][k],
    desc: FACTOR_EXPLAIN[lang][k].what,
  }))

  const getBLabel = (v: number, range: [number,number]) => {
    const s = getBenchmarkStatus(v, range)
    return t[s==='above'?'above_range':s==='in'?'in_range':'below_range'] as string
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="i9-root"><div className="i9-inner">
        <Link href="/gen-invest/irm" className="i9-back">{t.back}</Link>

        <div className="i9-header">
          <div className="i9-header-top">
            <span className="i9-badge">{t.badge}</span>
            <div className="i9-dots">
              {Array.from({length:stepCount}).map((_,i)=>(
                <div key={i} className={`i9-dot${i===stepIdx?' i9-dot-active':i<stepIdx?' i9-dot-done':''}`}/>
              ))}
            </div>
          </div>
          <h1 className="i9-title">{t.title}</h1>
          <p className="i9-subtitle">{t.subtitle}</p>
          <p className="i9-tagline">{t.tagline}</p>
        </div>

        {/* Step 1 */}
        {step==='template' && (
          <div className="i9-section">
            <div className="i9-step-lbl">{t.step1_label}</div>
            <h2 className="i9-step-h">{t.step1_title}</h2>
            <p className="i9-step-p">{t.step1_desc}</p>
            {/* Individual decisions */}
            <div className="i9-group-label">{t.individual_label}</div>
            <div className="i9-tpl-grid" style={{marginBottom:'20px'}}>
              {t.templates_individual.map((tp:any)=>(
                <button key={tp.id} onClick={()=>selectTemplate(tp.id)} className={`i9-tpl-btn${template===tp.id?' i9-tpl-sel':''}`}>
                  <span className="i9-tpl-icon">{tp.icon}</span>
                  <span className="i9-tpl-name">{tp.label}</span>
                  <span className="i9-tpl-desc">{tp.desc}</span>
                </button>
              ))}
            </div>
            {/* Org decisions */}
            <div className="i9-group-label i9-group-label-org">{t.org_label}</div>
            <div className="i9-tpl-grid i9-tpl-grid-org" style={{marginBottom:'20px'}}>
              {t.templates_org.map((tp:any)=>(
                <button key={tp.id} onClick={()=>selectTemplate(tp.id)} className={`i9-tpl-btn i9-tpl-btn-org${template===tp.id?' i9-tpl-sel':''}`}>
                  <span className="i9-tpl-icon" style={{color:'#a78bfa'}}>{tp.icon}</span>
                  <span className="i9-tpl-name">{tp.label}</span>
                  <span className="i9-tpl-desc">{tp.desc}</span>
                </button>
              ))}
            </div>
            {template && <button onClick={()=>setStep('scenario_a')} className="i9-btn-next">{t.next}</button>}
          </div>
        )}

        {/* Step 2: Scenario A */}
        {step==='scenario_a' && (
          <div className="i9-section">
            <div className="i9-step-lbl">{t.step2_label}</div>
            <h2 className="i9-step-h">{t.step2_title_a}</h2>
            <div className="i9-meta">
              <div className="i9-meta-field">
                <label className="i9-meta-label">{t.scenario_name_label}</label>
                <input type="text" value={scenarioA.name} onChange={e=>setScenarioA(p=>({...p,name:e.target.value}))} placeholder={t.scenario_name_placeholder_a} className="i9-meta-input i9-meta-name"/>
              </div>
              <div className="i9-meta-field">
                <label className="i9-meta-label">{t.scenario_desc_label}</label>
                <input type="text" value={scenarioA.description} onChange={e=>setScenarioA(p=>({...p,description:e.target.value}))} placeholder={t.scenario_desc_placeholder} className="i9-meta-input"/>
              </div>
            </div>
            <p className="i9-step-p" style={{marginTop:'8px'}}>{t.step2_desc}</p>
            <ContextAnalyzer lang={lang} t={t} template={template} onApply={scores => setScenarioA(p => ({...p, scores}))}/>
            <div className="i9-sliders">
              {factors.map(f=>(
                <SliderInput key={f.key} value={scenarioA.scores[f.key]} onChange={v=>setScoreA(f.key,v)} label={f.label} low={f.low} high={f.high} desc={f.desc} factorKey={f.key} lang={lang} t={t}/>
              ))}
            </div>
            {!hasB && <button onClick={()=>{setHasB(true);setStep('scenario_b')}} className="i9-btn-add-b">{t.add_b}</button>}
            <div className="i9-nav-row">
              <button onClick={()=>setStep('template')} className="i9-btn-prev">{t.prev}</button>
              <button onClick={()=>hasB?setStep('scenario_b'):setStep('result')} className="i9-btn-next">{hasB?t.next:t.view_result}</button>
            </div>
          </div>
        )}

        {/* Step 3: Scenario B */}
        {step==='scenario_b' && (
          <div className="i9-section">
            <div className="i9-step-lbl">{t.step2_label}</div>
            <h2 className="i9-step-h">{t.step2_title_b}</h2>
            <div className="i9-meta">
              <div className="i9-meta-field">
                <label className="i9-meta-label">{t.scenario_name_label}</label>
                <input type="text" value={scenarioB.name} onChange={e=>setScenarioB(p=>({...p,name:e.target.value}))} placeholder={t.scenario_name_placeholder_b} className="i9-meta-input i9-meta-name"/>
              </div>
              <div className="i9-meta-field">
                <label className="i9-meta-label">{t.scenario_desc_label}</label>
                <input type="text" value={scenarioB.description} onChange={e=>setScenarioB(p=>({...p,description:e.target.value}))} placeholder={t.scenario_desc_placeholder} className="i9-meta-input"/>
              </div>
            </div>
            <p className="i9-step-p" style={{marginTop:'8px'}}>{t.step2_desc}</p>
            <ContextAnalyzer lang={lang} t={t} template={template} onApply={scores => setScenarioB(p => ({...p, scores}))}/>
            <div className="i9-sliders">
              {factors.map(f=>(
                <SliderInput key={f.key} value={scenarioB.scores[f.key]} onChange={v=>setScoreB(f.key,v)} label={f.label} low={f.low} high={f.high} desc={f.desc} factorKey={f.key} lang={lang} t={t}/>
              ))}
            </div>
            <button onClick={()=>{setHasB(false);setStep('scenario_a')}} className="i9-btn-remove-b">{t.remove_b}</button>
            <div className="i9-nav-row">
              <button onClick={()=>setStep('scenario_a')} className="i9-btn-prev">{t.prev}</button>
              <button onClick={()=>setStep('result')} className="i9-btn-next">{t.view_result}</button>
            </div>
          </div>
        )}

        {/* Step 4: Result */}
        {step==='result' && (
          <div className="i9-section">
            <div className="i9-step-lbl">{t.step3_label}</div>

            <div className="i9-scenario-header" style={{borderColor:'#c8a96e'}}>
              <span className="i9-scenario-name" style={{color:'#c8a96e'}}>{nameA}</span>
              {scenarioA.description && <span className="i9-scenario-desc">{scenarioA.description}</span>}
            </div>
            <div className="i9-indicators">
              <IndicatorCard label={t.ff_label} desc={t.ff_desc} value={rA.futureFreedom} color="#60a5fa" benchmark={bm.ff} bLabel={getBLabel(rA.futureFreedom,bm.ff)} bStatus={getBenchmarkStatus(rA.futureFreedom,bm.ff)} metric="ff" lang={lang} t={t}/>
              <IndicatorCard label={t.lr_label} desc={t.lr_desc} value={rA.lockIn} color="#fca5a5" benchmark={bm.lr} bLabel={getBLabel(rA.lockIn,bm.lr)} bStatus={getBenchmarkStatus(rA.lockIn,bm.lr)} metric="lr" lang={lang} t={t}/>
              <IndicatorCard label={t.fg_label} desc={t.fg_desc} value={rA.fragility} color={fragColor(rA.fragility)} benchmark={bm.fg} bLabel={getBLabel(rA.fragility,bm.fg)} bStatus={getBenchmarkStatus(rA.fragility,bm.fg)} metric="fg" lang={lang} t={t}/>
            </div>

            {hasB && <>
              <div className="i9-scenario-header" style={{borderColor:'#a78bfa',marginTop:'18px'}}>
                <span className="i9-scenario-name" style={{color:'#a78bfa'}}>{nameB}</span>
                {scenarioB.description && <span className="i9-scenario-desc">{scenarioB.description}</span>}
              </div>
              <div className="i9-indicators">
                <IndicatorCard label={t.ff_label} desc={t.ff_desc} value={rB.futureFreedom} color="#60a5fa" benchmark={bm.ff} bLabel={getBLabel(rB.futureFreedom,bm.ff)} bStatus={getBenchmarkStatus(rB.futureFreedom,bm.ff)} metric="ff" lang={lang} t={t}/>
                <IndicatorCard label={t.lr_label} desc={t.lr_desc} value={rB.lockIn} color="#fca5a5" benchmark={bm.lr} bLabel={getBLabel(rB.lockIn,bm.lr)} bStatus={getBenchmarkStatus(rB.lockIn,bm.lr)} metric="lr" lang={lang} t={t}/>
                <IndicatorCard label={t.fg_label} desc={t.fg_desc} value={rB.fragility} color={fragColor(rB.fragility)} benchmark={bm.fg} bLabel={getBLabel(rB.fragility,bm.fg)} bStatus={getBenchmarkStatus(rB.fragility,bm.fg)} metric="fg" lang={lang} t={t}/>
              </div>
            </>}

            <StrategicMap results={hasB?[{r:rA,color:'#c8a96e',name:nameA},{r:rB,color:'#a78bfa',name:nameB}]:[{r:rA,color:'#c8a96e',name:nameA}]} t={t}/>
            <p style={{fontSize:'11px',color:'#4b5563',marginBottom:'14px',textAlign:'center' as const}}>{t.benchmark_note}</p>

            {hasB && (
              <div className="i9-compare-block">
                <div className="i9-insight-lbl">{t.compare_title}</div>
                <p className="i9-insight-body">{getCompareInsight(rA,rB,nameA,nameB,lang)}</p>
              </div>
            )}

            <div className="i9-insight">
              <div className="i9-insight-lbl">{t.insight_title}{hasB?` — ${nameA}`:''}</div>
              <p className="i9-insight-body">{getInsight(rA,lang)}</p>
            </div>
            {hasB && (
              <div className="i9-insight" style={{marginTop:'8px'}}>
                <div className="i9-insight-lbl">{t.insight_title} — {nameB}</div>
                <p className="i9-insight-body">{getInsight(rB,lang)}</p>
              </div>
            )}

            {/* Adjustment recommendations — scenario A */}
            <AdjustmentPanel result={rA} lang={lang} t={t} template={template}/>
            {hasB && <AdjustmentPanel result={rB} lang={lang} t={t} template={template}/>}

            {/* Save to Cockpit */}
            <SaveToCockpit
              result={rA} scenarioName={nameA} scenarioDesc={scenarioA.description}
              template={template} lang={lang} t={t}
              adjustments={getAdjustments(rA, lang, template)} contextSummary={''}
              inputScores={scenarioA.scores as Record<string, number>} insight={insight}
            />

            {!confirmed ? (
              <div className="i9-confirm">
                <div className="i9-confirm-title">{t.confirm_title}</div>
                <p className="i9-confirm-body">{t.confirm_body}</p>
                <button onClick={()=>setConfirmed(true)} className="i9-confirm-btn">{t.confirm_btn}</button>
              </div>
            ) : (
              <div className="i9-confirmed">
                <div className="i9-onward">
                  <div className="i9-onward-item">
                    <p className="i9-onward-p">{t.mirror_prompt}</p>
                    <Link href="/mirror" className="i9-onward-link i9-mirror">{t.mirror_link}</Link>
                  </div>
                  <div className="i9-onward-item">
                    <p className="i9-onward-p">{t.sandbox_prompt}</p>
                    <Link href="/sandbox" className="i9-onward-link i9-sandbox">{t.sandbox_link}</Link>
                  </div>
                </div>
                <button onClick={()=>{ setStep('template'); setTemplate(null); setHasB(false); setConfirmed(false); setScenarioA({name:'',description:'',scores:{...DEFAULT_SCORES}}); setScenarioB({name:'',description:'',scores:{...DEFAULT_SCORES}}) }} className="i9-restart">{t.restart}</button>
              </div>
            )}

            <div className="i9-nav-row" style={{marginTop:'12px'}}>
              <button onClick={()=>setStep(hasB?'scenario_b':'scenario_a')} className="i9-btn-prev">{t.prev}</button>
            </div>
          </div>
        )}

      </div></div>
    </>
  )
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.i9-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.i9-inner{max-width:680px;margin:0 auto}
.i9-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.i9-back:hover{color:#f0f0f8}
.i9-header{margin-bottom:36px;padding-bottom:28px;border-bottom:1px solid rgba(255,255,255,.07)}
.i9-header-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.i9-badge{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#c8a96e;letter-spacing:.1em}
.i9-dots{display:flex;gap:6px;align-items:center}
.i9-dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.1);transition:all .25s}
.i9-dot-active{background:#c8a96e;width:22px;border-radius:4px}
.i9-dot-done{background:rgba(200,169,110,.35)}
.i9-title{font-family:'Syne',sans-serif;font-size:clamp(24px,5vw,40px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px;line-height:1.1}
.i9-subtitle{font-size:14px;color:#9ca3af;margin-bottom:8px}
.i9-tagline{font-size:13px;color:#6b7280;line-height:1.75;border-left:2px solid rgba(200,169,110,.25);padding-left:14px;font-style:italic}
.i9-section{animation:i9fade .28s ease}
@keyframes i9fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes i9spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes i9spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.i9-step-lbl{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#c8a96e;margin-bottom:7px}
.i9-step-h{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:#f0f0f8;margin-bottom:7px}
.i9-step-p{font-size:13px;color:#6b7280;line-height:1.7;margin-bottom:16px}
.i9-tpl-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px}
@media(max-width:480px){.i9-tpl-grid{grid-template-columns:1fr}}
.i9-tpl-btn{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:14px;text-align:left;cursor:pointer;transition:all .18s;display:flex;flex-direction:column;gap:3px;color:#f0f0f8}
.i9-tpl-btn:hover{border-color:rgba(200,169,110,.3);background:#16161f}
.i9-tpl-sel{border-color:#c8a96e !important;background:#141209 !important}
.i9-tpl-icon{font-size:16px;color:#c8a96e;margin-bottom:3px}
.i9-tpl-name{font-family:'Syne',sans-serif;font-size:12px;font-weight:700}
.i9-tpl-desc{font-size:11px;color:#6b7280;line-height:1.4}
.i9-meta{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:16px;margin-bottom:4px;display:flex;flex-direction:column;gap:12px}
.i9-meta-field{display:flex;flex-direction:column;gap:5px}
.i9-meta-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280}
.i9-meta-input{background:#0a0a12;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:9px 12px;font-size:13px;color:#f0f0f8;font-family:'DM Sans',sans-serif;outline:none;transition:border-color .18s;width:100%}
.i9-meta-input:focus{border-color:rgba(200,169,110,.4)}
.i9-meta-input::placeholder{color:#4b5563}
.i9-meta-name{font-weight:500}
.i9-sliders{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:4px;background:rgba(255,255,255,.12);border-radius:2px;outline:none;cursor:pointer;accent-color:#c8a96e}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#c8a96e;cursor:pointer;border:2px solid #09090f}
input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#c8a96e;cursor:pointer;border:2px solid #09090f}

/* Explain panels */
.i9-explain-panel{background:#0d0d1a;border:1px solid rgba(200,169,110,.15);border-top:none;border-radius:0 0 12px 12px;padding:16px;animation:i9fade .2s ease}
.i9-metric-panel{margin-bottom:8px}
.i9-explain-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.06)}
.i9-explain-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#c8a96e}
.i9-explain-close{background:none;border:1px solid rgba(255,255,255,.1);color:#6b7280;font-size:11px;padding:3px 10px;border-radius:6px;cursor:pointer;font-family:'Syne',sans-serif;font-weight:700;transition:all .18s}
.i9-explain-close:hover{color:#f0f0f8;border-color:rgba(255,255,255,.25)}
.i9-explain-section{margin-bottom:12px}
.i9-explain-label{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:5px}
.i9-explain-body{font-size:12.5px;color:#9ca3af;line-height:1.8}
.i9-explain-affects{color:#d1d5db;font-weight:500}
.i9-explain-formula{font-family:'DM Sans',sans-serif;font-size:12px;color:#9ca3af;white-space:pre-line;background:#0a0a12;padding:10px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.06)}
.i9-explain-axiom-section{border-top:1px solid rgba(255,255,255,.05);padding-top:12px;margin-bottom:0}
.i9-explain-axiom{font-style:italic;color:#c8a96e;font-size:12px}
.i9-explain-ranges{display:flex;flex-direction:column;gap:7px;margin-bottom:12px}
.i9-explain-range{display:flex;align-items:flex-start;gap:8px}
.i9-range-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:3px}
.i9-range-label{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;min-width:72px;color:#6b7280;flex-shrink:0}
.i9-range-text{font-size:12px;color:#9ca3af;line-height:1.6}
.i9-explain-your-score{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#0a0a12;border-radius:8px;border:1px solid rgba(255,255,255,.06)}
.i9-your-score-val{font-family:'Syne',sans-serif;font-size:28px;font-weight:800;line-height:1}

.i9-btn-add-b{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#a78bfa;background:rgba(167,139,250,.07);border:1px solid rgba(167,139,250,.25);padding:10px 18px;border-radius:10px;cursor:pointer;transition:all .18s;width:100%;margin-bottom:12px;display:block}
.i9-btn-add-b:hover{background:rgba(167,139,250,.14)}
.i9-btn-remove-b{font-family:'Syne',sans-serif;font-size:11px;font-weight:600;color:#6b7280;background:transparent;border:1px solid rgba(255,255,255,.07);padding:8px 14px;border-radius:8px;cursor:pointer;transition:all .18s;margin-bottom:14px;display:block;width:100%}
.i9-btn-remove-b:hover{color:#fca5a5;border-color:rgba(252,165,165,.25)}
.i9-scenario-header{display:flex;align-items:baseline;gap:10px;padding:10px 14px;border-left:3px solid;border-radius:0 8px 8px 0;background:rgba(255,255,255,.03);margin-bottom:10px}
.i9-scenario-name{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;letter-spacing:.04em}
.i9-scenario-desc{font-size:12px;color:#6b7280;font-style:italic}
.i9-indicators{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:8px}
@media(max-width:540px){.i9-indicators{grid-template-columns:1fr}}
.i9-insight,.i9-compare-block{background:#0e0e16;border:1px solid rgba(200,169,110,.1);border-radius:12px;padding:16px;margin-bottom:10px}
.i9-compare-block{border-color:rgba(167,139,250,.15)}
.i9-insight-lbl{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:8px}
.i9-insight-body{font-size:13px;color:#d1d5db;line-height:1.85;font-style:italic}
.i9-confirm{background:#0a0a08;border:1px solid rgba(200,169,110,.15);border-radius:14px;padding:20px;margin-bottom:10px;position:relative;overflow:hidden}
.i9-confirm::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(200,169,110,.35),transparent)}
.i9-confirm-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:8px}
.i9-confirm-body{font-size:13px;color:#9ca3af;line-height:1.8;margin-bottom:14px}
.i9-confirm-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;background:rgba(200,169,110,.1);border:1px solid rgba(200,169,110,.28);padding:12px 24px;border-radius:10px;cursor:pointer;transition:all .18s;width:100%;display:block}
.i9-confirm-btn:hover{background:rgba(200,169,110,.18)}
.i9-confirmed{margin-bottom:10px}
.i9-onward{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
@media(max-width:480px){.i9-onward{grid-template-columns:1fr}}
.i9-onward-item{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:14px}
.i9-onward-p{font-size:12px;color:#6b7280;line-height:1.6;margin-bottom:10px}
.i9-onward-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;padding:7px 14px;border-radius:8px;border:1px solid;display:inline-block;transition:all .18s}
.i9-mirror{color:#34d399;border-color:rgba(52,211,153,.3)}
.i9-mirror:hover{background:rgba(52,211,153,.1)}
.i9-sandbox{color:#a78bfa;border-color:rgba(167,139,250,.3)}
.i9-sandbox:hover{background:rgba(167,139,250,.1)}
.i9-restart{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;background:transparent;border:1px solid rgba(255,255,255,.08);padding:10px 20px;border-radius:10px;cursor:pointer;transition:all .18s;width:100%}
.i9-restart:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.i9-nav-row{display:flex;justify-content:space-between;gap:12px}
.i9-btn-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);padding:11px 28px;border-radius:10px;cursor:pointer;transition:all .18s;margin-left:auto}
.i9-btn-next:hover{background:rgba(255,255,255,.12)}
.i9-btn-prev{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#6b7280;background:transparent;border:1px solid rgba(255,255,255,.08);padding:11px 22px;border-radius:10px;cursor:pointer;transition:all .18s}
.i9-btn-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.i9-group-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:10px;padding-left:2px}
.i9-group-label-org{color:#a78bfa;margin-top:4px}
.i9-tpl-btn-org{border-color:rgba(167,139,250,.1) !important}
.i9-tpl-btn-org:hover{border-color:rgba(167,139,250,.35) !important;background:#130f1a !important}
.i9-tpl-btn-org.i9-tpl-sel{border-color:#a78bfa !important;background:#110d1a !important}
`


