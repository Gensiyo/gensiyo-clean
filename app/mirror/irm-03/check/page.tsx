// app/mirror/irm-03/check/page.tsx
"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh" | "en" | "de";

const QUESTIONS = {
  zh: [
    {
      group:1, groupTitle:"信息偏好识别", groupDesc:"识别你系统性信任和忽略的信息类型",
      questions:[
        { id:"q1", text:"在做重要判断时，你最信任哪种类型的信息？",
          options:["数据和统计——有数字支撑的才可靠","案例和故事——真实发生过的才有参考价值","专家意见——有经验的人说的更可信","自己的直觉——我的感觉通常是对的","逻辑推导——能自洽的推理才站得住"],
          types:["data","experience","authority","intuition","logic"] },
        { id:"q2", text:"什么样的信息你最容易忽略或低估？",
          options:["和我预期不符的数据","来自我不熟悉领域的观点","太抽象、没有具体案例支撑的理论","来自我不信任的人或来源","和大多数人观点相反的少数意见"],
          types:["counter_data","unfamiliar","abstract","untrusted","minority"] },
        { id:"q3", text:"当你收到大量相互矛盾的信息时，你的第一反应是什么？",
          options:["先找最可靠的来源，以它为基准","尝试找到所有信息背后的共同规律","感到困惑，判断速度明显变慢","直接用自己的直觉做判断，不再深入分析","搁置判断，等待更清晰的信息出现"],
          types:["anchor_source","pattern_seek","confused","intuition_override","wait"] },
      ]
    },
    {
      group:2, groupTitle:"认知偏误探测", groupDesc:"识别系统性信息处理偏差",
      questions:[
        { id:"q4", text:"当你已经有了一个初步判断，之后收到支持这个判断的新信息时，你通常会：",
          options:["感到被验证，更加确信自己的判断","客观记录，但不会让它过度影响我的确信度","意识到我可能在寻找支持性证据，主动寻找反例","把它整合进判断，同时保持开放","我没有特别注意过这种情况"],
          types:["high_confirmation","low_confirmation","meta_aware","balanced","unaware"] },
        { id:"q5", text:"你更容易被哪种方式呈现的信息影响？",
          options:["具体的数字和百分比","生动的个人故事和案例","权威机构或专家的背书","与我自身经历相似的情境","逻辑严密的论证过程"],
          types:["number","story","authority","similar_experience","logic"] },
        { id:"q6", text:"回想一次你事后发现自己忽略了一个重要信号的经历。为什么当时没有注意到它？",
          options:["它和我的预期不符，我下意识地低估了它","它来自一个我不太重视的来源","当时信息太多，它被淹没了","它太模糊或抽象，我不知道如何处理","我当时压力很大，处理能力下降了"],
          types:["expectation_bias","source_bias","overload","ambiguity","pressure"] },
      ]
    },
    {
      group:3, groupTitle:"信息整合能力", groupDesc:"识别如何在复杂信息环境中建立判断",
      questions:[
        { id:"q7", text:"当你需要整合来自不同领域的信息时，你通常怎么做？",
          options:["找一个主框架，把其他信息都放进去","并列呈现不同视角，然后直觉判断","先分类，再逐一分析，最后综合","找最核心的矛盾点，围绕它来整合","我通常会在某个点上卡住，难以整合"],
          types:["main_framework","parallel_intuition","categorise","contradiction_core","stuck"] },
        { id:"q8", text:"在信息不完整的情况下，你如何决定什么时候可以开始行动？",
          options:["当我有足够的数据支撑一个合理的判断","当等待的成本超过了信息不完整的风险","当我的直觉告诉我时机到了","当有人推动或外部压力要求行动时","我通常会等到非常确定才行动"],
          types:["data_sufficient","cost_aware","intuition","external_push","high_threshold"] },
        { id:"q9", text:"描述你在信息严重不足时的处理方式，你通常依赖：",
          options:["专业判断和经验积累","对最坏情况的评估和准备","对这个领域的直觉和感知","信任的人的意见和判断","基本的逻辑推导和常识"],
          types:["professional","worst_case","domain_intuition","trusted_others","logic"] },
      ]
    },
    {
      group:4, groupTitle:"元信息意识", groupDesc:"识别你对自己信息处理过程的觉察程度",
      questions:[
        { id:"q10", text:"你通常会主动寻找与你判断相反的证据吗？",
          options:["是的，我习惯性地寻找反例来检验自己","有时候会，特别是在重要决策前","很少，除非别人提出来","不太会，我更倾向于深化已有的判断","我知道应该这样做，但实际上很难坚持"],
          types:["active","occasional","passive","deepening","know_but_fail"] },
        { id:"q11", text:"当你意识到自己的判断可能受到情绪影响时，你会怎么做？",
          options:["暂停，等情绪稳定后重新评估","把情绪因素标记出来，继续分析","试着和信任的人讨论，获得外部视角","通常很难意识到，事后才发现","接受情绪作为判断的一部分，不刻意分离"],
          types:["pause","label","external","late_awareness","accept"] },
        { id:"q12", text:"你的信息处理方式，在什么情况下最容易出问题？",
          options:["时间压力很大，需要快速判断","信息量极大，难以过滤重点","情境对我个人意义重大，情绪介入","需要整合我不熟悉的领域信息","周围人的意见和我的判断差异很大"],
          types:["time_pressure","overload","emotional","unfamiliar_domain","social_pressure"] },
        { id:"q13", text:"如果你能改变自己处理信息的一个方式，你最希望改变什么？",
          options:["更快地过滤噪音，找到真正重要的信号","更开放地接受和我预期不符的信息","更系统地整合来自不同领域的信息","在压力下保持更清醒的信息处理能力","更准确地知道什么时候信息已经足够"],
          types:["filter_noise","openness","integration","pressure_clarity","threshold"] },
      ]
    },
  ],
  en: [
    {
      group:1, groupTitle:"Information preference identification", groupDesc:"Identify information types you systematically trust and overlook",
      questions:[
        { id:"q1", text:"When making important judgments, which type of information do you trust most?",
          options:["Data and statistics — only reliable with numbers","Cases and stories — real examples have reference value","Expert opinion — people with experience are more credible","My own intuition — my feelings are usually right","Logical reasoning — only self-consistent reasoning holds"],
          types:["data","experience","authority","intuition","logic"] },
        { id:"q2", text:"What type of information do you most easily overlook or underestimate?",
          options:["Data that contradicts my expectations","Views from domains I am unfamiliar with","Theory that is too abstract without concrete case support","Information from people or sources I don't trust","Minority opinions that contradict the majority"],
          types:["counter_data","unfamiliar","abstract","untrusted","minority"] },
        { id:"q3", text:"When you receive a large amount of contradictory information, what is your first reaction?",
          options:["Find the most reliable source and use it as the baseline","Try to find the common pattern behind all the information","Feel confused, judgment speed slows significantly","Make judgment directly with intuition, stop deep analysis","Suspend judgment and wait for clearer information"],
          types:["anchor_source","pattern_seek","confused","intuition_override","wait"] },
      ]
    },
    {
      group:2, groupTitle:"Cognitive bias detection", groupDesc:"Identify systemic information processing biases",
      questions:[
        { id:"q4", text:"When you already have an initial judgment and then receive new information supporting it, you usually:",
          options:["Feel validated, become more confident in your judgment","Record it objectively but don't let it overly affect your confidence","Realise you may be seeking supporting evidence and actively look for counter-examples","Integrate it into your judgment while remaining open","Haven't particularly noticed this pattern"],
          types:["high_confirmation","low_confirmation","meta_aware","balanced","unaware"] },
        { id:"q5", text:"Which presentation of information influences you most easily?",
          options:["Specific numbers and percentages","Vivid personal stories and cases","Endorsement from authoritative institutions or experts","Situations similar to my own experience","Logically tight argumentation"],
          types:["number","story","authority","similar_experience","logic"] },
        { id:"q6", text:"Recall a time you later discovered you had overlooked an important signal. Why didn't you notice it then?",
          options:["It contradicted my expectations, I unconsciously underweighted it","It came from a source I didn't value much","There was too much information at the time, it got buried","It was too vague or abstract, I didn't know how to process it","I was under a lot of pressure, processing capacity was reduced"],
          types:["expectation_bias","source_bias","overload","ambiguity","pressure"] },
      ]
    },
    {
      group:3, groupTitle:"Information integration ability", groupDesc:"Identify how you build judgment in complex information environments",
      questions:[
        { id:"q7", text:"When you need to integrate information from different domains, what do you usually do?",
          options:["Find a main framework and fit other information into it","Present different perspectives in parallel, then make an intuitive judgment","Categorise first, then analyse each, then synthesise","Find the core contradiction and integrate around it","I usually get stuck at some point and find it hard to integrate"],
          types:["main_framework","parallel_intuition","categorise","contradiction_core","stuck"] },
        { id:"q8", text:"With incomplete information, how do you decide when you can start acting?",
          options:["When I have enough data to support a reasonable judgment","When the cost of waiting exceeds the risk of incomplete information","When my intuition tells me the timing is right","When someone pushes or external pressure requires action","I usually wait until I am very certain"],
          types:["data_sufficient","cost_aware","intuition","external_push","high_threshold"] },
        { id:"q9", text:"When information is severely insufficient, you usually rely on:",
          options:["Professional judgment and accumulated experience","Assessment and preparation for the worst case","Intuition and perception in this domain","The opinions and judgment of people I trust","Basic logical reasoning and common sense"],
          types:["professional","worst_case","domain_intuition","trusted_others","logic"] },
      ]
    },
    {
      group:4, groupTitle:"Meta-information awareness", groupDesc:"Identify how aware you are of your own information processing",
      questions:[
        { id:"q10", text:"Do you usually actively seek evidence that contradicts your judgment?",
          options:["Yes, I habitually seek counter-examples to test myself","Sometimes, especially before important decisions","Rarely, unless someone else raises it","Not really — I tend to deepen existing judgments","I know I should, but it is genuinely hard to maintain"],
          types:["active","occasional","passive","deepening","know_but_fail"] },
        { id:"q11", text:"When you realise your judgment may be emotionally influenced, what do you do?",
          options:["Pause and re-evaluate after emotions settle","Label the emotional factor and continue the analysis","Try to discuss with someone trusted for an external perspective","Usually hard to realise in the moment — only discover afterwards","Accept emotion as part of judgment, not deliberately separate it"],
          types:["pause","label","external","late_awareness","accept"] },
        { id:"q12", text:"In what situation does your information processing most easily go wrong?",
          options:["Under time pressure, needing to judge quickly","Extremely large amounts of information, hard to filter priorities","The situation has great personal significance, emotions intervene","Needing to integrate information from unfamiliar domains","Others' opinions differ significantly from my judgment"],
          types:["time_pressure","overload","emotional","unfamiliar_domain","social_pressure"] },
        { id:"q13", text:"If you could change one aspect of how you process information, what would it be?",
          options:["Filter noise faster and find truly important signals","Be more open to information that contradicts my expectations","More systematically integrate information from different domains","Maintain clearer information processing under pressure","Know more accurately when information is sufficient"],
          types:["filter_noise","openness","integration","pressure_clarity","threshold"] },
      ]
    },
  ],
  de: [
    {
      group:1, groupTitle:"Informationspräferenz-Identifikation", groupDesc:"Informationstypen identifizieren die Sie systematisch vertrauen",
      questions:[
        { id:"q1", text:"Bei wichtigen Urteilen — welcher Informationstyp ist am vertrauenswürdigsten?",
          options:["Daten und Statistiken","Fälle und Geschichten","Expertenmeinung","Eigene Intuition","Logisches Schlussfolgern"],
          types:["data","experience","authority","intuition","logic"] },
        { id:"q2", text:"Welche Informationen übersehen oder unterschätzen Sie am leichtesten?",
          options:["Daten die meinen Erwartungen widersprechen","Ansichten aus unbekannten Bereichen","Zu abstrakte Theorie ohne konkrete Fälle","Information von nicht vertrauten Quellen","Minderheitsmeinungen gegen die Mehrheit"],
          types:["counter_data","unfamiliar","abstract","untrusted","minority"] },
        { id:"q3", text:"Wenn Sie viele widersprüchliche Informationen erhalten — erste Reaktion?",
          options:["Zuverlässigste Quelle finden und als Basis nehmen","Gemeinsames Muster hinter allen Informationen suchen","Verwirrt fühlen, Urteilsgeschwindigkeit sinkt","Direkt mit Intuition urteilen","Urteil zurückhalten und klarere Informationen abwarten"],
          types:["anchor_source","pattern_seek","confused","intuition_override","wait"] },
      ]
    },
    {
      group:2, groupTitle:"Kognitive Verzerrungserkennung", groupDesc:"Systemische Verarbeitungsverzerrungen identifizieren",
      questions:[
        { id:"q4", text:"Wenn Sie ein vorläufiges Urteil haben und bestätigende neue Informationen erhalten:",
          options:["Fühle mich bestätigt, werde zuversichtlicher","Objektiv aufzeichnen, nicht übermäßig beeinflussen lassen","Bemerke dass ich bestätigende Beweise suche, aktiv Gegenbeispiele suchen","In Urteil integrieren und offen bleiben","Habe dieses Muster nicht besonders bemerkt"],
          types:["high_confirmation","low_confirmation","meta_aware","balanced","unaware"] },
        { id:"q5", text:"Welche Informationsdarstellung beeinflusst Sie am leichtesten?",
          options:["Spezifische Zahlen und Prozentsätze","Lebendige persönliche Geschichten","Unterstützung durch Autoritäten","Situationen ähnlich meiner Erfahrung","Logisch enge Argumentation"],
          types:["number","story","authority","similar_experience","logic"] },
        { id:"q6", text:"Warum haben Sie ein wichtiges Signal übersehen?",
          options:["Es widersprach meinen Erwartungen","Es kam aus einer nicht geschätzten Quelle","Zu viele Informationen — wurde begraben","Zu vage oder abstrakt","Ich stand unter großem Druck"],
          types:["expectation_bias","source_bias","overload","ambiguity","pressure"] },
      ]
    },
    {
      group:3, groupTitle:"Informationsintegrationsfähigkeit", groupDesc:"Identifizieren wie Sie in komplexen Umgebungen urteilen",
      questions:[
        { id:"q7", text:"Wenn Sie Informationen aus verschiedenen Bereichen integrieren müssen:",
          options:["Hauptrahmen finden und andere Informationen einordnen","Verschiedene Perspektiven parallel darstellen, dann intuitiv urteilen","Erst kategorisieren, dann analysieren, dann synthetisieren","Kernwiderspruch finden und drum herum integrieren","An einem Punkt stecken bleiben"],
          types:["main_framework","parallel_intuition","categorise","contradiction_core","stuck"] },
        { id:"q8", text:"Mit unvollständigen Informationen — wann können Sie handeln?",
          options:["Wenn genug Daten ein vernünftiges Urteil stützen","Wenn Wartekosten das Risiko unvollständiger Informationen übersteigen","Wenn Intuition sagt die Zeit ist reif","Wenn jemand drängt oder externer Druck besteht","Ich warte normalerweise bis sehr sicher"],
          types:["data_sufficient","cost_aware","intuition","external_push","high_threshold"] },
        { id:"q9", text:"Bei schwerwiegendem Informationsmangel verlassen Sie sich auf:",
          options:["Professionelles Urteil und Erfahrung","Bewertung und Vorbereitung auf den schlimmsten Fall","Intuition in diesem Bereich","Meinungen vertrauenswürdiger Personen","Grundlegendes logisches Schlussfolgern"],
          types:["professional","worst_case","domain_intuition","trusted_others","logic"] },
      ]
    },
    {
      group:4, groupTitle:"Meta-Informationsbewusstsein", groupDesc:"Bewusstsein über eigenen Informationsverarbeitungsprozess",
      questions:[
        { id:"q10", text:"Suchen Sie aktiv nach Beweisen die Ihrem Urteil widersprechen?",
          options:["Ja, suche gewohnheitsmäßig Gegenbeispiele","Manchmal, besonders vor wichtigen Entscheidungen","Selten, außer jemand anderes bringt es auf","Nicht wirklich — vertiefe lieber bestehende Urteile","Weiß dass ich sollte, aber schwer beizubehalten"],
          types:["active","occasional","passive","deepening","know_but_fail"] },
        { id:"q11", text:"Wenn Sie bemerken dass Ihr Urteil emotional beeinflusst sein könnte:",
          options:["Pausieren und neu bewerten wenn Emotionen sich beruhigen","Emotionalen Faktor markieren und Analyse fortsetzen","Mit vertrauenswürdiger Person diskutieren","Normalerweise schwer im Moment zu bemerken","Emotion als Teil des Urteils akzeptieren"],
          types:["pause","label","external","late_awareness","accept"] },
        { id:"q12", text:"In welcher Situation geht Ihre Informationsverarbeitung am leichtesten schief?",
          options:["Unter Zeitdruck schnell urteilen müssen","Extreme Informationsmenge schwer zu filtern","Situation hat große persönliche Bedeutung","Informationen aus unbekannten Bereichen integrieren","Meinungen anderer weichen stark von meinem Urteil ab"],
          types:["time_pressure","overload","emotional","unfamiliar_domain","social_pressure"] },
        { id:"q13", text:"Wenn Sie einen Aspekt Ihrer Informationsverarbeitung ändern könnten:",
          options:["Rauschen schneller filtern und wichtige Signale finden","Offener für Informationen die meinen Erwartungen widersprechen","Informationen aus verschiedenen Bereichen systematischer integrieren","Klarere Verarbeitung unter Druck","Genauer wissen wann Informationen ausreichen"],
          types:["filter_noise","openness","integration","pressure_clarity","threshold"] },
      ]
    },
  ],
};

