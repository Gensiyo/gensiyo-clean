"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

interface Question {
  id: string;
  text: string;
  sub?: string;
  options: { value: string; label: string }[];
  type: "single" | "open";
}

interface Group {
  num: string;
  title: string;
  subtitle: string;
  questions: Question[];
}

const questionData: Record<Lang, Group[]> = {
  en: [
    {
      num: "01",
      title: "Knowledge Formation",
      subtitle: "How your core judgment was built. Not what you know — how you came to know it.",
      questions: [
        {
          id: "q1",
          text: "In your most familiar domain, your judgment mainly comes from:",
          options: [
            { value: "theory", label: "Systematic study — theoretical frameworks I learned and internalized" },
            { value: "practice", label: "Accumulated practice — patterns I built through repeated real experience" },
            { value: "observation", label: "Observation — watching how others operated and internalizing it" },
            { value: "trial", label: "Trial and error — intuition I formed through many iterations" },
            { value: "mixed", label: "All of the above — I can't cleanly separate them" },
          ],
          type: "single",
        },
        {
          id: "q2",
          text: "If you needed to explain your judgment to someone with no background in your field, you would:",
          options: [
            { value: "explain_clear", label: "Explain the logic and steps clearly — I can articulate the reasoning" },
            { value: "explain_partial", label: "Cover the main direction, but struggle with the details" },
            { value: "explain_hard", label: "Find it difficult — much of what I know is felt rather than stated" },
            { value: "explain_analog", label: "Use analogies and stories — but not always precisely" },
            { value: "explain_never", label: "I've never seriously tried to explain it to a non-expert" },
          ],
          type: "single",
        },
        {
          id: "q3",
          text: "Your most important judgment capability was built through:",
          options: [
            { value: "formal", label: "Formal education or structured training programs" },
            { value: "crisis", label: "A specific project or crisis that forced rapid learning" },
            { value: "repeat", label: "Long repetition in the same domain over time" },
            { value: "person", label: "A person or book that fundamentally changed how I think" },
            { value: "gradual", label: "I genuinely can't say — it formed gradually without a clear source" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "02",
      title: "Framework Boundary",
      subtitle: "Every framework travels well in some terrain. What happens at the edge of yours?",
      questions: [
        {
          id: "q4",
          text: "When you enter an unfamiliar domain and need to make a judgment, you typically:",
          options: [
            { value: "transfer", label: "Apply my familiar framework directly — to see how far it carries" },
            { value: "collect", label: "Gather information heavily first, then form a judgment slowly" },
            { value: "expert", label: "Defer to domain experts — rely on their judgment over mine" },
            { value: "avoid", label: "Acknowledge I don't know — and try not to make strong judgments" },
            { value: "common", label: "Use common sense and basic logic — without domain-specific frameworks" },
          ],
          type: "single",
        },
        {
          id: "q5",
          text: "Thinking of a time you applied your experience to an unfamiliar domain — what happened?",
          options: [
            { value: "worked", label: "It worked well — the core logic transferred" },
            { value: "partial", label: "It partially worked — but some areas clearly didn't apply" },
            { value: "failed", label: "It mostly didn't work — the domains were too different" },
            { value: "new", label: "I discovered something new — neither domain had it alone" },
            { value: "never", label: "I haven't seriously attempted cross-domain transfer" },
          ],
          type: "single",
        },
        {
          id: "q6",
          text: "In your most familiar domain, what type of problem makes you feel most challenged?",
          options: [
            { value: "fast", label: "Fast-moving situations — no time for deep analysis" },
            { value: "incomplete", label: "Incomplete information — must judge without full data" },
            { value: "human", label: "Human factors — behavior and motivation are hard to predict" },
            { value: "cross", label: "Cross-domain problems — need to integrate outside my expertise" },
            { value: "fuzzy", label: "Poorly defined problems — no clear right or wrong answer" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "03",
      title: "Blind Zone Detection",
      subtitle: "What your framework systematically cannot see. Not a weakness — a structural fact.",
      questions: [
        {
          id: "q7",
          text: "When discussing the same problem with someone from a very different professional background, you typically:",
          options: [
            { value: "learn", label: "Find they see angles I missed — genuinely eye-opening" },
            { value: "skeptic", label: "Find their thinking less rigorous or practical than mine" },
            { value: "parallel", label: "Realize we're talking about what seems like the same thing but isn't" },
            { value: "lost", label: "Find it hard to truly follow their reasoning" },
            { value: "depends", label: "Depends entirely on the person — sometimes valuable, sometimes not" },
          ],
          type: "single",
        },
        {
          id: "q8",
          text: "In important judgments, which dimension do you most often overlook?",
          options: [
            { value: "long", label: "Long-term consequences — I focus more on immediate outcomes" },
            { value: "human2", label: "Human factors — I focus more on systems and data" },
            { value: "exec", label: "Execution realities — I focus more on strategy and direction" },
            { value: "risk", label: "Risk and cost — I focus more on opportunity and possibility" },
            { value: "whole", label: "The whole picture — I tend to get absorbed in details" },
          ],
          type: "single",
        },
        {
          id: "q9",
          text: "The last time you genuinely changed a judgment you thought you understood well — what triggered it?",
          options: [
            { value: "data", label: "New data or evidence I hadn't previously encountered" },
            { value: "failure", label: "A failure or unexpected outcome that contradicted my expectation" },
            { value: "convo", label: "A deep conversation with someone who saw it differently" },
            { value: "book", label: "A book, article, or new framework that reframed the question" },
            { value: "time", label: "Distance and time — I re-examined it later and saw it differently" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "04",
      title: "Framework Elasticity",
      subtitle: "A framework that cannot be updated is a liability, not an asset.",
      questions: [
        {
          id: "q10",
          text: "When you encounter high-quality evidence that directly contradicts your current judgment, your first response is:",
          options: [
            { value: "reexamine", label: "Immediately re-examine my logic to find the inconsistency" },
            { value: "source", label: "Question the source and quality of the evidence first" },
            { value: "discomfort", label: "Feel uncomfortable — but genuinely engage with it" },
            { value: "integrate", label: "Try to integrate it into my existing framework" },
            { value: "authority", label: "Depends heavily on who the evidence comes from" },
          ],
          type: "single",
        },
        {
          id: "q11",
          text: "Your core judgment framework last underwent a significant update:",
          options: [
            { value: "recent", label: "Within the last year or two" },
            { value: "years3", label: "Three to five years ago" },
            { value: "years5", label: "More than five years ago" },
            { value: "unsure", label: "I'm not sure it has ever been fundamentally updated" },
            { value: "always", label: "I update it constantly — I can't point to a single moment" },
          ],
          type: "single",
        },
        {
          id: "q12",
          text: "What type of new information do you find easiest to dismiss or underweight?",
          options: [
            { value: "unfamiliar", label: "Information from domains I don't know well" },
            { value: "counter", label: "Data that contradicts my current intuition" },
            { value: "untrusted", label: "Information from sources I don't fully trust" },
            { value: "abstract", label: "Highly abstract or theoretical information without concrete examples" },
            { value: "detail", label: "Very detailed execution-level information — too granular for my focus" },
          ],
          type: "single",
        },
      ],
    },
  ],

  de: [
    {
      num: "01",
      title: "Wissensbildung",
      subtitle: "Wie Ihr Kernurteil aufgebaut wurde. Nicht was Sie wissen — wie Sie es wissen.",
      questions: [
        {
          id: "q1",
          text: "In Ihrer vertrautesten Domäne kommt Ihr Urteil hauptsächlich von:",
          options: [
            { value: "theory", label: "Systematischem Studium — theoretischen Rahmen, die ich gelernt und verinnerlicht habe" },
            { value: "practice", label: "Akkumulierter Praxis — Mustern, die ich durch wiederholte echte Erfahrung aufgebaut habe" },
            { value: "observation", label: "Beobachtung — ich habe gesehen, wie andere vorgingen und es verinnerlicht" },
            { value: "trial", label: "Versuch und Irrtum — Intuition, die ich durch viele Iterationen gebildet habe" },
            { value: "mixed", label: "Alles davon — ich kann sie nicht sauber trennen" },
          ],
          type: "single",
        },
        {
          id: "q2",
          text: "Wenn Sie Ihr Urteil jemandem ohne Hintergrund in Ihrem Bereich erklären müssten, würden Sie:",
          options: [
            { value: "explain_clear", label: "Die Logik und Schritte klar erklären — ich kann die Begründung artikulieren" },
            { value: "explain_partial", label: "Die Hauptrichtung abdecken, aber mit Details kämpfen" },
            { value: "explain_hard", label: "Es schwierig finden — vieles was ich weiß, wird gefühlt statt ausgedrückt" },
            { value: "explain_analog", label: "Analogien und Geschichten verwenden — aber nicht immer präzise" },
            { value: "explain_never", label: "Ich habe es nie ernsthaft versucht, einem Nicht-Experten zu erklären" },
          ],
          type: "single",
        },
        {
          id: "q3",
          text: "Ihre wichtigste Urteilsfähigkeit wurde aufgebaut durch:",
          options: [
            { value: "formal", label: "Formale Ausbildung oder strukturierte Trainingsprogramme" },
            { value: "crisis", label: "Ein spezifisches Projekt oder eine Krise, die schnelles Lernen erzwang" },
            { value: "repeat", label: "Lange Wiederholung in derselben Domäne über Zeit" },
            { value: "person", label: "Eine Person oder ein Buch, das grundlegend veränderte, wie ich denke" },
            { value: "gradual", label: "Ich kann es wirklich nicht sagen — es bildete sich allmählich ohne klare Quelle" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "02",
      title: "Rahmengrenze",
      subtitle: "Jeder Rahmen funktioniert gut in bestimmtem Terrain. Was passiert an den Grenzen Ihres?",
      questions: [
        {
          id: "q4",
          text: "Wenn Sie eine unbekannte Domäne betreten und ein Urteil treffen müssen, tun Sie typischerweise:",
          options: [
            { value: "transfer", label: "Meinen vertrauten Rahmen direkt anwenden — um zu sehen, wie weit er trägt" },
            { value: "collect", label: "Zuerst stark Informationen sammeln, dann langsam ein Urteil bilden" },
            { value: "expert", label: "Domänenexperten überlassen — auf ihr Urteil statt meines verlassen" },
            { value: "avoid", label: "Zugeben, dass ich es nicht weiß — und versuchen, keine starken Urteile zu fällen" },
            { value: "common", label: "Gesunden Menschenverstand und grundlegende Logik verwenden" },
          ],
          type: "single",
        },
        {
          id: "q5",
          text: "Wenn Sie an eine Zeit denken, als Sie Ihre Erfahrung auf eine unbekannte Domäne angewendet haben — was passierte?",
          options: [
            { value: "worked", label: "Es funktionierte gut — die Kernlogik übertrug sich" },
            { value: "partial", label: "Es funktionierte teilweise — aber einige Bereiche galten eindeutig nicht" },
            { value: "failed", label: "Es funktionierte größtenteils nicht — die Domänen waren zu unterschiedlich" },
            { value: "new", label: "Ich entdeckte etwas Neues — das keine Domäne allein hatte" },
            { value: "never", label: "Ich habe domänenübergreifenden Transfer nie ernsthaft versucht" },
          ],
          type: "single",
        },
        {
          id: "q6",
          text: "In Ihrer vertrautesten Domäne — welche Art von Problem findet Sie am herausforderndsten?",
          options: [
            { value: "fast", label: "Schnell bewegende Situationen — keine Zeit für tiefe Analyse" },
            { value: "incomplete", label: "Unvollständige Informationen — muss ohne vollständige Daten urteilen" },
            { value: "human", label: "Menschliche Faktoren — Verhalten und Motivation sind schwer vorherzusagen" },
            { value: "cross", label: "Domänenübergreifende Probleme — Integration außerhalb meiner Expertise nötig" },
            { value: "fuzzy", label: "Schlecht definierte Probleme — keine klare richtige oder falsche Antwort" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "03",
      title: "Blindzonenerkennung",
      subtitle: "Was Ihr Rahmen strukturell nicht sehen kann. Keine Schwäche — eine strukturelle Tatsache.",
      questions: [
        {
          id: "q7",
          text: "Wenn Sie dasselbe Problem mit jemandem aus einem sehr anderen professionellen Hintergrund diskutieren, erleben Sie typischerweise:",
          options: [
            { value: "learn", label: "Sie sehen Winkel, die ich verpasst habe — wirklich aufschlussreich" },
            { value: "skeptic", label: "Ihr Denken ist weniger rigoros oder praktisch als meines" },
            { value: "parallel", label: "Wir reden über das, was wie dieselbe Sache aussieht, aber es nicht ist" },
            { value: "lost", label: "Es ist schwer, ihrer Argumentation wirklich zu folgen" },
            { value: "depends", label: "Hängt ganz von der Person ab — manchmal wertvoll, manchmal nicht" },
          ],
          type: "single",
        },
        {
          id: "q8",
          text: "Bei wichtigen Urteilen — welche Dimension übersehen Sie am häufigsten?",
          options: [
            { value: "long", label: "Langzeitfolgen — ich konzentriere mich mehr auf unmittelbare Ergebnisse" },
            { value: "human2", label: "Menschliche Faktoren — ich konzentriere mich mehr auf Systeme und Daten" },
            { value: "exec", label: "Ausführungsrealitäten — ich konzentriere mich mehr auf Strategie und Richtung" },
            { value: "risk", label: "Risiko und Kosten — ich konzentriere mich mehr auf Chancen und Möglichkeiten" },
            { value: "whole", label: "Das Gesamtbild — ich neige dazu, in Details versunken zu sein" },
          ],
          type: "single",
        },
        {
          id: "q9",
          text: "Das letzte Mal, als Sie ein Urteil wirklich geändert haben, das Sie zu verstehen glaubten — was löste es aus?",
          options: [
            { value: "data", label: "Neue Daten oder Beweise, die ich zuvor nicht hatte" },
            { value: "failure", label: "Ein Versagen oder unerwartetes Ergebnis, das meine Erwartung widerlegte" },
            { value: "convo", label: "Ein tiefes Gespräch mit jemandem, der es anders sah" },
            { value: "book", label: "Ein Buch, Artikel oder neuer Rahmen, der die Frage neu rahmte" },
            { value: "time", label: "Abstand und Zeit — ich untersuchte es später und sah es anders" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "04",
      title: "Rahmenelastizität",
      subtitle: "Ein Rahmen, der nicht aktualisiert werden kann, ist eine Verbindlichkeit, kein Asset.",
      questions: [
        {
          id: "q10",
          text: "Wenn Sie auf hochwertige Beweise stoßen, die Ihrem aktuellen Urteil direkt widersprechen, ist Ihre erste Reaktion:",
          options: [
            { value: "reexamine", label: "Sofort meine Logik erneut prüfen, um die Inkonsistenz zu finden" },
            { value: "source", label: "Zuerst die Quelle und Qualität der Beweise in Frage stellen" },
            { value: "discomfort", label: "Sich unwohl fühlen — aber sich wirklich damit auseinandersetzen" },
            { value: "integrate", label: "Versuchen, es in meinen bestehenden Rahmen zu integrieren" },
            { value: "authority", label: "Hängt stark davon ab, von wem die Beweise stammen" },
          ],
          type: "single",
        },
        {
          id: "q11",
          text: "Ihr Kernurteilsrahmen wurde zuletzt grundlegend aktualisiert:",
          options: [
            { value: "recent", label: "Innerhalb der letzten ein bis zwei Jahre" },
            { value: "years3", label: "Vor drei bis fünf Jahren" },
            { value: "years5", label: "Vor mehr als fünf Jahren" },
            { value: "unsure", label: "Ich bin nicht sicher, ob es jemals grundlegend aktualisiert wurde" },
            { value: "always", label: "Ich aktualisiere es ständig — ich kann auf keinen einzelnen Moment zeigen" },
          ],
          type: "single",
        },
        {
          id: "q12",
          text: "Welche Art neuer Informationen fällt es Ihnen am leichtesten zu ignorieren oder unterzugewichten?",
          options: [
            { value: "unfamiliar", label: "Informationen aus Domänen, die ich nicht gut kenne" },
            { value: "counter", label: "Daten, die meiner aktuellen Intuition widersprechen" },
            { value: "untrusted", label: "Informationen aus Quellen, denen ich nicht vollständig vertraue" },
            { value: "abstract", label: "Hochabstrakte oder theoretische Informationen ohne konkrete Beispiele" },
            { value: "detail", label: "Sehr detaillierte Ausführungsinformationen — zu granular für meinen Fokus" },
          ],
          type: "single",
        },
      ],
    },
  ],

  zh: [
    {
      num: "01",
      title: "知识形成",
      subtitle: "你的核心判断是如何建立的。不是你知道什么——而是你怎么知道的。",
      questions: [
        {
          id: "q1",
          text: "在你最熟悉的领域里，你的判断主要来自：",
          options: [
            { value: "theory", label: "系统学习——我学习并内化的理论框架" },
            { value: "practice", label: "大量实践——通过反复真实经历积累的模式" },
            { value: "observation", label: "观察——看别人怎么做然后内化" },
            { value: "trial", label: "反复试错——经过很多次迭代形成的直觉" },
            { value: "mixed", label: "以上都有——我很难把它们区分开" },
          ],
          type: "single",
        },
        {
          id: "q2",
          text: "如果你需要向完全不了解你领域的人解释你的判断，你通常会：",
          options: [
            { value: "explain_clear", label: "能够清楚地解释逻辑和步骤——我可以表达推理过程" },
            { value: "explain_partial", label: "能解释大方向，但细节说不清楚" },
            { value: "explain_hard", label: "觉得很难——很多东西是感觉出来的，说不出来" },
            { value: "explain_analog", label: "会用类比和故事，但不一定准确" },
            { value: "explain_never", label: "我从来没有认真尝试过向外行解释" },
          ],
          type: "single",
        },
        {
          id: "q3",
          text: "你最核心的判断能力，是通过什么方式建立起来的？",
          options: [
            { value: "formal", label: "正规教育或系统训练项目" },
            { value: "crisis", label: "在某个具体项目或危机中被迫快速学习" },
            { value: "repeat", label: "长期在同一个领域反复实践" },
            { value: "person", label: "某个人或某本书，彻底改变了我的思维方式" },
            { value: "gradual", label: "我自己也说不清楚——它就是慢慢形成的，没有清晰的来源" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "02",
      title: "框架边界",
      subtitle: "每个框架在某些地形里运行良好。当到达你的框架边界时会发生什么？",
      questions: [
        {
          id: "q4",
          text: "当你进入一个不熟悉的领域需要做判断时，你通常怎么做？",
          options: [
            { value: "transfer", label: "把我熟悉的框架直接用过去——看看能带我走多远" },
            { value: "collect", label: "先大量收集信息，再慢慢形成判断" },
            { value: "expert", label: "找这个领域的专家请教——依赖他们的判断而不是我的" },
            { value: "avoid", label: "承认自己不懂——尽量避免做强烈的判断" },
            { value: "common", label: "用常识和基本逻辑——不依赖专业框架" },
          ],
          type: "single",
        },
        {
          id: "q5",
          text: "回想一次你把经验用到陌生领域的经历——结果是什么？",
          options: [
            { value: "worked", label: "非常有效——核心逻辑是通用的" },
            { value: "partial", label: "部分有效——但有些地方明显不适用" },
            { value: "failed", label: "基本无效——两个领域差异太大" },
            { value: "new", label: "我发现了一些新的东西——是两个领域都没有的" },
            { value: "never", label: "我还没有认真尝试过跨领域迁移" },
          ],
          type: "single",
        },
        {
          id: "q6",
          text: "在你最熟悉的领域里，什么类型的问题让你感到最困难？",
          options: [
            { value: "fast", label: "需要快速决策——没有时间深入分析" },
            { value: "incomplete", label: "信息不完整——必须在没有完整数据的情况下判断" },
            { value: "human", label: "涉及人的因素——行为和动机难以预测" },
            { value: "cross", label: "需要跨越我的专业边界，整合其他领域" },
            { value: "fuzzy", label: "问题本身定义模糊——没有明确的对错" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "03",
      title: "盲区识别",
      subtitle: "你的框架在结构上看不见的东西。不是弱点——是结构性事实。",
      questions: [
        {
          id: "q7",
          text: "当你和来自完全不同专业背景的人讨论同一个问题时，你通常的感受是：",
          options: [
            { value: "learn", label: "他们看见了我没有注意到的角度——真的很有启发" },
            { value: "skeptic", label: "他们的很多想法在我看来不够严谨或实际" },
            { value: "parallel", label: "我们说的好像是同一件事，但其实完全不同" },
            { value: "lost", label: "我发现自己很难真正理解他们的逻辑" },
            { value: "depends", label: "完全取决于对方——有时很有收获，有时没有" },
          ],
          type: "single",
        },
        {
          id: "q8",
          text: "在做重要判断时，你最容易忽略哪个维度？",
          options: [
            { value: "long", label: "长期影响——我更关注眼前的结果" },
            { value: "human2", label: "人的因素——我更关注系统和数据" },
            { value: "exec", label: "执行层面——我更关注战略和方向" },
            { value: "risk", label: "风险和成本——我更关注机会和可能性" },
            { value: "whole", label: "整体视角——我更容易陷入细节" },
          ],
          type: "single",
        },
        {
          id: "q9",
          text: "你上一次真正改变了一个你以为自己已经很清楚的判断，是什么触发的？",
          options: [
            { value: "data", label: "接触了新的数据或证据，是我之前没有的" },
            { value: "failure", label: "经历了一次失败或意外的结果，推翻了我的预期" },
            { value: "convo", label: "和某个人的深度对话，他用不同的视角看这件事" },
            { value: "book", label: "读了一本书、文章，或接触了重新框架这个问题的新框架" },
            { value: "time", label: "时间和距离——我后来重新审视，看见了不同的东西" },
          ],
          type: "single",
        },
      ],
    },
    {
      num: "04",
      title: "框架弹性",
      subtitle: "无法被更新的框架是负债，不是资产。",
      questions: [
        {
          id: "q10",
          text: "当你遇到高质量证据，直接与你当前的判断相矛盾时，你的第一反应是：",
          options: [
            { value: "reexamine", label: "立刻重新检查自己的逻辑，找到矛盾所在" },
            { value: "source", label: "先质疑这个证据的来源和质量" },
            { value: "discomfort", label: "感到不舒服——但会认真对待它" },
            { value: "integrate", label: "尝试把它整合进我已有的框架里" },
            { value: "authority", label: "很大程度上取决于这个证据来自谁" },
          ],
          type: "single",
        },
        {
          id: "q11",
          text: "你的核心判断框架，上一次发生重大更新是什么时候？",
          options: [
            { value: "recent", label: "最近一两年内" },
            { value: "years3", label: "三到五年前" },
            { value: "years5", label: "五年以上前" },
            { value: "unsure", label: "我不确定它有没有发生过真正的根本性更新" },
            { value: "always", label: "我不断在更新——很难指向某一个特定时间点" },
          ],
          type: "single",
        },
        {
          id: "q12",
          text: "什么类型的新信息最容易被你忽略或低估？",
          options: [
            { value: "unfamiliar", label: "来自我不熟悉领域的信息" },
            { value: "counter", label: "和我当前直觉不符的数据" },
            { value: "untrusted", label: "来自我不完全信任的来源的信息" },
            { value: "abstract", label: "高度抽象或理论性的信息，没有具体案例支撑" },
            { value: "detail", label: "非常详细的执行层面信息——对我的关注点来说太细了" },
          ],
          type: "single",
        },
      ],
    },
  ],
};

function analyzeFramework(answers: Record<string, string>) {
  const explicitMap = ["theory", "formal", "explain_clear"];
  const tacitMap = ["trial", "practice", "explain_hard", "gradual"];
  const transferMap = { worked: 85, partial: 60, failed: 35, new: 90, never: 50 };
  const elasticMap = {
    reexamine: 90, always: 85, source: 40, discomfort: 65, integrate: 60, authority: 35, recent: 80, years3: 60, years5: 40, unsure: 25,
  };
  const blindMap: Record<string, string> = {
    long: "long_term", human2: "human_factors", exec: "execution", risk: "risk_cost", whole: "systemic",
  };

  const explicit = Object.values(answers).filter(v => explicitMap.includes(v)).length;
  const tacit = Object.values(answers).filter(v => tacitMap.includes(v)).length;
  const knowledgeType = explicit > tacit ? "explicit" : tacit > explicit ? "tacit" : "balanced";
  const transferability = transferMap[answers.q5 as keyof typeof transferMap] || 55;
  const elasticity = elasticMap[answers.q10 as keyof typeof elasticMap] || 55;
  const primaryBlind = blindMap[answers.q8] || "human_factors";
  const updateFreq = answers.q11 || "years3";

  return { knowledgeType, transferability, elasticity, primaryBlind, updateFreq };
}

export default function IRM02CheckPage() {
  const { lang } = useLang();
  const router = useRouter();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang) ? (lang as Lang) : "en";
  const isZh = safeLang === "zh";
  const groups = questionData[safeLang];

  const [groupIdx, setGroupIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const serif = isZh ? "'Noto Serif SC', Georgia, serif" : "'Fraunces', Georgia, serif";
  const mono = "'DM Mono', monospace";
  const currentGroup = groups[groupIdx];
  const totalGroups = groups.length;

  const groupAnswered = currentGroup.questions.every(q => answers[q.id] !== undefined);

  const handleNext = () => {
    if (groupIdx < totalGroups - 1) {
      setGroupIdx(g => g + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const result = analyzeFramework(answers);
      const params = new URLSearchParams({ ...result, transferability: String(result.transferability), elasticity: String(result.elasticity), lang: safeLang });
      router.push(`/mirror/irm-02/result?${params.toString()}`);
    }
  };

  const labels = {
    en: { prev: "← Previous", next: "Continue →", finish: "See My Results →", group: "Group", of: "of" },
    de: { prev: "← Zurück", next: "Weiter →", finish: "Meine Ergebnisse →", group: "Gruppe", of: "von" },
    zh: { prev: "← 上一组", next: "继续 →", finish: "查看我的结果 →", group: "第", of: "组，共" },
  }[safeLang];

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        @keyframes slideIn { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
        .i2c-slide { animation:slideIn .4s ease both; }
        .i2c-opt { display:flex; align-items:flex-start; gap:1rem; padding:1.1rem 1.25rem; border:1px solid #1a1a22; background:#0d0d14; cursor:pointer; transition:border-color .2s,background .2s; text-align:left; width:100%; }
        .i2c-opt:hover { border-color:rgba(200,169,110,.3); background:linear-gradient(135deg,#100e06,#0d0d14); }
        .i2c-opt.sel { border-color:#c8a96e; background:linear-gradient(135deg,#130f05,#0d0d14); }
        .i2c-radio { width:16px;height:16px;border:1px solid #3a3a48;border-radius:50%;flex-shrink:0;margin-top:.15rem;display:flex;align-items:center;justify-content:center;transition:border-color .2s; }
        .i2c-opt.sel .i2c-radio { border-color:#c8a96e; }
        .i2c-dot { width:8px;height:8px;border-radius:50%;background:#c8a96e;opacity:0;transition:opacity .2s; }
        .i2c-opt.sel .i2c-dot { opacity:1; }
        .i2c-next { display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 2rem;background:#c8a96e;color:#0a0806;font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;font-weight:500;border:none;cursor:pointer;transition:opacity .2s,transform .15s; }
        .i2c-next:hover:not(:disabled){opacity:.85;transform:translateY(-1px)} .i2c-next:disabled{opacity:.35;cursor:not-allowed}
        .i2c-prev { display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 1.5rem;background:transparent;color:#5a5850;font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;border:1px solid #2a2a38;cursor:pointer;transition:border-color .2s,color .2s; }
        .i2c-prev:hover{border-color:#3a3a48;color:#9a9890}
        .i2c-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px;}
      `}</style>
      <div className="i2c-noise" />

      {/* Progress */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, background: "#131318", zIndex: 100 }}>
        <div style={{ height: "100%", width: `${((groupIdx + 1) / totalGroups) * 100}%`, background: "#c8a96e", transition: "width .5s ease" }} />
      </div>

      {/* Header */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, padding: "1rem 2rem", background: "rgba(10,10,15,.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #131318", zIndex: 99, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".2em", color: "#c8a96e" }}>IRM-02</p>
        <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".12em", color: "#3a3a48" }}>
          {isZh ? `第 ${groupIdx + 1} 组，共 ${totalGroups} 组` : `${labels.group} ${groupIdx + 1} ${labels.of} ${totalGroups}`}
        </p>
        <div style={{ display: "flex", gap: "4px" }}>
          {groups.map((_, i) => <div key={i} style={{ width: 24, height: 3, background: i <= groupIdx ? "#c8a96e" : "#1a1a22", transition: "background .3s" }} />)}
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "7rem 2rem 4rem" }}>

        <div className="i2c-slide" key={`h-${groupIdx}`} style={{ marginBottom: "3rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".58rem", letterSpacing: ".22em", color: "#c8a96e", textTransform: "uppercase", marginBottom: ".75rem" }}>
            {isZh ? `第 ${currentGroup.num} 组` : `Group ${currentGroup.num}`}
          </p>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(1.5rem,4vw,2.5rem)", fontWeight: 200, letterSpacing: isZh ? ".02em" : "-.02em", color: "#f0ede6", lineHeight: 1.1, marginBottom: "1rem" }}>
            {currentGroup.title}
          </h2>
          <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".82rem", color: "#5a5850", lineHeight: 1.7, letterSpacing: isZh ? ".04em" : ".02em" }}>
            {currentGroup.subtitle}
          </p>
        </div>

        <div className="i2c-slide" key={`q-${groupIdx}`} style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {currentGroup.questions.map((q, qi) => (
            <div key={q.id}>
              <p style={{ fontFamily: serif, fontSize: "clamp(.95rem,2vw,1.15rem)", fontWeight: 300, color: "#e8e6e0", lineHeight: 1.55, letterSpacing: isZh ? ".02em" : "-.01em", marginBottom: "1.25rem" }}>
                {qi + 1}. {q.text}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                {q.options.map(opt => (
                  <button key={opt.value} className={`i2c-opt${answers[q.id] === opt.value ? " sel" : ""}`} onClick={() => setAnswers(a => ({ ...a, [q.id]: opt.value }))}>
                    <div className="i2c-radio"><div className="i2c-dot" /></div>
                    <span style={{ fontFamily: isZh ? serif : mono, fontSize: ".8rem", color: answers[q.id] === opt.value ? "#e8e6e0" : "#7a7870", lineHeight: 1.6, letterSpacing: isZh ? ".03em" : ".01em", transition: "color .2s" }}>
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "3.5rem", paddingTop: "2rem", borderTop: "1px solid #131318", display: "flex", alignItems: "center", gap: "1rem" }}>
          {groupIdx > 0 && <button className="i2c-prev" onClick={() => { setGroupIdx(g => g - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{labels.prev}</button>}
          <button className="i2c-next" onClick={handleNext} disabled={!groupAnswered}>
            {groupIdx === totalGroups - 1 ? labels.finish : labels.next}
          </button>
          {!groupAnswered && <p style={{ fontFamily: mono, fontSize: ".6rem", color: "#2a2a38", letterSpacing: ".1em" }}>
            {isZh ? "请回答所有问题" : safeLang === "de" ? "Bitte alle Fragen beantworten" : "Please answer all questions"}
          </p>}
        </div>
      </div>
    </div>
  );
}


