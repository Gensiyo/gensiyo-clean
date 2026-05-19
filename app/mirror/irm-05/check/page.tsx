"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

interface Option { value: string; label: string; score: number; }
interface Question { id: string; text: string; sub?: string; biasTag?: string; biasColor?: string; options: Option[]; }
interface Group { num: string; title: string; subtitle: string; biasNote: string; questions: Question[]; }

// ── Bias color map ────────────────────────────────────────────────────────────
const BC: Record<string,string> = {
  overconfidence: "#6A5A8A",
  normalcy:       "#5A7A6A",
  sunk:           "#8A5A3A",
  status:         "#6A6A8A",
  planning:       "#7A8A3A",
  escalation:     "#8A3A3A",
  groupthink:     "#3A5A8A",
};

const biasLabel: Record<string, Record<Lang,string>> = {
  overconfidence: { en:"Overconfidence risk", de:"Übervertrauen-Risiko", zh:"过度自信风险" },
  normalcy:       { en:"Normalcy bias risk",  de:"Normalitätsverzerrung", zh:"正常化偏误风险" },
  sunk:           { en:"Sunk cost risk",       de:"Sunk-Cost-Risiko",     zh:"沉没成本风险" },
  status:         { en:"Status quo bias risk", de:"Status-quo-Risiko",    zh:"现状偏见风险" },
  planning:       { en:"Planning fallacy risk",de:"Planungsfehlschluss",  zh:"计划谬误风险" },
  escalation:     { en:"Escalation risk",      de:"Eskalationsrisiko",    zh:"承诺升级风险" },
  groupthink:     { en:"Groupthink risk",      de:"Gruppendenken-Risiko", zh:"集体思维风险" },
};

