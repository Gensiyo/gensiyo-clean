"use client";

import { IrmCheckEngine } from "@/components/mirror/IrmCheckEngine";
import type { Lang } from "@/lib/lang";

const groups = {
  en: [
    { num:"01", title:"Action Trigger", subtitle:"What has to be true before you can move. Not what you think should be true — what actually is.",
      questions: [
        { id:"q1", text:"Recall an important decision you made under uncertainty. What finally allowed you to act?", type:"single" as const, options:[
          {value:"data",label:"I had gathered enough data to support a defensible judgment"},
          {value:"cost",label:"The cost of waiting started to exceed the cost of deciding with less"},
          {value:"gut",label:"My intuition became strong enough to trust"},
          {value:"push",label:"External circumstances required it — I had no more time"},
          {value:"worst",label:"I found a worst-case scenario I could accept — then I moved"},
        ]},
        { id:"q2", text:"Before an important decision, which internal step do you typically need to complete?", type:"single" as const, options:[
          {value:"write",label:"Write out or organize all options and reasoning clearly"},
          {value:"discuss",label:"Discuss it with a trusted person — hear an outside view"},
          {value:"quiet",label:"Give myself quiet time alone to think it through"},
          {value:"feel",label:"Sit with each option and feel which one leaves me more settled"},
          {value:"deadline",label:"Set a hard deadline and force myself to decide by then"},
        ]},
        { id:"q3", text:"You most often delay a decision when:", type:"single" as const, options:[
          {value:"info",label:"The information still feels insufficient"},
          {value:"conflict",label:"I have significant internal tension that hasn't resolved"},
          {value:"risk",label:"The risk feels too large — I need more time to assess"},
          {value:"timing",label:"I'm waiting for a better moment or circumstance"},
          {value:"avoid",label:"I already know the answer but I'm not ready to face it"},
        ]},
      ],
    },
    { num:"02", title:"Risk Perception", subtitle:"How you actually process risk — not the version you'd describe in an interview.",
      questions: [
        { id:"q4", text:"Which type of risk is harder for you to accept?", type:"single" as const, options:[
          {value:"loss",label:"Making a wrong decision — causing actual damage or loss"},
          {value:"miss",label:"Not making a right decision — missing an opportunity"},
          {value:"uncert",label:"Not being able to predict the outcome — operating in pure uncertainty"},
          {value:"explain",label:"Making a decision I can't explain or justify to others"},
          {value:"irrevers",label:"Making a decision I cannot undo — losing the ability to course-correct"},
        ]},
        { id:"q5", text:"How do you distinguish a risk worth taking from one that isn't?", type:"single" as const, options:[
          {value:"calc",label:"Calculate expected value — weigh probable gains against probable losses"},
          {value:"worst2",label:"Assess whether I can survive the worst case — if yes, proceed"},
          {value:"control",label:"Check if the risk is within my sphere of influence or control"},
          {value:"hist",label:"Reference historical precedent — what happened in similar situations"},
          {value:"gut2",label:"Rely primarily on intuition and felt sense"},
        ]},
        { id:"q6", text:"For irreversible decisions, your approach compared to reversible ones is:", type:"single" as const, options:[
          {value:"more",label:"Significantly more careful — I allocate substantially more time and attention"},
          {value:"outside",label:"I seek considerably more external input and validation"},
          {value:"reverse",label:"I try to find ways to make the decision more reversible before committing"},
          {value:"same",label:"Largely the same — I don't consciously differentiate much"},
          {value:"stress",label:"Irreversible decisions create significant anxiety regardless of the stakes"},
        ]},
      ],
    },
    { num:"03", title:"Uncertainty Navigation", subtitle:"The moment when the map runs out. What you actually do.",
      questions: [
        { id:"q7", text:"When you must act with seriously incomplete information, you primarily rely on:", type:"single" as const, options:[
          {value:"expertise",label:"My professional judgment and accumulated experience"},
          {value:"downside",label:"My assessment of the worst case and my preparation for it"},
          {value:"intuition",label:"My intuition and felt sense of the situation"},
          {value:"trusted",label:"The opinion of someone I deeply trust"},
          {value:"logic2",label:"Basic logical inference and first principles"},
        ]},
        { id:"q8", text:"While executing a decision, when new information arrives, you:", type:"single" as const, options:[
          {value:"update",label:"Continuously update my judgment and adjust course as needed"},
          {value:"stay",label:"Maintain the original plan unless something major changes"},
          {value:"checkpoints",label:"Set specific review checkpoints and reassess at those intervals"},
          {value:"feedback",label:"Rely on execution team feedback rather than my own re-analysis"},
          {value:"hard",label:"Find it genuinely hard to process new information objectively while in execution"},
        ]},
        { id:"q9", text:"You know a decision needs to be revised when:", type:"single" as const, options:[
          {value:"metrics",label:"Performance data shows clear deviation from expected outcomes"},
          {value:"feel",label:"My intuition signals that something is wrong before the data shows it"},
          {value:"assumption",label:"A key assumption I relied on is proven false"},
          {value:"context",label:"The external environment has shifted fundamentally"},
          {value:"late",label:"I usually recognize it later than I should — I tend to hold on too long"},
        ]},
      ],
    },
    { num:"04", title:"Post-Decision Calibration", subtitle:"What you do after the outcome arrives — this is where most learning is lost.",
      questions: [
        { id:"q10", text:"When a decision produces a worse outcome than you expected, your first response is:", type:"single" as const, options:[
          {value:"analyze",label:"Analyze which judgment step went wrong"},
          {value:"exec",label:"Review whether the execution was flawed rather than the decision"},
          {value:"external",label:"Consider what external factors I couldn't have anticipated"},
          {value:"doubt",label:"Experience self-doubt — begin questioning my overall judgment ability"},
          {value:"forward",label:"Accept it and move quickly to the next thing"},
        ]},
        { id:"q11", text:"How do you tell the difference between a decision that was wrong and one that was right but unlucky?", type:"single" as const, options:[
          {value:"logic3",label:"Re-examine whether the logic held given what I knew at the time"},
          {value:"repeat",label:"Ask whether I would make the same decision again in identical conditions"},
          {value:"hard2",label:"Honestly difficult — I tend to judge by results"},
          {value:"compare",label:"Compare with others who faced similar situations — use that as a benchmark"},
          {value:"important",label:"I know this distinction matters, but I find it hard to apply consistently"},
        ]},
        { id:"q12", text:"How do your decision experiences accumulate into capability over time?", type:"single" as const, options:[
          {value:"active",label:"I actively review important decisions — I keep records of judgments and outcomes"},
          {value:"passive",label:"Experience accumulates gradually — I don't deliberately organize it"},
          {value:"others",label:"I learn more from observing others' decisions than my own"},
          {value:"failures",label:"I learn most from failures — successes tell me less"},
          {value:"none",label:"I don't systematically accumulate decision experience"},
        ]},
      ],
    },
  ],
  de: [
    { num:"01", title:"Handlungsauslöser", subtitle:"Was wahr sein muss bevor Sie handeln können.",
      questions: [
        { id:"q1", text:"Erinnern Sie sich an eine wichtige Entscheidung die Sie unter Unsicherheit getroffen haben. Was ermöglichte Ihnen schließlich zu handeln?", type:"single" as const, options:[
          {value:"data",label:"Ich hatte genug Daten gesammelt um ein vertretbares Urteil zu unterstützen"},
          {value:"cost",label:"Die Kosten des Wartens begannen die Kosten der Entscheidung mit weniger zu übersteigen"},
          {value:"gut",label:"Meine Intuition wurde stark genug um ihr zu vertrauen"},
          {value:"push",label:"Externe Umstände erforderten es — ich hatte keine Zeit mehr"},
          {value:"worst",label:"Ich fand ein Worst-Case-Szenario das ich akzeptieren konnte — dann handelte ich"},
        ]},
        { id:"q2", text:"Welchen internen Schritt müssen Sie typischerweise vor einer wichtigen Entscheidung abschließen?", type:"single" as const, options:[
          {value:"write",label:"Alle Optionen und Begründungen klar aufschreiben oder organisieren"},
          {value:"discuss",label:"Mit einer vertrauenswürdigen Person besprechen — eine Außenperspektive hören"},
          {value:"quiet",label:"Mir ruhige Zeit allein geben um es durchzudenken"},
          {value:"feel",label:"Mit jeder Option sitzen und fühlen welche mich mehr zur Ruhe bringt"},
          {value:"deadline",label:"Eine harte Frist setzen und mich zwingen bis dahin zu entscheiden"},
        ]},
        { id:"q3", text:"Sie verzögern eine Entscheidung am häufigsten wenn:", type:"single" as const, options:[
          {value:"info",label:"Die Informationen noch unzureichend erscheinen"},
          {value:"conflict",label:"Ich erhebliche innere Spannung habe die sich nicht aufgelöst hat"},
          {value:"risk",label:"Das Risiko zu groß erscheint"},
          {value:"timing",label:"Ich auf einen besseren Moment oder Umstand warte"},
          {value:"avoid",label:"Ich bereits die Antwort kenne aber nicht bereit bin sie zu akzeptieren"},
        ]},
      ],
    },
    { num:"02", title:"Risikowahrnehmung", subtitle:"Wie Sie Risiken tatsächlich verarbeiten.",
      questions: [
        { id:"q4", text:"Welche Art von Risiko fällt Ihnen schwerer zu akzeptieren?", type:"single" as const, options:[
          {value:"loss",label:"Eine falsche Entscheidung treffen — tatsächlichen Schaden oder Verlust verursachen"},
          {value:"miss",label:"Keine richtige Entscheidung treffen — eine Chance verpassen"},
          {value:"uncert",label:"Das Ergebnis nicht vorhersagen können — in reiner Unsicherheit arbeiten"},
          {value:"explain",label:"Eine Entscheidung treffen die ich nicht erklären oder rechtfertigen kann"},
          {value:"irrevers",label:"Eine Entscheidung treffen die ich nicht rückgängig machen kann"},
        ]},
        { id:"q5", text:"Wie unterscheiden Sie ein Risiko das es wert ist einzugehen von einem das es nicht ist?", type:"single" as const, options:[
          {value:"calc",label:"Erwarteten Wert berechnen — wahrscheinliche Gewinne gegen wahrscheinliche Verluste abwägen"},
          {value:"worst2",label:"Beurteilen ob ich den schlimmsten Fall überleben kann — wenn ja weitermachen"},
          {value:"control",label:"Prüfen ob das Risiko in meinem Einflussbereich liegt"},
          {value:"hist",label:"Historischen Präzedenzfall heranziehen"},
          {value:"gut2",label:"Primär auf Intuition und Bauchgefühl verlassen"},
        ]},
        { id:"q6", text:"Bei irreversiblen Entscheidungen im Vergleich zu reversiblen:", type:"single" as const, options:[
          {value:"more",label:"Wesentlich vorsichtiger — ich investiere erheblich mehr Zeit und Aufmerksamkeit"},
          {value:"outside",label:"Ich suche deutlich mehr externen Input und Validierung"},
          {value:"reverse",label:"Ich versuche Wege zu finden die Entscheidung reversibler zu machen"},
          {value:"same",label:"Weitgehend gleich — ich unterscheide bewusst nicht viel"},
          {value:"stress",label:"Irreversible Entscheidungen erzeugen unabhängig von den Einsätzen erhebliche Angst"},
        ]},
      ],
    },
    { num:"03", title:"Unsicherheitsnavigation", subtitle:"Der Moment wenn die Karte aufhört. Was Sie wirklich tun.",
      questions: [
        { id:"q7", text:"Wenn Sie mit ernsthaft unvollständigen Informationen handeln müssen verlassen Sie sich hauptsächlich auf:", type:"single" as const, options:[
          {value:"expertise",label:"Mein professionelles Urteil und akkumulierte Erfahrung"},
          {value:"downside",label:"Meine Einschätzung des schlimmsten Falls und meine Vorbereitung darauf"},
          {value:"intuition",label:"Meine Intuition und mein Gefühl für die Situation"},
          {value:"trusted",label:"Die Meinung von jemandem dem ich tief vertraue"},
          {value:"logic2",label:"Grundlegende logische Schlussfolgerung und erste Prinzipien"},
        ]},
        { id:"q8", text:"Während der Ausführung einer Entscheidung wenn neue Informationen ankommen:", type:"single" as const, options:[
          {value:"update",label:"Kontinuierlich mein Urteil aktualisieren und den Kurs nach Bedarf anpassen"},
          {value:"stay",label:"Den ursprünglichen Plan beibehalten außer bei etwas Wesentlichem"},
          {value:"checkpoints",label:"Spezifische Überprüfungspunkte setzen und in diesen Abständen neu bewerten"},
          {value:"feedback",label:"Auf Feedback des Ausführungsteams statt auf meine eigene Neuanalyse verlassen"},
          {value:"hard",label:"Es wirklich schwer finden neue Informationen objektiv zu verarbeiten während in der Ausführung"},
        ]},
        { id:"q9", text:"Sie wissen dass eine Entscheidung überarbeitet werden muss wenn:", type:"single" as const, options:[
          {value:"metrics",label:"Leistungsdaten klare Abweichung von erwarteten Ergebnissen zeigen"},
          {value:"feel",label:"Meine Intuition signalisiert dass etwas falsch ist bevor die Daten es zeigen"},
          {value:"assumption",label:"Eine wichtige Annahme auf die ich mich gestützt habe als falsch erwiesen wird"},
          {value:"context",label:"Das externe Umfeld sich grundlegend verändert hat"},
          {value:"late",label:"Ich erkenne es meist später als ich sollte — ich halte tendenziell zu lange fest"},
        ]},
      ],
    },
    { num:"04", title:"Post-Entscheidungs-Kalibrierung", subtitle:"Was Sie tun nachdem das Ergebnis eintrifft — hier geht das meiste Lernen verloren.",
      questions: [
        { id:"q10", text:"Wenn eine Entscheidung ein schlechteres Ergebnis produziert als erwartet ist Ihre erste Reaktion:", type:"single" as const, options:[
          {value:"analyze",label:"Analysieren welcher Urteilsschritt falsch gelaufen ist"},
          {value:"exec",label:"Prüfen ob die Ausführung fehlerhaft war statt die Entscheidung"},
          {value:"external",label:"Externe Faktoren berücksichtigen die ich nicht hätte vorhersehen können"},
          {value:"doubt",label:"Selbstzweifel erleben — beginnen meine gesamte Urteilsfähigkeit zu hinterfragen"},
          {value:"forward",label:"Es akzeptieren und schnell zur nächsten Sache übergehen"},
        ]},
        { id:"q11", text:"Wie unterscheiden Sie zwischen einer falschen Entscheidung und einer richtigen die Pech hatte?", type:"single" as const, options:[
          {value:"logic3",label:"Erneut prüfen ob die Logik angesichts meines damaligen Wissens stand"},
          {value:"repeat",label:"Fragen ob ich unter identischen Bedingungen dieselbe Entscheidung wieder treffen würde"},
          {value:"hard2",label:"Ehrlich gesagt schwierig — ich neige dazu nach Ergebnissen zu urteilen"},
          {value:"compare",label:"Mit anderen vergleichen die ähnliche Situationen hatten"},
          {value:"important",label:"Ich weiß dass diese Unterscheidung wichtig ist aber finde sie schwer konsequent anzuwenden"},
        ]},
        { id:"q12", text:"Wie akkumulieren Ihre Entscheidungserfahrungen im Laufe der Zeit zu Kompetenz?", type:"single" as const, options:[
          {value:"active",label:"Ich überprüfe aktiv wichtige Entscheidungen — ich führe Aufzeichnungen"},
          {value:"passive",label:"Erfahrung akkumuliert sich allmählich — ich organisiere sie nicht bewusst"},
          {value:"others",label:"Ich lerne mehr durch Beobachtung der Entscheidungen anderer als meiner eigenen"},
          {value:"failures",label:"Ich lerne am meisten aus Misserfolgen — Erfolge sagen mir weniger"},
          {value:"none",label:"Ich akkumuliere keine Entscheidungserfahrung systematisch"},
        ]},
      ],
    },
  ],
  zh: [
    { num:"01", title:"行动触发机制", subtitle:"你行动之前必须成立什么。不是你认为应该成立的——而是实际成立的。",
      questions: [
        { id:"q1", text:"回想一个你在不确定中做出的重要决定。最终是什么让你行动了？", type:"single" as const, options:[
          {value:"data",label:"我收集到了足够的数据来支持可以辩护的判断"},
          {value:"cost",label:"等待的成本开始超过以较少信息决策的成本"},
          {value:"gut",label:"我的直觉变得足够强烈，可以信任了"},
          {value:"push",label:"外部情况要求行动——我没有更多时间了"},
          {value:"worst",label:"我找到了一个我可以接受的最坏情况——然后我行动了"},
        ]},
        { id:"q2", text:"在重要决定之前，你通常需要完成哪个内部步骤？", type:"single" as const, options:[
          {value:"write",label:"把所有选项和理由写下来或整理清楚"},
          {value:"discuss",label:"和信任的人讨论——听听外部视角"},
          {value:"quiet",label:"给自己一段安静的独处时间深入思考"},
          {value:"feel",label:"感受每个选项，看哪个让我更平静"},
          {value:"deadline",label:"设定一个截止时间，强迫自己决定"},
        ]},
        { id:"q3", text:"你最常在什么情况下推迟一个决定？", type:"single" as const, options:[
          {value:"info",label:"信息还感觉不够充分"},
          {value:"conflict",label:"我有明显的内部冲突还没有解决"},
          {value:"risk",label:"风险感觉太大——我需要更多时间评估"},
          {value:"timing",label:"我在等待一个更好的时机或情况"},
          {value:"avoid",label:"我已经知道答案，但还没准备好面对它"},
        ]},
      ],
    },
    { num:"02", title:"风险感知结构", subtitle:"你实际上如何处理风险——不是你在面试中会描述的版本。",
      questions: [
        { id:"q4", text:"哪种风险对你来说更难接受？", type:"single" as const, options:[
          {value:"loss",label:"做了一个错误的决定——造成实际损失或伤害"},
          {value:"miss",label:"没有做一个正确的决定——错过了机会"},
          {value:"uncert",label:"无法预测结果——在纯粹的不确定性中运作"},
          {value:"explain",label:"做了一个我无法向别人解释或证明的决定"},
          {value:"irrevers",label:"做了一个我无法撤销的决定——失去纠错能力"},
        ]},
        { id:"q5", text:"你如何区分值得承担的风险和不值得的风险？", type:"single" as const, options:[
          {value:"calc",label:"计算预期价值——权衡可能的收益与损失"},
          {value:"worst2",label:"评估我是否能承受最坏情况——如果可以，就继续"},
          {value:"control",label:"检查风险是否在我的影响范围内"},
          {value:"hist",label:"参考历史先例——类似情况下发生了什么"},
          {value:"gut2",label:"主要依赖直觉和感受"},
        ]},
        { id:"q6", text:"对于不可逆的决定，与可逆决定相比，你的处理方式是：", type:"single" as const, options:[
          {value:"more",label:"明显更谨慎——我分配了更多的时间和注意力"},
          {value:"outside",label:"我寻求更多的外部意见和验证"},
          {value:"reverse",label:"我尝试找到让决定变得更可逆的方法再做决定"},
          {value:"same",label:"基本相同——我没有刻意区分太多"},
          {value:"stress",label:"不可逆的决定无论风险大小都会产生显著的焦虑"},
        ]},
      ],
    },
    { num:"03", title:"不确定性导航", subtitle:"当地图结束的时刻。你实际上做什么。",
      questions: [
        { id:"q7", text:"当你必须在信息严重不足的情况下行动时，你主要依赖：", type:"single" as const, options:[
          {value:"expertise",label:"我的专业判断和积累的经验"},
          {value:"downside",label:"我对最坏情况的评估和对它的准备"},
          {value:"intuition",label:"我的直觉和对情况的感受"},
          {value:"trusted",label:"我深度信任的人的意见"},
          {value:"logic2",label:"基本逻辑推断和第一性原理"},
        ]},
        { id:"q8", text:"在执行决定的过程中，当新信息到来时，你会：", type:"single" as const, options:[
          {value:"update",label:"持续更新我的判断，根据需要调整方向"},
          {value:"stay",label:"维持原计划，除非发生重大变化"},
          {value:"checkpoints",label:"设定特定的检查节点，在那些间隔重新评估"},
          {value:"feedback",label:"依赖执行团队的反馈而不是我自己的重新分析"},
          {value:"hard",label:"在执行中客观处理新信息确实很难"},
        ]},
        { id:"q9", text:"你知道一个决定需要修正，是因为：", type:"single" as const, options:[
          {value:"metrics",label:"绩效数据显示与预期结果的明显偏差"},
          {value:"feel",label:"我的直觉在数据显示之前就发出了信号"},
          {value:"assumption",label:"我依赖的一个关键假设被证明是错误的"},
          {value:"context",label:"外部环境发生了根本性的变化"},
          {value:"late",label:"我通常比应该的更晚认识到——我倾向于坚持太久"},
        ]},
      ],
    },
    { num:"04", title:"决策后校准", subtitle:"结果来临后你做什么——这是大多数学习被浪费的地方。",
      questions: [
        { id:"q10", text:"当一个决定产生比预期更差的结果时，你的第一反应是：", type:"single" as const, options:[
          {value:"analyze",label:"分析哪个判断步骤出了问题"},
          {value:"exec",label:"检查是执行有问题而不是决策本身"},
          {value:"external",label:"考虑我无法预见的外部因素"},
          {value:"doubt",label:"产生自我怀疑——开始质疑我整体的判断能力"},
          {value:"forward",label:"接受它，快速转向下一件事"},
        ]},
        { id:"q11", text:"你如何区分一个错误的决定和一个正确但运气不好的决定？", type:"single" as const, options:[
          {value:"logic3",label:"重新审视逻辑在我当时知道的情况下是否成立"},
          {value:"repeat",label:"问自己在相同条件下是否会再次做出同样的决定"},
          {value:"hard2",label:"老实说很难——我倾向于按结果来判断"},
          {value:"compare",label:"与面临类似情况的其他人比较——以此为基准"},
          {value:"important",label:"我知道这个区分很重要，但发现很难一贯地应用"},
        ]},
        { id:"q12", text:"你的决策经历如何随时间积累成能力？", type:"single" as const, options:[
          {value:"active",label:"我主动复盘重要决策——我保留判断和结果的记录"},
          {value:"passive",label:"经验逐渐积累——我不刻意整理它"},
          {value:"others",label:"我通过观察别人的决策比自己的学到更多"},
          {value:"failures",label:"我从失败中学到最多——成功告诉我的更少"},
          {value:"none",label:"我没有系统性地积累决策经验"},
        ]},
      ],
    },
  ],
};

