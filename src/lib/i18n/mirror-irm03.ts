import type { Lang } from "@/lib/mdx";

export type Choice = { id: string; text: string };

export type IRM03Dict = {
  title: string;
  subtitle: string;
  statusOnly: string;

  stepLabel: string;

  back: string;
  pause: string;
  exit: string;

  boundaryNote: string;

  resultTitle: string;
  resultSubtitle: string;

  boundaryOkLine: string;
  boundaryNotOkLine: string;

  learnRecTitle: string;
  learnRecSubtitle: string;

  backToMirror: string;
  goMethod: string;

  hrefMirror: string;
  hrefMethod: string;

  b1Title: string;
  b1Prompt: string;
  b1Choices: Choice[];

  b2Title: string;
  b2Prompt: string;
  b2Choices: Choice[];

  b3Title: string;
  b3Prompt: string;
  b3Choices: Choice[];
};

const EN: IRM03Dict = {
  title: "IRM-03 · Boundary Check",
  subtitle: "Verify exit permission before commitment.",
  statusOnly: "Status only. No judgment.",

  stepLabel: "Step {cur} / {total}",

  back: "Back",
  pause: "Pause",
  exit: "Exit",

  boundaryNote: "A decision without exit permission increases irreversible exposure.",

  resultTitle: "Boundary Status",
  resultSubtitle: "This reflects structural safety, not character.",

  boundaryOkLine: "Exit permission appears present. Proceed carefully.",
  boundaryNotOkLine: "Exit permission may be limited. Slow down before commitment.",

  learnRecTitle: "Recommended Learn Path",
  learnRecSubtitle: "Personalized routing from Mirror → Learn (no profile, no scoring).",

  backToMirror: "Back to Mirror",
  goMethod: "Continue to Method →",

  hrefMirror: "/mirror",
  hrefMethod: "/method",

  b1Title: "Exit possibility",
  b1Prompt: "Could you step back later without major loss?",
  b1Choices: [
    { id: "yes_easy", text: "Yes, easily" },
    { id: "maybe_cost", text: "Possible but costly" },
    { id: "no_locked", text: "No, it would lock me in" },
  ],

  b2Title: "External pressure",
  b2Prompt: "Would others make exit difficult?",
  b2Choices: [
    { id: "no_pressure", text: "No significant pressure" },
    { id: "some_expectation", text: "Some expectation exists" },
    { id: "strong_pressure", text: "Strong pressure or obligation" },
  ],

  b3Title: "Future flexibility",
  b3Prompt: "Does this decision reduce future options?",
  b3Choices: [
    { id: "keeps_options", text: "Keeps options open" },
    { id: "reduces_some", text: "Reduces some options" },
    { id: "closes_paths", text: "Closes important paths" },
  ],
};

const DE: IRM03Dict = {
  ...EN,
  title: "IRM-03 · Grenzprüfung",
  subtitle: "Ausstiegsmöglichkeit vor Bindung prüfen.",
  statusOnly: "Nur Status. Kein Urteil.",

  back: "Zurück",
  pause: "Pause",
  exit: "Beenden",

  boundaryOkLine: "Ein Ausstieg scheint möglich. Vorsichtig fortfahren.",
  boundaryNotOkLine: "Ausstieg könnte eingeschränkt sein. Vor Bindung verlangsamen.",

  learnRecTitle: "Empfohlener Learn-Pfad",
  learnRecSubtitle: "Personalisierte Navigation von Mirror → Learn.",

  backToMirror: "Zurück zu Mirror",
  goMethod: "Weiter zu Method →",

  b1Title: "Ausstieg möglich?",
  b1Prompt: "Könntest du später ohne großen Verlust zurücktreten?",
  b1Choices: [
    { id: "yes_easy", text: "Ja, problemlos" },
    { id: "maybe_cost", text: "Möglich, aber kostspielig" },
    { id: "no_locked", text: "Nein, würde mich festlegen" },
  ],
};

const ZH: IRM03Dict = {
  ...EN,
  title: "IRM-03 · 边界检查",
  subtitle: "在承诺前确认是否仍可退出。",
  statusOnly: "仅状态，不作评判。",

  back: "返回",
  pause: "暂停",
  exit: "退出",

  boundaryOkLine: "当前仍保留退出空间，可谨慎继续。",
  boundaryNotOkLine: "退出空间可能受限，建议放慢决策。",

  learnRecTitle: "推荐学习路径",
  learnRecSubtitle: "Mirror → Learn 自动导航（无评分，无画像）。",

  backToMirror: "返回 Mirror",
  goMethod: "进入 Method →",

  b1Title: "是否可退出",
  b1Prompt: "未来是否仍可在不付出重大代价的情况下退出？",
  b1Choices: [
    { id: "yes_easy", text: "可以轻松退出" },
    { id: "maybe_cost", text: "可以，但代价较高" },
    { id: "no_locked", text: "无法退出" },
  ],
};

export function getIRM03Dict(lang: Lang): IRM03Dict {
  if (lang === "de") return DE;
  if (lang === "zh") return ZH;
  return EN;
}
