// app/mirror/irm-02/check/page.tsx
"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh" | "en" | "de";

const QUESTIONS = {
  zh: [
    {
      group: 1, groupTitle: "知识来源与结构", groupDesc: "识别知识如何形成——显性还是隐性",
      questions: [
        {
          id: "q1", text: "在你最熟悉的领域里，你的判断主要来自哪里？",
          options: ["系统学习过的理论和框架", "大量实际操作积累的经验", "观察别人怎么做然后内化", "反复试错之后形成的直觉", "以上都有，很难区分"],
          types: ["explicit_theory", "practice", "observation", "intuition", "mixed"],
        },
        {
          id: "q2", text: "当你需要向完全不了解你领域的人解释你的判断时，你通常会：",
          options: ["能够清楚地解释逻辑和步骤", "能解释大方向，但细节说不清楚", "觉得很难，因为很多东西是感觉出来的", "会用类比和故事，但不一定准确", "从来没有认真尝试过"],
          types: ["high_explicit", "partial_explicit", "high_implicit", "analogical", "unexamined"],
        },
        {
          id: "q3", text: "你最核心的判断能力，是通过什么方式建立起来的？",
          options: ["正规教育和系统训练", "在某个具体项目或危机中被迫快速学习", "长期在同一个领域反复实践", "接触了某个人或某本书，彻底改变了我的思维方式", "我自己也说不清楚，它就是慢慢形成的"],
          types: ["formal", "crisis_learning", "long_practice", "pivot_event", "gradual"],
        },
      ]
    },
    {
      group: 2, groupTitle: "框架边界探测", groupDesc: "识别知识框架的可迁移性和系统性盲区",
      questions: [
        {
          id: "q4", text: "当你进入一个不熟悉的领域需要做判断时，你通常怎么做？",
          options: ["把我熟悉的框架直接用过去，看看能不能适用", "先大量收集信息，再慢慢形成判断", "找这个领域的专家请教，依赖他们的判断", "承认自己不懂，尽量避免做判断", "用常识和基本逻辑，不依赖专业框架"],
          types: ["transfer", "info_collect", "authority", "avoidance", "common_sense"],
        },
        {
          id: "q5", text: "回想一次你把熟悉领域的经验用到陌生领域的经历。结果是什么？",
          options: ["非常有效，核心逻辑是通用的", "部分有效，但有些地方明显不适用", "基本无效，两个领域差异太大", "我发现了一些新的东西，是两个领域都没有的", "我还没有认真尝试过跨领域迁移"],
          types: ["high_transfer", "partial_transfer", "low_transfer", "creative_transfer", "no_attempt"],
        },
        {
          id: "q6", text: "在你最熟悉的领域里，什么类型的问题让你感到最困难？",
          options: ["需要快速决策，没有时间深入分析的情况", "信息不完整，必须在不确定中判断", "涉及人的因素，行为难以预测", "需要跨越我的专业边界，整合其他领域", "问题本身定义模糊，没有明确的对错"],
          types: ["speed", "incomplete_info", "human_factors", "cross_domain", "ambiguous"],
        },
        {
          id: "q7", text: "描述一个让你感到'我的专业背景在这里帮不上忙'的情境。你通常会：",
          options: ["承认边界，主动寻求跨领域帮助", "尝试用现有框架硬套，看看能用多少", "感到不舒服，尽量回避这类情境", "把它当作学习机会，主动探索陌生领域", "等待直到情境变得更熟悉再介入"],
          types: ["acknowledge_seek", "force_fit", "avoidance", "learning_opportunity", "wait"],
        },
      ]
    },
    {
      group: 3, groupTitle: "知识盲区识别", groupDesc: "定位你系统性看不见的维度",
      questions: [
        {
          id: "q8", text: "当你和来自不同专业背景的人讨论同一个问题时，你通常的感受是什么？",
          options: ["他们看见了我没有注意到的角度，让我很受启发", "他们的很多想法在我看来不够严谨或实际", "我们说的好像是同一件事，但其实完全不同", "我发现自己很难真正理解他们的逻辑", "取决于对方，有时候很有收获，有时候没有"],
          types: ["open_inspired", "dismissive", "parallel_talk", "difficulty_understanding", "variable"],
        },
        {
          id: "q9", text: "在做重要判断时，你最容易忽略哪个维度？",
          options: ["长期影响——我更关注眼前的结果", "人的因素——我更关注系统和数据", "执行层面——我更关注战略和方向", "风险和成本——我更关注机会和可能性", "整体视角——我更容易陷入细节"],
          types: ["long_term", "human_factors", "execution", "risk_cost", "holistic"],
        },
        {
          id: "q10", text: "你上一次真正改变了一个你以为自己已经很清楚的判断，是什么触发的？",
          options: ["接触了新的数据或证据", "经历了一次失败或意外的结果", "和某个人的深度对话", "读了一本书或接触了新的框架", "时间和距离让我重新看清楚了", "我想不起来有过这样的经历"],
          types: ["data", "failure", "dialogue", "new_framework", "time_distance", "never"],
        },
      ]
    },
    {
      group: 4, groupTitle: "框架弹性与更新", groupDesc: "识别知识框架的开放程度和更新速度",
      questions: [
        {
          id: "q11", text: "当你遇到和你的判断完全相反的高质量证据时，你的第一反应是什么？",
          options: ["立刻重新检查自己的逻辑", "先质疑这个证据的来源和质量", "感到不舒服，但会认真考虑", "尝试找到方法把它整合进我已有的框架", "取决于这个证据来自谁"],
          types: ["high_flexibility", "defensive", "open_uncomfortable", "integrative", "authority_dependent"],
        },
        {
          id: "q12", text: "你的核心判断框架，上一次发生重大更新是什么时候？",
          options: ["最近一两年内", "三到五年前", "五年以上前", "我不确定它有没有发生过真正的更新", "我不断在更新，很难说某一个特定时间点"],
          types: ["recent", "medium", "old", "uncertain", "continuous"],
        },
        {
          id: "q13", text: "对你来说，什么样的新信息最容易被你忽略或低估？",
          options: ["来自我不熟悉领域的信息", "和我的直觉不符的数据", "来自我不信任的来源的信息", "太抽象或理论性的信息", "太细节或执行层面的信息"],
          types: ["unfamiliar_domain", "counter_intuitive", "untrusted_source", "abstract", "detail"],
        },
      ]
    },
  ],
  en: [
    {
      group: 1, groupTitle: "Knowledge sources and structure", groupDesc: "Identify how knowledge was formed — explicit or implicit",
      questions: [
        {
          id: "q1", text: "In your most familiar domain, where does your judgment primarily come from?",
          options: ["Systematically learned theories and frameworks", "Experience accumulated through extensive practical work", "Observing how others do things and internalising it", "Intuition formed through repeated trial and error", "All of the above — hard to distinguish"],
          types: ["explicit_theory", "practice", "observation", "intuition", "mixed"],
        },
        {
          id: "q2", text: "When you need to explain your judgment to someone who knows nothing about your domain, you usually:",
          options: ["Can clearly explain the logic and steps", "Can explain the general direction, but details are hard to articulate", "Find it difficult, because much of it comes from feeling", "Use analogies and stories, but not always accurately", "Have never seriously tried"],
          types: ["high_explicit", "partial_explicit", "high_implicit", "analogical", "unexamined"],
        },
        {
          id: "q3", text: "How was your most core judgment capability built?",
          options: ["Formal education and systematic training", "Being forced to learn quickly in a specific project or crisis", "Long-term repeated practice in the same domain", "Encountering a person or book that completely changed my thinking", "I cannot explain it clearly — it just gradually formed"],
          types: ["formal", "crisis_learning", "long_practice", "pivot_event", "gradual"],
        },
      ]
    },
    {
      group: 2, groupTitle: "Framework boundary detection", groupDesc: "Identify transferability and systemic blind spots of your framework",
      questions: [
        {
          id: "q4", text: "When you enter an unfamiliar domain and need to make a judgment, what do you usually do?",
          options: ["Apply my familiar framework directly and see if it fits", "Collect a lot of information first, then gradually form a judgment", "Consult experts in that domain and rely on their judgment", "Admit I don't know and try to avoid making judgments", "Use common sense and basic logic, not relying on professional frameworks"],
          types: ["transfer", "info_collect", "authority", "avoidance", "common_sense"],
        },
        {
          id: "q5", text: "Think of a time you applied experience from a familiar domain to an unfamiliar one. What was the result?",
          options: ["Very effective — the core logic was universal", "Partially effective — but some parts clearly didn't apply", "Basically ineffective — the two domains were too different", "I discovered something new that neither domain had", "I haven't seriously attempted cross-domain transfer"],
          types: ["high_transfer", "partial_transfer", "low_transfer", "creative_transfer", "no_attempt"],
        },
        {
          id: "q6", text: "In your most familiar domain, what type of problem do you find most difficult?",
          options: ["Needing to decide quickly, without time for deep analysis", "Incomplete information — having to judge under uncertainty", "Human factors — behaviour is hard to predict", "Needing to cross my professional boundary and integrate other domains", "The problem itself is ambiguously defined, with no clear right or wrong"],
          types: ["speed", "incomplete_info", "human_factors", "cross_domain", "ambiguous"],
        },
        {
          id: "q7", text: "When you encounter a situation where your professional background is not helpful, you usually:",
          options: ["Acknowledge the boundary and actively seek cross-domain help", "Try to apply your existing framework and see how much works", "Feel uncomfortable and try to avoid such situations", "Treat it as a learning opportunity and actively explore the unfamiliar domain", "Wait until the situation becomes more familiar before engaging"],
          types: ["acknowledge_seek", "force_fit", "avoidance", "learning_opportunity", "wait"],
        },
      ]
    },
    {
      group: 3, groupTitle: "Knowledge blind spot identification", groupDesc: "Locate dimensions you systematically cannot see",
      questions: [
        {
          id: "q8", text: "When you discuss the same problem with people from different professional backgrounds, what is your usual experience?",
          options: ["They see angles I hadn't noticed — very inspiring", "Many of their ideas seem insufficiently rigorous or practical to me", "We seem to be talking about the same thing, but actually talking past each other", "I find it genuinely hard to understand their logic", "Depends on the person — sometimes very valuable, sometimes not"],
          types: ["open_inspired", "dismissive", "parallel_talk", "difficulty_understanding", "variable"],
        },
        {
          id: "q9", text: "When making important judgments, which dimension do you most easily overlook?",
          options: ["Long-term impact — I focus more on immediate results", "Human factors — I focus more on systems and data", "Execution level — I focus more on strategy and direction", "Risk and cost — I focus more on opportunity and possibility", "Overall picture — I more easily get lost in details"],
          types: ["long_term", "human_factors", "execution", "risk_cost", "holistic"],
        },
        {
          id: "q10", text: "The last time you genuinely changed a judgment you thought you already understood clearly — what triggered it?",
          options: ["Encountering new data or evidence", "Experiencing a failure or unexpected result", "A deep conversation with someone", "Reading a book or encountering a new framework", "Time and distance gave me a clearer perspective", "I cannot recall this ever happening"],
          types: ["data", "failure", "dialogue", "new_framework", "time_distance", "never"],
        },
      ]
    },
    {
      group: 4, groupTitle: "Framework flexibility and updating", groupDesc: "Identify openness and update speed of your knowledge framework",
      questions: [
        {
          id: "q11", text: "When you encounter high-quality evidence that completely contradicts your judgment, your first reaction is:",
          options: ["Immediately re-examine my own logic", "First question the source and quality of this evidence", "Feel uncomfortable, but will seriously consider it", "Try to find a way to integrate it into my existing framework", "Depends on who this evidence comes from"],
          types: ["high_flexibility", "defensive", "open_uncomfortable", "integrative", "authority_dependent"],
        },
        {
          id: "q12", text: "When did your core judgment framework last undergo a major update?",
          options: ["Within the last one or two years", "Three to five years ago", "More than five years ago", "I am not sure it has ever truly been updated", "I update continuously — hard to name a specific time"],
          types: ["recent", "medium", "old", "uncertain", "continuous"],
        },
        {
          id: "q13", text: "What type of new information do you most easily overlook or underestimate?",
          options: ["Information from domains I am unfamiliar with", "Data that contradicts my intuition", "Information from sources I do not trust", "Information that is too abstract or theoretical", "Information that is too detailed or at execution level"],
          types: ["unfamiliar_domain", "counter_intuitive", "untrusted_source", "abstract", "detail"],
        },
      ]
    },
  ],
  de: [
    {
      group: 1, groupTitle: "Wissensquellen und -struktur", groupDesc: "Identifizieren wie Wissen gebildet wurde",
      questions: [
        {
          id: "q1", text: "In Ihrem vertrautesten Bereich — woher kommt Ihr Urteil hauptsächlich?",
          options: ["Systematisch erlernte Theorien und Frameworks", "Durch umfangreiche Praxis angesammelte Erfahrung", "Beobachten wie andere es machen und internalisieren", "Durch wiederholtes Ausprobieren gebildete Intuition", "Alles davon — schwer zu unterscheiden"],
          types: ["explicit_theory", "practice", "observation", "intuition", "mixed"],
        },
        {
          id: "q2", text: "Wenn Sie jemandem, der nichts über Ihren Bereich weiß, Ihr Urteil erklären müssen:",
          options: ["Kann Logik und Schritte klar erklären", "Kann die allgemeine Richtung erklären, aber Details sind schwer zu artikulieren", "Finde es schwierig, weil vieles aus dem Gefühl kommt", "Benutze Analogien und Geschichten, aber nicht immer genau", "Habe es nie ernsthaft versucht"],
          types: ["high_explicit", "partial_explicit", "high_implicit", "analogical", "unexamined"],
        },
        {
          id: "q3", text: "Wie wurde Ihre wichtigste Urteilsfähigkeit aufgebaut?",
          options: ["Formale Bildung und systematisches Training", "Durch ein spezifisches Projekt oder eine Krise zum schnellen Lernen gezwungen", "Langfristige wiederholte Praxis im selben Bereich", "Begegnung mit einer Person oder einem Buch, das mein Denken komplett veränderte", "Kann es nicht klar erklären — es hat sich langsam gebildet"],
          types: ["formal", "crisis_learning", "long_practice", "pivot_event", "gradual"],
        },
      ]
    },
    {
      group: 2, groupTitle: "Rahmengrenz-Erkennung", groupDesc: "Übertragbarkeit und systemische blinde Flecken identifizieren",
      questions: [
        {
          id: "q4", text: "Wenn Sie in einen unbekannten Bereich eintreten und urteilen müssen:",
          options: ["Meinen vertrauten Rahmen direkt anwenden und sehen ob er passt", "Erst viele Informationen sammeln, dann langsam ein Urteil bilden", "Experten in diesem Bereich konsultieren und auf ihr Urteil verlassen", "Zugeben dass ich es nicht weiß und Urteile vermeiden", "Gesunden Menschenverstand und Grundlogik verwenden"],
          types: ["transfer", "info_collect", "authority", "avoidance", "common_sense"],
        },
        {
          id: "q5", text: "Denken Sie an eine Zeit, als Sie Erfahrung aus einem vertrauten Bereich auf einen unbekannten angewendet haben. Was war das Ergebnis?",
          options: ["Sehr effektiv — die Kernlogik war universell", "Teilweise effektiv — aber einige Teile passten offensichtlich nicht", "Grundsätzlich ineffektiv — die zwei Bereiche waren zu unterschiedlich", "Ich entdeckte etwas Neues, das keiner der Bereiche hatte", "Habe noch keinen ernsthaften Versuch unternommen"],
          types: ["high_transfer", "partial_transfer", "low_transfer", "creative_transfer", "no_attempt"],
        },
        {
          id: "q6", text: "In Ihrem vertrautesten Bereich — welche Art von Problem finden Sie am schwierigsten?",
          options: ["Schnell entscheiden müssen ohne Zeit für tiefe Analyse", "Unvollständige Informationen — unter Unsicherheit urteilen müssen", "Menschliche Faktoren — Verhalten ist schwer vorherzusagen", "Meine professionelle Grenze überschreiten und andere Bereiche integrieren", "Das Problem selbst ist unklar definiert"],
          types: ["speed", "incomplete_info", "human_factors", "cross_domain", "ambiguous"],
        },
        {
          id: "q7", text: "Wenn Sie auf eine Situation stoßen wo Ihr professioneller Hintergrund nicht hilft:",
          options: ["Grenze eingestehen und aktiv bereichsübergreifende Hilfe suchen", "Vorhandenen Rahmen versuchen anzuwenden und sehen was funktioniert", "Unbehaglich fühlen und solche Situationen vermeiden", "Als Lernmöglichkeit behandeln und aktiv erkunden", "Warten bis die Situation vertrauter wird"],
          types: ["acknowledge_seek", "force_fit", "avoidance", "learning_opportunity", "wait"],
        },
      ]
    },
    {
      group: 3, groupTitle: "Wissens-Blindfleck-Identifikation", groupDesc: "Dimensionen lokalisieren die Sie systematisch nicht sehen",
      questions: [
        {
          id: "q8", text: "Wenn Sie dasselbe Problem mit Menschen aus verschiedenen professionellen Hintergründen diskutieren:",
          options: ["Sie sehen Winkel die ich nicht bemerkt hatte — sehr inspirierend", "Viele ihrer Ideen erscheinen mir nicht ausreichend rigoros oder praktisch", "Wir reden scheinbar über dasselbe, aber eigentlich völlig aneinander vorbei", "Ich finde es wirklich schwer ihre Logik zu verstehen", "Hängt von der Person ab — manchmal sehr wertvoll, manchmal nicht"],
          types: ["open_inspired", "dismissive", "parallel_talk", "difficulty_understanding", "variable"],
        },
        {
          id: "q9", text: "Bei wichtigen Urteilen — welche Dimension übersehen Sie am leichtesten?",
          options: ["Langfristige Auswirkungen — ich fokussiere mehr auf unmittelbare Ergebnisse", "Menschliche Faktoren — ich fokussiere mehr auf Systeme und Daten", "Ausführungsebene — ich fokussiere mehr auf Strategie und Richtung", "Risiko und Kosten — ich fokussiere mehr auf Chancen und Möglichkeiten", "Gesamtbild — ich verliere mich leichter in Details"],
          types: ["long_term", "human_factors", "execution", "risk_cost", "holistic"],
        },
        {
          id: "q10", text: "Das letzte Mal als Sie ein Urteil wirklich geändert haben — was hat es ausgelöst?",
          options: ["Neue Daten oder Beweise", "Ein Scheitern oder unerwartetes Ergebnis erlebt", "Ein tiefes Gespräch mit jemandem", "Ein Buch gelesen oder einen neuen Rahmen kennengelernt", "Zeit und Distanz gaben mir eine klarere Perspektive", "Ich kann mich nicht erinnern dass dies je passiert ist"],
          types: ["data", "failure", "dialogue", "new_framework", "time_distance", "never"],
        },
      ]
    },
    {
      group: 4, groupTitle: "Rahmenflexibilität und Aktualisierung", groupDesc: "Offenheit und Aktualisierungsgeschwindigkeit identifizieren",
      questions: [
        {
          id: "q11", text: "Wenn Sie auf hochwertige Beweise stoßen die Ihrem Urteil völlig widersprechen:",
          options: ["Sofort meine eigene Logik neu überprüfen", "Zuerst Quelle und Qualität dieser Beweise hinterfragen", "Unbehaglich fühlen, aber ernsthaft darüber nachdenken", "Versuchen es in meinen vorhandenen Rahmen zu integrieren", "Hängt davon ab woher diese Beweise kommen"],
          types: ["high_flexibility", "defensive", "open_uncomfortable", "integrative", "authority_dependent"],
        },
        {
          id: "q12", text: "Wann hat Ihr Kernurteilsrahmen zuletzt eine große Aktualisierung erfahren?",
          options: ["In den letzten ein bis zwei Jahren", "Vor drei bis fünf Jahren", "Vor mehr als fünf Jahren", "Ich bin nicht sicher ob es je wirklich aktualisiert wurde", "Ich aktualisiere kontinuierlich — schwer einen bestimmten Zeitpunkt zu nennen"],
          types: ["recent", "medium", "old", "uncertain", "continuous"],
        },
        {
          id: "q13", text: "Welche Art neuer Information übersehen oder unterschätzen Sie am leichtesten?",
          options: ["Information aus Bereichen mit denen ich nicht vertraut bin", "Daten die meiner Intuition widersprechen", "Information aus Quellen denen ich nicht vertraue", "Zu abstrakte oder theoretische Information", "Zu detaillierte oder ausführungsbezogene Information"],
          types: ["unfamiliar_domain", "counter_intuitive", "untrusted_source", "abstract", "detail"],
        },
      ]
    },
  ],
};

