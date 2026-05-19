// app/learn/become-yourself/metrics/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← 成为你自己",
    badge: "学习中心 · 成为你自己 · 指标",
    title: "如何测量内核稳定性与洞察水平？",
    intro_chain: "理性 → 内核稳定 → 洞察力 → 决策能力",
    intro_body: "如果这是一种真实能力，它就应该是可测量的。认知经济引入三项核心指标：",
    indicators: [
      { key: "① CSI", full: "Core Stability Index（内核稳定指数）", color: "#a78bfa" },
      { key: "② II",  full: "Insight Index（洞察力指数）",           color: "#60a5fa" },
      { key: "③ DFL", full: "Decision Freedom Level（决策自由度）",   color: "#34d399" },
    ],
    purpose_title: "用于",
    purposes: ["识别风险", "发现盲点", "提升稳定性", "改善决策质量"],
    not_diag: "这些不是心理诊断工具，而是决策科学中的能力刻度表。",

    csi_title: "CSI · 内核稳定指数",
    csi_q: "当系统压力增大时，你的内在节律是否依然稳定？",
    csi_dims: [
      {
        name: "① 心智节律稳定性",
        measures: ["是否容易被外部刺激牵走？", "是否能保持基本节律？", "是否反复失控、走向极端？"],
        high: ["能停下来思考", "情绪波动但不坍塌", "在压力中仍能组织表达", "不被叙事推向极端"],
        high_label: "高 CSI 表现",
      },
      {
        name: "② 认知冷静度",
        measures: ["是否区分事实与判断？", "是否能承认不确定性？", "是否理解结构而非只看事件？"],
        high: [], high_label: "",
      },
      {
        name: "③ 边界清晰度",
        measures: ["是否知道哪些边界不可侵犯？", "是否能拒绝自我损耗？", "是否避免'自我否定式妥协'？"],
        high: [], high_label: "",
      },
    ],
    csi_scale: [
      { range: "0–3", desc: "高度不稳定，频繁被外界牵动" },
      { range: "4–6", desc: "波动明显，但可逐步恢复" },
      { range: "7–8", desc: "稳定性较强，可修复" },
      { range: "9–10", desc: "高压下仍保持清醒节律" },
    ],
    csi_close: "CSI 越高，说明心理内核的韧性与修复能力越强。",

    ii_title: "II · 洞察力指数",
    ii_q: "你看到的是事件，还是结构？",
    ii_dims: [
      { name: "① 结构识别能力", items: ["能看见制度与约束", "能区分叙事与现实"] },
      { name: "② 模式识别能力", items: ["能发现重复结构", "能区分偶然与趋势"] },
      { name: "③ 长期视角能力", items: ["不被即时情绪劫持", "会问：长期成本是什么？", "理解次生伤害风险"] },
    ],
    ii_scale: [
      { range: "0–3", desc: "停留在事件层，易被情绪叙事带走" },
      { range: "4–6", desc: "开始结构理解，但仍局部" },
      { range: "7–8", desc: "稳定的系统观察能力" },
      { range: "9–10", desc: "成熟的结构与长期洞察" },
    ],
    ii_close: "II 越高，越能在噪音中识别信号。",

    dfl_title: "DFL · 决策自由度",
    dfl_q: "在现实约束下，你还剩多少真实可选路径？",
    dfl_dims: [
      { name: "① 资源自由度", items: ["时间、金钱、能力", "社会支持", "信息获取能力"] },
      { name: "② 结构自由度", items: ["制度与法律边界", "文化与舆论压力", "权力结构"] },
      { name: "③ 心智自由度", items: ["是否被叙事绑架？", "是否被恐惧或羞耻控制？"] },
    ],
    dfl_scale: [
      { range: "0–3", desc: "几乎无选择，只能被动承受" },
      { range: "4–6", desc: "有限选择，风险较高" },
      { range: "7–8", desc: "多路径选择，有谈判空间" },
      { range: "9–10", desc: "高度主动型选择者" },
    ],
    dfl_close: "DFL 越低，越需要认知经济方法来重建空间。",

    logic_title: "三指标的逻辑关系",
    logic_up: "CSI ↑ → II ↑ → DFL ↑",
    logic_up_desc: "内核越稳定，洞察越深，选择越自由。",
    logic_down: "CSI 崩塌 → II 失效 → DFL 归零",
    logic_down_items: ["冲动高发", "极端风险上升", "次生伤害累积"],

    reminder_title: "一个温柔但坚定的提醒",
    reminder_not: ["不是评判", "不是贴标签", "不是等级体系"],
    reminder_is: "而是一面认知镜子：帮助你看见位置、风险与恢复路径。",
    reminder_close: "不是告诉你该成为什么样的人，而是帮助你不轻易毁掉未来。",

    prev: "← 能力",
    prev_href: "/learn/become-yourself/capability",
    next: "→ 成为你自己",
    next_href: "/learn/become-yours",
  },

  en: {
    back: "← Becoming Yourself",
    badge: "Learning Center · Becoming Yourself · Metrics",
    title: "How to measure core stability and insight level?",
    intro_chain: "Rationality → Core Stability → Insight → Decision Capability",
    intro_body: "If this is a real capability, it should be measurable. Cognitive Economy introduces three core indicators:",
    indicators: [
      { key: "① CSI", full: "Core Stability Index", color: "#a78bfa" },
      { key: "② II",  full: "Insight Index",        color: "#60a5fa" },
      { key: "③ DFL", full: "Decision Freedom Level", color: "#34d399" },
    ],
    purpose_title: "Used to",
    purposes: ["Identify risks", "Discover blind spots", "Strengthen stability", "Improve decision quality"],
    not_diag: "These are not psychological diagnostic tools — they are capability scales in decision science.",

    csi_title: "CSI · Core Stability Index",
    csi_q: "When system pressure increases, does your inner rhythm remain stable?",
    csi_dims: [
      {
        name: "① Mental Rhythm Stability",
        measures: ["Easily pulled by external stimuli?", "Able to maintain basic rhythm?", "Repeatedly losing control or going to extremes?"],
        high: ["Can pause to think", "Emotions fluctuate but don't collapse", "Can organise expression under pressure", "Not pushed to extremes by narratives"],
        high_label: "High CSI looks like",
      },
      {
        name: "② Cognitive Composure",
        measures: ["Distinguishing fact from judgment?", "Able to acknowledge uncertainty?", "Understanding structure rather than just events?"],
        high: [], high_label: "",
      },
      {
        name: "③ Boundary Clarity",
        measures: ["Knowing which boundaries cannot be violated?", "Able to refuse self-depletion?", "Avoiding self-negating compromise?"],
        high: [], high_label: "",
      },
    ],
    csi_scale: [
      { range: "0–3", desc: "Highly unstable, frequently pulled by external forces" },
      { range: "4–6", desc: "Visible fluctuation, but gradually recoverable" },
      { range: "7–8", desc: "Strong stability, repairable" },
      { range: "9–10", desc: "Maintains clear rhythm even under high pressure" },
    ],
    csi_close: "The higher the CSI, the stronger the resilience and recovery capacity of the psychological core.",

    ii_title: "II · Insight Index",
    ii_q: "Are you seeing events, or structures?",
    ii_dims: [
      { name: "① Structural Recognition", items: ["Can see institutions and constraints", "Can distinguish narrative from reality"] },
      { name: "② Pattern Recognition", items: ["Can detect repeating structures", "Can distinguish coincidence from trend"] },
      { name: "③ Long-term Perspective", items: ["Not hijacked by immediate emotion", "Asks: what is the long-term cost?", "Understands secondary harm risks"] },
    ],
    ii_scale: [
      { range: "0–3", desc: "Stuck at event level, easily swept by emotional narratives" },
      { range: "4–6", desc: "Beginning structural understanding, but still partial" },
      { range: "7–8", desc: "Stable systemic observation" },
      { range: "9–10", desc: "Mature structural and long-term insight" },
    ],
    ii_close: "The higher the II, the better you can identify signal in noise.",

    dfl_title: "DFL · Decision Freedom Level",
    dfl_q: "Under real constraints, how many genuine paths do you still have?",
    dfl_dims: [
      { name: "① Resource Freedom", items: ["Time, money, capability", "Social support", "Access to information"] },
      { name: "② Structural Freedom", items: ["Institutional and legal boundaries", "Cultural and social pressure", "Power structures"] },
      { name: "③ Mental Freedom", items: ["Captured by narratives?", "Controlled by fear or shame?"] },
    ],
    dfl_scale: [
      { range: "0–3", desc: "Almost no choice, only passive endurance" },
      { range: "4–6", desc: "Limited choices, higher risk" },
      { range: "7–8", desc: "Multiple paths, negotiating room exists" },
      { range: "9–10", desc: "Highly proactive chooser" },
    ],
    dfl_close: "The lower the DFL, the more Cognitive Economy methods are needed to rebuild space.",

    logic_title: "The Logic of Three Indicators",
    logic_up: "CSI ↑ → II ↑ → DFL ↑",
    logic_up_desc: "The more stable the core, the deeper the insight, the freer the choices.",
    logic_down: "CSI collapses → II fails → DFL reaches zero",
    logic_down_items: ["Impulsivity rises", "Extreme risk increases", "Secondary harm accumulates"],

    reminder_title: "A gentle but firm reminder",
    reminder_not: ["Not judgment", "Not labelling", "Not a ranking system"],
    reminder_is: "But a cognitive mirror: helping you see your position, risks, and recovery path.",
    reminder_close: "Not telling you who to become — but helping you not easily destroy your future.",

    prev: "← Capability",
    prev_href: "/learn/become-yourself/capability",
    next: "→ Becoming Yourself",
    next_href: "/learn/become-yours",
  },

  de: {
    back: "← Werde du selbst",
    badge: "Lernzentrum · Werde du selbst · Indikatoren",
    title: "Wie misst man Kernstabilität und Einsichtsniveau?",
    intro_chain: "Rationalität → Kernstabilität → Einsicht → Entscheidungsfähigkeit",
    intro_body: "Wenn dies eine echte Fähigkeit ist, sollte sie messbar sein. Kognitive Ökonomie führt drei Kernindikatoren ein:",
    indicators: [
      { key: "① CSI", full: "Core Stability Index (Kernstabilitätsindex)", color: "#a78bfa" },
      { key: "② II",  full: "Insight Index (Einsichtsindex)",              color: "#60a5fa" },
      { key: "③ DFL", full: "Decision Freedom Level (Entscheidungsfreiheit)", color: "#34d399" },
    ],
    purpose_title: "Verwendet für",
    purposes: ["Risiken identifizieren", "Blinde Flecken entdecken", "Stabilität stärken", "Entscheidungsqualität verbessern"],
    not_diag: "Dies sind keine psychologischen Diagnosewerkzeuge — sie sind Fähigkeitsskalen in der Entscheidungswissenschaft.",

    csi_title: "CSI · Kernstabilitätsindex",
    csi_q: "Bleibt dein innerer Rhythmus stabil, wenn der Systemdruck steigt?",
    csi_dims: [
      {
        name: "① Mentale Rhythmusstabilität",
        measures: ["Leicht von externen Reizen abgelenkt?", "Kann Grundrhythmus aufrechterhalten?", "Wiederholt die Kontrolle verloren?"],
        high: ["Kann innehalten und nachdenken", "Emotionen schwanken, kollabieren aber nicht", "Kann sich unter Druck ausdrücken", "Wird nicht von Narrativen zu Extremen gedrängt"],
        high_label: "Hohes CSI sieht so aus",
      },
      {
        name: "② Kognitive Gelassenheit",
        measures: ["Fakten von Urteilen unterscheiden?", "Unsicherheit anerkennen?", "Struktur verstehen statt nur Ereignisse sehen?"],
        high: [], high_label: "",
      },
      {
        name: "③ Grenzklarheit",
        measures: ["Welche Grenzen nicht verletzt werden dürfen?", "Selbsterschöpfung ablehnen?", "Selbstnegierende Kompromisse vermeiden?"],
        high: [], high_label: "",
      },
    ],
    csi_scale: [
      { range: "0–3", desc: "Hochgradig instabil, häufig von äußeren Kräften bewegt" },
      { range: "4–6", desc: "Sichtbare Schwankungen, aber allmählich erholbar" },
      { range: "7–8", desc: "Starke Stabilität, reparierbar" },
      { range: "9–10", desc: "Behält auch unter hohem Druck klaren Rhythmus" },
    ],
    csi_close: "Je höher der CSI, desto stärker die Resilienz und Erholungsfähigkeit des psychologischen Kerns.",

    ii_title: "II · Einsichtsindex",
    ii_q: "Siehst du Ereignisse oder Strukturen?",
    ii_dims: [
      { name: "① Strukturerkennung", items: ["Kann Institutionen und Einschränkungen sehen", "Kann Narrativ von Realität unterscheiden"] },
      { name: "② Mustererkennung", items: ["Kann sich wiederholende Strukturen erkennen", "Kann Zufall von Trend unterscheiden"] },
      { name: "③ Langzeitperspektive", items: ["Nicht von sofortigen Emotionen entführt", "Fragt: Was sind die langfristigen Kosten?", "Versteht Sekundärschadensrisiken"] },
    ],
    ii_scale: [
      { range: "0–3", desc: "Feststeckend auf Ereignisebene, leicht von emotionalen Narrativen mitgerissen" },
      { range: "4–6", desc: "Beginnendes Strukturverständnis, aber noch partiell" },
      { range: "7–8", desc: "Stabile systemische Beobachtung" },
      { range: "9–10", desc: "Reife strukturelle und langfristige Einsicht" },
    ],
    ii_close: "Je höher der II, desto besser können Signale im Rauschen identifiziert werden.",

    dfl_title: "DFL · Entscheidungsfreiheit",
    dfl_q: "Wie viele echte Pfade hast du unter realen Einschränkungen noch?",
    dfl_dims: [
      { name: "① Ressourcenfreiheit", items: ["Zeit, Geld, Fähigkeit", "Soziale Unterstützung", "Zugang zu Informationen"] },
      { name: "② Strukturfreiheit", items: ["Institutionelle und rechtliche Grenzen", "Kultureller und sozialer Druck", "Machtstrukturen"] },
      { name: "③ Mentale Freiheit", items: ["Von Narrativen gefangen?", "Von Angst oder Scham kontrolliert?"] },
    ],
    dfl_scale: [
      { range: "0–3", desc: "Fast keine Wahl, nur passives Ertragen" },
      { range: "4–6", desc: "Begrenzte Wahl, höheres Risiko" },
      { range: "7–8", desc: "Mehrere Pfade, Verhandlungsspielraum vorhanden" },
      { range: "9–10", desc: "Hochgradig proaktiver Wähler" },
    ],
    dfl_close: "Je niedriger der DFL, desto mehr werden kognitive Ökonomie-Methoden benötigt, um Raum wieder aufzubauen.",

    logic_title: "Die Logik der drei Indikatoren",
    logic_up: "CSI ↑ → II ↑ → DFL ↑",
    logic_up_desc: "Je stabiler der Kern, desto tiefer die Einsicht, desto freier die Wahl.",
    logic_down: "CSI kollabiert → II versagt → DFL auf null",
    logic_down_items: ["Impulsivität steigt", "Extremes Risiko steigt", "Sekundärschäden häufen sich"],

    reminder_title: "Eine sanfte, aber bestimmte Erinnerung",
    reminder_not: ["Kein Urteil", "Keine Etikettierung", "Kein Rangsystem"],
    reminder_is: "Sondern ein kognitiver Spiegel: hilft dir, Position, Risiken und Erholungspfad zu sehen.",
    reminder_close: "Nicht sagen, wer du werden sollst — sondern helfen, deine Zukunft nicht leichtfertig zu zerstören.",

    prev: "← Fähigkeit",
    prev_href: "/learn/become-yourself/capability",
    next: "→ Werde du selbst",
    next_href: "/learn/become-yours",
  },
};

