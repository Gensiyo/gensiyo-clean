// app/mirror/irm-01/check/page.tsx
"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh" | "en" | "de";

const QUESTIONS = {
  zh: [
    {
      group: 1, groupTitle: "触发场景", groupDesc: "激活真实的决策记忆",
      questions: [
        {
          id: "q1", text: "回想一个你曾经坚持某个决定的时刻——即使周围有人反对，或者结果并不确定。这个决定大概属于哪个领域？",
          options: ["工作 / 职业方向", "人际关系 / 团队合作", "个人发展 / 学习", "财务 / 资源分配", "其他"],
          drivers: ["structural", "relational", "structural", "opportunistic", "mixed"],
        },
        {
          id: "q2", text: "在那个时刻，你最强烈的感受是什么？",
          options: ["我知道这是对的，即使我说不清楚为什么", "我不能放弃，放弃意味着我之前的付出白费了", "我担心如果不坚持，会失去一个重要的机会", "我觉得这件事关系到别人对我的看法", "我有明确的理由，我可以解释每一步"],
          drivers: ["structural_intuitive", "loss_aversion", "opportunistic", "relational", "structural_explicit"],
        },
        {
          id: "q3", text: "当时让你最难受的是什么？",
          options: ["别人不理解我的判断", "我自己也不完全确定结果", "我可能会因此失去某些东西", "我担心这个决定会影响和某人的关系", "我的资源或时间不够用"],
          drivers: ["structural", "uncertainty", "loss_aversion", "relational", "resource"],
        },
      ]
    },
    {
      group: 2, groupTitle: "驱动力探测", groupDesc: "从正反两个方向定位驱动力核心",
      questions: [
        {
          id: "q4", text: "在那个决定里，你最不愿意放弃的是什么？",
          options: ["我对这件事的判断和原则", "已经投入的时间和精力", "这件事可能带来的结果和机会", "和某个人或团队的关系和信任", "我对自己的某种期待或形象"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
        },
        {
          id: "q5", text: "如果这个决定最终失败了，你最难接受的会是什么？",
          options: ["证明我的判断是错的", "浪费了我投入的时间和资源", "错过了本可以抓住的机会", "让依赖我的人失望", "在别人面前显得不够能干"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
        },
        {
          id: "q6", text: "在那个决定里，什么东西是你无论如何都不会妥协的？",
          options: ["我的核心判断和逻辑", "已经付出的代价", "未来的可能性", "重要的关系", "自我形象和尊严"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
          open: true,
        },
      ]
    },
    {
      group: 3, groupTitle: "压力测试", groupDesc: "识别驱动力在压力下的变化",
      questions: [
        {
          id: "q7", text: "当有你尊重的人强烈反对你的判断时，你的第一反应通常是什么？",
          options: ["重新检查自己的逻辑，看看哪里可能有问题", "想办法解释清楚，让对方理解我的立场", "感到动摇，开始怀疑自己是否正确", "坚持，但同时感到很大的心理压力", "寻找更多数据和证据来支持自己"],
          drivers: ["structural_check", "relational", "emotional", "structural_hold", "evidence"],
        },
        {
          id: "q8", text: "在压力下，你更容易出现哪种情况？",
          options: ["开始过度分析，陷入细节，失去整体判断", "变得更固执，不愿意听取新信息", "把注意力转移到别人的反应上，而不是问题本身", "加快决策，想尽快结束不确定状态", "变得更谨慎，推迟决策直到更有把握"],
          drivers: ["over_analysis", "rigid", "relational_distraction", "hasty", "cautious"],
        },
        {
          id: "q9", text: "压力过去之后，你通常会怎么看待自己在压力下的表现？",
          options: ["我觉得我处理得还不错，基本保持了清醒", "我知道自己哪里受到了影响，但能够调整回来", "我有时候会后悔自己在压力下的某些反应", "我很难客观评估自己在压力下的状态"],
          drivers: ["high_stability", "medium_stability", "low_stability", "low_metacognition"],
        },
      ]
    },
    {
      group: 4, groupTitle: "意识校准", groupDesc: "显性化你对自己驱动力的认知准确度",
      questions: [
        {
          id: "q10", text: "在你刚才描述的那个决定里，你认为驱动你坚持的主要是什么？",
          options: ["清晰的逻辑和理由", "强烈的直觉和感觉", "对损失的担忧", "对机会的判断", "对他人的责任感"],
          drivers: ["structural", "intuitive", "loss_aversion", "opportunistic", "relational"],
          selfReport: true,
        },
        {
          id: "q11", text: "你觉得自己通常清楚地知道自己为什么做某个决定吗？",
          options: ["是的，我通常能清楚地解释我的决策原因", "大部分时候可以，但有时候事后才明白", "我经常在事后才真正理解自己为什么这样决定", "我很少深入分析自己的决策原因"],
          drivers: ["high_metacognition", "medium_metacognition", "low_metacognition", "very_low_metacognition"],
        },
        {
          id: "q12", text: "如果用一个词描述你理想中的决策状态，你会选择哪个？",
          options: ["清晰——我知道自己在做什么，为什么", "果断——我能够在不确定中快速行动", "稳定——我在压力下不会失去判断", "准确——我的判断大多数时候是对的", "成长——每次决策都让我更好"],
          drivers: ["clarity", "decisiveness", "stability", "accuracy", "growth"],
          growth: true,
        },
      ]
    },
  ],
  en: [
    {
      group: 1, groupTitle: "Trigger Scenario", groupDesc: "Activate real decision memories",
      questions: [
        {
          id: "q1", text: "Think of a moment when you held firm on a decision — even when others objected, or the outcome was uncertain. What area did that decision involve?",
          options: ["Work / Career direction", "Relationships / Team collaboration", "Personal development / Learning", "Finance / Resource allocation", "Other"],
          drivers: ["structural", "relational", "structural", "opportunistic", "mixed"],
        },
        {
          id: "q2", text: "What was your strongest feeling in that moment?",
          options: ["I knew it was right, even though I couldn't fully explain why", "I couldn't give up — giving up would mean my previous investment was wasted", "I was afraid that if I didn't persist, I'd lose an important opportunity", "I felt this decision was tied to how others saw me", "I had clear reasons — I could explain every step"],
          drivers: ["structural_intuitive", "loss_aversion", "opportunistic", "relational", "structural_explicit"],
        },
        {
          id: "q3", text: "What was hardest for you at that time?",
          options: ["Others didn't understand my judgment", "I wasn't fully certain of the outcome myself", "I might lose something because of this", "I was worried the decision would affect a relationship", "I didn't have enough resources or time"],
          drivers: ["structural", "uncertainty", "loss_aversion", "relational", "resource"],
        },
      ]
    },
    {
      group: 2, groupTitle: "Driver Detection", groupDesc: "Locate the driver core from two directions",
      questions: [
        {
          id: "q4", text: "In that decision, what were you most unwilling to give up?",
          options: ["My judgment and principles on this matter", "The time and effort I had already invested", "The results and opportunities this could bring", "The relationship and trust with a person or team", "A certain expectation or image I had of myself"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
        },
        {
          id: "q5", text: "If that decision had ultimately failed, what would have been hardest to accept?",
          options: ["It would prove my judgment was wrong", "I would have wasted the time and resources I invested", "I would have missed an opportunity I could have seized", "I would have disappointed people who depended on me", "I would appear incapable in front of others"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
        },
        {
          id: "q6", text: "In that decision, what was something you would not compromise on under any circumstances?",
          options: ["My core judgment and logic", "The cost already paid", "Future possibilities", "Important relationships", "Self-image and dignity"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
          open: true,
        },
      ]
    },
    {
      group: 3, groupTitle: "Pressure Test", groupDesc: "Identify how drivers change under pressure",
      questions: [
        {
          id: "q7", text: "When someone you respect strongly opposes your judgment, what is usually your first reaction?",
          options: ["Re-examine my own logic to see where there might be a problem", "Try to explain clearly so the other person understands my position", "Feel shaken and start questioning whether I'm right", "Hold firm, but feel significant psychological pressure", "Look for more data and evidence to support my position"],
          drivers: ["structural_check", "relational", "emotional", "structural_hold", "evidence"],
        },
        {
          id: "q8", text: "Under pressure, which of these are you more likely to experience?",
          options: ["Over-analysing, getting lost in details, losing the overall picture", "Becoming more stubborn, unwilling to take in new information", "Shifting attention to others' reactions rather than the problem itself", "Speeding up the decision to end the uncertainty quickly", "Becoming more cautious and delaying the decision until more certain"],
          drivers: ["over_analysis", "rigid", "relational_distraction", "hasty", "cautious"],
        },
        {
          id: "q9", text: "After pressure passes, how do you usually see your own performance under pressure?",
          options: ["I think I handled it reasonably well, basically kept my clarity", "I know where I was affected, but I can adjust back", "I sometimes regret certain reactions I had under pressure", "I find it hard to objectively evaluate my state under pressure"],
          drivers: ["high_stability", "medium_stability", "low_stability", "low_metacognition"],
        },
      ]
    },
    {
      group: 4, groupTitle: "Awareness Calibration", groupDesc: "Surface how accurately you understand your own drivers",
      questions: [
        {
          id: "q10", text: "In the decision you just described, what do you think primarily drove you to hold firm?",
          options: ["Clear logic and reasons", "Strong intuition and feeling", "Concern about loss", "Judgment about opportunity", "Sense of responsibility to others"],
          drivers: ["structural", "intuitive", "loss_aversion", "opportunistic", "relational"],
          selfReport: true,
        },
        {
          id: "q11", text: "Do you usually know clearly why you made a particular decision?",
          options: ["Yes, I can usually clearly explain my decision reasons", "Most of the time, but sometimes I only understand later", "I often only truly understand why I decided something after the fact", "I rarely deeply analyse my own decision reasons"],
          drivers: ["high_metacognition", "medium_metacognition", "low_metacognition", "very_low_metacognition"],
        },
        {
          id: "q12", text: "If you could choose one word to describe your ideal decision state, which would it be?",
          options: ["Clear — I know what I'm doing and why", "Decisive — I can act quickly in uncertainty", "Stable — I don't lose my judgment under pressure", "Accurate — my judgment is right most of the time", "Growing — every decision makes me better"],
          drivers: ["clarity", "decisiveness", "stability", "accuracy", "growth"],
          growth: true,
        },
      ]
    },
  ],
  de: [
    {
      group: 1, groupTitle: "Auslöseszenario", groupDesc: "Echte Entscheidungserinnerungen aktivieren",
      questions: [
        {
          id: "q1", text: "Denken Sie an einen Moment, in dem Sie an einer Entscheidung festgehalten haben — auch wenn andere widersprachen oder das Ergebnis ungewiss war. Welchen Bereich betraf diese Entscheidung?",
          options: ["Arbeit / Karriererichtung", "Beziehungen / Teamarbeit", "Persönliche Entwicklung / Lernen", "Finanzen / Ressourcenallokation", "Anderes"],
          drivers: ["structural", "relational", "structural", "opportunistic", "mixed"],
        },
        {
          id: "q2", text: "Was war Ihr stärkstes Gefühl in diesem Moment?",
          options: ["Ich wusste, es war richtig, auch wenn ich es nicht vollständig erklären konnte", "Ich konnte nicht aufgeben — aufzugeben würde bedeuten, dass meine bisherigen Investitionen umsonst waren", "Ich befürchtete, eine wichtige Chance zu verlieren, wenn ich nicht durchhalte", "Ich hatte das Gefühl, diese Entscheidung hängt damit zusammen, wie andere mich sehen", "Ich hatte klare Gründe — ich konnte jeden Schritt erklären"],
          drivers: ["structural_intuitive", "loss_aversion", "opportunistic", "relational", "structural_explicit"],
        },
        {
          id: "q3", text: "Was war damals am schwersten für Sie?",
          options: ["Andere verstanden mein Urteil nicht", "Ich selbst war nicht vollständig sicher über das Ergebnis", "Ich könnte dadurch etwas verlieren", "Ich machte mir Sorgen, dass die Entscheidung eine Beziehung beeinflussen würde", "Ich hatte nicht genug Ressourcen oder Zeit"],
          drivers: ["structural", "uncertainty", "loss_aversion", "relational", "resource"],
        },
      ]
    },
    {
      group: 2, groupTitle: "Treiber-Erkennung", groupDesc: "Den Treiber-Kern aus zwei Richtungen lokalisieren",
      questions: [
        {
          id: "q4", text: "Bei dieser Entscheidung — worauf waren Sie am wenigsten bereit zu verzichten?",
          options: ["Mein Urteil und meine Prinzipien in dieser Sache", "Die Zeit und Mühe, die ich bereits investiert hatte", "Die Ergebnisse und Möglichkeiten, die dies bringen könnte", "Die Beziehung und das Vertrauen zu einer Person oder einem Team", "Eine bestimmte Erwartung oder ein Bild, das ich von mir selbst hatte"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
        },
        {
          id: "q5", text: "Wenn diese Entscheidung letztendlich gescheitert wäre — was wäre am schwersten zu akzeptieren gewesen?",
          options: ["Es würde beweisen, dass mein Urteil falsch war", "Ich hätte die investierte Zeit und Ressourcen verschwendet", "Ich hätte eine Chance verpasst, die ich hätte ergreifen können", "Ich hätte Menschen enttäuscht, die auf mich angewiesen waren", "Ich würde vor anderen als unfähig erscheinen"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
        },
        {
          id: "q6", text: "Bei dieser Entscheidung — worüber würden Sie unter keinen Umständen Kompromisse eingehen?",
          options: ["Mein Kernurteil und meine Logik", "Die bereits bezahlten Kosten", "Zukünftige Möglichkeiten", "Wichtige Beziehungen", "Selbstbild und Würde"],
          drivers: ["structural", "loss_aversion", "opportunistic", "relational", "identity"],
          open: true,
        },
      ]
    },
    {
      group: 3, groupTitle: "Drucktest", groupDesc: "Identifizieren wie Treiber sich unter Druck verändern",
      questions: [
        {
          id: "q7", text: "Wenn jemand, den Sie respektieren, Ihrem Urteil stark widerspricht — was ist normalerweise Ihre erste Reaktion?",
          options: ["Meine eigene Logik neu überprüfen, um zu sehen, wo es ein Problem geben könnte", "Versuchen klar zu erklären, damit die andere Person meinen Standpunkt versteht", "Mich erschüttert fühlen und anfangen zu zweifeln, ob ich richtig liege", "Festhalten, aber gleichzeitig großen psychologischen Druck spüren", "Nach mehr Daten und Beweisen suchen, um meinen Standpunkt zu unterstützen"],
          drivers: ["structural_check", "relational", "emotional", "structural_hold", "evidence"],
        },
        {
          id: "q8", text: "Unter Druck — was ist bei Ihnen eher wahrscheinlich aufzutreten?",
          options: ["Überanalyse beginnen, in Details verlieren, das Gesamtbild aus den Augen verlieren", "Starrer werden, neue Informationen nicht aufnehmen wollen", "Aufmerksamkeit auf die Reaktionen anderer richten statt auf das Problem selbst", "Die Entscheidung beschleunigen, um die Unsicherheit schnell zu beenden", "Vorsichtiger werden und die Entscheidung verzögern bis mehr Sicherheit besteht"],
          drivers: ["over_analysis", "rigid", "relational_distraction", "hasty", "cautious"],
        },
        {
          id: "q9", text: "Nachdem der Druck vorbei ist — wie beurteilen Sie normalerweise Ihre Leistung unter Druck?",
          options: ["Ich denke, ich habe es gut gehandhabt und grundsätzlich meine Klarheit behalten", "Ich weiß, wo ich beeinflusst wurde, aber ich kann mich wieder anpassen", "Ich bedauere manchmal bestimmte Reaktionen, die ich unter Druck hatte", "Es fällt mir schwer, meinen Zustand unter Druck objektiv zu beurteilen"],
          drivers: ["high_stability", "medium_stability", "low_stability", "low_metacognition"],
        },
      ]
    },
    {
      group: 4, groupTitle: "Bewusstseinskalibrierung", groupDesc: "Zeigen Sie wie genau Sie Ihre eigenen Treiber verstehen",
      questions: [
        {
          id: "q10", text: "Bei der Entscheidung, die Sie gerade beschrieben haben — was hat Sie Ihrer Meinung nach hauptsächlich dazu gebracht, daran festzuhalten?",
          options: ["Klare Logik und Gründe", "Starke Intuition und Gefühl", "Sorge um Verlust", "Beurteilung von Möglichkeiten", "Verantwortungsgefühl gegenüber anderen"],
          drivers: ["structural", "intuitive", "loss_aversion", "opportunistic", "relational"],
          selfReport: true,
        },
        {
          id: "q11", text: "Wissen Sie normalerweise klar, warum Sie eine bestimmte Entscheidung getroffen haben?",
          options: ["Ja, ich kann normalerweise meine Entscheidungsgründe klar erklären", "Meistens, aber manchmal verstehe ich es erst im Nachhinein", "Ich verstehe oft erst im Nachhinein wirklich, warum ich etwas entschieden habe", "Ich analysiere meine eigenen Entscheidungsgründe selten tiefgehend"],
          drivers: ["high_metacognition", "medium_metacognition", "low_metacognition", "very_low_metacognition"],
        },
        {
          id: "q12", text: "Wenn Sie ein Wort wählen könnten, um Ihren idealen Entscheidungszustand zu beschreiben — welches wäre es?",
          options: ["Klar — ich weiß was ich tue und warum", "Entschlossen — ich kann in Unsicherheit schnell handeln", "Stabil — ich verliere mein Urteil unter Druck nicht", "Genau — mein Urteil ist meistens richtig", "Wachsend — jede Entscheidung macht mich besser"],
          drivers: ["clarity", "decisiveness", "stability", "accuracy", "growth"],
          growth: true,
        },
      ]
    },
  ],
};

function calcDrivers(answers: Record<string, number>, lang: Lang) {
  const scores: Record<string, number> = {
    structural: 0, loss_aversion: 0, opportunistic: 0,
    relational: 0, identity: 0, emotional: 0,
  };
  const groups = QUESTIONS[lang];
  for (const g of groups) {
    for (const q of g.questions) {
      const ans = answers[q.id];
      if (ans === undefined) continue;
      const driver = q.drivers[ans];
      if (!driver) continue;
      if (driver.startsWith("structural")) scores.structural += 1;
      else if (driver === "loss_aversion") scores.loss_aversion += 1;
      else if (driver === "opportunistic") scores.opportunistic += 1;
      else if (driver === "relational") scores.relational += 1;
      else if (driver === "identity") scores.identity += 1;
      else if (driver === "emotional") scores.emotional += 1;
    }
  }
  return scores;
}

export default function IRM01CheckPage() {
  const router = useRouter();
  const { lang } = useLang();
  const safeLang = (lang === "en" || lang === "de" || lang === "zh") ? lang : "zh";
  const groups = QUESTIONS[safeLang];

  const [groupIdx, setGroupIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const currentGroup = groups[groupIdx];
  const totalGroups = groups.length;

  const groupAnswered = currentGroup.questions.every(q => answers[q.id] !== undefined);

  const UI = {
    zh: { next:"下一组 →", submit:"查看结果 →", back:"← 上一组", group:"第", of:"组，共", progress:"进度" },
    en: { next:"Next group →", submit:"View results →", back:"← Previous group", group:"Group ", of:" of ", progress:"Progress" },
    de: { next:"Nächste Gruppe →", submit:"Ergebnisse anzeigen →", back:"← Vorherige Gruppe", group:"Gruppe ", of:" von ", progress:"Fortschritt" },
  }[safeLang];

  const handleSelect = (qid: string, idx: number) => {
    setAnswers(prev => ({ ...prev, [qid]: idx }));
  };

  const handleNext = () => {
    if (groupIdx < totalGroups - 1) setGroupIdx(g => g + 1);
    else {
      const scores = calcDrivers(answers, safeLang);
      const top = Object.entries(scores).sort(([,a],[,b]) => b - a)[0][0];
      const stability = answers["q9"] !== undefined ? ["high","medium","low","none"][answers["q9"]] : "medium";
      const metacognition = answers["q11"] !== undefined ? ["high","medium","low","vlow"][answers["q11"]] : "medium";
      const growth = answers["q12"] !== undefined ? ["clarity","decisiveness","stability","accuracy","growth"][answers["q12"]] : "growth";
      const params = new URLSearchParams({
        driver: top,
        stability,
        metacognition,
        growth,
        scores: JSON.stringify(scores),
      });
      router.push(`/mirror/irm-01/result?${params.toString()}`);
    }
  };

  const progressPct = ((groupIdx) / totalGroups) * 100;

  return (
    <>
      <style>{CSS}</style>
      <div className="c1-root">
        {/* Progress bar */}
        <div className="c1-progress-bar">
          <div className="c1-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="c1-inner">
          {/* Header */}
          <div className="c1-header">
            <div className="c1-group-indicator">
              <span className="c1-group-n">
                {UI.group}{groupIdx + 1}{UI.of}{totalGroups}
              </span>
              <span className="c1-group-title">{currentGroup.groupTitle}</span>
            </div>
            <p className="c1-group-desc">{currentGroup.groupDesc}</p>
          </div>

          {/* Questions */}
          <div className="c1-questions">
            {currentGroup.questions.map((q, qi) => (
              <div key={q.id} className="c1-question">
                <div className="c1-q-num">{String(qi + 1).padStart(2, "0")}</div>
                <div className="c1-q-body">
                  <p className="c1-q-text">{q.text}</p>
                  <div className="c1-options">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        className={`c1-option ${answers[q.id] === oi ? "c1-option--selected" : ""}`}
                        onClick={() => handleSelect(q.id, oi)}
                      >
                        <span className="c1-option-letter">{String.fromCharCode(65 + oi)}</span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="c1-nav">
            {groupIdx > 0 && (
              <button className="c1-back-btn" onClick={() => setGroupIdx(g => g - 1)}>
                {UI.back}
              </button>
            )}
            <button
              className={`c1-next-btn ${!groupAnswered ? "c1-next-btn--disabled" : ""}`}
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
.c1-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif}
.c1-progress-bar{position:fixed;top:0;left:0;right:0;height:3px;background:rgba(255,255,255,.06);z-index:100}
.c1-progress-fill{height:100%;background:#60a5fa;transition:width .4s}
.c1-inner{max-width:680px;margin:0 auto;padding:60px 24px 100px}
.c1-header{margin-bottom:32px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.07)}
.c1-group-indicator{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.c1-group-n{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#60a5fa;letter-spacing:.1em}
.c1-group-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#f0f0f8}
.c1-group-desc{font-size:13px;color:#6b7280}
.c1-questions{display:flex;flex-direction:column;gap:32px;margin-bottom:36px}
.c1-question{display:flex;gap:16px;align-items:flex-start}
.c1-q-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#4b5563;flex-shrink:0;margin-top:2px;width:20px}
.c1-q-body{flex:1}
.c1-q-text{font-size:14px;color:#f0f0f8;line-height:1.75;margin-bottom:14px}
.c1-options{display:flex;flex-direction:column;gap:8px}
.c1-option{display:flex;align-items:flex-start;gap:10px;background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;cursor:pointer;text-align:left;font-size:13px;color:#9ca3af;line-height:1.6;transition:all .15s;font-family:'DM Sans',sans-serif}
.c1-option:hover{border-color:rgba(96,165,250,.3);color:#f0f0f8}
.c1-option--selected{border-color:#60a5fa;background:rgba(96,165,250,.08);color:#f0f0f8}
.c1-option-letter{font-family:'Syne',sans-serif;font-size:10px;font-weight:800;color:#60a5fa;flex-shrink:0;margin-top:2px;width:14px}
.c1-nav{display:flex;justify-content:space-between;align-items:center;gap:12px}
.c1-back-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;background:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;cursor:pointer}
.c1-back-btn:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.c1-next-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#09090f;background:#60a5fa;border:none;padding:13px 28px;border-radius:12px;cursor:pointer;margin-left:auto;letter-spacing:.04em}
.c1-next-btn:hover{background:#93c5fd}
.c1-next-btn--disabled{opacity:.35;cursor:not-allowed;pointer-events:none}
`;
