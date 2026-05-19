"use client";
// app/signup/page.tsx — Supabase Auth version

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

type Lang = "en" | "de" | "zh";
type Mode = "individual" | "org";

const T = {
  en: {
    badge: "Join GENSIYO",
    headline: "Create your account",
    mode_individual: "Individual",
    mode_org: "Organization",
    mode_individual_sub: "Personal cognitive account",
    mode_org_sub: "Team & enterprise access",
    name_label: "Full name",
    name_ph: "Your name",
    email_label: "Email address",
    email_ph: "you@example.com",
    pass_label: "Password",
    pass_ph: "Min. 8 characters",
    pass_hint: "At least 8 characters",
    submit_ind: "Create Account",
    submit_org: "Create Organisation Account",
    have_account: "Already have an account?",
    signin: "Sign in",
    err_exists: "An account with this email already exists.",
    err_short: "Password must be at least 8 characters.",
    err_network: "Network error — please try again.",
    err_unknown: "Something went wrong. Please try again.",
    loading: "Creating account…",
    success: "Account created! Check your email to confirm.",
  },
  de: {
    badge: "GENSIYO beitreten",
    headline: "Konto erstellen",
    mode_individual: "Einzelperson",
    mode_org: "Organisation",
    mode_individual_sub: "Persönliches Kognitionskonto",
    mode_org_sub: "Team- und Unternehmenzugang",
    name_label: "Vollständiger Name",
    name_ph: "Dein Name",
    email_label: "E-Mail-Adresse",
    email_ph: "du@beispiel.de",
    pass_label: "Passwort",
    pass_ph: "Mind. 8 Zeichen",
    pass_hint: "Mindestens 8 Zeichen",
    submit_ind: "Konto erstellen",
    submit_org: "Organisationskonto erstellen",
    have_account: "Bereits ein Konto?",
    signin: "Anmelden",
    err_exists: "Ein Konto mit dieser E-Mail existiert bereits.",
    err_short: "Das Passwort muss mindestens 8 Zeichen lang sein.",
    err_network: "Netzwerkfehler — bitte erneut versuchen.",
    err_unknown: "Ein Fehler ist aufgetreten. Bitte erneut versuchen.",
    loading: "Konto wird erstellt…",
    success: "Konto erstellt! Bitte bestätigen Sie Ihre E-Mail.",
  },
  zh: {
    badge: "加入 GENSIYO",
    headline: "创建你的账户",
    mode_individual: "个人用户",
    mode_org: "组织用户",
    mode_individual_sub: "个人认知账户",
    mode_org_sub: "团队与企业访问",
    name_label: "姓名",
    name_ph: "你的姓名",
    email_label: "邮箱地址",
    email_ph: "you@example.com",
    pass_label: "密码",
    pass_ph: "至少 8 位字符",
    pass_hint: "至少 8 位字符",
    submit_ind: "创建账户",
    submit_org: "创建组织账户",
    have_account: "已有账户？",
    signin: "登录",
    err_exists: "该邮箱已注册。",
    err_short: "密码至少需要 8 位字符。",
    err_network: "网络错误，请重试。",
    err_unknown: "发生了错误，请重试。",
    loading: "创建中…",
    success: "账户已创建！请查收邮件确认。",
  },
};