function analyzeDecision(answers: Record<string, string>, _lang: Lang): Record<string, string> {
  const triggerMap: Record<string,string> = {data:"data_driven",cost:"cost_aware",gut:"intuitive",push:"reactive",worst:"risk_anchored"};
  const riskMap: Record<string,string> = {loss:"loss_averse",miss:"opportunity_averse",uncert:"uncertainty_averse",explain:"accountability_driven",irrevers:"irreversibility_sensitive"};
  const calibMap: Record<string,string> = {update:"continuous",stay:"stable",checkpoints:"structured",feedback:"delegated",hard:"execution_blind"};
  const accMap: Record<string,string> = {active:"systematic",passive:"organic",others:"observational",failures:"failure_driven",none:"minimal"};
  const riskThreshMap: Record<string,string> = {more:"90",outside:"75",reverse:"65",same:"50",stress:"40"};

  return {
    triggerType: triggerMap[answers.q1]||"data_driven",
    primaryRiskSensitivity: riskMap[answers.q4]||"loss_averse",
    dynamicAdjustment: calibMap[answers.q8]||"structured",
    accumulationPattern: accMap[answers.q12]||"organic",
    reversibilityScore: riskThreshMap[answers.q6]||"55",
    delayPattern: answers.q3||"info",
  };
}

export default function IRM04CheckPage() {
  return (
    <IrmCheckEngine
      irmId="irm-04"
      resultPath="/mirror/irm-04/result"
      groups={groups}
      analyzeAnswers={analyzeDecision}
    />
  );
}