type ScaleItem = { range: string; desc: string };
type DimItem = { name: string; measures?: string[]; items?: string[]; high?: string[]; high_label?: string };

function ScaleBar({ items, color }: { items: ScaleItem[]; color: string }) {
  const fills = ["25%", "50%", "75%", "100%"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", margin: "16px 0" }}>
      {items.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 700, color: "#4b5563", minWidth: "36px" }}>{s.range}</span>
          <div style={{ flex: 1, height: "4px", background: "#1a1a2a", borderRadius: "2px" }}>
            <div style={{ height: "100%", width: fills[i], background: color, opacity: 0.3 + i * 0.2, borderRadius: "2px" }} />
          </div>
          <span style={{ fontSize: "12px", color: "#6b7280", flex: 2 }}>{s.desc}</span>
        </div>
      ))}
    </div>
  );
}

export default async function MetricsPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="mx-root">
        <div className="mx-inner">

          <Link href="/learn/become-yours" className="mx-back">{t.back}</Link>

          <span className="mx-badge">{t.badge}</span>
          <h1 className="mx-title">{t.title}</h1>

          {/* Intro chain */}
          <div className="mx-chain-block">
            <span className="mx-chain">{t.intro_chain}</span>
          </div>
          <p className="mx-intro-body">{t.intro_body}</p>

          {/* Three indicators overview */}
          <div className="mx-indicators">
            {t.indicators.map((ind) => (
              <div key={ind.key} className="mx-ind-row">
                <span className="mx-ind-key" style={{ color: ind.color }}>{ind.key}</span>
                <span className="mx-ind-sep">—</span>
                <span className="mx-ind-full">{ind.full}</span>
              </div>
            ))}
          </div>

          <div className="mx-purpose-block">
            <span className="mx-purpose-label">{t.purpose_title}：</span>
            <div className="mx-purpose-tags">
              {t.purposes.map((p, i) => (
                <span key={i} className="mx-purpose-tag">{p}</span>
              ))}
            </div>
          </div>
          <p className="mx-not-diag">{t.not_diag}</p>

          {/* ── CSI ── */}
          <div className="mx-metric-section mx-csi">
            <div className="mx-metric-header">
              <span className="mx-metric-key" style={{ color: "#a78bfa" }}>CSI</span>
              <span className="mx-metric-title">{t.csi_title}</span>
            </div>
            <p className="mx-metric-q">"{t.csi_q}"</p>
            {t.csi_dims.map((dim, i) => (
              <div key={i} className="mx-dim">
                <div className="mx-dim-name">{dim.name}</div>
                <ul className="mx-dim-list">
                  {(dim.measures || []).map((m, j) => (
                    <li key={j} className="mx-dim-item"><span className="mx-dim-dot">·</span>{m}</li>
                  ))}
                </ul>
                {dim.high && dim.high.length > 0 && (
                  <div className="mx-high-block">
                    <div className="mx-high-label">{dim.high_label}</div>
                    <ul className="mx-dim-list">
                      {dim.high.map((h, j) => (
                        <li key={j} className="mx-dim-item mx-high-item"><span className="mx-high-dot">✓</span>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
            <div className="mx-scale-label">Scale</div>
            <ScaleBar items={t.csi_scale} color="#a78bfa" />
            <p className="mx-metric-close">{t.csi_close}</p>
          </div>

          {/* ── II ── */}
          <div className="mx-metric-section mx-ii">
            <div className="mx-metric-header">
              <span className="mx-metric-key" style={{ color: "#60a5fa" }}>II</span>
              <span className="mx-metric-title">{t.ii_title}</span>
            </div>
            <p className="mx-metric-q">"{t.ii_q}"</p>
            {t.ii_dims.map((dim, i) => (
              <div key={i} className="mx-dim">
                <div className="mx-dim-name">{dim.name}</div>
                <ul className="mx-dim-list">
                  {(dim.items || []).map((item, j) => (
                    <li key={j} className="mx-dim-item"><span className="mx-dim-dot">·</span>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mx-scale-label">Scale</div>
            <ScaleBar items={t.ii_scale} color="#60a5fa" />
            <p className="mx-metric-close">{t.ii_close}</p>
          </div>

          {/* ── DFL ── */}
          <div className="mx-metric-section mx-dfl">
            <div className="mx-metric-header">
              <span className="mx-metric-key" style={{ color: "#34d399" }}>DFL</span>
              <span className="mx-metric-title">{t.dfl_title}</span>
            </div>
            <p className="mx-metric-q">"{t.dfl_q}"</p>
            {t.dfl_dims.map((dim, i) => (
              <div key={i} className="mx-dim">
                <div className="mx-dim-name">{dim.name}</div>
                <ul className="mx-dim-list">
                  {(dim.items || []).map((item, j) => (
                    <li key={j} className="mx-dim-item"><span className="mx-dim-dot">·</span>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mx-scale-label">Scale</div>
            <ScaleBar items={t.dfl_scale} color="#34d399" />
            <p className="mx-metric-close">{t.dfl_close}</p>
          </div>

          {/* ── Logic ── */}
          <div className="mx-logic-section">
            <div className="mx-section-label">{t.logic_title}</div>
            <div className="mx-logic-up">
              <span className="mx-logic-formula mx-up">{t.logic_up}</span>
              <p className="mx-logic-desc">{t.logic_up_desc}</p>
            </div>
            <div className="mx-logic-down">
              <span className="mx-logic-formula mx-down">{t.logic_down}</span>
              <ul className="mx-logic-list">
                {t.logic_down_items.map((item, i) => (
                  <li key={i} className="mx-logic-item"><span className="mx-down-dot">↓</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Reminder ── */}
          <div className="mx-reminder">
            <div className="mx-section-label">{t.reminder_title}</div>
            <div className="mx-reminder-not">
              {t.reminder_not.map((n, i) => (
                <span key={i} className="mx-not-tag">{n}</span>
              ))}
            </div>
            <p className="mx-reminder-is">{t.reminder_is}</p>
            <p className="mx-reminder-close">{t.reminder_close}</p>
          </div>

          {/* Prev / Next */}
          <div className="mx-nav">
            <Link href={t.prev_href} className="mx-nav-prev">{t.prev}</Link>
            <Link href={t.next_href} className="mx-nav-next">{t.next}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.mx-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.mx-inner{max-width:720px;margin:0 auto}

.mx-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.mx-back:hover{color:#a78bfa}

.mx-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a78bfa;background:rgba(167,139,250,.08);border:1px solid rgba(167,139,250,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.mx-title{font-family:'Syne',sans-serif;font-size:clamp(24px,4vw,40px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:28px;line-height:1.2}

.mx-chain-block{background:#0f0f1a;border:1px solid rgba(167,139,250,.15);border-radius:10px;padding:14px 20px;margin-bottom:16px;display:inline-block}
.mx-chain{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#a78bfa;letter-spacing:.04em}

.mx-intro-body{font-size:14px;color:#9ca3af;line-height:1.75;margin-bottom:24px}

.mx-indicators{display:flex;flex-direction:column;gap:10px;margin-bottom:20px}
.mx-ind-row{display:flex;align-items:flex-start;gap:10px;padding:10px 16px;background:#111118;border:1px solid rgba(255,255,255,.06);border-radius:10px}
.mx-ind-key{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;min-width:48px}
.mx-ind-sep{color:#374151;font-size:13px}
.mx-ind-full{font-size:13px;color:#9ca3af;line-height:1.5}

.mx-purpose-block{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.mx-purpose-label{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#6b7280;letter-spacing:.06em}
.mx-purpose-tags{display:flex;flex-wrap:wrap;gap:6px}
.mx-purpose-tag{font-size:11px;color:#6b7280;border:1px solid rgba(255,255,255,.08);padding:3px 10px;border-radius:100px}

.mx-not-diag{font-size:13px;color:#4b5563;line-height:1.7;margin-bottom:36px;font-style:italic}

/* Metric sections */
.mx-metric-section{border-radius:16px;padding:28px;margin-bottom:20px}
.mx-csi{background:#0f0f1a;border:1px solid rgba(167,139,250,.15)}
.mx-ii{background:#0f0f1a;border:1px solid rgba(96,165,250,.12)}
.mx-dfl{background:#0f110f;border:1px solid rgba(52,211,153,.12)}

.mx-metric-header{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.mx-metric-key{font-family:'Syne',sans-serif;font-size:22px;font-weight:800}
.mx-metric-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#9ca3af}

.mx-metric-q{font-size:14px;color:#d1d5db;line-height:1.7;border-left:2px solid rgba(255,255,255,.1);padding-left:14px;margin-bottom:20px;font-style:italic}

.mx-dim{margin-bottom:16px}
.mx-dim-name{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;color:#6b7280;text-transform:uppercase;margin-bottom:8px}
.mx-dim-list{list-style:none;display:flex;flex-direction:column;gap:6px}
.mx-dim-item{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#9ca3af;line-height:1.6}
.mx-dim-dot{color:#4b5563;flex-shrink:0;font-size:16px;line-height:1.2}

.mx-high-block{margin-top:10px;padding:12px 14px;background:rgba(167,139,250,.05);border-radius:8px}
.mx-high-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;color:#a78bfa;text-transform:uppercase;margin-bottom:8px}
.mx-high-item{color:#c4b5fd}
.mx-high-dot{color:#a78bfa;flex-shrink:0;font-size:12px}

.mx-scale-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;color:#4b5563;text-transform:uppercase;margin-top:16px}

.mx-metric-close{font-size:13px;color:#6b7280;line-height:1.7;border-top:1px solid rgba(255,255,255,.05);padding-top:14px;margin-top:8px}

/* Logic */
.mx-logic-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:28px;margin-bottom:20px}
.mx-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:18px}
.mx-logic-up{margin-bottom:20px}
.mx-logic-formula{font-family:'Syne',sans-serif;font-size:15px;font-weight:800;display:block;margin-bottom:6px}
.mx-up{color:#34d399}
.mx-down{color:#fca5a5}
.mx-logic-desc{font-size:13px;color:#9ca3af;line-height:1.7}
.mx-logic-down{padding-top:16px;border-top:1px solid rgba(255,255,255,.05)}
.mx-logic-list{list-style:none;display:flex;flex-direction:column;gap:6px;margin-top:10px}
.mx-logic-item{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#9ca3af}
.mx-down-dot{color:#fca5a5;flex-shrink:0}

/* Reminder */
.mx-reminder{background:#0f0f0a;border:1px solid rgba(200,169,110,.15);border-radius:16px;padding:28px;margin-bottom:40px}
.mx-reminder-not{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.mx-not-tag{font-size:12px;color:#6b7280;border:1px solid rgba(255,255,255,.07);padding:4px 12px;border-radius:100px}
.mx-reminder-is{font-size:14px;color:#d1d5db;line-height:1.75;margin-bottom:12px;border-left:2px solid rgba(200,169,110,.3);padding-left:14px}
.mx-reminder-close{font-size:13px;color:#c8a96e;line-height:1.75;font-style:italic}

/* Nav */
.mx-nav{display:flex;justify-content:space-between;gap:12px}
.mx-nav-prev,.mx-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.mx-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08);background:transparent}
.mx-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.mx-nav-next{color:#a78bfa;border:1px solid rgba(167,139,250,.3);background:rgba(167,139,250,.07)}
.mx-nav-next:hover{background:rgba(167,139,250,.14);border-color:rgba(167,139,250,.5)}

@media(max-width:480px){.mx-metric-section{padding:20px 16px}.mx-nav{flex-direction:column}.mx-chain-block{display:block}}
`;


