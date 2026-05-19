// app/sandbox/result/[id]/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SandboxSaveButton } from "@/components/sandbox/SandboxSaveButton";
import { SANDBOX_CHALLENGES } from "@/lib/sandbox/challengeCatalog";

async function getLang() {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v;
  } catch {}
  return "zh";
}

type Lang = "zh" | "en" | "de";

const T = {
  zh: {
    badge: "Sandbox · 挑战完成",
    back: "← 返回 Sandbox",
    cockpit: "查看 Cockpit →",
    scores_title: "能力评分",
    feedback_title: "整体反馈",
    exec_title: "执行规划反馈",
    retry: "重新挑战",
    irm09: "应用到真实决策 →",
  },
  en: {
    badge: "Sandbox · Challenge Complete",
    back: "← Back to Sandbox",
    cockpit: "View Cockpit →",
    scores_title: "Capability scores",
    feedback_title: "Overall feedback",
    exec_title: "Execution plan feedback",
    retry: "Retry challenge",
    irm09: "Apply to real decision →",
  },
  de: {
    badge: "Sandbox · Herausforderung abgeschlossen",
    back: "← Zurück zu Sandbox",
    cockpit: "Cockpit ansehen →",
    scores_title: "Fähigkeitsbewertung",
    feedback_title: "Gesamtfeedback",
    exec_title: "Ausführungsplan-Feedback",
    retry: "Erneut versuchen",
    irm09: "Auf echte Entscheidung anwenden →",
  },
};

const CAP_NAMES: Record<Lang, Record<string, string>> = {
  zh: {
    philosophicalReasoning:"哲学推理", structuredThinking:"结构思维",
    decisionLogic:"决策逻辑", evidenceInterpretation:"证据解读",
    problemDecomposition:"问题分解", strategicForesight:"战略预见",
    counterfactualThinking:"反事实思考", collaboration:"协作反馈", execution:"执行力",
  },
  en: {
    philosophicalReasoning:"Philosophical Reasoning", structuredThinking:"Structured Thinking",
    decisionLogic:"Decision Logic", evidenceInterpretation:"Evidence Interpretation",
    problemDecomposition:"Problem Decomposition", strategicForesight:"Strategic Foresight",
    counterfactualThinking:"Counterfactual Thinking", collaboration:"Collaboration", execution:"Execution",
  },
  de: {
    philosophicalReasoning:"Philosophisches Denken", structuredThinking:"Strukturiertes Denken",
    decisionLogic:"Entscheidungslogik", evidenceInterpretation:"Beweisinterpretation",
    problemDecomposition:"Problemzerlegung", strategicForesight:"Strategische Voraussicht",
    counterfactualThinking:"Kontrafaktisches Denken", collaboration:"Zusammenarbeit", execution:"Ausführung",
  },
};

function scoreColor(v: number) {
  return v >= 7 ? "#34d399" : v >= 5 ? "#fbbf24" : "#fca5a5";
}

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "de" ? "de-DE" : "en-GB",
    { year: "numeric", month: "long", day: "numeric" }
  );
}