function calcInfo(answers: Record<string,number>, lang: Lang) {
  const prefMap = ["data","experience","authority","intuition","logic"];
  const pref = answers["q1"] !== undefined ? prefMap[answers["q1"]] : "logic";
  const confirmation = answers["q4"] !== undefined
    ? ["high","low","meta","balanced","unaware"][answers["q4"]] : "balanced";
  const integrationMap = ["main_framework","parallel","categorise","contradiction","stuck"];
  const integration = answers["q7"] !== undefined ? integrationMap[answers["q7"]] : "main_framework";
  const thresholdMap = ["low","medium_low","intuitive","reactive","high"];
  const threshold = answers["q8"] !== undefined ? thresholdMap[answers["q8"]] : "medium_low";
  const metaMap = ["active","occasional","passive","deepening","know_but_fail"];
  const meta = answers["q10"] !== undefined ? metaMap[answers["q10"]] : "occasional";
  const weaknessMap = ["time_pressure","overload","emotional","unfamiliar","social"];
  const weakness = answers["q12"] !== undefined ? weaknessMap[answers["q12"]] : "overload";
  return { pref, confirmation, integration, threshold, meta, weakness };
}

export default function IRM03CheckPage() {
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
      const r = calcInfo(answers, L as Lang);
      const p = new URLSearchParams({ pref:r.pref, confirmation:r.confirmation, integration:r.integration, threshold:r.threshold, meta:r.meta, weakness:r.weakness });
      router.push(`/mirror/irm-03/result?${p.toString()}`);
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="c3-root">
        <div className="c3-prog"><div className="c3-prog-fill" style={{width:`${(groupIdx/groups.length)*100}%`}} /></div>
        <div className="c3-inner">
          <div className="c3-header">
            <div className="c3-gi">
              <span className="c3-gn">{UI.g}{groupIdx+1}{UI.of}{groups.length}</span>
              <span className="c3-gtitle">{current.groupTitle}</span>
            </div>
            <p className="c3-gdesc">{current.groupDesc}</p>
          </div>
          <div className="c3-questions">
            {current.questions.map((q,qi)=>(
              <div key={q.id} className="c3-question">
                <div className="c3-qnum">{String(qi+1).padStart(2,"0")}</div>
                <div className="c3-qbody">
                  <p className="c3-qtext">{q.text}</p>
                  <div className="c3-opts">
                    {q.options.map((opt,oi)=>(
                      <button key={oi} className={`c3-opt ${answers[q.id]===oi?"c3-opt--sel":""}`} onClick={()=>setAnswers(p=>({...p,[q.id]:oi}))}>
                        <span className="c3-oletter">{String.fromCharCode(65+oi)}</span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="c3-nav">
            {groupIdx>0 && <button className="c3-back" onClick={()=>setGroupIdx(g=>g-1)}>{UI.back}</button>}
            <button className={`c3-next ${!allAnswered?"c3-next--dis":""}`} onClick={handleNext} disabled={!allAnswered}>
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
.c3-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif}
.c3-prog{position:fixed;top:0;left:0;right:0;height:3px;background:rgba(255,255,255,.06);z-index:100}
.c3-prog-fill{height:100%;background:#34d399;transition:width .4s}
.c3-inner{max-width:680px;margin:0 auto;padding:60px 24px 100px}
.c3-header{margin-bottom:32px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.07)}
.c3-gi{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.c3-gn{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#34d399;letter-spacing:.1em}
.c3-gtitle{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#f0f0f8}
.c3-gdesc{font-size:13px;color:#6b7280}
.c3-questions{display:flex;flex-direction:column;gap:32px;margin-bottom:36px}
.c3-question{display:flex;gap:16px}
.c3-qnum{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#4b5563;flex-shrink:0;margin-top:2px;width:20px}
.c3-qbody{flex:1}
.c3-qtext{font-size:14px;color:#f0f0f8;line-height:1.75;margin-bottom:14px}
.c3-opts{display:flex;flex-direction:column;gap:8px}
.c3-opt{display:flex;align-items:flex-start;gap:10px;background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;cursor:pointer;text-align:left;font-size:13px;color:#9ca3af;line-height:1.6;transition:all .15s;font-family:'DM Sans',sans-serif}
.c3-opt:hover{border-color:rgba(52,211,153,.3);color:#f0f0f8}
.c3-opt--sel{border-color:#34d399;background:rgba(52,211,153,.08);color:#f0f0f8}
.c3-oletter{font-family:'Syne',sans-serif;font-size:10px;font-weight:800;color:#34d399;flex-shrink:0;margin-top:2px;width:14px}
.c3-nav{display:flex;justify-content:space-between;align-items:center;gap:12px}
.c3-back{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;background:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;cursor:pointer}
.c3-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#09090f;background:#34d399;border:none;padding:13px 28px;border-radius:12px;cursor:pointer;margin-left:auto}
.c3-next:hover{background:#6ee7b7}
.c3-next--dis{opacity:.35;cursor:not-allowed;pointer-events:none}
`;
