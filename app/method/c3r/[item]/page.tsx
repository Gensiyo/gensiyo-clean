// app/method/c3r/[item]/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

type Lang = "zh" | "en" | "de";

async function getLang(): Promise<Lang> {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v as Lang; } catch {}
  return "zh";
}

const ITEMS: Record<string, Record<Lang, { key: string; name: string; desc: string; body: string; rule: string; detail: string; color: string }>> = {
  calm: {
    zh: { key: "C", name: "Calm", desc: "冷却", body: "这个决定是否在压力下做出？", rule: "若缺失 → 必须延迟", color: "#60a5fa",
      detail: "压力状态下的决策系统性地高估行动的紧迫性，低估不行动的安全性。冷却不是软弱——它是认知校准的前提。当你感到必须现在决定，这本身就是需要暂停的信号。" },
    en: { key: "C", name: "Calm", desc: "Cooling", body: "Is this decision being made under pressure?", rule: "If absent → must delay", color: "#60a5fa",
      detail: "Decisions made under pressure systematically overestimate the urgency of action and underestimate the safety of inaction. Cooling is not weakness — it is a prerequisite for cognitive calibration. When you feel you must decide now, that feeling itself is the signal to pause." },
    de: { key: "C", name: "Calm", desc: "Abkühlung", body: "Wird diese Entscheidung unter Druck getroffen?", rule: "Falls fehlend → muss verzögert werden", color: "#60a5fa",
      detail: "Entscheidungen unter Druck überschätzen systematisch die Dringlichkeit und unterschätzen die Sicherheit der Untätigkeit. Abkühlung ist keine Schwäche — sie ist eine Voraussetzung für kognitive Kalibrierung." },
  },
  clarity: {
    zh: { key: "C", name: "Clarity", desc: "清晰", body: "你是否看清最坏的可发生路径？", rule: "若不清晰 → 不要推进", color: "#a78bfa",
      detail: "清晰不是乐观预测——它是看清失败路径的能力。真正的清晰意味着你能具体描述最坏情况下发生了什么、谁承担后果、退出路径是否存在。无法描述失败路径，就是不清晰。" },
    en: { key: "C", name: "Clarity", desc: "Clarity", body: "Can you see the worst possible path clearly?", rule: "If unclear → do not proceed", color: "#a78bfa",
      detail: "Clarity is not optimistic projection — it is the ability to see failure paths. True clarity means you can concretely describe what happens in the worst case, who bears the consequences, and whether exit paths exist. If you cannot describe the failure path, you lack clarity." },
    de: { key: "C", name: "Clarity", desc: "Klarheit", body: "Können Sie den schlimmsten möglichen Pfad klar sehen?", rule: "Falls unklar → nicht fortfahren", color: "#a78bfa",
      detail: "Klarheit ist keine optimistische Projektion — sie ist die Fähigkeit, Fehlerpfade zu sehen. Wahre Klarheit bedeutet, dass Sie konkret beschreiben können, was im schlimmsten Fall passiert." },
  },
  cost: {
    zh: { key: "C", name: "Cost", desc: "代价", body: "如果你错了，谁承担后果？", rule: "若代价被外包 → 必须约束权力", color: "#fbbf24",
      detail: "代价外包是最危险的决策结构：决策者获得收益，后果由他人承担。当代价承担者没有参与决策、没有退出权、没有知情权，这个决策就具有结构性伤害的特征。问自己：如果这个决策错了，我和其他人分别失去什么？" },
    en: { key: "C", name: "Cost", desc: "Cost", body: "If you're wrong, who bears the consequences?", rule: "If cost is externalized → power must be constrained", color: "#fbbf24",
      detail: "Externalized cost is the most dangerous decision structure: the decision-maker captures the upside while others bear the consequences. When cost-bearers have no voice, no exit rights, and no right to information, the decision has the characteristics of structural harm. Ask: if this decision is wrong, what do I lose versus what do others lose?" },
    de: { key: "C", name: "Cost", desc: "Kosten", body: "Wenn Sie falsch liegen, wer trägt die Konsequenzen?", rule: "Falls Kosten externalisiert → Macht muss eingeschränkt werden", color: "#fbbf24",
      detail: "Externalisierte Kosten sind die gefährlichste Entscheidungsstruktur: Der Entscheidungsträger erhält den Nutzen, während andere die Konsequenzen tragen." },
  },
  repairability: {
    zh: { key: "R", name: "Repairability", desc: "可修复性", body: "一旦失败，是否能撤回/回滚/恢复？", rule: "若可修复性低 → 行动阈值必须极高", color: "#34d399",
      detail: "可修复性是决策系统的安全阀。高可修复性决策允许你从错误中学习；低可修复性决策要求你在第一次就做对。当可修复性极低时，确定性标准必须相应提高——不是因为要规避风险，而是因为错误的代价是永久的。" },
    en: { key: "R", name: "Repairability", desc: "Repairability", body: "If it fails, can it be recalled / rolled back / recovered?", rule: "If repairability is low → action threshold must be very high", color: "#34d399",
      detail: "Repairability is the safety valve of a decision system. High repairability allows you to learn from mistakes; low repairability requires you to get it right the first time. When repairability is very low, the certainty threshold must rise accordingly — not to avoid risk, but because the cost of error is permanent." },
    de: { key: "R", name: "Repairability", desc: "Reparierbarkeit", body: "Falls es scheitert, kann es zurückgezogen/rückgängig gemacht werden?", rule: "Falls Reparierbarkeit gering → Aktionsschwelle muss sehr hoch sein", color: "#34d399",
      detail: "Reparierbarkeit ist das Sicherheitsventil eines Entscheidungssystems. Hohe Reparierbarkeit erlaubt es, aus Fehlern zu lernen; geringe Reparierbarkeit erfordert, es beim ersten Mal richtig zu machen." },
  },
};