// ── Question data ─────────────────────────────────────────────────────────────
const groups: Record<Lang, Group[]> = {
  en: [
    {
      num:"01", title:"Coupling Detection",
      subtitle:"How far does this decision reach — and how fast would a failure travel?",
      biasNote:"Primary risks: Overconfidence in containment ability. Normalcy bias interpreting coupling signals as routine.",
      questions:[
        { id:"q1", text:"If this decision produces a significantly worse outcome than expected, which other decisions, systems, or commitments would be directly affected?",
          biasTag:"overconfidence", biasColor:BC.overconfidence,
          options:[
            {value:"A",score:1,label:"This decision is largely self-contained — failure stays within its own scope."},
            {value:"B",score:2,label:"One or two adjacent areas would be affected, but they have their own buffers."},
            {value:"C",score:3,label:"Several interconnected areas would be affected, with some propagation risk."},
            {value:"D",score:4,label:"Multiple systems are dependent on this decision — failure would propagate broadly."},
            {value:"E",score:5,label:"I have not mapped the downstream dependencies of this decision."},
          ]},
        { id:"q2", text:"How quickly would a failure in this decision become visible to the people who need to respond?",
          biasTag:"normalcy", biasColor:BC.normalcy,
          options:[
            {value:"A",score:1,label:"Immediately — failure signals are direct and unambiguous."},
            {value:"B",score:2,label:"Within days — detectable before significant secondary effects."},
            {value:"C",score:3,label:"Within weeks — early signals exist but require active monitoring."},
            {value:"D",score:4,label:"Months — by which point secondary effects may already be propagating."},
            {value:"E",score:5,label:"Structurally difficult to detect — may only become visible through cascading effects."},
          ]},
        { id:"q3", text:"If this decision creates a problem, what is the realistic capacity to intervene before it becomes self-reinforcing?",
          biasTag:"overconfidence", biasColor:BC.overconfidence,
          options:[
            {value:"A",score:1,label:"High — clear intervention mechanisms exist and are pre-resourced."},
            {value:"B",score:2,label:"Moderate — intervention is possible but requires coordination and time."},
            {value:"C",score:3,label:"Limited — intervention becomes harder as the problem develops."},
            {value:"D",score:4,label:"Minimal — by the time the problem is recognized, intervention capacity is largely consumed."},
            {value:"E",score:5,label:"Effectively none — failure propagates faster than any realistic intervention."},
          ]},
        { id:"q4", text:"Which best describes the narrative environment around this decision?",
          biasTag:"normalcy", biasColor:BC.normalcy,
          options:[
            {value:"A",score:1,label:"Independent — the decision stands on its own merits, not borrowed legitimacy."},
            {value:"B",score:2,label:"Supported — several narratives exist, but the decision could survive their revision."},
            {value:"C",score:3,label:"Dependent — validity depends significantly on one or two narratives remaining stable."},
            {value:"D",score:4,label:"Entangled — embedded in tightly coupled narrative structure; one failure destabilizes others."},
            {value:"E",score:5,label:"Unexamined — rests on assumptions that have not been tested."},
          ]},
        { id:"q5", text:"How tightly is this decision's success coupled to the behavior of parties not fully within your control?",
          biasTag:"overconfidence", biasColor:BC.overconfidence,
          options:[
            {value:"A",score:1,label:"Independent — succeeds based on our own execution."},
            {value:"B",score:2,label:"Loose — enough flexibility to adapt if external parties behave differently."},
            {value:"C",score:3,label:"Moderate — requires reasonable cooperation; significant deviation needs adjustment."},
            {value:"D",score:4,label:"Tight — success depends on specific external behaviors; deviations propagate directly."},
            {value:"E",score:5,label:"Critical — cannot succeed without precise coordination with parties outside our influence."},
          ]},
      ]},

    {
      num:"02", title:"Inertia Assessment",
      subtitle:"Where is the adjustment window — and how fast is it closing?",
      biasNote:"Primary risks: Sunk cost contaminating future evaluation. Status quo bias underweighting inaction costs. Planning fallacy underestimating exit cost.",
      questions:[
        { id:"q6", text:"How much has already been invested in the direction this decision continues — in time, money, relationships, and organizational identity?",
          biasTag:"sunk", biasColor:BC.sunk,
          options:[
            {value:"A",score:1,label:"Minimal — genuinely fresh decision without significant sunk costs."},
            {value:"B",score:2,label:"Moderate — history exists, but reversing course would not be traumatic."},
            {value:"C",score:3,label:"Significant — reversing would require acknowledging substantial prior expenditure as unrecoverable."},
            {value:"D",score:4,label:"Heavy — this decision is partly about protecting what has already been spent."},
            {value:"E",score:5,label:"Identity — questioning this direction means questioning the competence of those who made prior decisions."},
          ]},
        { id:"q7", text:"What is the realistic cost of NOT making this decision — of maintaining the current state?",
          biasTag:"status", biasColor:BC.status,
          options:[
            {value:"A",score:1,label:"Calculated explicitly — specific analysis of what inaction costs over the relevant time horizon."},
            {value:"B",score:2,label:"Estimated roughly — a sense of the inaction cost but not formally analyzed."},
            {value:"C",score:3,label:"Acknowledged but unquantified — costs known to exist but not worked through."},
            {value:"D",score:4,label:"Minimized — the current state feels manageable; inaction cost seems lower than action cost."},
            {value:"E",score:5,label:"Ignored — framed entirely as 'should we do this?' without analyzing what not doing this costs."},
          ]},
        { id:"q8", text:"If this decision needs to be reversed, how long and costly would that realistically be?",
          biasTag:"planning", biasColor:BC.planning,
          options:[
            {value:"A",score:1,label:"Days to weeks, at low cost — reversal is genuinely straightforward."},
            {value:"B",score:2,label:"Weeks to months, at moderate cost — possible but requires effort."},
            {value:"C",score:3,label:"Months to a year, at significant cost — painful but survivable."},
            {value:"D",score:4,label:"One to three years, at severe cost — would require organizational-level disruption."},
            {value:"E",score:5,label:"Effectively impossible within a relevant time horizon."},
          ]},
        { id:"q9", text:"Has the direction this decision continues been questioned seriously — with genuine openness to reversal — in the last 12 months?",
          biasTag:"sunk", biasColor:BC.sunk,
          options:[
            {value:"A",score:1,label:"Yes, structured — explicit reversal criteria and genuine willingness to change direction."},
            {value:"B",score:2,label:"Yes, informal — honest discussion about alternatives."},
            {value:"C",score:3,label:"Surface-level — questions raised but addressed by confirming the existing direction."},
            {value:"D",score:4,label:"Discouraged — raising doubts is socially or politically costly."},
            {value:"E",score:5,label:"Never meaningfully — the direction has been treated as settled."},
          ]},
        { id:"q10", text:"Who specifically has the authority, information, and incentive to call for major adjustment or exit if this goes wrong?",
          biasTag:"status", biasColor:BC.status,
          options:[
            {value:"A",score:1,label:"Specific person or body — clear authority and explicit incentive to act on deteriorating signals."},
            {value:"B",score:2,label:"Clear role — though specific incentive structure has not been examined."},
            {value:"C",score:3,label:"Assumed — 'someone would raise it' — mechanism assumed rather than designed."},
            {value:"D",score:4,label:"Conflicted — those with best information have incentives not to escalate."},
            {value:"E",score:5,label:"None — would require emergent crisis response, not a designed early-warning system."},
          ]},
      ]},

    {
      num:"03", title:"Reversibility Analysis",
      subtitle:"Is the exit path real — or assumed?",
      biasNote:"Primary risks: Overconfidence in 'we can always adjust.' Escalation redefining exit criteria as situation deteriorates. Planning fallacy underestimating reversal cost.",
      questions:[
        { id:"q11", text:"Has a specific reversal mechanism been designed — with defined triggers, named responsibility, and pre-allocated resources?",
          biasTag:"overconfidence", biasColor:BC.overconfidence,
          options:[
            {value:"A",score:1,label:"Yes, full — explicit triggers, named responsible party, and pre-allocated reversal resources before commitment."},
            {value:"B",score:2,label:"Partial — reversal triggers exist but responsibility and resources have not been pre-assigned."},
            {value:"C",score:3,label:"Informal — 'we would know when to stop' — criteria not explicit, mechanism not pre-designed."},
            {value:"D",score:4,label:"Assumed — 'we can always adjust course' — not tested against the actual structure of the decision."},
            {value:"E",score:5,label:"None — designed for success, not for the possibility of failure."},
          ]},
        { id:"q12", text:"How have the criteria for success — and the threshold for considering reversal — been defined?",
          biasTag:"escalation", biasColor:BC.escalation,
          options:[
            {value:"A",score:1,label:"Explicitly fixed before commitment — success looks like X, and reaching Y triggers serious exit consideration."},
            {value:"B",score:2,label:"Explicit with acknowledged flexibility — not for rationalization, but for genuine new information."},
            {value:"C",score:3,label:"General direction — specific reversal thresholds have not been set."},
            {value:"D",score:4,label:"Outcome-defined — 'we will know success when we see it.'"},
            {value:"E",score:5,label:"Moving — the criteria have already been revised once or more as initial targets were missed."},
          ]},
        { id:"q13", text:"Which components of this decision are irreversible once committed — where 'we can always go back' is structurally false?",
          biasTag:"planning", biasColor:BC.planning,
          options:[
            {value:"A",score:1,label:"Identified and managed — structured to delay commitment to irreversible components as long as possible."},
            {value:"B",score:2,label:"Identified and accepted — known and necessary, optimized around."},
            {value:"C",score:3,label:"Known but unaddressed — acknowledged as unavoidable without structural mitigation."},
            {value:"D",score:4,label:"Vague — general sense that some things would be hard to undo, but not specifically mapped."},
            {value:"E",score:5,label:"Unexamined — assumption has been that adjustment is always possible."},
          ]},
        { id:"q14", text:"At what point does this decision become self-reinforcing — where exit cost exceeds continuation cost regardless of outcome probability?",
          biasTag:"escalation", biasColor:BC.escalation,
          options:[
            {value:"A",score:1,label:"Calculated explicitly — we know the point of no return and have early-warning signals for approaching it."},
            {value:"B",score:2,label:"Roughly estimated — a sense of where commitment becomes self-reinforcing."},
            {value:"C",score:3,label:"Acknowledged as a risk but not specifically analyzed."},
            {value:"D",score:4,label:"Not analyzed — evaluated on expected-case projections only."},
            {value:"E",score:5,label:"Already there — exit may now be more expensive than continuation regardless of future probability."},
          ]},
      ]},

    {
      num:"04", title:"Cognitive Bias Scan",
      subtitle:"Which biases are active right now — examined directly.",
      biasNote:"Naming a bias while it is active reduces its influence. The discomfort of honest answers is itself diagnostic.",
      questions:[
        { id:"q15", text:"Complete this honestly: 'The main reason I am continuing with this decision rather than reconsidering it from scratch is...'",
          biasTag:"sunk", biasColor:BC.sunk,
          options:[
            {value:"A",score:1,label:"The future expected value — forward analysis justifies continuation."},
            {value:"B",score:2,label:"Strategic alignment — fits the direction regardless of sunk investment."},
            {value:"C",score:3,label:"Momentum and relationships — stopping would be disruptive to people and commitments."},
            {value:"D",score:4,label:"Protecting past investment — stopping means acknowledging prior decisions were mistakes."},
            {value:"E",score:5,label:"Avoiding accountability — someone would have to answer for what has already been decided."},
          ]},
        { id:"q16", text:"What is the strongest evidence this decision could go significantly worse than the plan assumes — and how seriously has it been engaged with?",
          biasTag:"overconfidence", biasColor:BC.overconfidence,
          options:[
            {value:"A",score:1,label:"Identified specifically and engaged with seriously — genuine analytical attention to the downside case."},
            {value:"B",score:2,label:"Acknowledged but not deeply analyzed — noted without working through the full downside scenario."},
            {value:"C",score:3,label:"Noted and minimized — assessed as unlikely or manageable without strong evidence."},
            {value:"D",score:4,label:"Uncomfortable to engage with — challenges the basis of the decision in threatening ways."},
            {value:"E",score:5,label:"Not sought — analysis focused on building the case, not stress-testing it."},
          ]},
        { id:"q17", text:"In the last month, have there been signals that the situation this decision is based on may be changing in ways that affect its validity?",
          biasTag:"normalcy", biasColor:BC.normalcy,
          options:[
            {value:"A",score:1,label:"Yes, acted on — specific signals identified and decision explicitly re-evaluated."},
            {value:"B",score:2,label:"Yes, noted — signals monitored but decision not yet formally re-examined."},
            {value:"C",score:3,label:"Possibly — things interpretable as warning signals, attributed to normal variation."},
            {value:"D",score:4,label:"Not that I know of — but I have not been actively looking for disconfirming signals."},
            {value:"E",score:5,label:"No mechanism — the framework has not included a way to receive signals challenging its validity."},
          ]},
        { id:"q18", text:"Who holds the most skeptical view of this decision — and how much genuine airtime has that view received?",
          biasTag:"groupthink", biasColor:BC.groupthink,
          options:[
            {value:"A",score:1,label:"Full airtime — specific concerns engaged with and genuinely influenced the decision's design."},
            {value:"B",score:2,label:"Heard but not resolved — skeptical views noted but core concerns not fully addressed."},
            {value:"C",score:3,label:"Marginal — strong group consensus has made skeptical position socially difficult to maintain."},
            {value:"D",score:4,label:"No significant skeptic — developed by people broadly aligned on its validity."},
            {value:"E",score:5,label:"Actively discouraged — expressing skepticism carries social or political costs."},
          ]},
        { id:"q19", text:"If you were evaluating this decision for the first time today — full knowledge of current situation, no prior commitment — would you make the same decision?",
          biasTag:"status", biasColor:BC.status,
          options:[
            {value:"A",score:1,label:"Yes, confidently — makes sense on the current situation independently of prior history."},
            {value:"B",score:2,label:"Probably — though I might structure some aspects differently if starting fresh."},
            {value:"C",score:3,label:"Genuinely unsure — prior commitment makes independent evaluation difficult."},
            {value:"D",score:4,label:"Probably not — I would decide differently, but unwinding feels more costly than continuing."},
            {value:"E",score:5,label:"No — I would not make this decision fresh today. Continuation is driven by prior investment, not current analysis."},
          ]},
        { id:"q20", text:"Honest estimate: how long would it realistically take to fully exit this decision if you decided to do so today?",
          biasTag:"planning", biasColor:BC.planning,
          options:[
            {value:"A",score:1,label:"Weeks — the exit path is short and I can describe its specific steps."},
            {value:"B",score:2,label:"Three to six months — significant but manageable within a normal planning cycle."},
            {value:"C",score:3,label:"Six to eighteen months — a major organizational project in itself."},
            {value:"D",score:4,label:"Two to four years — would consume significant organizational capacity over an extended period."},
            {value:"E",score:5,label:"More than four years, or effectively indeterminate."},
          ]},
      ]},
  ],

  de: [
    { num:"01", title:"Kopplungserkennung", subtitle:"Wie weit reicht diese Entscheidung — und wie schnell würde ein Versagen reisen?", biasNote:"Primäre Risiken: Übervertrauen in Eindämmungsfähigkeit. Normalitätsverzerrung bei Kopplungssignalen.",
      questions:[
        { id:"q1", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"Wenn diese Entscheidung ein deutlich schlechteres Ergebnis als erwartet produziert, welche anderen Entscheidungen oder Systeme wären direkt betroffen?", options:[{value:"A",score:1,label:"Weitgehend eigenständig — Versagen bleibt im eigenen Umfang."},{value:"B",score:2,label:"Ein oder zwei angrenzende Bereiche, mit eigenen Puffern."},{value:"C",score:3,label:"Mehrere vernetzte Bereiche mit Ausbreitungsrisiko."},{value:"D",score:4,label:"Mehrere Systeme abhängig — Versagen würde sich weit ausbreiten."},{value:"E",score:5,label:"Ich habe die nachgelagerten Abhängigkeiten nicht kartiert."}]},
        { id:"q2", biasTag:"normalcy", biasColor:BC.normalcy, text:"Wie schnell würde ein Versagen sichtbar für die Menschen, die reagieren müssen?", options:[{value:"A",score:1,label:"Sofort — direkte eindeutige Signale."},{value:"B",score:2,label:"Innerhalb von Tagen."},{value:"C",score:3,label:"Innerhalb von Wochen — mit aktiver Überwachung."},{value:"D",score:4,label:"Monate — Sekundäreffekte bereits in Gang."},{value:"E",score:5,label:"Strukturell schwer erkennbar — nur durch Kaskadeneffekte sichtbar."}]},
        { id:"q3", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"Wie realistisch ist die Kapazität zur Intervention bevor das Problem selbstverstärkend wird?", options:[{value:"A",score:1,label:"Hoch — klare Mechanismen vorressourciert."},{value:"B",score:2,label:"Moderat — Koordination und Zeit erforderlich."},{value:"C",score:3,label:"Begrenzt — wird schwieriger während Problem wächst."},{value:"D",score:4,label:"Minimal — Kapazität erschöpft wenn Problem erkannt."},{value:"E",score:5,label:"Effektiv keine — Versagen schneller als Intervention."}]},
        { id:"q4", biasTag:"normalcy", biasColor:BC.normalcy, text:"Wie ist das narrative Umfeld dieser Entscheidung?", options:[{value:"A",score:1,label:"Unabhängig — steht auf eigenen Beinen."},{value:"B",score:2,label:"Unterstützt — überlebt Revision der Narrative."},{value:"C",score:3,label:"Abhängig — Gültigkeit hängt an ein zwei stabilen Narrativen."},{value:"D",score:4,label:"Verflochten — ein Narrativ-Versagen destabilisiert alle."},{value:"E",score:5,label:"Ungeprüft — basiert auf ungetesteten Annahmen."}]},
        { id:"q5", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"Wie stark ist der Erfolg an Verhalten von Parteien außerhalb Ihrer Kontrolle gekoppelt?", options:[{value:"A",score:1,label:"Unabhängig."},{value:"B",score:2,label:"Lose — genug Flexibilität."},{value:"C",score:3,label:"Moderat — vernünftige Kooperation nötig."},{value:"D",score:4,label:"Eng — spezifische externe Verhaltensweisen nötig."},{value:"E",score:5,label:"Kritisch — präzise Koordination außerhalb des Einflusses nötig."}]},
      ]},
    { num:"02", title:"Trägheitsbewertung", subtitle:"Wo ist das Anpassungsfenster — und wie schnell schließt es sich?", biasNote:"Primäre Risiken: Sunk Cost, Status-quo-Verzerrung, Planungsfehlschluss.",
      questions:[
        { id:"q6", biasTag:"sunk", biasColor:BC.sunk, text:"Wie viel wurde bereits in diese Richtung investiert?", options:[{value:"A",score:1,label:"Minimal — echte neue Entscheidung."},{value:"B",score:2,label:"Moderat — Geschichte vorhanden aber kein Trauma."},{value:"C",score:3,label:"Erheblich — Umkehr erfordert nicht rückholbare Ausgaben anzuerkennen."},{value:"D",score:4,label:"Schwer — Entscheidung schützt teilweise vergangene Ausgaben."},{value:"E",score:5,label:"Identität — Richtung zu hinterfragen bedeutet Kompetenz zu hinterfragen."}]},
        { id:"q7", biasTag:"status", biasColor:BC.status, text:"Was sind die realistischen Kosten diese Entscheidung NICHT zu treffen?", options:[{value:"A",score:1,label:"Explizit berechnet."},{value:"B",score:2,label:"Grob geschätzt."},{value:"C",score:3,label:"Anerkannt aber unquantifiziert."},{value:"D",score:4,label:"Minimiert — Untätigkeit erscheint günstiger."},{value:"E",score:5,label:"Ignoriert — nur 'sollen wir es tun?' analysiert."}]},
        { id:"q8", biasTag:"planning", biasColor:BC.planning, text:"Wie lange und kostspielig wäre eine Umkehr realistisch?", options:[{value:"A",score:1,label:"Tage bis Wochen, niedrige Kosten."},{value:"B",score:2,label:"Wochen bis Monate, moderate Kosten."},{value:"C",score:3,label:"Monate bis ein Jahr, erhebliche Kosten."},{value:"D",score:4,label:"Ein bis drei Jahre, schwere Kosten."},{value:"E",score:5,label:"Effektiv unmöglich."}]},
        { id:"q9", biasTag:"sunk", biasColor:BC.sunk, text:"Wurde diese Richtung in den letzten 12 Monaten ernsthaft hinterfragt?", options:[{value:"A",score:1,label:"Ja, strukturiert — mit echten Umkehrkriterien."},{value:"B",score:2,label:"Ja, informell — ehrliche Diskussion."},{value:"C",score:3,label:"Oberflächlich — Fragen bestätigten die Richtung."},{value:"D",score:4,label:"Entmutigt — Zweifel sind sozial/politisch kostspielig."},{value:"E",score:5,label:"Nie bedeutungsvoll — als erledigt behandelt."}]},
        { id:"q10", biasTag:"status", biasColor:BC.status, text:"Wer hat Autorität, Information und Anreiz um bei Fehlschlag Anpassung zu fordern?", options:[{value:"A",score:1,label:"Spezifische Person mit klarer Autorität und Anreiz."},{value:"B",score:2,label:"Klare Rolle, Anreizstruktur ungeprüft."},{value:"C",score:3,label:"Angenommen — 'jemand würde es melden'."},{value:"D",score:4,label:"Konfliktierend — Informierte haben Anreiz nicht zu eskalieren."},{value:"E",score:5,label:"Keiner — nur Krisenreaktion, kein Frühwarnsystem."}]},
      ]},
    { num:"03", title:"Reversibilitätsanalyse", subtitle:"Ist der Ausstiegspfad real — oder angenommen?", biasNote:"Primäre Risiken: Übervertrauen, Eskalation, Planungsfehlschluss.",
      questions:[
        { id:"q11", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"Wurde ein spezifischer Umkehrmechanismus entworfen?", options:[{value:"A",score:1,label:"Vollständig — explizite Auslöser, benannte Verantwortung, vorallokierte Ressourcen."},{value:"B",score:2,label:"Teilweise — Auslöser vorhanden, Verantwortung unzugewiesen."},{value:"C",score:3,label:"Informell — 'wir würden wissen wann zu stoppen'."},{value:"D",score:4,label:"Angenommen — 'wir können immer den Kurs ändern'."},{value:"E",score:5,label:"Keiner — für Erfolg entworfen, nicht Misserfolg."}]},
        { id:"q12", biasTag:"escalation", biasColor:BC.escalation, text:"Wie wurden Erfolgskriterien und Umkehrschwellen definiert?", options:[{value:"A",score:1,label:"Explizit fixiert vor Verpflichtung."},{value:"B",score:2,label:"Explizit mit anerkannter Flexibilität für echte neue Informationen."},{value:"C",score:3,label:"Allgemeine Richtung — keine spezifischen Schwellen."},{value:"D",score:4,label:"Ergebnisdefiniert — 'wir erkennen Erfolg wenn wir ihn sehen'."},{value:"E",score:5,label:"Sich bewegend — Kriterien bereits revidiert als Ziele verfehlt wurden."}]},
        { id:"q13", biasTag:"planning", biasColor:BC.planning, text:"Welche Komponenten sind irreversibel sobald verpflichtet?", options:[{value:"A",score:1,label:"Identifiziert und gemanagt — Verpflichtung so lange wie möglich verzögert."},{value:"B",score:2,label:"Identifiziert und akzeptiert — notwendig, drum herum optimiert."},{value:"C",score:3,label:"Bekannt aber unbehandelt — unvermeidbar akzeptiert ohne Minderung."},{value:"D",score:4,label:"Vage — allgemeines Gefühl, nicht spezifisch kartiert."},{value:"E",score:5,label:"Ungeprüft — Annahme dass Anpassung immer möglich ist."}]},
        { id:"q14", biasTag:"escalation", biasColor:BC.escalation, text:"Wann wird diese Entscheidung selbstverstärkend — Exit-Kosten übersteigen Fortsetzungskosten?", options:[{value:"A",score:1,label:"Explizit berechnet — Point of No Return bekannt mit Frühwarnsignalen."},{value:"B",score:2,label:"Grob geschätzt."},{value:"C",score:3,label:"Als Risiko anerkannt aber nicht analysiert."},{value:"D",score:4,label:"Nicht analysiert — nur Erwartungsfallprojektionen."},{value:"E",score:5,label:"Bereits dort — Exit jetzt teurer als Fortsetzung."}]},
      ]},
    { num:"04", title:"Kognitive Verzerrungsprüfung", subtitle:"Welche Verzerrungen sind gerade aktiv?", biasNote:"Eine Verzerrung zu benennen während sie aktiv ist reduziert ihren Einfluss.",
      questions:[
        { id:"q15", biasTag:"sunk", biasColor:BC.sunk, text:"Vervollständigen Sie ehrlich: 'Der Hauptgrund warum ich diese Entscheidung fortführe statt sie neu zu überdenken ist...'", options:[{value:"A",score:1,label:"Zukünftiger Erwartungswert — Vorwärtsanalyse rechtfertigt Fortsetzung."},{value:"B",score:2,label:"Strategische Ausrichtung — passt zur Richtung unabhängig von Sunk Costs."},{value:"C",score:3,label:"Momentum und Beziehungen — Stoppen wäre disruptiv."},{value:"D",score:4,label:"Vergangene Investitionen schützen — Stoppen bedeutet frühere Entscheidungen einzugestehen."},{value:"E",score:5,label:"Verantwortung vermeiden — jemand müsste Antworten."}]},
        { id:"q16", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"Was ist der stärkste Beweis dass dies deutlich schlechter gehen könnte — und wie ernsthaft wurde er behandelt?", options:[{value:"A",score:1,label:"Spezifisch identifiziert und ernsthaft behandelt."},{value:"B",score:2,label:"Anerkannt aber nicht tief analysiert."},{value:"C",score:3,label:"Notiert und minimiert."},{value:"D",score:4,label:"Unangenehm zu behandeln — bedroht die Entscheidungsgrundlage."},{value:"E",score:5,label:"Nicht gesucht — Analyse auf Fall aufbauen fokussiert."}]},
        { id:"q17", biasTag:"normalcy", biasColor:BC.normalcy, text:"Gab es im letzten Monat Signale dass sich die Situation ändern könnte?", options:[{value:"A",score:1,label:"Ja, gehandelt — Entscheidung neu bewertet."},{value:"B",score:2,label:"Ja, notiert — überwacht aber nicht neu geprüft."},{value:"C",score:3,label:"Möglicherweise — als normale Variation attribuiert."},{value:"D",score:4,label:"Nicht dass ich weiß — aber nicht aktiv gesucht."},{value:"E",score:5,label:"Kein Mechanismus — kein Kanal für challeng Signale."}]},
        { id:"q18", biasTag:"groupthink", biasColor:BC.groupthink, text:"Wer hält die skeptischste Ansicht — und wie viel Sendezeit hat sie erhalten?", options:[{value:"A",score:1,label:"Volles Airtime — Bedenken behandelt und Design beeinflusst."},{value:"B",score:2,label:"Gehört aber ungelöst."},{value:"C",score:3,label:"Marginal — Konsens macht skeptische Position sozial schwer."},{value:"D",score:4,label:"Kein bedeutender Skeptiker."},{value:"E",score:5,label:"Aktiv entmutigt — Skepsis hat Kosten."}]},
        { id:"q19", biasTag:"status", biasColor:BC.status, text:"Wenn Sie diese Entscheidung heute zum ersten Mal bewertet hätten — volle Kenntnis, keine Vorverpflichtung — würden Sie dasselbe entscheiden?", options:[{value:"A",score:1,label:"Ja, zuversichtlich."},{value:"B",score:2,label:"Wahrscheinlich — einige Aspekte anders strukturiert."},{value:"C",score:3,label:"Wirklich unsicher — Vorverpflichtung erschwert unabhängige Bewertung."},{value:"D",score:4,label:"Wahrscheinlich nicht — aber Auflösung fühlt sich kostspieliger an als Fortsetzung."},{value:"E",score:5,label:"Nein — würde diese Entscheidung heute nicht treffen. Fortsetzung ist durch Vorinvestition getrieben."}]},
        { id:"q20", biasTag:"planning", biasColor:BC.planning, text:"Ehrliche Schätzung: Wie lange würde ein vollständiger Ausstieg realistisch dauern?", options:[{value:"A",score:1,label:"Wochen."},{value:"B",score:2,label:"Drei bis sechs Monate."},{value:"C",score:3,label:"Sechs bis achtzehn Monate."},{value:"D",score:4,label:"Zwei bis vier Jahre."},{value:"E",score:5,label:"Mehr als vier Jahre oder effektiv unbestimmt."}]},
      ]},
  ],

  zh: [
    { num:"01", title:"耦合性侦测", subtitle:"这个决策的失效会传播多远——速度多快？", biasNote:"主要风险：过度自信于控制能力。正常化偏误将耦合信号解读为常规。",
      questions:[
        { id:"q1", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"如果这个决策产生比预期差得多的结果，哪些其他决策、系统或承诺会直接受到影响？", options:[{value:"A",score:1,label:"基本独立——失效保留在自己的范围内。"},{value:"B",score:2,label:"一两个相邻领域会受影响，但它们有自己的缓冲。"},{value:"C",score:3,label:"几个相互关联的领域会受影响，有一定传播风险。"},{value:"D",score:4,label:"多个系统依赖这个决策——失效会广泛传播。"},{value:"E",score:5,label:"我还没有绘制这个决策的下游依赖关系。"}]},
        { id:"q2", biasTag:"normalcy", biasColor:BC.normalcy, text:"这个决策的失效会多快对需要响应的人变得可见？", options:[{value:"A",score:1,label:"立即——失效信号直接且明确。"},{value:"B",score:2,label:"几天内——在重大次级影响之前可以检测到。"},{value:"C",score:3,label:"几周内——早期信号存在但需要主动监测。"},{value:"D",score:4,label:"几个月——届时次级影响可能已经在传播。"},{value:"E",score:5,label:"结构上难以检测——可能只能通过级联效应才能看见。"}]},
        { id:"q3", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"如果这个决策造成问题，在它变得自我强化之前进行干预的现实能力是什么？", options:[{value:"A",score:1,label:"高——明确的干预机制存在且已预先配置资源。"},{value:"B",score:2,label:"中等——干预可能但需要协调和时间。"},{value:"C",score:3,label:"有限——随着问题发展干预变得更难。"},{value:"D",score:4,label:"极少——当问题被认识到时干预能力已基本耗尽。"},{value:"E",score:5,label:"实际上没有——失效传播速度快于任何现实干预。"}]},
        { id:"q4", biasTag:"normalcy", biasColor:BC.normalcy, text:"以下哪项最好地描述了这个决策周围的叙事环境？", options:[{value:"A",score:1,label:"独立——决策凭自身价值站立，不依赖借来的合法性。"},{value:"B",score:2,label:"有支撑——多个叙事存在，但决策能承受它们的修订。"},{value:"C",score:3,label:"依赖——有效性显著依赖一两个叙事保持稳定。"},{value:"D",score:4,label:"纠缠——嵌入紧密耦合的叙事结构；一个失效会使其他的不稳定。"},{value:"E",score:5,label:"未经审查——建立在未经测试的假设上。"}]},
        { id:"q5", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"这个决策的成功在多大程度上依赖于你无法完全控制的外部方的行为？", options:[{value:"A",score:1,label:"独立——成功基于我们自己的执行。"},{value:"B",score:2,label:"松散——足够灵活以适应不同的外部行为。"},{value:"C",score:3,label:"中等——需要合理合作；重大偏差需要调整。"},{value:"D",score:4,label:"紧密——成功依赖特定的外部行为；偏差直接传播到结果。"},{value:"E",score:5,label:"关键——没有对影响范围之外各方的精确协调无法成功。"}]},
      ]},
    { num:"02", title:"惯性评估", subtitle:"调整窗口在哪里——它关闭的速度有多快？", biasNote:"主要风险：沉没成本污染未来评估。现状偏见低估不行动成本。计划谬误低估退出成本。",
      questions:[
        { id:"q6", biasTag:"sunk", biasColor:BC.sunk, text:"在时间、金钱、关系和组织身份方面，这个决策继续的方向上已经投入了多少？", options:[{value:"A",score:1,label:"极少——真正的新决策，没有重大沉没成本。"},{value:"B",score:2,label:"中等——有历史，但改变方向不会造成组织创伤。"},{value:"C",score:3,label:"显著——改变方向需要承认大量先前支出无法收回。"},{value:"D",score:4,label:"沉重——这个决策部分是为了保护已经花费的东西。"},{value:"E",score:5,label:"身份——质疑这个方向意味着质疑做出先前决策的人的能力。"}]},
        { id:"q7", biasTag:"status", biasColor:BC.status, text:"不做这个决策——维持现状——的现实成本是什么？", options:[{value:"A",score:1,label:"明确计算——对不行动在相关时间范围内的成本有具体分析。"},{value:"B",score:2,label:"粗略估计——有不行动成本的概念但未正式分析。"},{value:"C",score:3,label:"承认但未量化——知道成本存在但未梳理清楚。"},{value:"D",score:4,label:"最小化——现状感觉可控；不行动成本似乎低于行动成本。"},{value:"E",score:5,label:"被忽视——完全框架为'我们应该这样做吗？'没有分析不这样做的成本。"}]},
        { id:"q8", biasTag:"planning", biasColor:BC.planning, text:"如果这个决策需要撤销，现实上需要多长时间、成本多高？", options:[{value:"A",score:1,label:"几天到几周，成本低——撤销真的很简单。"},{value:"B",score:2,label:"几周到几个月，中等成本——可能但需要努力。"},{value:"C",score:3,label:"几个月到一年，显著成本——痛苦但可承受。"},{value:"D",score:4,label:"一到三年，严重成本——需要组织级别的颠覆。"},{value:"E",score:5,label:"在相关时间范围内实际上不可能。"}]},
        { id:"q9", biasTag:"sunk", biasColor:BC.sunk, text:"在过去12个月里，这个决策继续的方向是否被认真质疑过——真正开放于撤销的可能？", options:[{value:"A",score:1,label:"是，有结构——明确的撤销标准和真正愿意改变方向。"},{value:"B",score:2,label:"是，非正式——关于替代方案的诚实讨论。"},{value:"C",score:3,label:"表面上——问题被提出但通过确认现有方向来解决。"},{value:"D",score:4,label:"被阻止——提出疑问在社会或政治上代价高昂。"},{value:"E",score:5,label:"从未有意义地——方向被视为已定，撤销问题从未被认真考虑。"}]},
        { id:"q10", biasTag:"status", biasColor:BC.status, text:"如果出了问题，谁具体有权力、信息和激励来要求重大调整或退出？", options:[{value:"A",score:1,label:"特定的人或机构——明确的权力和对恶化信号采取行动的明确激励。"},{value:"B",score:2,label:"明确的角色——虽然具体激励结构未被审查。"},{value:"C",score:3,label:"假设性的——'有人会提出来'——机制是假设的而不是设计好的。"},{value:"D",score:4,label:"利益冲突——拥有最佳信息的人没有激励升级问题。"},{value:"E",score:5,label:"没有——需要对可见危机的应急响应，不是设计好的预警系统。"}]},
      ]},
    { num:"03", title:"可逆性分析", subtitle:"退出路径是真实的——还是假设性的？", biasNote:"主要风险：过度自信于'我们随时可以调整'。承诺升级在情况恶化时重新定义退出标准。计划谬误低估撤销成本。",
      questions:[
        { id:"q11", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"是否设计了具体的撤销机制——有定义好的触发条件、指定的责任方和预先分配的资源？", options:[{value:"A",score:1,label:"是，完整——在承诺之前有明确触发条件、指定负责人和预先分配的撤销资源。"},{value:"B",score:2,label:"部分——撤销触发条件存在但责任和资源未预先指定。"},{value:"C",score:3,label:"非正式——'我们会知道什么时候停止'——标准不明确，机制未预先设计。"},{value:"D",score:4,label:"假设性的——'我们随时可以调整方向'——未针对决策的实际结构进行测试。"},{value:"E",score:5,label:"没有——为成功而设计，没有考虑失败的可能性。"}]},
        { id:"q12", biasTag:"escalation", biasColor:BC.escalation, text:"成功标准——以及考虑撤销的阈值——是如何定义的？", options:[{value:"A",score:1,label:"在承诺前明确固定——成功看起来是X，达到Y时认真考虑退出。"},{value:"B",score:2,label:"明确但承认灵活性——不是为了合理化，而是为了真正的新信息。"},{value:"C",score:3,label:"大方向已定——没有设定具体的审查决策的阈值。"},{value:"D",score:4,label:"由结果定义——'我们看到成功时就知道了。'"},{value:"E",score:5,label:"移动的——随着初始目标未达成，标准已经被修订过一次或多次。"}]},
        { id:"q13", biasTag:"planning", biasColor:BC.planning, text:"一旦承诺，这个决策的哪些组成部分是不可逆的——'我们随时可以回头'在结构上是错误的？", options:[{value:"A",score:1,label:"已识别并管理——尽可能长时间延迟对不可逆组件的承诺。"},{value:"B",score:2,label:"已识别并接受——已知且必要，已围绕它们优化。"},{value:"C",score:3,label:"已知但未处理——被接受为不可避免，没有结构性缓解。"},{value:"D",score:4,label:"模糊——大致感觉有些事情难以撤销，但未具体映射。"},{value:"E",score:5,label:"未经审查——假设调整始终是可能的。"}]},
        { id:"q14", biasTag:"escalation", biasColor:BC.escalation, text:"这个决策在什么时候变得自我强化——退出成本超过继续成本，与结果概率无关？", options:[{value:"A",score:1,label:"已明确计算——我们知道不归点并为接近它设计了预警信号。"},{value:"B",score:2,label:"粗略估计——对承诺变得自我强化的位置有感觉。"},{value:"C",score:3,label:"被认可为风险但未具体分析。"},{value:"D",score:4,label:"未分析——仅基于预期情况预测进行评估。"},{value:"E",score:5,label:"已经在那里——退出现在可能比继续更贵，不管未来概率如何。"}]},
      ]},
    { num:"04", title:"认知偏误扫描", subtitle:"哪些偏误现在正在激活——通过直接审查。", biasNote:"在偏误激活时命名它可以减少其影响。诚实回答的不适感本身就是诊断信号。",
      questions:[
        { id:"q15", biasTag:"sunk", biasColor:BC.sunk, text:"尽可能诚实地完成这句话：'我继续这个决策而不是从头重新考虑的主要原因是...'", options:[{value:"A",score:1,label:"未来预期价值——对未来的分析证明继续是合理的。"},{value:"B",score:2,label:"战略一致性——与我们想要的方向一致，不管沉没投资如何。"},{value:"C",score:3,label:"势头和关系——停止对人和承诺会造成破坏。"},{value:"D",score:4,label:"保护过去的投资——停止意味着承认先前的决策是错误的。"},{value:"E",score:5,label:"避免问责——有人（可能是我）必须为已做出的决策负责。"}]},
        { id:"q16", biasTag:"overconfidence", biasColor:BC.overconfidence, text:"这个决策比计划假设的糟糕得多的最强证据是什么——以及它被多认真地对待？", options:[{value:"A",score:1,label:"具体识别并认真对待——对下行情况进行了真正的分析关注。"},{value:"B",score:2,label:"承认但未深入分析——注意到但未完整梳理下行情景。"},{value:"C",score:3,label:"注意到并最小化——评估为不太可能或可管理，没有强有力的证据。"},{value:"D",score:4,label:"不舒服去对待——以威胁性的方式挑战决策的基础。"},{value:"E",score:5,label:"未寻求——分析专注于建立决策案例而不是压力测试它。"}]},
        { id:"q17", biasTag:"normalcy", biasColor:BC.normalcy, text:"在过去一个月里，是否有信号表明这个决策所基于的情况可能正在改变？", options:[{value:"A",score:1,label:"是，已采取行动——识别出具体信号，决策已明确重新评估。"},{value:"B",score:2,label:"是，已注意到——信号在监测中但决策尚未正式重新审查。"},{value:"C",score:3,label:"可能——有些事情可以被解读为预警信号，但被归因于正常波动。"},{value:"D",score:4,label:"据我所知没有——但我没有主动寻找否定性信号。"},{value:"E",score:5,label:"没有机制——框架中没有包含接收挑战其有效性信号的方式。"}]},
        { id:"q18", biasTag:"groupthink", biasColor:BC.groupthink, text:"谁对这个决策持最怀疑的观点——那个观点获得了多少真正的发言时间？", options:[{value:"A",score:1,label:"充分发言——具体关切被对待，真正影响了决策设计。"},{value:"B",score:2,label:"被听到但未解决——怀疑性观点被注意但核心关切未完全解决。"},{value:"C",score:3,label:"边缘化——强烈的群体共识使怀疑立场在社会上难以维持。"},{value:"D",score:4,label:"没有重大怀疑者——由大体一致认为其有效的人开发。"},{value:"E",score:5,label:"被积极阻止——表达对这个决策的怀疑有社会或政治代价。"}]},
        { id:"q19", biasTag:"status", biasColor:BC.status, text:"如果你今天第一次评估这个决策——完全了解当前情况，没有任何先前承诺——你会做同样的决定吗？", options:[{value:"A",score:1,label:"是，有信心——决策基于当前情况独立成立，不依赖先前历史。"},{value:"B",score:2,label:"可能——虽然如果从头开始我可能会以不同方式构建某些方面。"},{value:"C",score:3,label:"真正不确定——诚实的回答是先前的承诺使独立评估当前情况变得困难。"},{value:"D",score:4,label:"可能不会——如果从头开始我会做不同的决定，但解除当前承诺感觉比继续更贵。"},{value:"E",score:5,label:"不——我今天不会做这个决定。继续是由先前投资而不是当前分析驱动的。"}]},
        { id:"q20", biasTag:"planning", biasColor:BC.planning, text:"诚实估计：如果你今天决定退出，完全退出这个决策现实上需要多长时间？", options:[{value:"A",score:1,label:"几周——退出路径很短，我可以描述其具体步骤。"},{value:"B",score:2,label:"三到六个月——显著但在正常规划周期内可管理。"},{value:"C",score:3,label:"六到十八个月——本身就是一个重大组织项目。"},{value:"D",score:4,label:"两到四年——将在较长时间内消耗大量组织能力。"},{value:"E",score:5,label:"超过四年，或实际上不确定。"}]},
      ]},
  ],
};

