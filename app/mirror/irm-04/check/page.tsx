// app/mirror/irm-04/check/page.tsx
"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh"|"en"|"de";

const QUESTIONS = {
  zh:[
    { group:1, groupTitle:"行动触发机制", groupDesc:"识别什么条件下你觉得可以行动",
      questions:[
        { id:"q1", text:"回想一个你需要在不确定中做出重要决定的时刻。什么让你觉得'现在可以决定了'？",
          options:["我收集到了足够的信息和数据","我的直觉非常强烈，告诉我该行动了","等待的代价开始超过行动的风险","外部情况要求我必须做决定","我找到了一个我可以接受的最坏结果"],
          types:["info_sufficient","intuition","cost_aware","external","worst_case"] },
        { id:"q2", text:"在你做重要决定之前，你通常需要完成哪个内部步骤？",
          options:["把所有选项和理由写下来或整理清楚","和一个信任的人讨论，听听外部视角","给自己一段安静的时间独立思考","感受一下每个选项，看哪个让我更平静","设定一个截止时间，强迫自己决定"],
          types:["structured","external_check","solo_reflection","emotional_scan","deadline"] },
        { id:"q3", text:"你通常在什么情况下会推迟一个决定？",
          options:["信息还不够充分","我内心还有明显的冲突和疑虑","风险太大，我需要更多时间评估","我在等待一个更好的时机","我其实已经知道答案，但不想面对它"],
          types:["info_wait","inner_conflict","risk_averse","timing","avoidance"] },
      ]
    },
    { group:2, groupTitle:"风险感知结构", groupDesc:"识别你对不同类型风险的感知和处理方式",
      questions:[
        { id:"q4", text:"对你来说，哪种风险更难接受？",
          options:["做了一个错误的决定，造成实际损失","没有做一个正确的决定，错过了机会","做了决定但无法预测结果","做了决定但无法向别人解释原因","做了决定但事后无法修正"],
          types:["loss","omission","uncertainty","explainability","irreversible"] },
        { id:"q5", text:"你如何区分一个值得承担的风险和一个不值得承担的风险？",
          options:["计算预期收益和损失的比例","评估最坏情况是否可以承受","看这个风险是否在我能控制的范围内","参考类似情况的历史经验","更多依靠直觉和感觉"],
          types:["expected_value","worst_case","control","historical","intuition"] },
        { id:"q6", text:"对于不可逆的决定，你和可逆决定的处理方式有什么不同？",
          options:["我会花明显更多时间和精力分析","我会寻求更多外部意见和验证","我会尝试找到让它变得更可逆的方式","我的处理方式基本一样，不太区分","不可逆的决定让我感到很大的心理压力"],
          types:["more_analysis","more_validation","seek_reversibility","no_difference","anxiety"] },
      ]
    },
    { group:3, groupTitle:"不确定性下的行动策略", groupDesc:"识别在信息不完整时的判断和推进方式",
      questions:[
        { id:"q7", text:"当你必须在信息严重不足的情况下行动时，你依赖什么？",
          options:["我的专业判断和经验积累","我对最坏情况的评估和准备","我对这个领域的直觉和感知","我信任的人的意见和判断","基本的逻辑推导和常识"],
          types:["professional","worst_case_prep","domain_intuition","trusted_others","logic"] },
        { id:"q8", text:"在执行一个决定的过程中，你如何处理新出现的信息？",
          options:["持续更新我的判断，必要时调整方向","除非出现重大变化，否则坚持原计划","定期检查，设定几个关键节点重新评估","更多依赖执行团队的反馈来调整","我发现在执行中很难客观处理新信息"],
          types:["continuous_update","stable_execution","checkpoint","team_feedback","execution_blind"] },
        { id:"q9", text:"你如何知道一个决定需要被修正？",
          options:["结果数据明显偏离预期","我的直觉告诉我有什么不对","关键假设被证明是错误的","外部环境发生了根本性变化","我通常很晚才意识到需要修正"],
          types:["data_deviation","intuition_signal","assumption_failure","environment_change","late_recognition"] },
      ]
    },
    { group:4, groupTitle:"决策后校准", groupDesc:"识别反馈整合能力和归因模式",
      questions:[
        { id:"q10", text:"当一个决定的结果比预期差时，你的第一反应是什么？",
          options:["分析哪个判断环节出了问题","检查执行过程是否出现了偏差","评估是否有我没有预见到的外部因素","感到自我怀疑，开始质疑自己的判断力","接受结果，快速转向下一个决定"],
          types:["judgment_attribution","execution_attribution","external_attribution","self_doubt","quick_move"] },
        { id:"q11", text:"你如何区分一个决定是真的错了，还是只是运气不好？",
          options:["我会重新检查当时的判断逻辑是否成立","我会看在相同条件下重复这个决定是否仍然合理","很难区分，我通常按结果来判断","我会寻找其他人在类似情况下的经历作为参考","我认为这个区分非常重要，但实际上很难做到"],
          types:["logic_check","repeatability","outcome_bias","reference","important_but_hard"] },
        { id:"q12", text:"你的决策经验是如何积累的？",
          options:["我会主动复盘重要决策，记录判断和结果","经验在潜移默化中积累，我不刻意整理","我更多从别人的决策案例中学习","我在失败的经历中学到最多","我没有系统性地积累决策经验"],
          types:["active_review","passive_accumulation","vicarious","failure_learning","no_system"] },
        { id:"q13", text:"如果你可以在决策能力上做一个最重要的改变，你希望是什么？",
          options:["在不确定性中更快、更果断地行动","在压力下保持更清醒的判断","更准确地预见决策的长期影响","更系统地从每次决策中学习","更清楚地知道自己的判断边界在哪里"],
          types:["speed_decisiveness","pressure_clarity","foresight","systematic_learning","boundary_awareness"] },
      ]
    },
  ],
  en:[
    { group:1, groupTitle:"Action trigger mechanisms", groupDesc:"Identify what conditions make you feel ready to act",
      questions:[
        { id:"q1", text:"Think of a moment when you needed to make an important decision under uncertainty. What made you feel 'now I can decide'?",
          options:["I had collected enough information and data","My intuition was very strong, telling me to act","The cost of waiting started to exceed the risk of acting","External circumstances required me to make a decision","I had found a worst-case outcome I could accept"],
          types:["info_sufficient","intuition","cost_aware","external","worst_case"] },
        { id:"q2", text:"Before making an important decision, what internal step do you usually need to complete?",
          options:["Write down or organise all options and reasons clearly","Discuss with a trusted person and hear an external perspective","Give yourself quiet time to think independently","Sense each option to see which feels more settled","Set a deadline and force yourself to decide"],
          types:["structured","external_check","solo_reflection","emotional_scan","deadline"] },
        { id:"q3", text:"In what situation do you usually delay a decision?",
          options:["Information is not yet sufficient","I still have obvious internal conflict and doubt","The risk is too high, I need more time to evaluate","I am waiting for a better moment","I actually already know the answer, but don't want to face it"],
          types:["info_wait","inner_conflict","risk_averse","timing","avoidance"] },
      ]
    },
    { group:2, groupTitle:"Risk perception structure", groupDesc:"Identify how you perceive and handle different types of risk",
      questions:[
        { id:"q4", text:"Which type of risk is harder for you to accept?",
          options:["Making a wrong decision that causes actual loss","Not making a right decision and missing an opportunity","Making a decision but being unable to predict the outcome","Making a decision but being unable to explain it to others","Making a decision that cannot be corrected afterwards"],
          types:["loss","omission","uncertainty","explainability","irreversible"] },
        { id:"q5", text:"How do you distinguish a risk worth taking from one that is not?",
          options:["Calculate the ratio of expected gains to losses","Assess whether the worst case is bearable","See whether the risk is within my ability to control","Reference historical experience of similar situations","Rely more on intuition and feeling"],
          types:["expected_value","worst_case","control","historical","intuition"] },
        { id:"q6", text:"How does your handling of irreversible decisions differ from reversible ones?",
          options:["I spend significantly more time and energy analysing","I seek more external opinions and validation","I try to find ways to make it more reversible","My approach is basically the same — I don't really distinguish","Irreversible decisions give me significant psychological pressure"],
          types:["more_analysis","more_validation","seek_reversibility","no_difference","anxiety"] },
      ]
    },
    { group:3, groupTitle:"Action strategies under uncertainty", groupDesc:"Identify judgment and progress strategies when information is incomplete",
      questions:[
        { id:"q7", text:"When you must act with severely insufficient information, what do you rely on?",
          options:["My professional judgment and accumulated experience","My assessment and preparation for the worst case","My intuition and perception in this domain","The opinions and judgment of people I trust","Basic logical reasoning and common sense"],
          types:["professional","worst_case_prep","domain_intuition","trusted_others","logic"] },
        { id:"q8", text:"During the execution of a decision, how do you handle new information that emerges?",
          options:["Continuously update my judgment and adjust direction when necessary","Unless major changes occur, stick to the original plan","Check periodically, set a few key checkpoints to re-evaluate","Rely more on feedback from the execution team to adjust","I find it hard to objectively process new information during execution"],
          types:["continuous_update","stable_execution","checkpoint","team_feedback","execution_blind"] },
        { id:"q9", text:"How do you know when a decision needs to be corrected?",
          options:["Result data deviates significantly from expectations","My intuition tells me something is wrong","A key assumption has been proved incorrect","The external environment has changed fundamentally","I usually realise quite late that correction is needed"],
          types:["data_deviation","intuition_signal","assumption_failure","environment_change","late_recognition"] },
      ]
    },
    { group:4, groupTitle:"Post-decision calibration", groupDesc:"Identify feedback integration ability and attribution patterns",
      questions:[
        { id:"q10", text:"When a decision's result is worse than expected, what is your first reaction?",
          options:["Analyse which judgment step went wrong","Check whether the execution process had deviations","Assess whether there were external factors I didn't foresee","Feel self-doubt and start questioning my judgment ability","Accept the result and quickly move to the next decision"],
          types:["judgment_attribution","execution_attribution","external_attribution","self_doubt","quick_move"] },
        { id:"q11", text:"How do you distinguish between a decision that was genuinely wrong versus just bad luck?",
          options:["Re-examine whether the judgment logic at the time was sound","See whether repeating the decision under the same conditions would still be reasonable","Hard to distinguish — I usually judge by outcome","Look for others' experiences in similar situations as reference","I think this distinction is very important but genuinely hard to make"],
          types:["logic_check","repeatability","outcome_bias","reference","important_but_hard"] },
        { id:"q12", text:"How does your decision-making experience accumulate?",
          options:["I actively review important decisions and record judgments and results","Experience accumulates gradually — I don't deliberately organise it","I learn more from others' decision cases","I learn most from failure experiences","I have not systematically accumulated decision-making experience"],
          types:["active_review","passive_accumulation","vicarious","failure_learning","no_system"] },
        { id:"q13", text:"If you could make one most important change to your decision-making capability, what would it be?",
          options:["Act faster and more decisively under uncertainty","Maintain clearer judgment under pressure","More accurately foresee the long-term impact of decisions","More systematically learn from each decision","Know more clearly where my judgment boundaries are"],
          types:["speed_decisiveness","pressure_clarity","foresight","systematic_learning","boundary_awareness"] },
      ]
    },
  ],
  de:[
    { group:1, groupTitle:"Handlungsauslösemechanismen", groupDesc:"Identifizieren was Sie bereit macht zu handeln",
      questions:[
        { id:"q1", text:"Was ließ Sie bei einer wichtigen Entscheidung unter Unsicherheit denken 'jetzt kann ich entscheiden'?",
          options:["Genug Informationen gesammelt","Sehr starke Intuition","Wartekosten übersteigen Handlungsrisiko","Externe Situation erforderte Entscheidung","Akzeptablen schlimmsten Fall gefunden"],
          types:["info_sufficient","intuition","cost_aware","external","worst_case"] },
        { id:"q2", text:"Welchen inneren Schritt müssen Sie vor wichtigen Entscheidungen abschließen?",
          options:["Alle Optionen und Gründe aufschreiben","Mit vertrauenswürdiger Person diskutieren","Ruhige Zeit zum unabhängigen Nachdenken","Jede Option spüren — welche fühlt sich ruhiger an","Frist setzen und sich zur Entscheidung zwingen"],
          types:["structured","external_check","solo_reflection","emotional_scan","deadline"] },
        { id:"q3", text:"In welcher Situation verschieben Sie eine Entscheidung normalerweise?",
          options:["Informationen noch nicht ausreichend","Offensichtliche innere Konflikte und Zweifel","Risiko zu hoch für mehr Bewertungszeit","Auf besseren Moment warten","Kenne eigentlich die Antwort, will ihr nicht begegnen"],
          types:["info_wait","inner_conflict","risk_averse","timing","avoidance"] },
      ]
    },
    { group:2, groupTitle:"Risikowahrnehmungsstruktur", groupDesc:"Identifizieren wie Sie verschiedene Risikoarten wahrnehmen",
      questions:[
        { id:"q4", text:"Welche Art Risiko ist schwerer für Sie zu akzeptieren?",
          options:["Falsche Entscheidung mit tatsächlichem Verlust","Richtige Entscheidung nicht getroffen und Chance verpasst","Entscheidung getroffen aber Ergebnis nicht vorhersagbar","Entscheidung nicht erklären können","Entscheidung nachträglich nicht korrigierbar"],
          types:["loss","omission","uncertainty","explainability","irreversible"] },
        { id:"q5", text:"Wie unterscheiden Sie ein lohnenswertes Risiko von einem nicht lohnenswerten?",
          options:["Verhältnis erwarteter Gewinne zu Verlusten berechnen","Bewerten ob schlimmster Fall tragbar ist","Sehen ob Risiko in meinem Kontrollbereich liegt","Historische Erfahrung ähnlicher Situationen","Mehr auf Intuition verlassen"],
          types:["expected_value","worst_case","control","historical","intuition"] },
        { id:"q6", text:"Wie unterscheidet sich Ihr Umgang mit irreversiblen von reversiblen Entscheidungen?",
          options:["Deutlich mehr Zeit und Energie für Analyse","Mehr externe Meinungen und Validierung suchen","Wege finden es reversibler zu machen","Grundsätzlich gleich — kaum unterscheiden","Irreversible Entscheidungen geben mir großen psychischen Druck"],
          types:["more_analysis","more_validation","seek_reversibility","no_difference","anxiety"] },
      ]
    },
    { group:3, groupTitle:"Handlungsstrategien unter Unsicherheit", groupDesc:"Urteil und Fortschrittsstrategien bei unvollständigen Informationen",
      questions:[
        { id:"q7", text:"Wenn Sie mit stark unzureichenden Informationen handeln müssen — worauf verlassen Sie sich?",
          options:["Professionelles Urteil und Erfahrung","Bewertung und Vorbereitung auf schlimmsten Fall","Intuition in diesem Bereich","Meinungen vertrauenswürdiger Personen","Grundlegendes Schlussfolgern und gesunder Menschenverstand"],
          types:["professional","worst_case_prep","domain_intuition","trusted_others","logic"] },
        { id:"q8", text:"Wie verarbeiten Sie neue Informationen während der Ausführung einer Entscheidung?",
          options:["Urteil kontinuierlich aktualisieren, Richtung anpassen","An ursprünglichem Plan festhalten außer bei großen Änderungen","Periodisch prüfen, Schlüsselpunkte zur Neubewertung","Mehr auf Team-Feedback verlassen","Neue Informationen während Ausführung schwer objektiv verarbeiten"],
          types:["continuous_update","stable_execution","checkpoint","team_feedback","execution_blind"] },
        { id:"q9", text:"Wie wissen Sie wann eine Entscheidung korrigiert werden muss?",
          options:["Ergebnisdaten weichen deutlich ab","Intuition sagt dass etwas falsch ist","Schlüsselannahme falsch bewiesen","Externes Umfeld hat sich fundamental geändert","Bemerke normalerweise sehr spät dass Korrektur nötig ist"],
          types:["data_deviation","intuition_signal","assumption_failure","environment_change","late_recognition"] },
      ]
    },
    { group:4, groupTitle:"Kalibrierung nach Entscheidungen", groupDesc:"Feedback-Integrationsfähigkeit und Attributionsmuster",
      questions:[
        { id:"q10", text:"Wenn ein Ergebnis schlechter als erwartet ist — erste Reaktion?",
          options:["Analysieren welcher Urteilsschritt falsch lief","Ausführungsprozess auf Abweichungen prüfen","Unvorhergesehene externe Faktoren bewerten","Selbstzweifel, eigene Urteilsfähigkeit hinterfragen","Ergebnis akzeptieren, schnell zur nächsten Entscheidung"],
          types:["judgment_attribution","execution_attribution","external_attribution","self_doubt","quick_move"] },
        { id:"q11", text:"Wie unterscheiden Sie eine wirklich falsche Entscheidung von Pech?",
          options:["Urteilslogik neu überprüfen","Entscheidung unter gleichen Bedingungen wiederholen — noch vernünftig?","Schwer zu unterscheiden — normalerweise nach Ergebnis","Erfahrungen anderer in ähnlichen Situationen suchen","Wichtige Unterscheidung aber sehr schwer zu machen"],
          types:["logic_check","repeatability","outcome_bias","reference","important_but_hard"] },
        { id:"q12", text:"Wie akkumuliert sich Ihre Entscheidungserfahrung?",
          options:["Aktiv wichtige Entscheidungen nachbesprechen","Erfahrung akkumuliert sich schrittweise — nicht bewusst organisieren","Mehr aus Entscheidungen anderer lernen","Meiste aus Misserfolgen lernen","Keine systematische Akkumulation"],
          types:["active_review","passive_accumulation","vicarious","failure_learning","no_system"] },
        { id:"q13", text:"Die wichtigste Änderung an Ihrer Entscheidungsfähigkeit wäre:",
          options:["Schneller und entschlossener unter Unsicherheit handeln","Klareres Urteil unter Druck","Langfristige Auswirkungen genauer vorhersehen","Systematischer aus jeder Entscheidung lernen","Urteilsgrenzen klarer kennen"],
          types:["speed_decisiveness","pressure_clarity","foresight","systematic_learning","boundary_awareness"] },
      ]
    },
  ],
};

