"use client";

import { IrmCheckEngine } from "@/components/mirror/IrmCheckEngine";
import type { Lang } from "@/lib/lang";

const groups = {
  en: [
    { num:"01", title:"Information Preferences", subtitle:"What you naturally trust — and what you don't. Neither is neutral.",
      questions: [
        { id:"q1", text:"When making important judgments, you most trust:", type:"single" as const, options:[
          {value:"data",label:"Data and statistics — numbers give me something reliable to hold"},
          {value:"cases",label:"Cases and stories — real examples tell me what actually happens"},
          {value:"expert",label:"Expert opinion — people with more experience than me"},
          {value:"gut",label:"My own intuition — I trust what I feel about a situation"},
          {value:"logic",label:"Logical reasoning — a coherent argument I can follow step by step"},
        ]},
        { id:"q2", text:"What kind of information do you most easily discount or underweight?", type:"single" as const, options:[
          {value:"counter",label:"Information that contradicts my current expectation"},
          {value:"unfam",label:"Perspectives from fields I'm not familiar with"},
          {value:"nocase",label:"Abstract theories without concrete examples to support them"},
          {value:"src",label:"Information from sources I don't fully trust"},
          {value:"minority",label:"Minority views that go against the majority"},
        ]},
        { id:"q3", text:"When you receive large amounts of conflicting information, your first response is:", type:"single" as const, options:[
          {value:"anchor",label:"Find the most reliable source and use it as an anchor"},
          {value:"pattern",label:"Look for the common pattern beneath the contradictions"},
          {value:"slow",label:"Feel overwhelmed — my judgment slows significantly"},
          {value:"gut2",label:"Trust my gut and stop processing further"},
          {value:"wait",label:"Suspend judgment and wait for the picture to clarify"},
        ]},
      ],
    },
    { num:"02", title:"Bias Detection", subtitle:"The filters you don't know you're running. This group makes them visible.",
      questions: [
        { id:"q4", text:"When you've already formed an initial judgment and receive supporting evidence, you typically:", type:"single" as const, options:[
          {value:"confirm",label:"Feel validated — it strengthens my confidence in the judgment"},
          {value:"neutral",label:"Note it neutrally — I don't let it significantly shift my certainty"},
          {value:"skeptic",label:"Actively look for counterexamples — I know I might be confirming my bias"},
          {value:"integrate",label:"Integrate it carefully while staying open to contrary signals"},
          {value:"unaware",label:"I haven't paid much attention to this pattern in myself"},
        ]},
        { id:"q5", text:"You are most easily influenced by information presented as:", type:"single" as const, options:[
          {value:"stat",label:"Specific numbers and percentages"},
          {value:"story",label:"Vivid personal stories and case examples"},
          {value:"auth",label:"Endorsed by recognized authorities or institutions"},
          {value:"similar",label:"Similar to situations I've personally experienced"},
          {value:"argument",label:"A tightly constructed logical argument"},
        ]},
        { id:"q6", text:"Recall a time when you later discovered you had missed an important signal. Why did you miss it?", type:"single" as const, options:[
          {value:"expect",label:"It contradicted my expectation — I instinctively discounted it"},
          {value:"source2",label:"It came from a source I didn't fully respect"},
          {value:"noise",label:"There was too much information — it got buried"},
          {value:"vague",label:"It was too vague or abstract — I didn't know what to do with it"},
          {value:"pressure",label:"I was under pressure at the time — my processing capacity was reduced"},
        ]},
      ],
    },
    { num:"03", title:"Integration Capacity", subtitle:"How you build judgment from complex, often contradictory inputs.",
      questions: [
        { id:"q7", text:"When integrating information from very different domains, you tend to:", type:"single" as const, options:[
          {value:"anchor2",label:"Find a master framework and fit everything else into it"},
          {value:"parallel",label:"Hold multiple views in parallel and use intuition to decide"},
          {value:"sequence",label:"Sort first, analyze each, then synthesize at the end"},
          {value:"tension",label:"Find the core tension point and work outward from there"},
          {value:"stuck",label:"Often get stuck — integration is genuinely hard for me"},
        ]},
        { id:"q8", text:"When information is incomplete, you know it's time to act when:", type:"single" as const, options:[
          {value:"data2",label:"I have enough data to support a reasonable judgment"},
          {value:"cost",label:"The cost of waiting exceeds the cost of deciding with less information"},
          {value:"sense",label:"My intuition tells me the moment is right"},
          {value:"push",label:"External pressure requires it — someone or something forces my hand"},
          {value:"certain",label:"I wait until I feel substantially more certain — I act late more often than early"},
        ]},
        { id:"q9", text:"Describe a moment when you had to make a judgment with very incomplete information. How did you handle it?", type:"open" as const, options:[] },
      ],
    },
    { num:"04", title:"Meta-Information Awareness", subtitle:"Your awareness of your own information processing — the rarest cognitive skill.",
      questions: [
        { id:"q10", text:"Do you actively seek out evidence that contradicts your current judgment?", type:"single" as const, options:[
          {value:"yes",label:"Yes — it's a deliberate habit I maintain before important decisions"},
          {value:"sometimes",label:"Sometimes — especially before high-stakes decisions"},
          {value:"rarely",label:"Rarely — unless someone else raises it"},
          {value:"no",label:"Not really — I tend to deepen my existing view rather than challenge it"},
          {value:"know",label:"I know I should, but I struggle to do it consistently in practice"},
        ]},
        { id:"q11", text:"When you realize your judgment may have been influenced by your emotional state, you:", type:"single" as const, options:[
          {value:"pause",label:"Pause — and deliberately re-examine the judgment after the emotion settles"},
          {value:"flag",label:"Flag the emotional factor and continue with extra caution"},
          {value:"discuss",label:"Talk it through with someone I trust to get an outside view"},
          {value:"after2",label:"Usually only realize it in retrospect — in the moment I can't see it"},
          {value:"accept",label:"Accept it — emotion is part of the information, not a distortion of it"},
        ]},
        { id:"q12", text:"Your information processing tends to break down most under:", type:"single" as const, options:[
          {value:"time",label:"Time pressure — fast decisions compromise my processing quality"},
          {value:"overload",label:"Information overload — too much to filter effectively"},
          {value:"personal",label:"Personal stakes — when the outcome matters greatly to me"},
          {value:"unfam2",label:"Unfamiliar domains — I don't know what signals to weight"},
          {value:"social",label:"Social pressure — others' views disproportionately influence my processing"},
        ]},
      ],
    },
  ],
  de: [
    { num:"01", title:"Informationspräferenzen", subtitle:"Was Sie natürlich vertrauen — und was nicht.",
      questions: [
        { id:"q1", text:"Bei wichtigen Urteilen vertrauen Sie am meisten:", type:"single" as const, options:[
          {value:"data",label:"Daten und Statistiken — Zahlen geben mir etwas Verlässliches"},
          {value:"cases",label:"Fälle und Geschichten — echte Beispiele zeigen was wirklich passiert"},
          {value:"expert",label:"Expertenmeinung — Menschen mit mehr Erfahrung als ich"},
          {value:"gut",label:"Meiner eigenen Intuition — ich vertraue meinem Gefühl"},
          {value:"logic",label:"Logischem Denken — einem kohärenten Argument"},
        ]},
        { id:"q2", text:"Welche Art von Informationen ignorieren oder untergewichten Sie am leichtesten?", type:"single" as const, options:[
          {value:"counter",label:"Informationen die meiner aktuellen Erwartung widersprechen"},
          {value:"unfam",label:"Perspektiven aus Bereichen die mir nicht vertraut sind"},
          {value:"nocase",label:"Abstrakte Theorien ohne konkrete Beispiele"},
          {value:"src",label:"Informationen aus Quellen denen ich nicht vollständig vertraue"},
          {value:"minority",label:"Minderheitsmeinungen die gegen die Mehrheit gehen"},
        ]},
        { id:"q3", text:"Wenn Sie große Mengen widersprüchlicher Informationen erhalten ist Ihre erste Reaktion:", type:"single" as const, options:[
          {value:"anchor",label:"Die zuverlässigste Quelle finden und als Anker nutzen"},
          {value:"pattern",label:"Das gemeinsame Muster unter den Widersprüchen suchen"},
          {value:"slow",label:"Sich überwältigt fühlen — mein Urteil verlangsamt sich erheblich"},
          {value:"gut2",label:"Meinem Bauchgefühl vertrauen und aufhören zu verarbeiten"},
          {value:"wait",label:"Das Urteil aussetzen und warten bis das Bild klarer wird"},
        ]},
      ],
    },
    { num:"02", title:"Verzerrungserkennung", subtitle:"Die Filter die Sie unbewusst anwenden.",
      questions: [
        { id:"q4", text:"Wenn Sie bereits ein erstes Urteil gebildet haben und dann unterstützende Beweise erhalten:", type:"single" as const, options:[
          {value:"confirm",label:"Sich bestätigt fühlen — es stärkt mein Vertrauen in das Urteil"},
          {value:"neutral",label:"Es neutral registrieren — ohne wesentliche Verschiebung meiner Gewissheit"},
          {value:"skeptic",label:"Aktiv nach Gegenbeispielen suchen — ich weiß dass ich voreingenommen sein könnte"},
          {value:"integrate",label:"Es sorgfältig integrieren während ich für gegenteilige Signale offen bleibe"},
          {value:"unaware",label:"Ich habe diesem Muster in mir nicht viel Aufmerksamkeit geschenkt"},
        ]},
        { id:"q5", text:"Sie werden am leichtesten durch Informationen beeinflusst die präsentiert werden als:", type:"single" as const, options:[
          {value:"stat",label:"Spezifische Zahlen und Prozentsätze"},
          {value:"story",label:"Lebhafte persönliche Geschichten und Fallbeispiele"},
          {value:"auth",label:"Von anerkannten Autoritäten oder Institutionen gebilligt"},
          {value:"similar",label:"Ähnlich wie Situationen die ich persönlich erlebt habe"},
          {value:"argument",label:"Ein straff konstruiertes logisches Argument"},
        ]},
        { id:"q6", text:"Erinnern Sie sich an eine Zeit als Sie ein wichtiges Signal verpasst hatten. Warum?", type:"single" as const, options:[
          {value:"expect",label:"Es widersprach meiner Erwartung — ich habe es instinktiv abgewertet"},
          {value:"source2",label:"Es kam von einer Quelle die ich nicht voll respektierte"},
          {value:"noise",label:"Es gab zu viele Informationen — es wurde begraben"},
          {value:"vague",label:"Es war zu vage oder abstrakt"},
          {value:"pressure",label:"Ich stand damals unter Druck — meine Verarbeitungskapazität war reduziert"},
        ]},
      ],
    },
    { num:"03", title:"Integrationskapazität", subtitle:"Wie Sie aus komplexen oft widersprüchlichen Inputs Urteil aufbauen.",
      questions: [
        { id:"q7", text:"Beim Integrieren von Informationen aus sehr verschiedenen Bereichen tendieren Sie dazu:", type:"single" as const, options:[
          {value:"anchor2",label:"Einen Hauptrahmen zu finden und alles andere darin einzupassen"},
          {value:"parallel",label:"Mehrere Ansichten parallel zu halten und Intuition zur Entscheidung zu nutzen"},
          {value:"sequence",label:"Zuerst zu sortieren jeden zu analysieren dann am Ende zu synthetisieren"},
          {value:"tension",label:"Den zentralen Spannungspunkt zu finden und von dort aus zu arbeiten"},
          {value:"stuck",label:"Oft stecken zu bleiben — Integration ist wirklich schwer für mich"},
        ]},
        { id:"q8", text:"Wenn Informationen unvollständig sind wissen Sie dass es Zeit zum Handeln ist wenn:", type:"single" as const, options:[
          {value:"data2",label:"Ich genug Daten habe um ein vernünftiges Urteil zu unterstützen"},
          {value:"cost",label:"Die Kosten des Wartens die Kosten des Entscheidens mit weniger Information übersteigen"},
          {value:"sense",label:"Meine Intuition mir sagt dass der Moment richtig ist"},
          {value:"push",label:"Externer Druck es erfordert"},
          {value:"certain",label:"Ich warte bis ich wesentlich sicherer bin — ich handle oft spät"},
        ]},
        { id:"q9", text:"Beschreiben Sie einen Moment in dem Sie mit sehr unvollständigen Informationen urteilen mussten. Wie haben Sie damit umgegangen?", type:"open" as const, options:[] },
      ],
    },
    { num:"04", title:"Meta-Informationsbewusstsein", subtitle:"Ihr Bewusstsein für Ihre eigene Informationsverarbeitung.",
      questions: [
        { id:"q10", text:"Suchen Sie aktiv nach Beweisen die Ihrem aktuellen Urteil widersprechen?", type:"single" as const, options:[
          {value:"yes",label:"Ja — es ist eine bewusste Gewohnheit vor wichtigen Entscheidungen"},
          {value:"sometimes",label:"Manchmal — besonders vor hochriskanten Entscheidungen"},
          {value:"rarely",label:"Selten — außer wenn jemand anderes es aufwirft"},
          {value:"no",label:"Nicht wirklich — ich vertiefe eher meine bestehende Sichtweise"},
          {value:"know",label:"Ich weiß dass ich sollte aber ich kämpfe darum es konsequent zu tun"},
        ]},
        { id:"q11", text:"Wenn Sie erkennen dass Ihr Urteil von Ihrem emotionalen Zustand beeinflusst wurde:", type:"single" as const, options:[
          {value:"pause",label:"Pausieren — das Urteil bewusst neu prüfen nachdem die Emotion sich gesetzt hat"},
          {value:"flag",label:"Den emotionalen Faktor markieren und mit extra Vorsicht fortfahren"},
          {value:"discuss",label:"Mit jemandem besprechen dem ich vertraue"},
          {value:"after2",label:"Erkenne es meist erst im Nachhinein"},
          {value:"accept",label:"Akzeptieren — Emotion ist Teil der Information"},
        ]},
        { id:"q12", text:"Ihre Informationsverarbeitung bricht am häufigsten zusammen unter:", type:"single" as const, options:[
          {value:"time",label:"Zeitdruck — schnelle Entscheidungen beeinträchtigen meine Verarbeitungsqualität"},
          {value:"overload",label:"Informationsüberlastung — zu viel um effektiv zu filtern"},
          {value:"personal",label:"Persönlichen Einsätzen — wenn das Ergebnis für mich sehr wichtig ist"},
          {value:"unfam2",label:"Unbekannten Bereichen — ich weiß nicht welche Signale zu gewichten sind"},
          {value:"social",label:"Sozialen Druck — Ansichten anderer beeinflussen meine Verarbeitung unverhältnismäßig"},
        ]},
      ],
    },
  ],
  zh: [
    { num:"01", title:"信息偏好", subtitle:"你天然信任什么——不信任什么。两者都不是中立的。",
      questions: [
        { id:"q1", text:"在做重要判断时，你最信任：", type:"single" as const, options:[
          {value:"data",label:"数据和统计——数字给了我可以依靠的东西"},
          {value:"cases",label:"案例和故事——真实例子告诉我实际发生了什么"},
          {value:"expert",label:"专家意见——比我更有经验的人"},
          {value:"gut",label:"我自己的直觉——我信任我对情况的感受"},
          {value:"logic",label:"逻辑推理——我可以逐步跟随的连贯论证"},
        ]},
        { id:"q2", text:"什么类型的信息你最容易忽视或低估？", type:"single" as const, options:[
          {value:"counter",label:"与我当前预期相矛盾的信息"},
          {value:"unfam",label:"来自我不熟悉领域的视角"},
          {value:"nocase",label:"没有具体案例支撑的抽象理论"},
          {value:"src",label:"来自我不完全信任的来源的信息"},
          {value:"minority",label:"违背多数人观点的少数意见"},
        ]},
        { id:"q3", text:"当你收到大量相互矛盾的信息时，你的第一反应是：", type:"single" as const, options:[
          {value:"anchor",label:"找到最可靠的来源并以它为锚点"},
          {value:"pattern",label:"在矛盾中寻找共同模式"},
          {value:"slow",label:"感到不知所措——我的判断速度明显变慢"},
          {value:"gut2",label:"相信直觉，停止进一步处理"},
          {value:"wait",label:"暂停判断，等待情况变得更清晰"},
        ]},
      ],
    },
    { num:"02", title:"偏误探测", subtitle:"你在无意识中运行的过滤器。这一组让它们变得可见。",
      questions: [
        { id:"q4", text:"当你已经形成了初步判断，然后收到支持性证据时，你通常会：", type:"single" as const, options:[
          {value:"confirm",label:"感到被验证——它加强了我对判断的信心"},
          {value:"neutral",label:"中性地记录——我不让它显著改变我的确信度"},
          {value:"skeptic",label:"主动寻找反例——我知道我可能在确认自己的偏见"},
          {value:"integrate",label:"谨慎整合，同时保持对相反信号的开放"},
          {value:"unaware",label:"我没有特别注意过这种模式"},
        ]},
        { id:"q5", text:"你最容易被以下哪种方式呈现的信息影响？", type:"single" as const, options:[
          {value:"stat",label:"具体的数字和百分比"},
          {value:"story",label:"生动的个人故事和案例"},
          {value:"auth",label:"得到公认权威或机构认可的信息"},
          {value:"similar",label:"与我亲身经历的情况相似"},
          {value:"argument",label:"紧密构建的逻辑论证"},
        ]},
        { id:"q6", text:"回想一次你事后发现自己错过了重要信号的经历。你为什么没注意到它？", type:"single" as const, options:[
          {value:"expect",label:"它与我的预期相矛盾——我本能地低估了它"},
          {value:"source2",label:"它来自我不完全尊重的来源"},
          {value:"noise",label:"信息太多了——它被淹没了"},
          {value:"vague",label:"它太模糊或抽象——我不知道如何处理它"},
          {value:"pressure",label:"当时我在压力下——我的处理能力下降了"},
        ]},
      ],
    },
    { num:"03", title:"整合能力", subtitle:"你如何从复杂、往往相互矛盾的输入中建立判断。",
      questions: [
        { id:"q7", text:"当整合来自非常不同领域的信息时，你倾向于：", type:"single" as const, options:[
          {value:"anchor2",label:"找到一个主框架，把其他所有东西都放进去"},
          {value:"parallel",label:"并行持有多种观点，用直觉来决定"},
          {value:"sequence",label:"先分类，逐一分析，最后综合"},
          {value:"tension",label:"找到核心张力点，从那里向外工作"},
          {value:"stuck",label:"经常在某个地方卡住——整合对我来说确实很难"},
        ]},
        { id:"q8", text:"当信息不完整时，你知道该行动了，是因为：", type:"single" as const, options:[
          {value:"data2",label:"我有足够的数据来支持合理的判断"},
          {value:"cost",label:"等待的成本超过了以较少信息决策的成本"},
          {value:"sense",label:"我的直觉告诉我时机到了"},
          {value:"push",label:"外部压力要求它"},
          {value:"certain",label:"我等到感觉更加确定——我行动往往偏晚而不是偏早"},
        ]},
        { id:"q9", text:"描述一个你必须在信息非常不完整的情况下做判断的时刻。你是如何处理的？", type:"open" as const, options:[] },
      ],
    },
    { num:"04", title:"元信息意识", subtitle:"你对自己信息处理过程的觉察——最稀缺的认知能力。",
      questions: [
        { id:"q10", text:"你是否主动寻找与你当前判断相矛盾的证据？", type:"single" as const, options:[
          {value:"yes",label:"是的——这是我在重要决策前保持的刻意习惯"},
          {value:"sometimes",label:"有时——特别是在高风险决策之前"},
          {value:"rarely",label:"很少——除非别人提出来"},
          {value:"no",label:"不太会——我倾向于深化已有观点而不是挑战它"},
          {value:"know",label:"我知道应该这样做，但实际上很难坚持"},
        ]},
        { id:"q11", text:"当你意识到你的判断可能受到情绪状态影响时，你会：", type:"single" as const, options:[
          {value:"pause",label:"暂停——在情绪平息后刻意重新审视判断"},
          {value:"flag",label:"标记情绪因素，额外谨慎地继续"},
          {value:"discuss",label:"与我信任的人讨论，获得外部视角"},
          {value:"after2",label:"通常只是事后才意识到——当下我看不见"},
          {value:"accept",label:"接受它——情绪是信息的一部分，不是对它的扭曲"},
        ]},
        { id:"q12", text:"你的信息处理最容易在以下哪种情况下崩溃：", type:"single" as const, options:[
          {value:"time",label:"时间压力——快速决策会损害我的处理质量"},
          {value:"overload",label:"信息过载——太多，难以有效过滤"},
          {value:"personal",label:"个人利益——当结果对我很重要时"},
          {value:"unfam2",label:"不熟悉的领域——我不知道该给哪些信号加权"},
          {value:"social",label:"社会压力——别人的观点不成比例地影响我的处理"},
        ]},
      ],
    },
  ],
};