function calcKnowledge(answers: Record<string, number>, lang: Lang) {
  const result = {
    explicit: 0, implicit: 0, flexible: 0, defensive: 0,
    blindspot: "human_factors" as string, update: "medium" as string,
  };
  const groups = QUESTIONS[lang];
  const allQ = groups.flatMap(g => g.questions);

  const q2 = answers["q2"];
  if (q2 === 0) result.explicit += 2;
  else if (q2 === 1) { result.explicit += 1; result.implicit += 1; }
  else if (q2 === 2) result.implicit += 2;

  const q11 = answers["q11"];
  if (q11 === 0) result.flexible += 2;
  else if (q11 === 1) result.defensive += 2;
  else if (q11 === 2 || q11 === 3) result.flexible += 1;

  const q9 = answers["q9"];
  const blindspotMap = ["long_term","human_factors","execution","risk_cost","holistic"];
  if (q9 !== undefined) result.blindspot = blindspotMap[q9] ?? "human_factors";

  const q12 = answers["q12"];
  const updateMap = ["recent","medium","old","uncertain","continuous"];
  if (q12 !== undefined) result.update = updateMap[q12] ?? "medium";

  return result;
}

export default function IRM02CheckPage() {
  const router = useRouter();
  const { lang } = useLang();
  const safeLang = (lang === "en" || lang === "de" || lang === "zh") ? lang : "zh";
  const groups = QUESTIONS[safeLang as Lang];

  const [groupIdx, setGroupIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const currentGroup = groups[groupIdx];
  const totalGroups = groups.length;
  const groupAnswered = currentGroup.questions.every(q => answers[q.id] !== undefined);

  const UI = {
    zh: { next:"下一组 →", submit:"查看结果 →", back:"← 上一组", group:"第", of:"组，共" },
    en: { next:"Next group →", submit:"View results →", back:"← Previous group", group:"Group ", of:" of " },
    de: { next:"Nächste Gruppe →", submit:"Ergebnisse →", back:"← Vorherige", group:"Gruppe ", of:" von " },
  }[safeLang as Lang];

  const handleSelect = (qid: string, idx: number) => {
    setAnswers(prev => ({ ...prev, [qid]: idx }));
  };

  const handleNext = () => {
    if (groupIdx < totalGroups - 1) setGroupIdx(g => g + 1);
    else {
      const result = calcKnowledge(answers, safeLang as Lang);
      const params = new URLSearchParams({
        explicit: String(result.explicit),
        implicit: String(result.implicit),
        flexible: String(result.flexible),
        defensive: String(result.defensive),
        blindspot: result.blindspot,
        update: result.update,
        answers: JSON.stringify(answers),
      });
      router.push(`/mirror/irm-02/result?${params.toString()}`);
    }
  };

  const progressPct = (groupIdx / totalGroups) * 100;

  return (
    <>
      <style>{CSS}</style>
      <div className="c2-root">
        <div className="c2-progress-bar">
          <div className="c2-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="c2-inner">
          <div className="c2-header">
            <div className="c2-group-indicator">
              <span className="c2-group-n">{UI.group}{groupIdx + 1}{UI.of}{totalGroups}</span>
              <span className="c2-group-title">{currentGroup.groupTitle}</span>
            </div>
            <p className="c2-group-desc">{currentGroup.groupDesc}</p>
          </div>

          <div className="c2-questions">
            {currentGroup.questions.map((q, qi) => (
              <div key={q.id} className="c2-question">
                <div className="c2-q-num">{String(qi + 1).padStart(2, "0")}</div>
                <div className="c2-q-body">
                  <p className="c2-q-text">{q.text}</p>
                  <div className="c2-options">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        className={`c2-option ${answers[q.id] === oi ? "c2-option--selected" : ""}`}
                        onClick={() => handleSelect(q.id, oi)}
                      >
                        <span className="c2-option-letter">{String.fromCharCode(65 + oi)}</span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="c2-nav">
            {groupIdx > 0 && (
              <button className="c2-back-btn" onClick={() => setGroupIdx(g => g - 1)}>{UI.back}</button>
            )}
            <button
              className={`c2-next-btn ${!groupAnswered ? "c2-next-btn--disabled" : ""}`}
              onClick={handleNext}
              disabled={!groupAnswered}
            >
              {groupIdx < totalGroups - 1 ? UI.next : UI.submit}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.c2-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif}
.c2-progress-bar{position:fixed;top:0;left:0;right:0;height:3px;background:rgba(255,255,255,.06);z-index:100}
.c2-progress-fill{height:100%;background:#a78bfa;transition:width .4s}
.c2-inner{max-width:680px;margin:0 auto;padding:60px 24px 100px}
.c2-header{margin-bottom:32px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.07)}
.c2-group-indicator{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.c2-group-n{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#a78bfa;letter-spacing:.1em}
.c2-group-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#f0f0f8}
.c2-group-desc{font-size:13px;color:#6b7280}
.c2-questions{display:flex;flex-direction:column;gap:32px;margin-bottom:36px}
.c2-question{display:flex;gap:16px;align-items:flex-start}
.c2-q-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#4b5563;flex-shrink:0;margin-top:2px;width:20px}
.c2-q-body{flex:1}
.c2-q-text{font-size:14px;color:#f0f0f8;line-height:1.75;margin-bottom:14px}
.c2-options{display:flex;flex-direction:column;gap:8px}
.c2-option{display:flex;align-items:flex-start;gap:10px;background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;cursor:pointer;text-align:left;font-size:13px;color:#9ca3af;line-height:1.6;transition:all .15s;font-family:'DM Sans',sans-serif}
.c2-option:hover{border-color:rgba(167,139,250,.3);color:#f0f0f8}
.c2-option--selected{border-color:#a78bfa;background:rgba(167,139,250,.08);color:#f0f0f8}
.c2-option-letter{font-family:'Syne',sans-serif;font-size:10px;font-weight:800;color:#a78bfa;flex-shrink:0;margin-top:2px;width:14px}
.c2-nav{display:flex;justify-content:space-between;align-items:center;gap:12px}
.c2-back-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;background:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;cursor:pointer}
.c2-next-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#09090f;background:#a78bfa;border:none;padding:13px 28px;border-radius:12px;cursor:pointer;margin-left:auto;letter-spacing:.04em}
.c2-next-btn:hover{background:#c4b5fd}
.c2-next-btn--disabled{opacity:.35;cursor:not-allowed;pointer-events:none}
`;
