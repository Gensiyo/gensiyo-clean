"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { logout } from "@/lib/user/userStorage";

const content = {
  zh: {
    title: "登出",
    loggingOut: "正在登出...",
    success: "已成功登出",
    message: "感谢使用 GENSIYO",
    submessage: "您的认知资本数据已安全保存。",
    backHome: "返回主页",
    signIn: "重新登录"
  },
  en: {
    title: "Sign Out",
    loggingOut: "Signing out...",
    success: "Successfully signed out",
    message: "Thank you for using GENSIYO",
    submessage: "Your cognitive capital data has been securely saved.",
    backHome: "Back to Home",
    signIn: "Sign In Again"
  },
  de: {
    title: "Abmelden",
    loggingOut: "Abmelden...",
    success: "Erfolgreich abgemeldet",
    message: "Vielen Dank für die Nutzung von GENSIYO",
    submessage: "Ihre kognitiven Kapitaldaten wurden sicher gespeichert.",
    backHome: "Zurück zur Startseite",
    signIn: "Erneut anmelden"
  }
};

export default function LogoutPage() {
  const router = useRouter();
  const { lang } = useLang();
  const t = content[lang];
  
  const [isLoggingOut, setIsLoggingOut] = useState(true);

  useEffect(() => {
    // Simulate logout process
    const timer = setTimeout(() => {
      logout();
      setIsLoggingOut(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoggingOut) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-6 animate-pulse">○</div>
          <h1 className="text-2xl font-light">{t.loggingOut}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500/50 mb-6">
            <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-light mb-4">{t.success}</h1>
          <p className="text-xl text-slate-400 mb-2">{t.message}</p>
          <p className="text-sm text-slate-500">{t.submessage}</p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="block w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium transition-all shadow-lg"
          >
            {t.backHome}
          </Link>
          
          <Link
            href="/anmelden"
            className="block w-full py-3 rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {t.signIn}
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <div className="flex gap-1">
              <span className="text-blue-400">○</span>
              <span className="text-purple-400">⟳</span>
              <span className="text-pink-400">●</span>
            </div>
            <span>GENSIYO</span>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            {lang === 'zh' ? '保护认知资本 · 塑造命运轨迹' : 
             lang === 'en' ? 'Protect Cognitive Capital · Shape Destiny' :
             'Kognitives Kapital schützen · Schicksal gestalten'}
          </p>
        </div>
      </div>
    </div>
  );
}