export default async function SandboxResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lang = (await getLang()) as Lang;
  const t = T[lang];

  let attempt: any = null;
  try {
    // Try Supabase first
    const supabase = await createClient();
    const { data } = await supabase
      .from("sandbox_results")
      .select("*")
      .eq("id", id)
      .single();
    if (data) {
      attempt = {
        id: data.id,
        challengeSlug: data.challenge_slug,
        difficulty: data.difficulty,
        answersJson: data.answers_json,
        stepScoresJson: data.scores_json,
        capabilityScoresJson: data.scores_json,
        resultJson: data.result_json,
        createdAt: data.created_at,
      };
    } else {
      // Fallback to Prisma for old records
      try {
        const { prisma } = await import("@/lib/prisma");
        attempt = await prisma.sandboxAttempt.findUnique({ where: { id } });
      } catch { attempt = null; }
    }
  } catch {}

  if (!attempt) return notFound();

  const scores = attempt.stepScoresJson as Record<string, number> ?? {};
  const result = attempt.resultJson as any ?? {};
  const feedback = result.feedback ?? "";
  const execFeedback = result.executionFeedback ?? "";
  const capNames = CAP_NAMES[lang];

  const challenge = SANDBOX_CHALLENGES.find(c => c.slug === attempt.challengeSlug);
  const title = challenge ? (lang === "zh" ? challenge.titleZh : challenge.title) : attempt.challengeSlug;

  return (
    <>
      <style>{CSS}</style>
      <div className="sr-root">
        <div className="sr-inner">
          <Link href="/sandbox" className="sr-back">{t.back}</Link>

          <div className="sr-header">
            <div style={{ marginBottom:"12px" }}>
              <span className="sr-badge">{t.badge}</span>
            </div>
            <h1 className="sr-title">{title}</h1>
            <p className="sr-date">{formatDate(new Date(attempt.createdAt), lang)}</p>
          </div>

          {/* Scores */}
          {Object.keys(scores).length > 0 && (
            <div className="sr-block">
              <div className="sr-section-label">{t.scores_title}</div>
              <div className="sr-scores">
                {Object.entries(scores).map(([cap, score]) => (
                  <div key={cap} className="sr-score-item">
                    <div className="sr-score-label">{capNames[cap] ?? cap}</div>
                    <div className="sr-score-val" style={{ color: scoreColor(score as number) }}>{score as number}</div>
                    <div className="sr-bar-wrap">
                      <div className="sr-bar" style={{ width: `${((score as number)/10)*100}%`, background: scoreColor(score as number) }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feedback */}
          {feedback && (
            <div className="sr-block sr-feedback">
              <div className="sr-section-label">{t.feedback_title}</div>
              <p className="sr-feedback-body">{feedback}</p>
            </div>
          )}

          {/* Execution feedback */}
          {execFeedback && (
            <div className="sr-block sr-exec">
              <div className="sr-section-label">{t.exec_title}</div>
              <p className="sr-feedback-body">{execFeedback}</p>
            </div>
          )}

          {/* Actions */}
          <div className="sr-actions">
            <Link href="/cockpit" className="sr-cockpit-btn">{t.cockpit}</Link>
            <div style={{marginBottom:"12px"}}>
              <SandboxSaveButton
                challengeId={attempt.challengeSlug}
                dimension={attempt.difficulty ?? "explorer"}
                score={Object.values(scores).length > 0 ? Math.round(Object.values(scores).reduce((a: number, b: number) => a + b, 0) / Object.values(scores).length) : 0}
                lang={lang as any}
              />
            </div>
            <Link href={`/sandbox/homework/${attempt.challengeSlug}`} className="sr-retry-btn">{t.retry}</Link>
            <Link href="/gen-invest/irm/irm-09" className="sr-irm-btn">{t.irm09}</Link>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.sr-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.sr-inner{max-width:680px;margin:0 auto}
.sr-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.sr-back:hover{color:#f0f0f8}
.sr-header{margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,.07)}
.sr-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#34d399}
.sr-title{font-family:'Syne',sans-serif;font-size:clamp(20px,4vw,32px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:8px;line-height:1.2}
.sr-date{font-size:12px;color:#6b7280}
.sr-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.sr-block{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:18px 20px;margin-bottom:14px}
.sr-scores{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
.sr-score-item{background:#0a0a12;border-radius:8px;padding:10px 12px}
.sr-score-label{font-size:10px;color:#6b7280;margin-bottom:4px;font-family:'Syne',sans-serif;font-weight:600}
.sr-score-val{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;line-height:1;margin-bottom:5px}
.sr-bar-wrap{height:3px;background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden}
.sr-bar{height:100%;border-radius:2px}
.sr-feedback{border-color:rgba(167,139,250,.15)}
.sr-exec{border-color:rgba(252,165,165,.15)}
.sr-feedback-body{font-size:13px;color:#d1d5db;line-height:1.85}
.sr-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}
.sr-cockpit-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);background:rgba(200,169,110,.08);padding:10px 20px;border-radius:10px;flex:1;text-align:center}
.sr-retry-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;border:1px solid rgba(255,255,255,.08);padding:10px 16px;border-radius:10px;text-align:center}
.sr-irm-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#60a5fa;text-decoration:none;border:1px solid rgba(96,165,250,.25);background:rgba(96,165,250,.06);padding:10px 16px;border-radius:10px;text-align:center}
`;
