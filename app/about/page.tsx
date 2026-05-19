"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AboutTx {
  // S1 — Situation
  s1Label: string;
  s1Questions: { q: string; sub: string }[];

  // S2 — Three Economies
  s2Label: string;
  s2Economies: { era: string; title: string; driver: string; limit: string }[];
  s2DimHighlight: string;
  s2Dim: string;

  // S3 — Personal Layer
  s3Label: string;
  s3Title: string;
  s3Body1: string;
  s3Quote: string;
  s3Body2: string;
  s3Visual: { before: string; after: string };

  // S4 — Engineering Layer
  s4Label: string;
  s4Title: string;
  s4Body1: string;
  s4Pillars: { title: string; desc: string }[];
  s4Body2: string;
  s4LeftItems: { text: string; tag: string }[];
  s4RightItems: { text: string; tag: string }[];

  // S5 — AI Risk
  s5Label: string;
  s5Without: string;
  s5WithoutTitle: string;
  s5WithoutDesc: string;
  s5With: string;
  s5WithTitle: string;
  s5WithDesc: string;
  s5Warning: string;
  s5WarningHighlight: string;

  // S6 — Growth Layer
  s6Label: string;
  s6Title: string;
  s6Body1: string;
  s6Body2: string;
  s6Contrast: { before: string; after: string }[];

  // S7 — Soil & Mission
  s7Label: string;
  s7Paragraphs: string[];
  s7MissionHighlight: string;
  s7Mission: string;
  s7Claim: string;

  // S8 — Paths
  s8Label: string;
  s8Paths: { num: string; title: string; desc: string; cta: string; href: string }[];

  // S9 — System
  s9Label: string;
  s9Modules: { name: string; desc: string; zh: string }[];
  s9Close: string;

  // CTA
  ctaLabel: string;
  ctaTitle: string;
  ctaBtn1: string;
  ctaBtn2: string;
}

// ─── Translations ─────────────────────────────────────────────────────────────