function calcDecision(answers: Record<string,number>, lang: Lang) {
  const triggerMap = ["info_sufficient","intuition","cost_aware","external","worst_case"];
  const trigger = answers["q1"] !== undefined ? triggerMap[answers["q1"]] : "cost_aware";
  const riskMap = ["loss","omission","uncertainty","explainability","irreversible"];
  const risk = answers["q4"] !== undefined ? riskMap[answers["q4"]] : "uncertainty";
  const executionMap = ["continuous_update","stable","checkpoint","team","blind"];
  const execution = answers["q8"] !== undefined ? executionMap[answers["q8"]] : "checkpoint";
  const attributionMap = ["judgment","execution","external","self_doubt","quick"];
  const attribution = answers["q10"] !== undefined ? attributionMap[answers["q10"]] : "judgment";
  const learningMap = ["active","passive","vicarious","failure","none"];
  const learning = answers["q12"] !== undefined ? learningMap[answers["q12"]] : "passive";
  const growthMap = ["speed","pressure","foresight","systematic","boundary"];
  const growth = answers["q13"] !== undefined ? growthMap[answers["q13"]] : "systematic";
  const reversibility = answers["q6"] !== undefined
    ? ["high","high","high","low","anxiety"][answers["q6"]] : "medium";
  return { trigger, risk, execution, attribution, learning, growth, reversibility };
}