export default async function C3RItemPage({ params }: { params: Promise<{ item: string }> }) {
  const lang = await getLang();
  const { item } = await params;
  const data = ITEMS[item]?.[lang];

  if (!data) {
    return (
      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: "'DM Mono', monospace", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#374151", marginBottom: 16 }}>Not found</p>
          <Link href="/method/c3r" style={{ color: "#c8a96e", textDecoration: "none", fontSize: 13 }}>← C³R</Link>
        </div>
      </div>
    );
  }

  const gold = "#c8a96e";
  const mono = "'DM Mono', monospace";
  const serif = "'Fraunces', serif";

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=Syne:wght@700;800&family=DM+Mono:wght@300;400&display=swap');`}</style>
      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: mono }}>
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/method/c3r" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
            ← C³R
          </Link>

          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: "50%", background: `${data.color}15`, border: `1px solid ${data.color}40`, marginBottom: 20 }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: data.color }}>{data.key}</span>
          </div>

          <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: data.color, textTransform: "uppercase", marginBottom: ".5rem" }}>
            C³R · {data.desc}
          </p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 200, color: "#f0ede6", marginBottom: "1rem", letterSpacing: "-.01em" }}>
            {data.name}
          </h1>

          <div style={{ padding: "1.25rem 1.5rem", borderLeft: `3px solid ${data.color}`, marginBottom: "2rem", background: `${data.color}06` }}>
            <p style={{ fontSize: ".88rem", color: "#e8e6e0", lineHeight: 1.7, marginBottom: ".5rem" }}>{data.body}</p>
            <p style={{ fontSize: ".72rem", color: data.color, fontFamily: mono, letterSpacing: ".08em" }}>{data.rule}</p>
          </div>

          <p style={{ fontSize: ".82rem", color: "#9ca3af", lineHeight: 1.85 }}>{data.detail}</p>

          <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid #1a1a22", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Link href="/method/c3r" style={{ fontSize: ".65rem", letterSpacing: ".1em", color: "#4b5563", textDecoration: "none" }}>← {lang==="zh"?"返回 C³R":lang==="de"?"Zurück zu C³R":"Back to C³R"}</Link>
            <Link href="/gen-invest/irm/irm-09" style={{ fontSize: ".65rem", letterSpacing: ".1em", color: gold, textDecoration: "none", border: `1px solid ${gold}40`, padding: "6px 14px", borderRadius: 6 }}>
              {lang==="zh"?"应用到决策分析 →":lang==="de"?"Auf Entscheidungsanalyse anwenden →":"Apply to decision analysis →"}
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
