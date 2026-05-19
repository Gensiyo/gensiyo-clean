"use client";
// app/anmelden/page.tsx — Supabase Auth version

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

type Lang = "en" | "de" | "zh";
type Mode = "individual" | "org";

const T = {
  en: {
    badge: "Welcome back", badge_new: "Account created!",
    headline: "Sign in to GENSIYO",
    mode_individual: "Individual", mode_org: "Organization",
    mode_individual_sub: "Personal cognitive account", mode_org_sub: "Team & enterprise access",
    email_label: "Email address", email_ph: "you@example.com",
    pass_label: "Password", pass_ph: "Your password",
    forgot: "Forgot password?",
    submit_ind: "Sign In", submit_org: "Sign In as Organisation",
    no_account: "No account yet?", signup: "Register now",
    err_invalid: "Invalid email or password.",
    err_network: "Network error — please try again.",
    loading: "Signing in…",
    registered_title: "Registration successful!",
    registered_sub: "Your account has been created. Sign in below.",
    id_label: "Your GENSIYO ID",
    copy: "Copy",
    copied: "Copied!",
  },
  de: {
    badge: "Willkommen zurück", badge_new: "Konto erstellt!",
    headline: "Bei GENSIYO anmelden",
    mode_individual: "Einzelperson", mode_org: "Organisation",
    mode_individual_sub: "Persönliches Kognitionskonto", mode_org_sub: "Team- und Unternehmenzugang",
    email_label: "E-Mail-Adresse", email_ph: "du@beispiel.de",
    pass_label: "Passwort", pass_ph: "Dein Passwort",
    forgot: "Passwort vergessen?",
    submit_ind: "Anmelden", submit_org: "Als Organisation anmelden",
    no_account: "Noch kein Konto?", signup: "Jetzt registrieren",
    err_invalid: "Ungültige E-Mail oder falsches Passwort.",
    err_network: "Netzwerkfehler — bitte erneut versuchen.",
    loading: "Anmeldung läuft…",
    registered_title: "Registrierung erfolgreich!",
    registered_sub: "Ihr Konto wurde erstellt. Melden Sie sich unten an.",
    id_label: "Ihre GENSIYO-ID",
    copy: "Kopieren",
    copied: "Kopiert!",
  },
  zh: {
    badge: "欢迎回来", badge_new: "账户已创建！",
    headline: "登录 GENSIYO",
    mode_individual: "个人用户", mode_org: "组织用户",
    mode_individual_sub: "个人认知账户", mode_org_sub: "团队与企业访问",
    email_label: "邮箱地址", email_ph: "you@example.com",
    pass_label: "密码", pass_ph: "你的密码",
    forgot: "忘记密码？",
    submit_ind: "登录", submit_org: "以组织身份登录",
    no_account: "还没有账户？", signup: "立即注册",
    err_invalid: "邮箱或密码错误。",
    err_network: "网络错误，请重试。",
    loading: "登录中…",
    registered_title: "注册成功！",
    registered_sub: "你的账户已创建，请在下方登录。",
    id_label: "你的 GENSIYO ID",
    copy: "复制",
    copied: "已复制！",
  },
};

function AnmeldenContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [lang, setLang]   = useState<Lang>("zh");
  const [mode, setMode]   = useState<Mode>("individual");
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const [showP, setShowP] = useState(false);
  const [loading, setLoad]= useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<{email:string; gensiyoId:string; role:string} | null>(null);

  const justRegistered = searchParams.get("registered") === "1";

  // Check if already logged in
  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const { data: profile, error: profileError } = await supabase
          .from("user_profiles")
          .select("gensiyo_id")
          .eq("id", session.user.id)
          .single();
        console.log("[anmelden] profile:", profile, "error:", profileError);
        setLoggedInUser({
          email: session.user.email || "",
          gensiyoId: profile?.gensiyo_id || "",
          role: session.user.user_metadata?.role || "individual",
        });
      }
    });
  }, []);
  const regGid = searchParams.get("gid") || "";
  const regRole = (searchParams.get("role") || "individual") as Mode;

  useEffect(() => {
    const em = searchParams.get("email");
    if (em) setEmail(em);
    if (regRole) setMode(regRole);
  }, [searchParams]);

  const t = T[lang];
  const isInd = mode === "individual";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoad(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password: pass,
      });

      if (signInError) {
        setError(t.err_invalid);
        return;
      }

      router.push("/cockpit");
      router.refresh();
    } catch {
      setError(t.err_network);
    } finally {
      setLoad(false);
    }
  }

  function copyId() {
    navigator.clipboard.writeText(regGid).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="an-root">
        <div className="an-topbar">
          <Link href="/" className="an-logo">GENSIYO</Link>
          <div className="an-langs">
            {(["en","de","zh"] as Lang[]).map(l => (
              <button key={l} className={`an-lp${lang===l?" on":""}`} onClick={() => setLang(l)}>
                {l==="zh"?"中文":l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="an-main">
          <div className="an-card">

            {/* Already logged in banner */}
            {loggedInUser && !justRegistered && (
              <div style={{background:"rgba(167,139,250,.08)",border:"1px solid rgba(167,139,250,.25)",borderRadius:"14px",padding:"16px",marginBottom:"20px"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"8px"}}>
                  <span style={{fontFamily:"'Syne',sans-serif",fontSize:"10px",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",color:"#a78bfa"}}>
                    {lang==="zh"?"已登录":lang==="de"?"Angemeldet":"Signed in"}
                  </span>
                  <button onClick={async()=>{await supabase.auth.signOut();setLoggedInUser(null);}}
                    style={{fontFamily:"'DM Mono',monospace",fontSize:"10px",color:"#6b7280",background:"transparent",border:"1px solid rgba(255,255,255,.1)",padding:"2px 8px",borderRadius:"6px",cursor:"pointer"}}>
                    {lang==="zh"?"退出":lang==="de"?"Abmelden":"Sign out"}
                  </button>
                </div>
                <div style={{fontFamily:"'DM Mono',monospace",fontSize:"18px",fontWeight:700,color:"#c4b5fd",letterSpacing:".04em",marginBottom:"4px"}}>
                  {loggedInUser.gensiyoId || "—"}
                </div>
                <div style={{fontSize:"12px",color:"#6b7280"}}>{loggedInUser.email}</div>
                <button onClick={()=>{ window.location.href="/cockpit"; }}
                  style={{marginTop:"12px",width:"100%",padding:"9px",background:"linear-gradient(135deg,#7c3aed,#6d28d9)",border:"none",borderRadius:"9px",color:"#fff",fontFamily:"'Syne',sans-serif",fontSize:"12px",fontWeight:700,cursor:"pointer"}}>
                  {lang==="zh"?"进入 Cockpit →":lang==="de"?"Cockpit öffnen →":"Open Cockpit →"}
                </button>
              </div>
            )}

            {/* Registration success banner with ID */}
            {justRegistered && regGid && (
              <div className="reg-banner">
                <p className="reg-title">{t.registered_title}</p>
                <p className="reg-sub">{t.registered_sub}</p>
                <div className="id-badge">
                  <span className="id-label">{t.id_label}</span>
                  <div className="id-row">
                    <span className="id-value">{regGid}</span>
                    <button className="id-copy" onClick={copyId}>
                      {copied ? t.copied : t.copy}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <span className="an-badge">
              {justRegistered ? t.badge_new : t.badge}
            </span>
            <h1 className="an-h1">{t.headline}</h1>

            {/* Mode tabs */}
            <div className="an-modes">
              <button className={`an-mode${isInd?" on":""}`}
                onClick={() => { setMode("individual"); setError(null); }} type="button">
                <span>
                  <span className="an-mode-lbl">{t.mode_individual}</span>
                  <span className="an-mode-sub">{t.mode_individual_sub}</span>
                </span>
              </button>
              <button className={`an-mode${!isInd?" on org":""}`}
                onClick={() => { setMode("org"); setError(null); }} type="button">
                <span>
                  <span className="an-mode-lbl">{t.mode_org}</span>
                  <span className="an-mode-sub">{t.mode_org_sub}</span>
                </span>
              </button>
            </div>

            <form className="an-form" onSubmit={handleSubmit} noValidate>
              <div className="an-field">
                <label className="an-label">{t.email_label}</label>
                <input className="an-input" type="email" placeholder={t.email_ph}
                  value={email} onChange={e => setEmail(e.target.value)}
                  autoComplete="email" required disabled={loading}/>
              </div>
              <div className="an-field">
                <div className="an-field-row">
                  <label className="an-label">{t.pass_label}</label>
                  <Link href="/forgot-password" className="an-forgot" tabIndex={-1}>{t.forgot}</Link>
                </div>
                <div className="an-pass-wrap">
                  <input className="an-input" type={showP?"text":"password"} placeholder={t.pass_ph}
                    value={pass} onChange={e => setPass(e.target.value)}
                    autoComplete="current-password" required disabled={loading}/>
                  <button className="an-eye" type="button" onClick={() => setShowP(v=>!v)} tabIndex={-1}>
                    {showP ? "○" : "●"}
                  </button>
                </div>
              </div>

              {error && <div className="an-error">{error}</div>}

              <button className={`an-submit${!isInd?" org":""}${loading?" loading":""}`}
                type="submit" disabled={loading||!email||!pass}>
                {loading ? t.loading : (isInd ? t.submit_ind : t.submit_org)}
              </button>

              <div className="an-register-row">
                <span className="an-footnote">{t.no_account}</span>
                <Link href="/signup" className="an-register-btn">{t.signup}</Link>
              </div>

              <Link href="/connect" className="an-connect-link">
                {lang === "zh" ? "认知协同实验室 — 了解 Connect →" :
                 lang === "de" ? "Kognitives Labor — Connect entdecken →" :
                 "Cognitive Lab — Explore Connect →"}
              </Link>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default function AnmeldenPage() {
  return (
    <Suspense fallback={
      <div style={{minHeight:"100vh",background:"#09090f",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <p style={{fontFamily:"'DM Mono',monospace",fontSize:".6rem",color:"#3a3a48",letterSpacing:".15em"}}>Loading...</p>
      </div>
    }>
      <AnmeldenContent />
    </Suspense>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.an-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;display:flex;flex-direction:column}
.an-topbar{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid rgba(255,255,255,.06)}
.an-logo{font-family:'Syne',sans-serif;font-size:15px;font-weight:800;letter-spacing:.07em;color:#f0f0f8;text-decoration:none}
.an-langs{display:flex;gap:4px}
.an-lp{font-family:'Syne',sans-serif;font-size:10.5px;font-weight:700;background:transparent;border:1px solid transparent;color:#6b7280;padding:4px 10px;border-radius:100px;cursor:pointer;transition:all .18s}
.an-lp.on{background:rgba(167,139,250,.1);border-color:rgba(167,139,250,.32);color:#c4b5fd}
.an-main{flex:1;display:flex;align-items:center;justify-content:center;padding:52px 24px}
.an-card{background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:36px 32px;width:100%;max-width:440px}

/* Registration banner */
.reg-banner{background:rgba(52,211,153,.06);border:1px solid rgba(52,211,153,.2);border-radius:14px;padding:16px;margin-bottom:20px}
.reg-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#34d399;margin-bottom:6px}
.reg-sub{font-size:12px;color:#9ca3af;margin-bottom:12px;line-height:1.5}

/* ID badge */
.id-badge{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 14px}
.id-label{display:block;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6b7280;font-family:'Syne',sans-serif;margin-bottom:6px}
.id-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.id-value{font-family:'DM Mono',monospace;font-size:20px;font-weight:700;color:#c4b5fd;letter-spacing:.04em}
.id-copy{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#9ca3af;padding:4px 10px;border-radius:7px;cursor:pointer;font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.06em;transition:all .18s}
.id-copy:hover{background:rgba(255,255,255,.12);color:#f0f0f8}

.an-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a78bfa;background:rgba(139,92,246,.1);border:1px solid rgba(139,92,246,.25);padding:4px 14px;border-radius:100px;margin-bottom:14px}
.an-h1{font-family:'Syne',sans-serif;font-size:25px;font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:22px}
.an-modes{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:6px;margin-bottom:22px}
.an-mode{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:transparent;border:1px solid transparent;cursor:pointer;text-align:left;transition:all .2s;color:#6b7280}
.an-mode.on{background:rgba(139,92,246,.1);border-color:rgba(139,92,246,.3);color:#c4b5fd}
.an-mode.on.org{background:rgba(59,130,246,.1);border-color:rgba(59,130,246,.3);color:#93c5fd}
.an-mode-lbl{display:block;font-family:'Syne',sans-serif;font-size:12.5px;font-weight:700;line-height:1;margin-bottom:3px;color:inherit}
.an-mode-sub{display:block;font-size:10.5px;color:#6b7280;line-height:1}
.an-form{display:flex;flex-direction:column;gap:14px}
.an-field{display:flex;flex-direction:column;gap:6px}
.an-field-row{display:flex;align-items:center;justify-content:space-between}
.an-label{font-size:12.5px;font-weight:500;color:#9ca3af}
.an-forgot{font-size:11.5px;color:#6b7280;text-decoration:none}
.an-input{width:100%;padding:10px 14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:10px;color:#f0f0f8;font-family:'DM Sans',sans-serif;font-size:14px;transition:border-color .18s;outline:none}
.an-input:focus{border-color:rgba(139,92,246,.5)}
.an-pass-wrap{position:relative}
.an-pass-wrap .an-input{padding-right:42px}
.an-eye{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;color:#6b7280;cursor:pointer;font-size:10px}
.an-error{background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);border-radius:9px;padding:10px 12px;font-size:12.5px;color:#fca5a5}
.an-submit{width:100%;padding:12px;border-radius:11px;background:linear-gradient(135deg,#7c3aed,#6d28d9);border:1px solid rgba(139,92,246,.45);color:#fff;font-family:'Syne',sans-serif;font-size:13.5px;font-weight:700;cursor:pointer;transition:all .18s;margin-top:4px}
.an-submit:disabled{opacity:.5;cursor:not-allowed}
.an-submit.org{background:linear-gradient(135deg,#1d4ed8,#1e3a8a)}
.an-register-row{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.07);border-radius:11px;gap:12px}
.an-footnote{font-size:12.5px;color:#6b7280}
.an-register-btn{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#a78bfa;text-decoration:none;padding:6px 14px;border-radius:8px;border:1px solid rgba(139,92,246,.3);background:rgba(139,92,246,.08)}
.an-connect-link{display:block;text-align:center;font-size:12px;color:rgba(196,213,222,0.45);text-decoration:none;padding:4px;transition:color .18s;letter-spacing:.03em}
.an-connect-link:hover{color:rgba(196,213,222,0.85)}
@media(max-width:480px){.an-topbar{padding:14px 18px}.an-card{padding:28px 20px}}
`;

