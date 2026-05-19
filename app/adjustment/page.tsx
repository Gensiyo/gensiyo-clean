// app/adjustment/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AdjustmentDialog from "@/components/adjustment/AdjustmentDialog";

type Lang = "zh" | "en" | "de";

async function getLang(): Promise<Lang> {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v as Lang;
  } catch {}
  return "zh";
}

async function getUserAndCockpit() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { user: null, cockpit: null };

    const { data: raw } = await supabase
      .from("mirror_assessments")
      .select("id, module, risk_level, created_at, vector_json, answers_json")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);

    if (!raw || raw.length === 0) {
      return { user: { id: user.id }, cockpit: null };
    }

    const seenModules = new Set();
    const assessments = raw.filter((a) => {
      if (seenModules.has(a.module)) return false;
      seenModules.add(a.module);
      return true;
    });

    const byModule = {};
    assessments.forEach((a) => { byModule[a.module] = a; });

    const irm01 = byModule["irm-01"]?.vector_json ?? {};
    const irm02 = byModule["irm-02"]?.vector_json ?? {};
    const irm03 = byModule["irm-03"]?.vector_json ?? {};
    const irm05 = byModule["irm-05"]?.vector_json ?? {};
    const delta = byModule["replay-delta"]?.vector_json ?? {};

    const driverScore = { structural: 80, intrinsic: 75, growth: 70, relational: 55, loss_aversion: 45, external: 35 };
    const phi = driverScore[irm01.primaryDriver] ?? 60;

    const timePressure = irm03.integration === "time_pressure" ? 70 : 40;
    const biasPressure = Math.min(100, Math.round((irm05.bias ?? 3) / 10 * 100));
    const sigma = Math.round((timePressure + biasPressure) / 2);

    const updateScore = { high: 80, medium: 60, low: 35 };
    const reversScore = Math.min(100, Math.round((irm05.revers ?? 3) / 10 * 100));
    const cap = Math.round(((updateScore[irm02.update] ?? 60) + reversScore) / 2);

    const couplingRisk = irm05.coupling ?? 5;
    const deltaRisk = delta.structural_risk ?? 50;
    const coreVal = Math.max(20, Math.min(100, 100 - Math.round((couplingRisk / 15 * 40) + (deltaRisk / 100 * 30))));
    const coreStable = coreVal >= 50;

    const completedModules = Object.keys(byModule).filter(m => m.startsWith("irm-"));
    const summary = `Completed: ${completedModules.join(", ")}. ∇Φ=${phi}, Σ=${sigma}, ●=${cap}, ◈=${coreVal}.`;

    return { user: { id: user.id }, cockpit: { phi, sigma, cap, coreStable, summary } };
  } catch {
    return { user: null, cockpit: null };
  }
}

const T: Record<Lang, {
  back: string;
  badge: string;
  title: string;
  subtitle: string;
  notLoggedIn: string;
  loginCta: string;
}> = {
  zh: {
    back: "← Cockpit",
    badge: "决策调节 · Adjustment Engine",
    title: "带着你的状态进入。\n带着你的结论离开。",
    subtitle: "AI 不告诉你该做什么。它只问你没问过自己的问题。",
    notLoggedIn: "请先登录，才能使用 Adjustment Engine。",
    loginCta: "登录 →",
  },
  en: {
    back: "← Cockpit",
    badge: "Decision Adjustment · Adjustment Engine",
    title: "Enter with your state.\nLeave with your conclusion.",
    subtitle: "AI doesn't tell you what to do. It only asks the questions you haven't asked yourself.",
    notLoggedIn: "Please log in to use the Adjustment Engine.",
    loginCta: "Log in →",
  },
  de: {
    back: "← Cockpit",
    badge: "Entscheidungsanpassung · Adjustment Engine",
    title: "Mit Ihrem Zustand eintreten.\nMit Ihrer Schlussfolgerung gehen.",
    subtitle: "KI sagt Ihnen nicht, was Sie tun sollen. Sie stellt nur die Fragen, die Sie sich selbst nicht gestellt haben.",
    notLoggedIn: "Bitte melden Sie sich an, um die Adjustment Engine zu nutzen.",
    loginCta: "Anmelden →",
  },
};

export default async function AdjustmentPage() {
  const lang = await getLang();
  const t = T[lang];
  const { user, cockpit } = await getUserAndCockpit();

  return (
    <>
      <style>{CSS}</style>
      <div className="ae-root">
        <div className="ae-inner">

          <Link href="/cockpit" className="ae-back">{t.back}</Link>

          <span className="ae-badge">{t.badge}</span>
          <h1 className="ae-title" style={{ whiteSpace: "pre-line" }}>{t.title}</h1>
          <p className="ae-subtitle">{t.subtitle}</p>

          <div className="ae-divider" />

          {!user ? (
            <div className="ae-login">
              <p className="ae-login-text">{t.notLoggedIn}</p>
              <Link href="/login" className="ae-btn-gold">{t.loginCta}</Link>
            </div>
          ) : (
            <AdjustmentDialog
              cockpitData={cockpit}
              lang={lang}
              userId={user.id}
            />
          )}

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,200;9..144,300;9..144,400&family=DM+Mono:wght@300;400&family=Noto+Serif+SC:wght@200;300;400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.ae-root{min-height:100vh;background:#09090f;color:#e8e4dc;font-family:'DM Mono',monospace;padding:60px 24px 120px}
.ae-inner{max-width:720px;margin:0 auto}

.ae-back{font-size:12px;color:#4a4840;text-decoration:none;display:inline-block;margin-bottom:40px;letter-spacing:.08em;transition:color .18s}
.ae-back:hover{color:#c8a96e}

.ae-badge{display:inline-block;font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#c8a96e;background:rgba(200,169,110,.07);border:1px solid rgba(200,169,110,.2);padding:4px 14px;margin-bottom:20px}

.ae-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(24px,5vw,42px);font-weight:300;letter-spacing:-.01em;color:#f0ece4;line-height:1.2;margin-bottom:16px}

.ae-subtitle{font-size:13px;color:rgba(232,228,220,.45);line-height:1.8;letter-spacing:.02em;margin-bottom:0;max-width:520px}

.ae-divider{height:1px;background:linear-gradient(90deg,rgba(200,169,110,.2),transparent);margin:36px 0}

.ae-login{padding:32px 0}
.ae-login-text{font-size:13px;color:rgba(232,228,220,.5);margin-bottom:20px;line-height:1.7}
.ae-btn-gold{display:inline-block;padding:11px 24px;background:#c8a96e;color:#0a0806;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:opacity .2s}
.ae-btn-gold:hover{opacity:.85}

@media(max-width:480px){.ae-title{font-size:24px}}
`;
