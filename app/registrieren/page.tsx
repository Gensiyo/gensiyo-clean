"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { register, getCurrentUser } from "@/lib/user/userStorage";

const content = {
  zh: {
    title: "注册",
    subtitle: "创建您的 GENSIYO 账户",
    welcome: "欢迎加入 GENSIYO",
    yourId: "您的 ID",
    accountCreated: "账户创建成功",
    redirecting: "正在跳转...",
    selectType: "选择账户类型",
    individual: { title: "个人账户", icon: "👤", desc: "个人决策与认知工具" },
    organization: { title: "组织账户", icon: "🏢", desc: "团队协作与组织治理" },
    email: "邮箱",
    password: "密码",
    name: "姓名（可选）",
    orgName: "组织名称",
    submit: "创建账户",
    back: "返回",
    hasAccount: "已有账户？",
    signIn: "登录",
    alreadyLoggedIn: "已登录？",
    signOut: "登出",
    error: "该邮箱已被注册"
  },
  
  en: {
    title: "Sign Up",
    subtitle: "Create your GENSIYO account",
    welcome: "Welcome to GENSIYO",
    yourId: "Your ID",
    accountCreated: "Account Created Successfully",
    redirecting: "Redirecting...",
    selectType: "Choose Account Type",
    individual: { title: "Individual Account", icon: "👤", desc: "Personal decision and cognitive tools" },
    organization: { title: "Organization Account", icon: "🏢", desc: "Team collaboration and governance" },
    email: "Email",
    password: "Password",
    name: "Name (optional)",
    orgName: "Organization Name",
    submit: "Create Account",
    back: "Back",
    hasAccount: "Already have an account?",
    signIn: "Sign In",
    alreadyLoggedIn: "Already logged in?",
    signOut: "Sign Out",
    error: "This email is already registered"
  },
  
  de: {
    title: "Registrieren",
    subtitle: "Erstellen Sie Ihr GENSIYO-Konto",
    welcome: "Willkommen bei GENSIYO",
    yourId: "Ihre ID",
    accountCreated: "Konto erfolgreich erstellt",
    redirecting: "Weiterleitung...",
    selectType: "Kontotyp wählen",
    individual: { title: "Individuelles Konto", icon: "👤", desc: "Persönliche Entscheidungswerkzeuge" },
    organization: { title: "Organisationskonto", icon: "🏢", desc: "Teamzusammenarbeit und Governance" },
    email: "E-Mail",
    password: "Passwort",
    name: "Name (optional)",
    orgName: "Organisationsname",
    submit: "Konto erstellen",
    back: "Zurück",
    hasAccount: "Haben Sie bereits ein Konto?",
    signIn: "Anmelden",
    alreadyLoggedIn: "Bereits angemeldet?",
    signOut: "Abmelden",
    error: "Diese E-Mail ist bereits registriert"
  }
};

export default function RegisterPage() {
  const router = useRouter();
  const { lang } = useLang();
  const t = content[lang];

  const [accountType, setAccountType] = useState<"individual" | "organizational" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const [newUser, setNewUser] = useState<any>(null);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountType) return;
    
    setError("");

    const user = register({
      email,
      password,
      accountType,
      name: name || undefined,
      organizationName: accountType === "organizational" ? orgName : undefined,
    });

    if (user) {
      setNewUser(user);
      setShowWelcome(true);

      setTimeout(() => {
        if (accountType === "individual") {
          router.push("/mirror");
        } else {
          router.push("/for-organizations/org-cockpit");
        }
      }, 3000);
    } else {
      setError(t.error);
    }
  };

  // Welcome screen
  if (showWelcome && newUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500/50 mb-6">
              <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-4xl font-light mb-2">{t.welcome}</h1>
            <p className="text-slate-400 mb-8">{t.accountCreated}</p>
            
            <div className="inline-block px-6 py-3 rounded-xl bg-cyan-500/20 border border-cyan-500/50 mb-2">
              <div className="text-sm text-cyan-400 mb-1">{t.yourId}</div>
              <div className="text-3xl font-bold text-white">{newUser.id}</div>
            </div>
            
            <p className="text-slate-400 mt-4">{newUser.email}</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-500">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
            <span>{t.redirecting}</span>
          </div>
        </div>
      </div>
    );
  }

  // Account type selection
  if (!accountType) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light mb-2">{t.title}</h1>
            <p className="text-slate-400">{t.subtitle}</p>
          </div>

          {currentUser && (
            <div className="max-w-md mx-auto mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/50 text-center">
              <p className="text-sm text-blue-400 mb-2">
                {lang === 'zh' ? `已登录为: ${currentUser.email}` :
                 lang === 'en' ? `Logged in as: ${currentUser.email}` :
                 `Angemeldet als: ${currentUser.email}`}
              </p>
              <div className="text-lg font-bold text-white mb-2">{currentUser.id}</div>
              <Link href="/abmelden" className="text-sm text-blue-300 hover:text-blue-200 underline">
                {t.signOut}
              </Link>
            </div>
          )}

          <h2 className="text-2xl font-light text-center mb-8">{t.selectType}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => setAccountType("individual")}
              className="p-8 rounded-2xl border-2 border-white/10 hover:border-cyan-500/50 bg-white/5 hover:bg-cyan-500/10 transition-all text-center"
            >
              <div className="text-6xl mb-4">{t.individual.icon}</div>
              <h3 className="text-2xl font-light mb-2">{t.individual.title}</h3>
              <p className="text-slate-400">{t.individual.desc}</p>
            </button>

            <button
              onClick={() => setAccountType("organizational")}
              className="p-8 rounded-2xl border-2 border-white/10 hover:border-violet-500/50 bg-white/5 hover:bg-violet-500/10 transition-all text-center"
            >
              <div className="text-6xl mb-4">{t.organization.icon}</div>
              <h3 className="text-2xl font-light mb-2">{t.organization.title}</h3>
              <p className="text-slate-400">{t.organization.desc}</p>
            </button>
          </div>

          <div className="mt-8 text-center space-y-2">
            <div className="text-sm text-slate-400">
              {t.hasAccount}{" "}
              <Link href="/anmelden" className="text-cyan-400 hover:text-cyan-300">
                {t.signIn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Registration form
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">{t.email}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t.password}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {accountType === "individual" ? (
            <div>
              <label className="block text-sm font-medium mb-2">{t.name}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium mb-2">{t.orgName}</label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors"
          >
            {t.submit}
          </button>

          <button
            type="button"
            onClick={() => setAccountType(null)}
            className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {t.back}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          {t.hasAccount}{" "}
          <Link href="/anmelden" className="text-cyan-400 hover:text-cyan-300">
            {t.signIn}
          </Link>
        </div>
      </div>
    </div>
  );
}