function IconEye({ show }: { show: boolean }) {
  return show ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [lang, setLang]   = useState<Lang>("zh");
  const [mode, setMode]   = useState<Mode>("individual");
  const [name, setName]   = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const [showP, setShowP] = useState(false);
  const [loading, setLoad]= useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const t     = T[lang];
  const isInd = mode === "individual";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (pass.length < 8) { setError(t.err_short); return; }
    setLoad(true);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password: pass,
        options: {
          data: {
            display_name: name.trim(),
            role: mode,
            preferred_lang: lang,
            org_name: mode === "org" ? orgName.trim() : undefined,
          },
        },
      });

      if (signUpError) {
        if (signUpError.message.includes("already")) {
          setError(t.err_exists);
        } else {
          setError(signUpError.message || t.err_unknown);
        }
        return;
      }

      // Auto sign in after signup
      if (data.user) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password: pass,
        });

        if (!signInError) {
          // Get gensiyo_id from user_profiles
          const { data: profile } = await supabase
            .from("user_profiles")
            .select("gensiyo_id")
            .eq("id", data.user.id)
            .single();

          const gensiyoId = profile?.gensiyo_id || "";
          router.push(`/anmelden?registered=1&email=${encodeURIComponent(email)}&role=${mode}&gid=${gensiyoId}`);
          return;
        }
      }

      setSuccess(true);
    } catch {
      setError(t.err_network);
    } finally {
      setLoad(false);
    }
  }

  if (success) {
    return (
      <div style={{minHeight:"100vh",background:"#09090f",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{textAlign:"center",padding:"2rem"}}>
          <p style={{fontFamily:"'DM Mono',monospace",fontSize:".6rem",letterSpacing:".2em",color:"#34d399",textTransform:"uppercase",marginBottom:"1rem"}}>Success</p>
          <p style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:"1.5rem",fontWeight:200,color:"#f0ede6",marginBottom:"1rem"}}>{t.success}</p>
          <Link href="/anmelden" style={{fontFamily:"'DM Mono',monospace",fontSize:".65rem",color:"#a78bfa",letterSpacing:".1em"}}>{t.signin} →</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="su-root">
        <div className="su-topbar">
          <Link href="/" className="su-logo">GENSIYO</Link>
          <div className="su-langs">
            {(["en","de","zh"] as Lang[]).map(l => (
              <button key={l} className={`su-lp${lang===l?" on":""}`} onClick={() => setLang(l)}>
                {l==="zh"?"中文":l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="su-main">
          <div className="su-card">
            <span className="su-badge">{t.badge}</span>
            <h1 className="su-h1">{t.headline}</h1>

            <div className="su-modes">
              <button type="button" className={`su-mode${isInd?" on":""}`}
                onClick={() => { setMode("individual"); setError(null); }}>
                <span>
                  <span className="su-mode-lbl">{t.mode_individual}</span>
                  <span className="su-mode-sub">{t.mode_individual_sub}</span>
                </span>
              </button>
              <button type="button" className={`su-mode${!isInd?" on org":""}`}
                onClick={() => { setMode("org"); setError(null); }}>
                <span>
                  <span className="su-mode-lbl">{t.mode_org}</span>
                  <span className="su-mode-sub">{t.mode_org_sub}</span>
                </span>
              </button>
            </div>

            <form className="su-form" onSubmit={handleSubmit} noValidate>
              <div className="su-field">
                <label className="su-label">{t.name_label}</label>
                <input className="su-input" type="text" placeholder={t.name_ph}
                  value={name} onChange={e => setName(e.target.value)} required disabled={loading}/>
              </div>
              {!isInd && (
                <div className="su-field">
                  <label className="su-label">{lang === "zh" ? "组织名称" : lang === "de" ? "Organisationsname" : "Organization name"}</label>
                  <input className="su-input" type="text"
                    placeholder={lang === "zh" ? "贵组织的名称" : lang === "de" ? "Name Ihrer Organisation" : "Your organization name"}
                    value={orgName} onChange={e => setOrgName(e.target.value)} required={!isInd} disabled={loading}/>
                </div>
              )}
              <div className="su-field">
                <label className="su-label">{t.email_label}</label>
                <input className="su-input" type="email" placeholder={t.email_ph}
                  value={email} onChange={e => setEmail(e.target.value)} required disabled={loading}/>
              </div>
              <div className="su-field">
                <label className="su-label">{t.pass_label}</label>
                <div className="su-pass-wrap">
                  <input className="su-input" type={showP?"text":"password"} placeholder={t.pass_ph}
                    value={pass} onChange={e => setPass(e.target.value)} required disabled={loading}/>
                  <button className="su-eye" type="button" onClick={() => setShowP(v=>!v)} tabIndex={-1}>
                    <IconEye show={showP}/>
                  </button>
                </div>
                <span className="su-hint">{t.pass_hint}</span>
              </div>

              {error && (
                <div className="su-error" role="alert">{error}</div>
              )}

              <button className={`su-submit${!isInd?" org":""}${loading?" loading":""}`}
                type="submit" disabled={loading || !name || !email || !pass || (!isInd && !orgName)}>
                {loading ? t.loading : (isInd ? t.submit_ind : t.submit_org)}
              </button>

              <div className="su-signin-row">
                <span className="su-footnote">{t.have_account}</span>
                <Link href="/anmelden" className="su-signin-btn">{t.signin}</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&family=DM+Mono:wght@400&display=swap');
@keyframes spin { to { transform:rotate(360deg); } }
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.su-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;display:flex;flex-direction:column}
.su-topbar{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid rgba(255,255,255,.06)}
.su-logo{font-family:'Syne',sans-serif;font-size:15px;font-weight:800;letter-spacing:.07em;color:#f0f0f8;text-decoration:none}
.su-langs{display:flex;gap:4px}
.su-lp{font-family:'Syne',sans-serif;font-size:10.5px;font-weight:700;letter-spacing:.07em;background:transparent;border:1px solid transparent;color:#6b7280;padding:4px 10px;border-radius:100px;cursor:pointer;transition:all .18s}
.su-lp.on{background:rgba(167,139,250,.1);border-color:rgba(167,139,250,.32);color:#c4b5fd}
.su-main{flex:1;display:flex;align-items:center;justify-content:center;padding:52px 24px}
.su-card{background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:36px 32px;width:100%;max-width:440px}
.su-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a78bfa;background:rgba(139,92,246,.1);border:1px solid rgba(139,92,246,.25);padding:4px 14px;border-radius:100px;margin-bottom:14px}
.su-h1{font-family:'Syne',sans-serif;font-size:25px;font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:22px}
.su-modes{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:6px;margin-bottom:22px}
.su-mode{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:transparent;border:1px solid transparent;cursor:pointer;text-align:left;transition:all .2s;color:#6b7280}
.su-mode.on{background:rgba(139,92,246,.1);border-color:rgba(139,92,246,.3);color:#c4b5fd}
.su-mode.on.org{background:rgba(59,130,246,.1);border-color:rgba(59,130,246,.3);color:#93c5fd}
.su-mode-lbl{display:block;font-family:'Syne',sans-serif;font-size:12.5px;font-weight:700;line-height:1;margin-bottom:3px;color:inherit}
.su-mode-sub{display:block;font-size:10.5px;color:#6b7280;line-height:1}
.su-form{display:flex;flex-direction:column;gap:14px}
.su-field{display:flex;flex-direction:column;gap:6px}
.su-label{font-size:12.5px;font-weight:500;color:#9ca3af;letter-spacing:.02em}
.su-hint{font-size:11px;color:#4b5563}
.su-input{width:100%;padding:10px 14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:10px;color:#f0f0f8;font-family:'DM Sans',sans-serif;font-size:14px;transition:border-color .18s;outline:none}
.su-input:focus{border-color:rgba(139,92,246,.5)}
.su-pass-wrap{position:relative}
.su-pass-wrap .su-input{padding-right:42px}
.su-eye{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;color:#6b7280;cursor:pointer;padding:4px}
.su-error{background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);border-radius:9px;padding:10px 12px;font-size:12.5px;color:#fca5a5}
.su-submit{width:100%;padding:12px;border-radius:11px;background:linear-gradient(135deg,#7c3aed,#6d28d9);border:1px solid rgba(139,92,246,.45);color:#fff;font-family:'Syne',sans-serif;font-size:13.5px;font-weight:700;letter-spacing:.04em;cursor:pointer;transition:all .18s;margin-top:4px}
.su-submit:disabled{opacity:.5;cursor:not-allowed}
.su-submit.org{background:linear-gradient(135deg,#1d4ed8,#1e3a8a);border-color:rgba(59,130,246,.4)}
.su-signin-row{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.07);border-radius:11px;gap:12px}
.su-footnote{font-size:12.5px;color:#6b7280}
.su-signin-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;letter-spacing:.04em;color:#a78bfa;text-decoration:none;padding:6px 14px;border-radius:8px;border:1px solid rgba(139,92,246,.3);background:rgba(139,92,246,.08)}
@media(max-width:480px){.su-topbar{padding:14px 18px}.su-card{padding:28px 20px}}
`;