const translations: Record<Lang, AboutTx> = {
  en: {
    s1Label: "01 — The Situation",
    s1Questions: [
      { q: "You made a decision that seemed right at the time — only to later have no idea why you thought that way.", sub: "Judgment without structure." },
      { q: "You spent hours in discussion with your team — only to realize you were never talking about the same thing.", sub: "Divergence without language." },
      { q: "You have years of experience — yet your judgment fails in unfamiliar territory.", sub: "Knowledge without transferability." },
      { q: "You know AI is powerful — but have no idea where your own cognitive value actually lies.", sub: "These are not personal failures. They are signals of missing infrastructure." },
    ],

    s2Label: "02 — Historical Coordinates",
    s2Economies: [
      { era: "Industrial Age", title: "Index Economy", driver: "Execution, scale, efficiency. Value from optimizing measurable indicators.", limit: "Saturated by automation." },
      { era: "Digital Age", title: "Digital Economy", driver: "Data, network effects, platform scale. Value from information flow and amplification.", limit: "Amplifies decisions — good and bad — at unprecedented speed." },
      { era: "Cognitive Age — Now", title: "Cognitive Economy", driver: "The ability to understand systems and make high-quality decisions under complexity.", limit: "Scarcity is no longer information — it is judgment." },
    ],
    s2DimHighlight: "The second dimension.",
    s2Dim: " When material and information are no longer scarce, what becomes truly rare is the ability to make high-quality decisions in complex systems. This is the only dimension AI cannot replace.",

    s3Label: "03 — The Personal Layer",
    s3Title: "Once out of reach.\nNow there is a path.",
    s3Body1: "There has always been a kind of person who sees clearly in complexity. Who reads systems, not just events. Who identifies the root cause while others are still reacting to symptoms. Who makes decisions that hold — not because of luck, but because of something deeper.",
    s3Quote: "This ability was real. But it was described as intuition, talent, even personality. Something you either had or didn't.",
    s3Body2: "People looked up to this capability. Admired it from a distance. Assumed it could only be earned through decades of experience — and even then, not guaranteed. GENSIYO was built to change this assumption.",
    s3Visual: { before: "Admire. No path.", after: "Assess. Train. Grow." },

    s4Label: "04 — The Engineering Layer",
    s4Title: "Concrete and engineered.\nLike German precision.",
    s4Body1: "GENSIYO does two things that have never been done together at this level: it makes the invisible visible, and it makes the learnable trainable. This is the work of concretization and engineering — the same logic that turns a skilled craftsman's intuition into a reproducible process.",
    s4Pillars: [
      { title: "Concretization", desc: "Naming what was nameless. Making thinking structure visible — not as metaphor, but as measurable cognitive architecture." },
      { title: "Engineering", desc: "Building the training path. Structured challenges, feedback loops, capability tracking. Growth becomes a system, not an accident." },
    ],
    s4Body2: "German engineering thought does not rely on genius. It relies on rigor, precision, and systems that work regardless of who operates them. GENSIYO applies this logic to the most important domain of all: human judgment.",
    s4LeftItems: [
      { text: "Material properties made explicit", tag: "→ Parameter" },
      { text: "Manufacturing process made explicit", tag: "→ Process" },
      { text: "Quality standards made explicit", tag: "→ Test" },
      { text: "Experience made explicit", tag: "→ Standard" },
    ],
    s4RightItems: [
      { text: "Cognitive state made explicit", tag: "→ Mirror" },
      { text: "Decision structure made explicit", tag: "→ IRM" },
      { text: "Capability training made explicit", tag: "→ Sandbox" },
      { text: "Experience conversion made explicit", tag: "→ Replay" },
    ],

    s5Label: "05 — The Real Risk",
    s5Without: "Without Cognitive Structure",
    s5WithoutTitle: "AI amplifies errors",
    s5WithoutDesc: "Negative compounding. Exponential failure. Wrong direction, greater scale, faster loss, no way back.",
    s5With: "With Cognitive Structure",
    s5WithTitle: "AI amplifies judgment",
    s5WithDesc: "Positive compounding. Exponential growth. AI becomes the extension of your judgment, not the amplifier of your blind spots.",
    s5Warning: "This is not about whether you are good enough. ",
    s5WarningHighlight: "Before engineering systems existed, even the best craftsmen could not build reliable bridges — not because they weren't good enough, but because the engineering framework didn't yet exist.",

    s6Label: "06 — The Growth Layer",
    s6Title: "Not replacing experience.\nExpanding choice.",
    s6Body1: "Even the most gifted people need time. They need to accumulate experiences, make mistakes, absorb consequences. This is how judgment matures. The process is real and necessary — but it is also slow, expensive, and deeply unequal. Some mistakes are not recoverable.",
    s6Body2: "GENSIYO does not claim to replace lived experience. What it changes is the starting point — and therefore the range of what becomes possible.",
    s6Contrast: [
      { before: "Blind spots discovered through failure", after: "Blind spots mapped before the decision" },
      { before: "Capability assessed in retrospect", after: "Capability assessed in real time" },
      { before: "Growth measured in years", after: "Growth tracked as a vector" },
      { before: "Learning through consequence", after: "Learning through structured simulation" },
    ],

    s7Label: "07 — Why GENSIYO Exists",
    s7Paragraphs: [
      "In an age when AI can produce the same answer for everyone, the world does not need more unified answers. It needs more individuals capable of deep, considered judgment.",
      "GENSIYO does not manufacture answers. It supports the coordination through which people distill more stable judgment from complex reality.",
      "This is not anti-AI. AI amplifies what is already there. With structure, AI deepens judgment. Without structure, AI accelerates drift. The question was never about AI — it was always about whether the person behind it has a foundation.",
    ],
    s7MissionHighlight: "Considered judgment",
    s7Mission: " — not the fastest answer, but the one you truly understand, are willing to bear the consequences of, and arrived at through real structural inquiry.",
    s7Claim: "We built GENSIYO because this capacity for deep, considered judgment should not depend on birthright or luck. It should have a path. A structure. A system that works — in any institutional environment, for any person willing to do the work.",

    s8Label: "08 — Your Starting Point",
    s8Paths: [
      { num: "PATH 01", title: "Individual", desc: "See your cognitive structure. Understand your decision-making drivers. Maximize your unique potential.", cta: "Start with IRM-09", href: "/mirror" },
      { num: "PATH 02", title: "Organization", desc: "Turn team divergence into perspective assets. Build a shared language for collaborative decisions.", cta: "Start with Workshop", href: "/organizations" },
      { num: "PATH 03", title: "AI Era", desc: "Before AI fully scales — build a clear cognitive structure. Make AI the extension of your judgment, not your blind spots.", cta: "Start with Mirror", href: "/mirror" },
      { num: "PATH 04", title: "Cognitive Market", desc: "Let your unique cognitive value be accurately recognized for the first time. The future talent market is the cognitive capital market.", cta: "Start with IRM 01–04", href: "/mirror" },
    ],

    s9Label: "09 — The System",
    s9Modules: [
      { name: "Mirror", desc: "See your current cognitive state", zh: "认知状态可视化" },
      { name: "IRM", desc: "Structure your decision system", zh: "决策结构分析" },
      { name: "Sandbox", desc: "Train judgment in controlled environments", zh: "能力训练系统" },
      { name: "Replay", desc: "Turn every decision into cognitive capital", zh: "决策复盘工程化" },
      { name: "Growth", desc: "A visible cognitive capital growth curve", zh: "认知资本积累" },
      { name: "Cockpit", desc: "Your cognitive system operating dashboard", zh: "系统运行控制台" },
      { name: "Market", desc: "Exchange and matching for cognitive capital", zh: "认知资本市场" },
    ],
    s9Close: "You arrive with implicit capability. You leave with a cognitive system that is — for the first time — truly yours to operate, grow, and bring to market.",

    ctaLabel: "Begin",
    ctaTitle: "The path exists.\nYou can start now.",
    ctaBtn1: "Enter Mirror",
    ctaBtn2: "Explore the Framework",
  },

  de: {
    s1Label: "01 — Die Situation",
    s1Questions: [
      { q: "Sie haben eine Entscheidung getroffen, die damals richtig schien — deren Ursprung Sie im Nachhinein nicht mehr verstehen.", sub: "Urteil ohne Struktur." },
      { q: "Sie haben stundenlang mit Ihrem Team diskutiert — nur um festzustellen, dass Sie nie über dasselbe gesprochen haben.", sub: "Divergenz ohne Sprache." },
      { q: "Sie haben jahrelange Erfahrung — und dennoch versagt Ihr Urteilsvermögen in neuen Situationen.", sub: "Wissen ohne Übertragbarkeit." },
      { q: "Sie wissen, dass KI mächtig ist — aber Sie wissen nicht, wo Ihr eigener kognitiver Wert liegt.", sub: "Das sind keine persönlichen Misserfolge. Es sind Signale fehlender Infrastruktur." },
    ],

    s2Label: "02 — Historische Koordinaten",
    s2Economies: [
      { era: "Industriezeitalter", title: "Kennzahlwirtschaft", driver: "Ausführung, Skalierung, Effizienz. Wert durch Optimierung messbarer Indikatoren.", limit: "Gesättigt durch Automatisierung." },
      { era: "Digitales Zeitalter", title: "Digitalwirtschaft", driver: "Daten, Netzwerkeffekte, Plattformskalierung. Wert durch Informationsfluss und Amplifikation.", limit: "Verstärkt Entscheidungen in beispielloser Geschwindigkeit." },
      { era: "Kognitives Zeitalter — Jetzt", title: "Kognitivwirtschaft", driver: "Die Fähigkeit, Systeme zu verstehen und unter Komplexität hochwertige Entscheidungen zu treffen.", limit: "Knappheit ist nicht mehr Information — sondern Urteilsvermögen." },
    ],
    s2DimHighlight: "Die zweite Dimension.",
    s2Dim: " Wenn Materie und Information nicht mehr knapp sind, wird das wirklich Seltene die Fähigkeit, in komplexen Systemen qualitativ hochwertige Entscheidungen zu treffen. Dies ist die einzige Dimension, die KI nicht ersetzen kann.",

    s3Label: "03 — Die persönliche Ebene",
    s3Title: "Einst unerreichbar.\nJetzt gibt es einen Weg.",
    s3Body1: "Es hat immer Menschen gegeben, die in der Komplexität klar sehen. Die Systeme lesen, nicht nur Ereignisse. Die die Grundursache erkennen, während andere noch auf Symptome reagieren. Die Entscheidungen treffen, die halten — nicht durch Glück, sondern durch etwas Tieferes.",
    s3Quote: "Diese Fähigkeit war real. Aber sie wurde als Intuition, Talent oder gar Persönlichkeit beschrieben. Etwas, das man entweder hatte oder nicht.",
    s3Body2: "Menschen bewunderten diese Fähigkeit aus der Ferne. Sie nahmen an, sie könne nur durch Jahrzehnte der Erfahrung erworben werden — und selbst dann nicht garantiert. GENSIYO wurde gebaut, um diese Annahme zu verändern.",
    s3Visual: { before: "Bewunderung. Kein Weg.", after: "Bewerten. Trainieren. Wachsen." },

    s4Label: "04 — Die Engineering-Ebene",
    s4Title: "Konkret und ingenieurmäßig.\nWie deutsche Präzision.",
    s4Body1: "GENSIYO tut zwei Dinge, die noch nie zuvor auf diesem Niveau zusammen getan wurden: Es macht das Unsichtbare sichtbar und das Erlernbare trainierbar. Dies ist die Arbeit der Konkretisierung und des Engineerings — dieselbe Logik, die die Intuition eines erfahrenen Handwerkers in einen reproduzierbaren Prozess verwandelt.",
    s4Pillars: [
      { title: "Konkretisierung", desc: "Dem Namenlosen einen Namen geben. Denkstruktur sichtbar machen — nicht als Metapher, sondern als messbare kognitive Architektur." },
      { title: "Engineering", desc: "Den Trainingsweg aufbauen. Strukturierte Herausforderungen, Feedback-Schleifen, Kompetenz-Tracking. Wachstum wird zum System, nicht zum Zufall." },
    ],
    s4Body2: "Deutsches Ingenieurdenken verlässt sich nicht auf Genialität. Es verlässt sich auf Strenge, Präzision und Systeme, die funktionieren — unabhängig davon, wer sie bedient. GENSIYO wendet diese Logik auf den wichtigsten Bereich an: menschliches Urteilsvermögen.",
    s4LeftItems: [
      { text: "Materialeigenschaften explizit gemacht", tag: "→ Parameter" },
      { text: "Herstellungsprozess explizit gemacht", tag: "→ Prozess" },
      { text: "Qualitätsstandards explizit gemacht", tag: "→ Test" },
      { text: "Erfahrung explizit gemacht", tag: "→ Standard" },
    ],
    s4RightItems: [
      { text: "Kognitiver Zustand explizit gemacht", tag: "→ Mirror" },
      { text: "Entscheidungsstruktur explizit gemacht", tag: "→ IRM" },
      { text: "Fähigkeitstraining explizit gemacht", tag: "→ Sandbox" },
      { text: "Erfahrungskonvertierung explizit gemacht", tag: "→ Replay" },
    ],

    s5Label: "05 — Das eigentliche Risiko",
    s5Without: "Ohne kognitive Struktur",
    s5WithoutTitle: "KI verstärkt Fehler",
    s5WithoutDesc: "Negativer Zinseszins. Exponentielles Scheitern. Falsche Richtung, größere Skalierung, schnellerer Verlust, kein Weg zurück.",
    s5With: "Mit kognitiver Struktur",
    s5WithTitle: "KI verstärkt Urteilsvermögen",
    s5WithDesc: "Positiver Zinseszins. Exponentielles Wachstum. KI wird zur Erweiterung Ihres Urteilsvermögens, nicht zum Verstärker Ihrer blinden Flecken.",
    s5Warning: "Es geht nicht darum, ob Sie gut genug sind. ",
    s5WarningHighlight: "Bevor Ingenieursysteme existierten, konnten selbst die besten Handwerker keine zuverlässigen Brücken bauen — nicht weil sie nicht gut genug waren, sondern weil das Ingenieurframework noch nicht existierte.",

    s6Label: "06 — Die Wachstumsebene",
    s6Title: "Nicht Erfahrung ersetzen.\nMöglichkeiten erweitern.",
    s6Body1: "Selbst die begabtesten Menschen brauchen Zeit. Sie müssen Erfahrungen sammeln, Fehler machen, Konsequenzen verarbeiten. So reift Urteilsvermögen. Der Prozess ist real und notwendig — aber auch langsam, kostspielig und zutiefst ungleich. Manche Fehler sind nicht wiederherstellbar.",
    s6Body2: "GENSIYO behauptet nicht, gelebte Erfahrung zu ersetzen. Was es verändert, ist der Ausgangspunkt — und damit die Bandbreite dessen, was möglich wird.",
    s6Contrast: [
      { before: "Blinde Flecken durch Versagen entdeckt", after: "Blinde Flecken vor der Entscheidung kartiert" },
      { before: "Kompetenz im Nachhinein bewertet", after: "Kompetenz in Echtzeit bewertet" },
      { before: "Wachstum in Jahren gemessen", after: "Wachstum als Vektor verfolgt" },
      { before: "Lernen durch Konsequenz", after: "Lernen durch strukturierte Simulation" },
    ],

    s7Label: "07 — Seien Sie sich selbst",
    s7Paragraphs: [
      "Jeder Mensch hat einen einzigartigen Boden — besondere Erfahrungen, Intuitionen, Denkweisen, die nur ihm gehören.",
      "Die meisten Menschen entdecken nie, welche Samen in ihrem Boden vergraben liegen. Kognitive Ingenieurtechnik lässt den Samen zum ersten Mal das Licht sehen.",
      "Nicht indem wir Ihnen den Baum eines anderen geben — sondern indem wir Ihr eigenes Potenzial Wurzeln schlagen, aufgehen und wachsen lassen in dem Boden, der einzigartig Ihrer ist.",
    ],
    s7MissionHighlight: "Durchdachtes Urteil",
    s7Mission: " — nicht die schnellste Antwort, sondern die, die Sie wirklich verstehen, deren Konsequenzen Sie tragen wollen, und die durch echte strukturelle Auseinandersetzung entstanden ist.",
    s7Claim: "Wir haben GENSIYO gebaut, weil die Fähigkeit zu durchdachtem Urteil nicht von Herkunft oder Zufall abhängen sollte. Sie sollte einen Weg haben — in jedem institutionellen Umfeld, für jeden, der bereit ist, ernsthaft zu denken.",

    s8Label: "08 — Ihr Ausgangspunkt",
    s8Paths: [
      { num: "PATH 01", title: "Individuell", desc: "Erkennen Sie Ihre kognitive Struktur. Verstehen Sie Ihre Entscheidungstreiber. Maximieren Sie Ihr einzigartiges Potenzial.", cta: "Beginnen Sie mit IRM-09", href: "/mirror" },
      { num: "PATH 02", title: "Organisation", desc: "Verwandeln Sie Teamdivergenzen in Perspektivressourcen. Entwickeln Sie eine gemeinsame Sprache für kollaborative Entscheidungen.", cta: "Beginnen Sie mit Workshop", href: "/organizations" },
      { num: "PATH 03", title: "KI-Zeitalter", desc: "Bevor KI vollständig skaliert — bauen Sie eine klare kognitive Struktur auf. Machen Sie KI zur Erweiterung Ihres Urteilsvermögens.", cta: "Beginnen Sie mit Mirror", href: "/mirror" },
      { num: "PATH 04", title: "Kognitiver Markt", desc: "Lassen Sie Ihren einzigartigen kognitiven Wert zum ersten Mal präzise erkannt werden. Der zukünftige Talentmarkt ist der kognitive Kapitalmarkt.", cta: "Beginnen Sie mit IRM 01–04", href: "/mirror" },
    ],

    s9Label: "09 — Das System",
    s9Modules: [
      { name: "Mirror", desc: "Erkennen Sie Ihren kognitiven Zustand", zh: "认知状态可视化" },
      { name: "IRM", desc: "Strukturieren Sie Ihr Entscheidungssystem", zh: "决策结构分析" },
      { name: "Sandbox", desc: "Trainieren Sie Urteilsvermögen in kontrollierten Umgebungen", zh: "能力训练系统" },
      { name: "Replay", desc: "Wandeln Sie jede Entscheidung in kognitives Kapital um", zh: "决策复盘工程化" },
      { name: "Growth", desc: "Eine sichtbare Wachstumskurve für kognitives Kapital", zh: "认知资本积累" },
      { name: "Cockpit", desc: "Ihr kognitives System-Betriebsdashboard", zh: "系统运行控制台" },
      { name: "Market", desc: "Austausch und Matching für kognitives Kapital", zh: "认知资本市场" },
    ],
    s9Close: "Sie kommen mit impliziten Fähigkeiten. Sie gehen mit einem kognitiven System, das — zum ersten Mal — wirklich Ihnen gehört, zu betreiben, zu wachsen und auf den Markt zu bringen.",

    ctaLabel: "Beginnen",
    ctaTitle: "Der Weg existiert.\nSie können jetzt beginnen.",
    ctaBtn1: "Mirror öffnen",
    ctaBtn2: "Framework erkunden",
  },

  zh: {
    s1Label: "01 — 真实处境",
    s1Questions: [
      { q: "你做了一个当时觉得合理的决定——事后却完全不理解自己为什么这样想。", sub: "判断，没有结构。" },
      { q: "和团队讨论了很久——却感觉大家说的根本不是同一件事。", sub: "分歧，没有语言。" },
      { q: "明明很有经验——却在新的场景里判断失准。", sub: "知识，没有可迁移性。" },
      { q: "知道AI很强大——却不知道自己真正的认知价值在哪里。", sub: "这不是个人的失败。这是认知基础设施缺失的信号。" },
    ],

    s2Label: "02 — 历史坐标",
    s2Economies: [
      { era: "工业时代", title: "指标经济", driver: "工业产出、效率、规模。价值来自优化可量化的指标。", limit: "已被自动化饱和。" },
      { era: "数字时代", title: "数字经济", driver: "数据、网络效应、平台规模。价值来自信息流动与放大。", limit: "以前所未有的速度放大决策——无论好坏。" },
      { era: "认知时代 — 现在", title: "认知经济", driver: "在复杂性和不确定性下理解系统、做出高质量决策的能力。", limit: "稀缺的不再是信息——而是判断力。" },
    ],
    s2DimHighlight: "第二维度。",
    s2Dim: " 当物质和信息都不再是瓶颈，真正的稀缺变成了：在复杂系统中做出高质量决策的能力。这是AI无法替代的唯一维度。",

    s3Label: "03 — 个人层",
    s3Title: "曾经可望不可及，\n现在有了路径。",
    s3Body1: "始终有一类人，能在复杂中看清本质。他们读懂系统，而不只是事件。他们识别根本原因，而其他人还在应对症状。他们做出经得住时间检验的决策——不是靠运气，而是靠某种更深层的东西。",
    s3Quote: "这种能力是真实存在的。但它被描述为直觉、天赋、甚至性格。是你要么拥有、要么没有的东西。",
    s3Body2: "人们仰望这种能力，从远处欣赏它。他们以为只有通过数十年的经历才能获得——即便如此也无法保证。GENSIYO 的建立，正是为了改变这个假设。",
    s3Visual: { before: "仰望，无路可循", after: "评估、训练、成长" },

    s4Label: "04 — 工程层",
    s4Title: "具象化与工程化，\n如同德国工程师思维。",
    s4Body1: "GENSIYO 同时做了两件从未在这个层次上一起完成的事：让不可见的变得可见，让可学习的变得可训练。这是具象化与工程化的工作——同样的逻辑，将经验丰富的工匠的直觉转化为可复制的流程。",
    s4Pillars: [
      { title: "具象化", desc: "为无名之物命名。让思维结构变得可见——不是作为隐喻，而是作为可测量的认知架构。" },
      { title: "工程化", desc: "构建训练路径。结构化挑战、反馈循环、能力追踪。成长成为一个系统，而不是一个偶然。" },
    ],
    s4Body2: "德国工程师思维不依赖天才，依赖严谨、精确和无论由谁操作都能运转的系统。GENSIYO 将这一逻辑应用于最重要的领域：人类的判断力。",
    s4LeftItems: [
      { text: "把材料特性显性化", tag: "→ 参数" },
      { text: "把制造过程显性化", tag: "→ 工艺" },
      { text: "把质量标准显性化", tag: "→ 测试" },
      { text: "把经验显性化", tag: "→ 标准" },
    ],
    s4RightItems: [
      { text: "把认知状态显性化", tag: "→ Mirror" },
      { text: "把决策结构显性化", tag: "→ IRM" },
      { text: "把能力训练显性化", tag: "→ Sandbox" },
      { text: "把经验转化显性化", tag: "→ Replay" },
    ],

    s5Label: "05 — 真实风险",
    s5Without: "认知结构模糊",
    s5WithoutTitle: "AI放大错误",
    s5WithoutDesc: "负向复利。指数级失败。方向错了，规模越大，失败越快，损失越大，无法挽回。",
    s5With: "认知结构清晰",
    s5WithTitle: "AI放大判断力",
    s5WithDesc: "正向复利。指数级成长。AI成为你判断力的延伸，而不是你盲区的放大器。",
    s5Warning: "这不是关于你够不够好。",
    s5WarningHighlight: " 工业时代没有工程体系之前，最优秀的工匠也无法建造可靠的桥梁——不是工匠不够好，是工程体系还不存在。",

    s6Label: "06 — 成长层",
    s6Title: "不是替代经历，\n而是扩展选择。",
    s6Body1: "即使是最有天赋的人也需要时间。他们需要积累经历、犯错、消化后果。这就是判断力成熟的方式。这个过程是真实且必要的——但它也是缓慢的、代价高昂的、极度不平等的。有些错误无法挽回。",
    s6Body2: "GENSIYO 不声称替代真实的生活经历。它改变的是起点——因此也改变了可能性的范围。",
    s6Contrast: [
      { before: "盲点在失败中发现", after: "盲点在决策前被绘制" },
      { before: "能力在事后评估", after: "能力在实时评估" },
      { before: "成长以年为单位衡量", after: "成长作为向量被追踪" },
      { before: "通过后果学习", after: "通过结构化模拟学习" },
    ],

    s7Label: "07 — GENSIYO 为何存在",
    s7Paragraphs: [
      "在一个 AI 可以为所有人生产相同答案的时代，这个世界不需要更多统一的答案。它需要更多经过深思熟虑的个体判断。",
      "GENSIYO 不生产答案。它支持一种协调过程——让人们从复杂现实中蒸馏出更稳定的判断结构。",
      "这不是反 AI。AI 会放大原有的结构。有结构的人加上 AI，判断会更深；没有结构的人加上 AI，漂流会更快。问题从来不是 AI，而是使用 AI 的人是否有认知基础。",
    ],
    s7MissionHighlight: "深思熟虑的判断",
    s7Mission: "——不是最快的答案，而是你真正理解、愿意承担后果、经过真实结构推敲后得出的判断。",
    s7Claim: "我们建立 GENSIYO，是因为深思熟虑的判断能力不应该依赖于出身或运气。它应该有路径、有结构、有一个在任何制度环境中都能运转的系统——为每一个愿意认真思考的人。",

    s8Label: "08 — 你的起点",
    s8Paths: [
      { num: "PATH 01", title: "个体路径", desc: "看见你的认知结构。理解你的决策驱动力。最大化你特有的潜能。", cta: "从IRM-09开始", href: "/mirror" },
      { num: "PATH 02", title: "组织路径", desc: "把团队分歧转化为视角资产。建立协作决策的共同语言。", cta: "从Workshop开始", href: "/organizations" },
      { num: "PATH 03", title: "AI时代路径", desc: "在AI规模化之前，建立清晰的认知结构。让AI成为你判断力的延伸，而不是你盲区的放大器。", cta: "从Mirror开始", href: "/mirror" },
      { num: "PATH 04", title: "认知资本市场", desc: "让你特有的认知价值第一次在市场上被准确识别。未来的人才市场就是认知资本市场。", cta: "从IRM 01-04开始", href: "/mirror" },
    ],

    s9Label: "09 — 系统概览",
    s9Modules: [
      { name: "Mirror", desc: "看见你现在的认知状态", zh: "认知状态可视化" },
      { name: "IRM", desc: "结构化你的决策系统", zh: "决策结构分析" },
      { name: "Sandbox", desc: "在受控环境里训练判断力", zh: "能力训练系统" },
      { name: "Replay", desc: "把每次决策转化为认知资本", zh: "决策复盘工程化" },
      { name: "Growth", desc: "可见的认知资本成长曲线", zh: "认知资本积累" },
      { name: "Cockpit", desc: "你的认知系统运行仪表盘", zh: "系统运行控制台" },
      { name: "Market", desc: "认知资本的交换与匹配", zh: "认知资本市场" },
    ],
    s9Close: "你进来时带着隐性的能力。你离开时带走的，是第一次真正属于你自己的——可操作、可成长、可进入市场的认知系统。",

    ctaLabel: "开始",
    ctaTitle: "路径已存在，\n你现在就可以开始。",
    ctaBtn1: "进入 Mirror",
    ctaBtn2: "探索框架",
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function Divider() {
  return (
    <div style={{
      height: 1,
      background: "linear-gradient(90deg, transparent, #1a1a22, transparent)",
      maxWidth: 900,
      margin: "0 auto",
    }} />
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.62rem",
      letterSpacing: "0.28em",
      textTransform: "uppercase" as const,
      color: "#6b7280",
      marginBottom: "1.5rem",
    }}>
      {children}
    </p>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AboutPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang)
    ? (lang as Lang)
    : "en";
  const tx = translations[safeLang];
  const isZh = safeLang === "zh";

  const serif = isZh
    ? "'Noto Serif SC', 'Source Han Serif CN', Georgia, serif"
    : "'Fraunces', Georgia, serif";
  const mono = "'DM Mono', 'Fira Code', monospace";

  const body = {
    fontFamily: isZh ? serif : mono,
    fontSize: "0.85rem" as const,
    color: "#9ca3af" as const,
    lineHeight: 1.9,
    letterSpacing: isZh ? "0.04em" : "0.02em",
  };

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Fraunces:opsz,wght@9..144,200;9..144,300;9..144,400&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .ab-noise {
          position: fixed; inset: 0; pointer-events: none; opacity: .018; z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .ab-f1 { animation: fadeUp .9s ease both; }
        .ab-f2 { animation: fadeUp .9s .12s ease both; }
        .ab-f3 { animation: fadeUp .9s .24s ease both; }

        .ab-question {
          padding: 2rem 0;
          border-bottom: 1px solid #1a1a22;
          transition: border-color .2s;
        }
        .ab-question:last-child { border-bottom: none; }
        .ab-question:hover { border-color: #2a2a38; }

        .ab-eco-col {
          padding: 2rem 1.75rem;
          border-right: 1px solid #1a1a22;
          background: #0d0d14;
          transition: border-color .3s;
        }
        .ab-eco-col:last-child {
          border-right: none;
          background: linear-gradient(160deg, #0f110a, #0a0a0f);
          border: 1px solid rgba(200,169,110,.2);
        }
        .ab-eco-col:hover { border-color: rgba(200,169,110,.2); }

        .ab-eco-item {
          display: flex; align-items: flex-start; gap: 0.6rem;
          padding: 0.45rem 0; border-bottom: 1px solid #131318;
          font-size: 0.78rem; color: #7a7880; line-height: 1.5;
        }
        .ab-eco-item:last-child { border-bottom: none; }
        .ab-eco-col:last-child .ab-eco-item { color: #8a8870; }

        .ab-pillar {
          border-left: 2px solid #1a1a22;
          padding: 1.25rem 1.5rem;
          transition: border-color .3s;
        }
        .ab-pillar:hover { border-color: #c8a96e; }

        .ab-eng-item {
          display: flex; align-items: center; justify-content: space-between;
          gap: 1rem; padding: 0.65rem 0;
          border-bottom: 1px solid #1a1a22;
          font-size: 0.78rem;
        }
        .ab-eng-item:last-child { border-bottom: none; }

        .ab-contrast-row {
          display: grid; grid-template-columns: 1fr auto 1fr;
          align-items: center; gap: 1rem;
          padding: 0.9rem 0; border-bottom: 1px solid #131318;
        }
        .ab-contrast-row:first-child { border-top: 1px solid #131318; }

        .ab-path-card {
          padding: 2.25rem 2rem;
          border: 1px solid #1a1a22; background: #0d0d14;
          transition: border-color .3s, background .3s;
          text-decoration: none; display: block; position: relative; overflow: hidden;
        }
        .ab-path-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; width: 2px; height: 0;
          background: #c8a96e; transition: height .3s;
        }
        .ab-path-card:hover::before { height: 100%; }
        .ab-path-card:hover {
          border-color: rgba(200,169,110,.25);
          background: linear-gradient(160deg, #100e06, #0d0d14);
        }

        .ab-module-row {
          display: grid; grid-template-columns: 100px 1fr 120px;
          border-bottom: 1px solid #1a1a22; transition: background .2s;
        }
        .ab-module-row:last-child { border-bottom: none; }
        .ab-module-row:hover { background: #0d0d14; }

        .ab-btn-gold {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 1rem 2.25rem; background: #c8a96e; color: #0a0806;
          border: none; cursor: pointer; font-family: 'DM Mono', monospace;
          font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500;
          transition: opacity .2s, transform .15s; text-decoration: none;
        }
        .ab-btn-gold:hover { opacity: .85; transform: translateY(-1px); }

        .ab-btn-ghost {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 1rem 2.25rem; background: transparent; color: #9a9890;
          border: 1px solid #2a2a38; cursor: pointer; font-family: 'DM Mono', monospace;
          font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase;
          transition: border-color .2s, color .2s, transform .15s; text-decoration: none;
        }
        .ab-btn-ghost:hover { border-color: #c8a96e; color: #c8a96e; transform: translateY(-1px); }

        .ab-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start; }
        .ab-grid-3 { display: grid; grid-template-columns: repeat(3,1fr); }
        .ab-grid-2p { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }

        @media(max-width: 860px) {
          .ab-grid-2, .ab-grid-3, .ab-grid-2p { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .ab-eco-col { border-right: none !important; border-bottom: 1px solid #1a1a22; }
          .ab-eco-col:last-child { border: none; border-bottom: 1px solid rgba(200,169,110,.2); }
          .ab-module-row { grid-template-columns: 80px 1fr !important; }
          .ab-module-zh { display: none !important; }
          .ab-contrast-row { grid-template-columns: 1fr !important; }
          .ab-contrast-arrow { display: none !important; }
        }
        @media(max-width: 600px) { .ab-hero { font-size: 3rem !important; } }
      `}</style>

      <div className="ab-noise" />

      {/* ══════════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "11rem 2rem 8rem", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div style={{ position: "absolute", top: "25%", right: "8%", width: 500, height: 300, background: "radial-gradient(ellipse, rgba(200,169,110,0.04), transparent 70%)", borderRadius: "50%", pointerEvents: "none", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", left: "2rem", top: "11rem", bottom: "8rem", width: 1, background: "linear-gradient(180deg, rgba(200,169,110,0.15), transparent)", pointerEvents: "none" }} />

        <span className="ab-f1" style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#c8a96e", opacity: 0.7, display: "block", marginBottom: "1.5rem" }}>
          GENSIYO
        </span>
        <h1 className="ab-hero ab-f2" style={{
          fontFamily: serif,
          fontSize: "clamp(3rem, 7vw, 6.5rem)",
          fontWeight: 200,
          letterSpacing: isZh ? "0.03em" : "-0.04em",
          lineHeight: 1.0,
          color: "#f0ede6",
          marginBottom: "2.5rem",
        }}>
          {isZh ? "GENSIYO 为何存在" : safeLang === "de" ? "Warum GENSIYO existiert" : "Why GENSIYO Exists"}
        </h1>
        <p className="ab-f3" style={{ ...body, fontSize: "1rem", maxWidth: 580, color: "#9ca3af" }}>
          {isZh
            ? "一套认知基础设施，建立在一个核心信念之上：人类最强大的能力不是天赋——而是可以习得的结构。"
            : safeLang === "de"
            ? "Eine kognitive Infrastruktur, gebaut auf einer einzigen Überzeugung: Die mächtigsten menschlichen Fähigkeiten sind keine Gaben — sie sind Strukturen, die erlernt werden können."
            : "A cognitive infrastructure built on a single conviction: the most powerful human capabilities are not gifts — they are structures that can be learned."}
        </p>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S1 — SITUATION
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s1Label}</SectionLabel>
        <div style={{ maxWidth: 720 }}>
          {tx.s1Questions.map((item, i) => (
            <div key={i} className="ab-question">
              <p style={{
                fontFamily: serif,
                fontSize: "clamp(1.05rem, 2vw, 1.4rem)",
                fontWeight: 300,
                color: "#e8e6e0",
                lineHeight: 1.5,
                letterSpacing: isZh ? "0.02em" : "-0.01em",
                marginBottom: "0.6rem",
              }}>
                {item.q}
              </p>
              <p style={{
                fontFamily: mono,
                fontSize: "0.62rem",
                letterSpacing: "0.12em",
                color: i === tx.s1Questions.length - 1 ? "#c8a96e" : "#6b7280",
              }}>
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S2 — THREE ECONOMIES
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s2Label}</SectionLabel>

        <div className="ab-grid-3" style={{ border: "1px solid #1a1a22", marginBottom: "2rem" }}>
          {tx.s2Economies.map((eco, i) => (
            <div key={i} className="ab-eco-col">
              <p style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.2em", color: i === 2 ? "#c8a96e" : "#6b7280", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                {eco.era}
              </p>
              <h3 style={{ fontFamily: serif, fontSize: "1.3rem", fontWeight: 300, color: i === 2 ? "#c8a96e" : "#e8e6e0", letterSpacing: isZh ? "0.02em" : "-0.01em", marginBottom: "1.25rem", lineHeight: 1.15 }}>
                {eco.title}
              </h3>
              <div>
                {[eco.driver, eco.limit].map((text, j) => (
                  <div key={j} className="ab-eco-item">
                    <span style={{ color: "#c8a96e", fontFamily: mono, fontSize: "0.52rem", flexShrink: 0, marginTop: "0.2rem" }}>→</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: "1.75rem 2rem", border: "1px solid rgba(200,169,110,.15)", background: "linear-gradient(160deg, #0f110a, #0a0a0f)" }}>
          <p style={{ ...body, color: "#9ca3af" }}>
            <span style={{ color: "#c8a96e" }}>{tx.s2DimHighlight}</span>
            {tx.s2Dim}
          </p>
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S3 — PERSONAL LAYER
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s3Label}</SectionLabel>
        <div className="ab-grid-2">
          <div>
            <h2 style={{
              fontFamily: serif,
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 300,
              letterSpacing: isZh ? "0.02em" : "-0.02em",
              color: "#f0ede6",
              lineHeight: 1.1,
              whiteSpace: "pre-line",
              marginBottom: "2.5rem",
            }}>
              {tx.s3Title}
            </h2>
            <p style={{ ...body, marginBottom: "1.75rem" }}>{tx.s3Body1}</p>
            <p style={{ ...body }}>{tx.s3Body2}</p>
          </div>

          <div>
            <div style={{ borderLeft: "2px solid #c8a96e", paddingLeft: "1.75rem", marginBottom: "2.5rem" }}>
              <p style={{
                fontFamily: serif,
                fontSize: isZh ? "1.05rem" : "1.1rem",
                fontWeight: 300,
                color: "#c8a96e",
                lineHeight: 1.65,
                letterSpacing: isZh ? "0.04em" : "-0.01em",
              }}>
                {tx.s3Quote}
              </p>
            </div>

            <div style={{ border: "1px solid #1a1a22", padding: "2rem", background: "#0d0d14" }}>
              <p style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.2em", color: "#6b7280", textTransform: "uppercase", marginBottom: "1.5rem" }}>
                {isZh ? "转变" : safeLang === "de" ? "Wandel" : "The Shift"}
              </p>
              {[
                { label: isZh ? "之前" : safeLang === "de" ? "Früher" : "Before", text: tx.s3Visual.before, dim: true },
                { label: "↓", text: "", dim: false },
                { label: isZh ? "现在" : safeLang === "de" ? "Jetzt" : "Now", text: tx.s3Visual.after, dim: false },
              ].map((row, i) =>
                row.label === "↓" ? (
                  <div key={i} style={{ textAlign: "center", color: "#c8a96e", opacity: 0.4, fontSize: "1.1rem", margin: "0.5rem 0" }}>↓</div>
                ) : (
                  <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "0.5rem" }}>
                    <span style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.12em", color: row.dim ? "#2a2a38" : "#c8a96e", textTransform: "uppercase", flexShrink: 0, width: 44 }}>
                      {row.label}
                    </span>
                    <span style={{ fontFamily: isZh ? serif : mono, fontSize: "0.75rem", color: row.dim ? "#6b7280" : "#9a9890", letterSpacing: isZh ? "0.04em" : "0.02em" }}>
                      {row.text}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S4 — ENGINEERING LAYER
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s4Label}</SectionLabel>
        <div className="ab-grid-2">
          <div>
            <h2 style={{
              fontFamily: serif,
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 300,
              letterSpacing: isZh ? "0.02em" : "-0.02em",
              color: "#f0ede6",
              lineHeight: 1.1,
              whiteSpace: "pre-line",
              marginBottom: "2.5rem",
            }}>
              {tx.s4Title}
            </h2>
            <p style={{ ...body, marginBottom: "2.5rem" }}>{tx.s4Body1}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {tx.s4Pillars.map((p) => (
                <div key={p.title} className="ab-pillar">
                  <p style={{ fontFamily: mono, fontSize: "0.62rem", letterSpacing: "0.18em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    {p.title}
                  </p>
                  <p style={{ ...body }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* Engineering comparison */}
            <div className="ab-grid-2p" style={{ marginBottom: "2rem" }}>
              <div style={{ padding: "1.75rem", background: "#0d0d14", border: "1px solid #1a1a22" }}>
                <p style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.18em", color: "#6b7280", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                  {isZh ? "德国工程" : safeLang === "de" ? "Dt. Ingenieurwesen" : "German Engineering"}
                </p>
                {tx.s4LeftItems.map((item, i) => (
                  <div key={i} className="ab-eng-item" style={{ color: "#7a7880" }}>
                    <span>{item.text}</span>
                    <span style={{ fontFamily: mono, fontSize: "0.58rem", color: "#6b7280", whiteSpace: "nowrap" }}>{item.tag}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: "1.75rem", background: "linear-gradient(160deg, #0f110a, #0a0a0f)", border: "1px solid rgba(200,169,110,.2)" }}>
                <p style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.18em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                  GENSIYO
                </p>
                {tx.s4RightItems.map((item, i) => (
                  <div key={i} className="ab-eng-item" style={{ color: "#9ca3af" }}>
                    <span>{item.text}</span>
                    <span style={{ fontFamily: mono, fontSize: "0.58rem", color: "#c8a96e", whiteSpace: "nowrap" }}>{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>
            <p style={{ ...body }}>{tx.s4Body2}</p>
          </div>
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S5 — AI RISK
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s5Label}</SectionLabel>

        <div className="ab-grid-2p" style={{ marginBottom: "2rem" }}>
          <div style={{ padding: "2.25rem 2rem", background: "#0d0d14", border: "1px solid #1a1a22" }}>
            <p style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.2em", color: "#6a3a3a", textTransform: "uppercase", marginBottom: "1.1rem" }}>
              {tx.s5Without}
            </p>
            <h3 style={{ fontFamily: serif, fontSize: "clamp(1.2rem, 2.2vw, 1.7rem)", fontWeight: 300, color: "#b07070", letterSpacing: isZh ? "0.02em" : "-0.02em", marginBottom: "0.9rem", lineHeight: 1.2 }}>
              {tx.s5WithoutTitle}
            </h3>
            <p style={{ ...body, color: "#9ca3af" }}>{tx.s5WithoutDesc}</p>
          </div>

          <div style={{ padding: "2.25rem 2rem", background: "linear-gradient(160deg, #0f110a, #0a0a0f)", border: "1px solid rgba(200,169,110,.2)" }}>
            <p style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.2em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1.1rem" }}>
              {tx.s5With}
            </p>
            <h3 style={{ fontFamily: serif, fontSize: "clamp(1.2rem, 2.2vw, 1.7rem)", fontWeight: 300, color: "#e8e6e0", letterSpacing: isZh ? "0.02em" : "-0.02em", marginBottom: "0.9rem", lineHeight: 1.2 }}>
              {tx.s5WithTitle}
            </h3>
            <p style={{ ...body, color: "#9ca3af" }}>{tx.s5WithDesc}</p>
          </div>
        </div>

        <div style={{ borderLeft: "2px solid #6a3a3a", paddingLeft: "1.5rem", padding: "1.25rem 1.5rem", background: "rgba(106,58,58,0.05)" }}>
          <p style={{ ...body, color: "#9ca3af" }}>
            {tx.s5Warning}
            <span style={{ color: "#e8e6e0" }}>{tx.s5WarningHighlight}</span>
          </p>
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S6 — GROWTH LAYER
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s6Label}</SectionLabel>
        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
          fontWeight: 300,
          letterSpacing: isZh ? "0.02em" : "-0.02em",
          color: "#f0ede6",
          lineHeight: 1.1,
          whiteSpace: "pre-line",
          marginBottom: "3rem",
          maxWidth: 560,
        }}>
          {tx.s6Title}
        </h2>

        <div className="ab-grid-2">
          <div>
            <p style={{ ...body, marginBottom: "1.75rem" }}>{tx.s6Body1}</p>
            <p style={{ ...body }}>{tx.s6Body2}</p>
          </div>
          <div>
            {tx.s6Contrast.map((row, i) => (
              <div key={i} className="ab-contrast-row">
                <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.73rem", color: "#6b7280", lineHeight: 1.5, letterSpacing: isZh ? "0.03em" : "0.01em" }}>
                  {row.before}
                </p>
                <span className="ab-contrast-arrow" style={{ color: "#c8a96e", opacity: 0.35, fontSize: "1rem", flexShrink: 0 }}>→</span>
                <p style={{ fontFamily: isZh ? serif : mono, fontSize: "0.73rem", color: "#e8e6e0", lineHeight: 1.5, letterSpacing: isZh ? "0.03em" : "0.01em" }}>
                  {row.after}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S7 — SOIL & MISSION
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div style={{ position: "absolute", bottom: 0, left: "-5%", width: 500, height: 400, background: "radial-gradient(ellipse, rgba(200,169,110,0.03), transparent 70%)", borderRadius: "50%", pointerEvents: "none", filter: "blur(60px)" }} />

        <SectionLabel>{tx.s7Label}</SectionLabel>

        <div style={{ maxWidth: 680 }}>
          {tx.s7Paragraphs.map((para, i) => (
            <p key={i} style={{
              fontFamily: serif,
              fontSize: "clamp(1.05rem, 2vw, 1.4rem)",
              fontWeight: 300,
              color: i === 0 ? "#f0ede6" : i === 1 ? "#c8c4bc" : "#9a9890",
              lineHeight: 1.6,
              letterSpacing: isZh ? "0.02em" : "-0.01em",
              marginBottom: "1.5rem",
            }}>
              {para}
            </p>
          ))}

          <div style={{ marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid #1a1a22" }}>
            <p style={{ ...body, marginBottom: "1.5rem" }}>
              <span style={{ color: "#c8a96e" }}>{tx.s7MissionHighlight}</span>
              {tx.s7Mission}
            </p>
          </div>
        </div>

        {/* Final civilisation claim — full width */}
        <div style={{
          marginTop: "3rem",
          border: "1px solid rgba(200,169,110,.2)",
          background: "linear-gradient(160deg, #0f0e09, #0a0a0f)",
          padding: "2.5rem 3rem",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(200,169,110,0.25), transparent)" }} />
          <p style={{
            fontFamily: serif,
            fontSize: isZh ? "1.05rem" : "1.1rem",
            fontWeight: 300,
            color: "#e8e6e0",
            lineHeight: 1.75,
            letterSpacing: isZh ? "0.04em" : "-0.01em",
            maxWidth: 680,
          }}>
            {tx.s7Claim}
          </p>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(200,169,110,0.12), transparent)" }} />
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S8 — PATHS
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s8Label}</SectionLabel>

        <div className="ab-grid-2p" style={{ gap: "1px" }}>
          {tx.s8Paths.map((path, i) => (
            <Link key={i} href={path.href} className="ab-path-card">
              <span style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.2em", color: "#c8a96e", display: "block", marginBottom: "0.9rem" }}>
                {path.num}
              </span>
              <h3 style={{
                fontFamily: serif,
                fontSize: "1.55rem",
                fontWeight: 300,
                color: "#e8e6e0",
                letterSpacing: isZh ? "0.02em" : "-0.02em",
                marginBottom: "0.9rem",
                lineHeight: 1.1,
              }}>
                {path.title}
              </h3>
              <p style={{ ...body, fontSize: "0.78rem", marginBottom: "1.75rem" }}>
                {path.desc}
              </p>
              <span style={{ fontFamily: mono, fontSize: "0.62rem", color: "#6b7280", letterSpacing: "0.12em", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                {path.cta}
                <span style={{ color: "#c8a96e" }}>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Divider />

      {/* ══════════════════════════════════════════════════════════════
          S9 — SYSTEM
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "8rem 2rem 4rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>{tx.s9Label}</SectionLabel>

        <div style={{ border: "1px solid #1a1a22" }}>
          {tx.s9Modules.map((mod, i) => (
            <div key={i} className="ab-module-row">
              <div style={{ padding: "1rem 1.5rem", borderRight: "1px solid #1a1a22", display: "flex", alignItems: "center" }}>
                <span style={{ fontFamily: serif, fontSize: "1rem", fontWeight: 300, color: "#c8a96e", letterSpacing: "-0.01em" }}>
                  {mod.name}
                </span>
              </div>
              <div style={{ padding: "1rem 1.5rem", borderRight: "1px solid #1a1a22", display: "flex", alignItems: "center" }}>
                <span style={{ fontFamily: isZh ? serif : mono, fontSize: "0.75rem", color: "#9ca3af", letterSpacing: isZh ? "0.04em" : "0.02em", lineHeight: 1.5 }}>
                  {mod.desc}
                </span>
              </div>
              <div className="ab-module-zh" style={{ padding: "1rem 1.25rem", display: "flex", alignItems: "center" }}>
                <span style={{ fontFamily: "'Noto Serif SC', serif", fontSize: "0.68rem", color: "#6b7280", letterSpacing: "0.04em" }}>
                  {mod.zh}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "2rem", padding: "1.75rem 2.5rem", border: "1px solid rgba(200,169,110,.15)", background: "linear-gradient(160deg, #0f110a, #0a0a0f)" }}>
          <p style={{ fontFamily: serif, fontSize: "0.95rem", fontWeight: 300, color: "#9ca3af", lineHeight: 1.75, fontStyle: "italic", letterSpacing: isZh ? "0.02em" : "-0.01em" }}>
            {tx.s9Close}
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          CTA
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "10rem 2rem 12rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 350, background: "radial-gradient(ellipse, rgba(200,169,110,0.05), transparent 70%)", borderRadius: "50%", pointerEvents: "none", filter: "blur(40px)" }} />

        <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#c8a96e", opacity: 0.7, display: "block", marginBottom: "1.5rem" }}>
          {tx.ctaLabel}
        </span>
        <h2 style={{
          fontFamily: serif,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 200,
          letterSpacing: isZh ? "0.03em" : "-0.03em",
          lineHeight: 1.05,
          color: "#f0ede6",
          whiteSpace: "pre-line",
          marginBottom: "3.5rem",
        }}>
          {tx.ctaTitle}
        </h2>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/mirror" className="ab-btn-gold">
            {tx.ctaBtn1}
            <span style={{ fontSize: "1rem" }}>→</span>
          </Link>
          <Link href="/method" className="ab-btn-ghost">
            {tx.ctaBtn2}
          </Link>
        </div>

        <p style={{ marginTop: "3rem", fontFamily: mono, fontSize: "0.6rem", color: "#1e1e28", letterSpacing: "0.18em" }}>
          GENSIYO · Cognitive Engineering System · 认知工程系统
        </p>
      </section>
    </div>
  );
}