// ── Scoring ───────────────────────────────────────────────────────────────────
function score(answers: Record<string,string>, qIds: string[], qData: Group[]): number {
  const allQ = qData.flatMap(g=>g.questions);
  return qIds.reduce((sum,id)=>{
    const q = allQ.find(q=>q.id===id);
    if (!q) return sum;
    const opt = q.options.find(o=>o.value===answers[id]);
    return sum + (opt?.score??0);
  }, 0);
}

function buildParams(answers: Record<string,string>, lang: Lang): URLSearchParams {
  const gData = groups[lang];
  const coupling = score(answers, ["q1","q2","q3","q4","q5"], gData);
  const inertia  = score(answers, ["q6","q7","q8","q9","q10"], gData);
  const revers   = score(answers, ["q11","q12","q13","q14"], gData);
  const bias     = score(answers, ["q15","q16","q17","q18","q19","q20"], gData);

  // Active bias detection
  const biasMap: Record<string,string[]> = {
    sunk:["q6","q9","q15"], overconfidence:["q1","q3","q5","q11","q16"],
    normalcy:["q2","q4","q17"], escalation:["q12","q14","q19"],
    groupthink:["q18"], planning:["q8","q13","q20"], status:["q7","q10","q19"],
  };
  const activeBiases = Object.entries(biasMap)
    .filter(([,ids])=>ids.some(id=>{
      const q = gData.flatMap(g=>g.questions).find(q=>q.id===id);
      const opt = q?.options.find(o=>o.value===answers[id]);
      return (opt?.score??0)>=4;
    }))
    .map(([name])=>name)
    .join(",");

  // Q19 is the pivot question
  const q19 = gData.flatMap(g=>g.questions).find(q=>q.id==="q19");
  const q19score = q19?.options.find(o=>o.value===answers["q19"])?.score??0;

  return new URLSearchParams({ coupling:String(coupling), inertia:String(inertia), revers:String(revers), bias:String(bias), activeBiases, q19:String(q19score), lang });
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function IRM05CheckPage() {
  const { lang } = useLang();
  const router = useRouter();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const isZh = safeLang==="zh";
  const gData = groups[safeLang];
  const IRM5 = "#B8860B";
  const serif = isZh?"'Noto Serif SC',Georgia,serif":"'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";

  const [groupIdx, setGroupIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string,string>>({});

  const cur = gData[groupIdx];
  const totalGroups = gData.length;
  const groupAnswered = cur.questions.every(q=>answers[q.id]!==undefined);
  const totalQ = gData.flatMap(g=>g.questions).length;
  const answeredQ = Object.keys(answers).length;

  const L = {
    en:{prev:"← Previous",next:"Continue →",finish:"See Risk Profile →",of:"of",grp:"Group",answer:"Please answer all questions"},
    de:{prev:"← Zurück",next:"Weiter →",finish:"Risikoprofil →",of:"von",grp:"Gruppe",answer:"Bitte alle Fragen beantworten"},
    zh:{prev:"← 上一组",next:"继续 →",finish:"查看风险档案 →",of:"组，共",grp:"第",answer:"请回答所有问题"},
  }[safeLang];

  const handleNext = () => {
    if (groupIdx < totalGroups-1) {
      setGroupIdx(g=>g+1);
      window.scrollTo({top:0,behavior:"smooth"});
    } else {
      router.push(`/mirror/irm-05/result?${buildParams(answers,safeLang).toString()}`);
    }
  };

  return (
    <div style={{background:"#0a0a0f",color:"#e8e6e0",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
        .i5c-slide{animation:slideIn .4s ease both}
        .i5c-opt{display:flex;align-items:flex-start;gap:1rem;padding:1.1rem 1.25rem;border:1px solid #1a1a22;background:#0d0d14;cursor:pointer;transition:border-color .2s,background .2s;text-align:left;width:100%}
        .i5c-opt:hover{border-color:rgba(184,134,11,.3);background:linear-gradient(135deg,#0f0d04,#0d0d14)}
        .i5c-opt.sel{border-color:${IRM5};background:linear-gradient(135deg,#130f04,#0d0d14)}
        .i5c-radio{width:16px;height:16px;border:1px solid #3a3a48;border-radius:50%;flex-shrink:0;margin-top:.15rem;display:flex;align-items:center;justify-content:center;transition:border-color .2s}
        .i5c-opt.sel .i5c-radio{border-color:${IRM5}}
        .i5c-dot{width:8px;height:8px;border-radius:50%;background:${IRM5};opacity:0;transition:opacity .2s}
        .i5c-opt.sel .i5c-dot{opacity:1}
        .i5c-next{display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 2rem;background:${IRM5};color:#0a0806;font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;font-weight:500;border:none;cursor:pointer;transition:opacity .2s,transform .15s}
        .i5c-next:hover:not(:disabled){opacity:.85;transform:translateY(-1px)}
        .i5c-next:disabled{opacity:.35;cursor:not-allowed}
        .i5c-prev{display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 1.5rem;background:transparent;color:#5a5850;font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;border:1px solid #2a2a38;cursor:pointer;transition:border-color .2s,color .2s}
        .i5c-prev:hover{border-color:#3a3a48;color:#9a9890}
        .i5c-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px}
      `}</style>
      <div className="i5c-noise"/>

      {/* Progress */}
      <div style={{position:"fixed",top:0,left:0,right:0,height:2,background:"#131318",zIndex:100}}>
        <div style={{height:"100%",width:`${(answeredQ/totalQ)*100}%`,background:IRM5,transition:"width .4s ease"}}/>
      </div>

      {/* Header */}
      <div style={{position:"fixed",top:0,left:0,right:0,padding:"1rem 2rem",background:"rgba(10,10,15,.92)",backdropFilter:"blur(12px)",borderBottom:"1px solid #131318",zIndex:99,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".2em",color:IRM5}}>IRM-05</p>
        <p style={{fontFamily:mono,fontSize:".6rem",letterSpacing:".12em",color:"#3a3a48"}}>
          {isZh?`第 ${groupIdx+1} 组，共 ${totalGroups} 组`:`${L.grp} ${groupIdx+1} ${L.of} ${totalGroups}`}
        </p>
        <div style={{display:"flex",gap:"4px"}}>
          {gData.map((_,i)=><div key={i} style={{width:24,height:3,background:i<=groupIdx?IRM5:"#1a1a22",transition:"background .3s"}}/>)}
        </div>
      </div>

      <div style={{maxWidth:760,margin:"0 auto",padding:"7rem 2rem 4rem"}}>

        {/* Group header */}
        <div className="i5c-slide" key={`h-${groupIdx}`} style={{marginBottom:"3rem"}}>
          <p style={{fontFamily:mono,fontSize:".58rem",letterSpacing:".22em",color:IRM5,textTransform:"uppercase",marginBottom:".75rem"}}>
            {isZh?`第 ${cur.num} 组`:`Group ${cur.num}`}
          </p>
          <h2 style={{fontFamily:serif,fontSize:"clamp(1.5rem,4vw,2.5rem)",fontWeight:200,letterSpacing:isZh?".02em":"-.02em",color:"#f0ede6",lineHeight:1.1,marginBottom:"1rem"}}>{cur.title}</h2>
          <p style={{fontFamily:isZh?serif:mono,fontSize:".82rem",color:"#5a5850",lineHeight:1.7,letterSpacing:isZh?".04em":".02em",marginBottom:"1rem"}}>{cur.subtitle}</p>
          <p style={{fontFamily:isZh?serif:mono,fontSize:".72rem",color:"#4a3a2a",lineHeight:1.6,letterSpacing:isZh?".03em":".01em",fontStyle:"italic"}}>{cur.biasNote}</p>
        </div>

        {/* Questions */}
        <div className="i5c-slide" key={`q-${groupIdx}`} style={{display:"flex",flexDirection:"column",gap:"3rem"}}>
          {cur.questions.map((q,qi)=>(
            <div key={q.id}>
              {/* Bias tag */}
              {q.biasTag && (
                <div style={{display:"inline-flex",alignItems:"center",gap:".5rem",marginBottom:".85rem",padding:".25rem .75rem",background:`${q.biasColor}22`,border:`1px solid ${q.biasColor}44`}}>
                  <span style={{width:6,height:6,borderRadius:"50%",background:q.biasColor,flexShrink:0}}/>
                  <span style={{fontFamily:mono,fontSize:".55rem",letterSpacing:".1em",color:q.biasColor,textTransform:"uppercase"}}>{biasLabel[q.biasTag]?.[safeLang]}</span>
                </div>
              )}
              <p style={{fontFamily:serif,fontSize:"clamp(.95rem,2vw,1.15rem)",fontWeight:300,color:"#e8e6e0",lineHeight:1.55,letterSpacing:isZh?".02em":"-.01em",marginBottom:"1.25rem"}}>
                {qi+1}. {q.text}
              </p>
              <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
                {q.options.map(opt=>(
                  <button key={opt.value} className={`i5c-opt${answers[q.id]===opt.value?" sel":""}`}
                    onClick={()=>setAnswers(a=>({...a,[q.id]:opt.value}))}>
                    <div className="i5c-radio"><div className="i5c-dot"/></div>
                    <span style={{fontFamily:isZh?serif:mono,fontSize:".8rem",color:answers[q.id]===opt.value?"#e8e6e0":"#7a7870",lineHeight:1.6,letterSpacing:isZh?".03em":".01em",transition:"color .2s"}}>
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div style={{marginTop:"3.5rem",paddingTop:"2rem",borderTop:"1px solid #131318",display:"flex",alignItems:"center",gap:"1rem"}}>
          {groupIdx>0&&<button className="i5c-prev" onClick={()=>{setGroupIdx(g=>g-1);window.scrollTo({top:0,behavior:"smooth"})}}>{L.prev}</button>}
          <button className="i5c-next" onClick={handleNext} disabled={!groupAnswered}>
            {groupIdx===totalGroups-1?L.finish:L.next}
          </button>
          {!groupAnswered&&<p style={{fontFamily:mono,fontSize:".6rem",color:"#2a2a38",letterSpacing:".1em"}}>{L.answer}</p>}
        </div>

      </div>
    </div>
  );
}