function analyzeProcessing(answers: Record<string, string>, _lang: Lang): Record<string, string> {
  const infoMap: Record<string,string> = {data:"data",logic:"logic",cases:"experience",gut:"intuition",expert:"authority"};
  const biasMap: Record<string,string> = {confirm:"high",skeptic:"low",neutral:"moderate",integrate:"moderate",unaware:"unknown"};
  const breakMap: Record<string,string> = {time:"time_pressure",overload:"information_overload",personal:"personal_stakes",unfam2:"unfamiliar_domain",social:"social_pressure"};
  const threshMap: Record<string,string> = {data2:"75",cost:"60",sense:"45",push:"30",certain:"85"};
  return {
    infoType: infoMap[answers.q1]||"logic",
    confirmationBias: biasMap[answers.q4]||"moderate",
    primaryBreakdown: breakMap[answers.q12]||"time_pressure",
    actionThreshold: threshMap[answers.q8]||"55",
    disconf: ["yes","sometimes"].includes(answers.q10||"")?"high":["rarely","no"].includes(answers.q10||"")?"low":"moderate",
  };
}

export default function IRM03CheckPage() {
  return (
    <IrmCheckEngine
      irmId="irm-03"
      resultPath="/mirror/irm-03/result"
      groups={groups}
      analyzeAnswers={analyzeProcessing}
    />
  );
}


