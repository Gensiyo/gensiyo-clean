// app/method/c3r/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

export default async function C3RPage() {
  const lang = (await getLang()) as "zh"|"en"|"de";

  const T = {
    zh: {
      back:"← Method", badge:"Method · C³R 框架",
      title:"C³R",
      subtitle:"面向不可逆后果的四个强制检查点",
      tagline:"不是每个决策都需要 C³R。但当失败可能是不可逆的，这四个检查点缺一不可。",
      dimensions: [
        {
          id:"C1", key:"Calm", color:"#34d399",
          title:"Calm · 冷静",
          question:"这个决定是否是在压力之下做出的？",
          desc:"Calm 不是情绪状态，而是决策的前提条件。压力越高，不可逆错误的概率越高。",
          signals:["人为制造的紧迫感","对声誉或地位的恐惧","道德愤怒或激愤叙事","'现在不做就来不及了'"],
          rule:"如果 Calm 缺失 → 必须延迟。任何不允许冷却的决策，几乎一定在结构上是不安全的。",
          check:"这种紧迫性是真实的还是被制造的？",
        },
        {
          id:"C2", key:"Clarity", color:"#60a5fa",
          title:"Clarity · 清晰",
          question:"你是否看见了最坏的合理失败路径？",
          desc:"不是最佳情况，而是合理的最坏失败。包括二阶伤害、谁会被影响、谁无法退出。",
          signals:["只考虑最好情况","忽略二阶后果","不清楚谁承担代价","结构约束被意图替代"],
          rule:"最坏路径不清晰 → 不要推进。",
          check:"如果这个决策失败，谁无法退出？",
        },
        {
          id:"C3", key:"Cost", color:"#fbbf24",
          title:"Cost · 代价",
          question:"失败时，谁承担代价？",
          desc:"决策权与后果承担必须对齐。没有代价的权力必然鲁莽。代价被转嫁给无法拒绝的人，是结构性风险。",
          signals:["代价由他人承担","决策者不承担后果","代价不对称但权力集中","退出对某些人比其他人代价更高"],
          rule:"代价被转嫁 → 限制决策权或启动否决机制。",
          check:"如果失败，谁付出最多？他们是否有选择权？",
        },
        {
          id:"R", key:"Repairability", color:"#f87171",
          title:"Repairability · 可修复性",
          question:"如果错了，是否存在真实的回滚路径？",
          desc:"可逆性不是愿望，而是结构性条件。退出路径必须在决策前就已存在，而不是在失败后才去寻找。",
          signals:["没有明确的退出条件","修复依赖运气或外部宽恕","回滚成本极高","'到时候再说'"],
          rule:"没有真实退出路径 → 提高门槛或不作决策。",
          check:"如果明天需要撤回这个决策，代价是什么？路径是否存在？",
        },
      ],
      irm_title:"与 IRM-09 的关系",
      irm_body:"C³R 是决策前的状态检查，IRM-09 是决策结构的量化分析。C³R 问'现在是否适合做决定'，IRM-09 问'这个决定的结构风险是什么'。两者组合，才是完整的决策保护。",
      irm_link:"进入 IRM-09 →",
      irm_href:"/gen-invest/irm/irm-09",
      mirror_title:"与 Mirror 的关系",
      mirror_body:"Mirror 评估决策者的认知状态——Calm 检查的前提正是 Mirror 的输出。如果 Mirror 显示高度紧迫偏差或叙事驱动，C³R 的 Calm 关卡就会触发延迟。",
      mirror_link:"进入 Mirror →",
      mirror_href:"/mirror",
    },
    en: {
      back:"← Method", badge:"Method · C³R Framework",
      title:"C³R",
      subtitle:"Four mandatory checkpoints for irreversible consequences",
      tagline:"Not every decision needs C³R. But when failure may be irreversible, all four checkpoints are non-negotiable.",
      dimensions: [
        {
          id:"C1", key:"Calm", color:"#34d399",
          title:"Calm",
          question:"Is this decision being made under pressure?",
          desc:"Calm is not an emotional state — it is a precondition for decision-making. The higher the pressure, the higher the probability of irreversible error.",
          signals:["Artificially created urgency","Fear about reputation or status","Moral outrage or inflamed narratives","'If you don't act now it's too late'"],
          rule:"If Calm is absent → delay is mandatory. Any decision that does not allow cooling is almost certainly structurally unsafe.",
          check:"Is this urgency real or manufactured?",
        },
        {
          id:"C2", key:"Clarity", color:"#60a5fa",
          title:"Clarity",
          question:"Do you see the worst reasonable failure path?",
          desc:"Not the best case, but the reasonable worst case. Including second-order harm, who will be affected, who cannot exit.",
          signals:["Only considering best cases","Ignoring second-order consequences","Unclear who bears the cost","Structural constraints replaced by intentions"],
          rule:"Worst path unclear → do not proceed.",
          check:"If this decision fails, who cannot exit?",
        },
        {
          id:"C3", key:"Cost", color:"#fbbf24",
          title:"Cost",
          question:"When it fails, who bears the cost?",
          desc:"Decision authority and consequence-bearing must be aligned. Power without cost is inevitably reckless.",
          signals:["Cost borne by others","Decision-makers face no consequences","Asymmetric cost with concentrated power","Exit costs more for some than others"],
          rule:"Cost transferred → restrict decision authority or activate veto mechanisms.",
          check:"If it fails, who pays most? Do they have a choice?",
        },
        {
          id:"R", key:"Repairability", color:"#f87171",
          title:"Repairability",
          question:"If wrong, does a real rollback path exist?",
          desc:"Reversibility is not a wish — it is a structural condition. Exit paths must exist before the decision, not be sought after failure.",
          signals:["No clear exit conditions","Recovery depends on luck or external forgiveness","Rollback costs are prohibitive","'We'll deal with it then'"],
          rule:"No real exit path → raise the threshold or do not decide.",
          check:"If this decision needs to be reversed tomorrow, what is the cost? Does the path exist?",
        },
      ],
      irm_title:"Relationship to IRM-09",
      irm_body:"C³R is a pre-decision state check; IRM-09 is a quantitative analysis of decision structure. C³R asks 'is now the right time to decide'; IRM-09 asks 'what are the structural risks of this decision'. Combined, they form complete decision protection.",
      irm_link:"Go to IRM-09 →",
      irm_href:"/gen-invest/irm/irm-09",
      mirror_title:"Relationship to Mirror",
      mirror_body:"Mirror assesses the decision-maker's cognitive state — the premise of Calm is exactly Mirror's output. If Mirror shows high urgency bias or narrative drive, C³R's Calm checkpoint triggers a delay.",
      mirror_link:"Go to Mirror →",
      mirror_href:"/mirror",
    },
    de: {
      back:"← Method", badge:"Method · C³R Framework",
      title:"C³R",
      subtitle:"Vier obligatorische Kontrollpunkte für irreversible Konsequenzen",
      tagline:"Nicht jede Entscheidung braucht C³R. Aber wenn Scheitern irreversibel sein kann, sind alle vier Kontrollpunkte unverzichtbar.",
      dimensions: [
        {
          id:"C1", key:"Calm", color:"#34d399",
          title:"Calm · Ruhe",
          question:"Wird diese Entscheidung unter Druck getroffen?",
          desc:"Calm ist kein emotionaler Zustand — es ist eine Voraussetzung für Entscheidungsfindung.",
          signals:["Künstlich erzeugte Dringlichkeit","Angst um Reputation oder Status","Moralische Empörung","'Jetzt oder nie'"],
          rule:"Wenn Calm fehlt → Verzögerung ist obligatorisch.",
          check:"Ist diese Dringlichkeit real oder hergestellt?",
        },
        {
          id:"C2", key:"Clarity", color:"#60a5fa",
          title:"Clarity · Klarheit",
          question:"Siehst du den schlimmsten vernünftigen Scheiternspfad?",
          desc:"Nicht der beste Fall, sondern der vernünftige schlimmste Fall.",
          signals:["Nur beste Fälle betrachten","Zweitrangige Konsequenzen ignorieren","Unklar wer die Kosten trägt"],
          rule:"Schlimmster Pfad unklar → nicht fortfahren.",
          check:"Wenn diese Entscheidung scheitert, wer kann nicht aussteigen?",
        },
        {
          id:"C3", key:"Cost", color:"#fbbf24",
          title:"Cost · Kosten",
          question:"Wenn es scheitert, wer trägt die Kosten?",
          desc:"Entscheidungsbefugnis und Konsequenzübernahme müssen ausgerichtet sein.",
          signals:["Kosten von anderen getragen","Entscheidungsträger haben keine Konsequenzen"],
          rule:"Kosten übertragen → Entscheidungsbefugnis einschränken.",
          check:"Wenn es scheitert, wer zahlt am meisten?",
        },
        {
          id:"R", key:"Repairability", color:"#f87171",
          title:"Repairability · Reparierbarkeit",
          question:"Wenn falsch, existiert ein echter Rollback-Pfad?",
          desc:"Umkehrbarkeit ist kein Wunsch — es ist eine strukturelle Bedingung.",
          signals:["Keine klaren Ausstiegsbedingungen","Wiederherstellung hängt von Glück ab"],
          rule:"Kein echter Ausstiegspfad → Schwelle erhöhen oder nicht entscheiden.",
          check:"Wenn diese Entscheidung morgen rückgängig gemacht werden muss, was sind die Kosten?",
        },
      ],
      irm_title:"Beziehung zu IRM-09",
      irm_body:"C³R ist eine Zustandsprüfung vor der Entscheidung; IRM-09 ist eine quantitative Analyse der Entscheidungsstruktur.",
      irm_link:"Zu IRM-09 →",
      irm_href:"/gen-invest/irm/irm-09",
      mirror_title:"Beziehung zu Mirror",
      mirror_body:"Mirror bewertet den kognitiven Zustand des Entscheidungsträgers — die Voraussetzung von Calm ist genau die Ausgabe von Mirror.",
      mirror_link:"Zu Mirror →",
      mirror_href:"/mirror",
    },
  };

  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="c3-root">
        <div className="c3-inner">
          <Link href="/method" className="c3-back">{t.back}</Link>

          <div className="c3-header">
            <div className="c3-badge">{t.badge}</div>
            <h1 className="c3-title">{t.title}</h1>
            <p className="c3-subtitle">{t.subtitle}</p>
            <blockquote className="c3-tagline">{t.tagline}</blockquote>
          </div>

          <div className="c3-dims">
            {t.dimensions.map((d) => (
              <div key={d.id} className="c3-dim" style={{ borderColor: d.color + "33" }}>
                <div className="c3-dim-header">
                  <span className="c3-dim-id" style={{ color: d.color, borderColor: d.color + "44", background: d.color + "11" }}>{d.id}</span>
                  <h2 className="c3-dim-title" style={{ color: d.color }}>{d.title}</h2>
                </div>
                <p className="c3-dim-question">"{d.question}"</p>
                <p className="c3-dim-desc">{d.desc}</p>
                <div className="c3-signals">
                  {d.signals.map((s, i) => (
                    <div key={i} className="c3-signal">
                      <span style={{ color: d.color, flexShrink:0 }}>⚠</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
                <div className="c3-rule" style={{ borderColor: d.color + "33", background: d.color + "08" }}>
                  <span className="c3-rule-text">{d.rule}</span>
                </div>
                <div className="c3-check">
                  <span className="c3-check-label" style={{ color: d.color }}>?</span>
                  <span className="c3-check-text">{d.check}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="c3-relations">
            <div className="c3-rel-card" style={{ borderColor:"rgba(167,139,250,.25)" }}>
              <div className="c3-rel-title">{t.irm_title}</div>
              <p className="c3-rel-body">{t.irm_body}</p>
              <Link href={t.irm_href} className="c3-rel-link" style={{ color:"#a78bfa", borderColor:"rgba(167,139,250,.3)", background:"rgba(167,139,250,.06)" }}>{t.irm_link}</Link>
            </div>
            <div className="c3-rel-card" style={{ borderColor:"rgba(200,169,110,.25)" }}>
              <div className="c3-rel-title">{t.mirror_title}</div>
              <p className="c3-rel-body">{t.mirror_body}</p>
              <Link href={t.mirror_href} className="c3-rel-link" style={{ color:"#c8a96e", borderColor:"rgba(200,169,110,.3)", background:"rgba(200,169,110,.06)" }}>{t.mirror_link}</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.c3-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.c3-inner{max-width:760px;margin:0 auto}
.c3-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.c3-back:hover{color:#f0f0f8}
.c3-header{margin-bottom:40px;padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,.07)}
.c3-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c8a96e;margin-bottom:14px}
.c3-title{font-family:'Syne',sans-serif;font-size:clamp(40px,6vw,64px);font-weight:800;letter-spacing:-.04em;color:#f0f0f8;margin-bottom:8px;line-height:1}
.c3-subtitle{font-size:15px;color:#9ca3af;margin-bottom:16px;line-height:1.75}
.c3-tagline{font-size:14px;color:#d1d5db;line-height:1.8;font-style:italic;border-left:3px solid #c8a96e;padding-left:16px}
.c3-dims{display:flex;flex-direction:column;gap:16px;margin-bottom:40px}
.c3-dim{background:#111118;border:1px solid;border-radius:14px;padding:22px}
.c3-dim-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.c3-dim-id{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;border:1px solid;padding:3px 10px;border-radius:6px;letter-spacing:.08em}
.c3-dim-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:800}
.c3-dim-question{font-size:14px;color:#f0f0f8;font-style:italic;margin-bottom:10px;line-height:1.6;border-left:2px solid rgba(255,255,255,.1);padding-left:12px}
.c3-dim-desc{font-size:13px;color:#9ca3af;line-height:1.75;margin-bottom:14px}
.c3-signals{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}
.c3-signal{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:#6b7280;line-height:1.6}
.c3-rule{border:1px solid;border-radius:8px;padding:10px 14px;margin-bottom:12px}
.c3-rule-text{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8}
.c3-check{display:flex;gap:10px;align-items:flex-start}
.c3-check-label{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;flex-shrink:0;line-height:1.2}
.c3-check-text{font-size:13px;color:#d1d5db;line-height:1.7;font-style:italic}
.c3-relations{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:540px){.c3-relations{grid-template-columns:1fr}}
.c3-rel-card{background:#111118;border:1px solid;border-radius:12px;padding:18px}
.c3-rel-title{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:8px}
.c3-rel-body{font-size:12px;color:#6b7280;line-height:1.7;margin-bottom:12px}
.c3-rel-link{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;text-decoration:none;border:1px solid;padding:7px 14px;border-radius:8px;display:inline-block}
`;