export default function IRM04CheckPage() {
  const router = useRouter();
  const { lang } = useLang();
  const L = (lang==="en"||lang==="de"||lang==="zh") ? lang : "zh";
  const groups = QUESTIONS[L as Lang];
  const [groupIdx, setGroupIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string,number>>({});
  const current = groups[groupIdx];
  const allAnswered = current.questions.every(q => answers[q.id] !== undefined);
  const UI = { zh:{next:"下一组 →",submit:"查看结果 →",back:"← 上一组",g:"第",of:"组，共"}, en:{next:"Next →",submit:"View results →",back:"← Previous",g:"Group ",of:" of "}, de:{next:"Weiter →",submit:"Ergebnisse →",back:"← Zurück",g:"Gruppe ",of:" von "} }[L as Lang];

  const handleNext = () => {
    if (groupIdx < groups.length-1) setGroupIdx(g=>g+1);
    else {
      const r = calcDecision(answers, L as Lang);
      const p = new URLSearchParams({ trigger:r.trigger, risk:r.risk, execution:r.execution, attribution:r.attribution, learning:r.learning, growth:r.growth, reversibility:r.reversibility });
      router.push(`/mirror/irm-04/result?${p.toString()}`);
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="c4-root">
        <div className="c4-prog"><div className="c4-prog-fill" style={{width:`${(groupIdx/groups.length)*100}%`}} /></div>
        <div className="c4-inner">
          <div className="c4-header">
            <div className="c4-gi">
              <span className="c4-gn">{UI.g}{groupIdx+1}{UI.of}{groups.length}</span>
              <span className="c4-gtitle">{current.groupTitle}</span>
            </div>
            <p className="c4-gdesc">{current.groupDesc}</p>
          </div>
          <div className="c4-questions">
            {current.questions.map((q,qi)=>(
              <div key={q.id} className="c4-question">
                <div className="c4-qnum">{String(qi+1).padStart(2,"0")}</div>
                <div className="c4-qbody">
                  <p className="c4-qtext">{q.text}</p>
                  <div className="c4-opts">
                    {q.options.map((opt,oi)=>(
                      <button key={oi} className={`c4-opt ${answers[q.id]===oi?"c4-opt--sel":""}`} onClick={()=>setAnswers(p=>({...p,[q.id]:oi}))}>
                        <span className="c4-oletter">{String.fromCharCode(65+oi)}</span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="c4-nav">
            {groupIdx>0 && <button className="c4-back" onClick={()=>setGroupIdx(g=>g-1)}>{UI.back}</button>}
            <button className={`c4-next ${!allAnswered?"c4-next--dis":""}`} onClick={handleNext} disabled={!allAnswered}>
              {groupIdx<groups.length-1?UI.next:UI.submit}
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
.c4-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif}
.c4-prog{position:fixed;top:0;left:0;right:0;height:3px;background:rgba(255,255,255,.06);z-index:100}
.c4-prog-fill{height:100%;background:#c8a96e;transition:width .4s}
.c4-inner{max-width:680px;margin:0 auto;padding:60px 24px 100px}
.c4-header{margin-bottom:32px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.07)}
.c4-gi{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.c4-gn{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#c8a96e;letter-spacing:.1em}
.c4-gtitle{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#f0f0f8}
.c4-gdesc{font-size:13px;color:#6b7280}
.c4-questions{display:flex;flex-direction:column;gap:32px;margin-bottom:36px}
.c4-question{display:flex;gap:16px}
.c4-qnum{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#4b5563;flex-shrink:0;margin-top:2px;width:20px}
.c4-qbody{flex:1}
.c4-qtext{font-size:14px;color:#f0f0f8;line-height:1.75;margin-bottom:14px}
.c4-opts{display:flex;flex-direction:column;gap:8px}
.c4-opt{display:flex;align-items:flex-start;gap:10px;background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;cursor:pointer;text-align:left;font-size:13px;color:#9ca3af;line-height:1.6;transition:all .15s;font-family:'DM Sans',sans-serif}
.c4-opt:hover{border-color:rgba(200,169,110,.3);color:#f0f0f8}
.c4-opt--sel{border-color:#c8a96e;background:rgba(200,169,110,.08);color:#f0f0f8}
.c4-oletter{font-family:'Syne',sans-serif;font-size:10px;font-weight:800;color:#c8a96e;flex-shrink:0;margin-top:2px;width:14px}
.c4-nav{display:flex;justify-content:space-between;align-items:center;gap:12px}
.c4-back{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;background:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;cursor:pointer}
.c4-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#09090f;background:#c8a96e;border:none;padding:13px 28px;border-radius:12px;cursor:pointer;margin-left:auto}
.c4-next:hover{background:#d4b896}
.c4-next--dis{opacity:.35;cursor:not-allowed;pointer-events:none}
`;
