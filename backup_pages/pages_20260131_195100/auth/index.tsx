// src/pages/auth/index.tsx
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";
import { signIn } from "next-auth/react";

export default function AuthLanding() {
  const { t } = useTranslation(["auth", "common"]);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // 如果还未接真后端，可暂时保留 alert
    // 建议接 NextAuth Credentials 或自有 API
    // await signIn("credentials", { email: loginEmail, password: loginPassword, callbackUrl: "/" });
    alert(`Log in: ${loginEmail}`);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 调用你的注册接口，然后自动登录/跳转
    alert(`Sign up: ${signupEmail} / ${signupUsername}`);
  };

  return (
    <>
      <Head>
        <title>{t("auth:login_register", "Log in / Register")} • {t("common:site.title", "Gensiyo")}</title>
        <meta name="description" content={t("auth:signin_desc", "Sign in or create a new account")} />
      </Head>

      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur rounded-3xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm">
            {/* 左侧：宣传语 + CTA */}
            <div className="relative p-8 md:p-12 flex flex-col justify-between">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900 dark:text-white">
                  {t("auth:hero_title_line1", "In here,")}<br />
                  {t("auth:hero_title_line2", "minds collide,")}<br />
                  {t("auth:hero_title_line3", "create the future.")}
                </h1>
                <p className="mt-6 text-gray-600 dark:text-gray-300 text-base md:text-lg">
                  {t("auth:hero_subtitle", "Start by understanding yourself")}
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/mirror/alpha"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  {t("auth:cta_mirror", "Gen-cog Mirror™")}
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10 10.293 6.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h10a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                  </svg>
                </Link>
              </div>

              {/* 背景装饰 */}
              <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
                <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-100/60 dark:bg-blue-900/20 blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-100/60 dark:bg-indigo-900/20 blur-3xl" />
              </div>
            </div>

            {/* 右侧：登录 / 注册卡片 */}
            <div className="bg-white dark:bg-slate-900 p-8 md:p-10 border-l border-gray-200 dark:border-slate-700">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {t("auth:login_register", "Log in / Register")}
              </h2>

              {/* 登录区 */}
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("auth:email", "Email")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder={t("auth:email_placeholder", "you@example.com")}
                    className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("auth:password", "Password")}
                    </label>
                    <Link href="/auth/forgot" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                      {t("auth:forgot", "Forgot password?")}
                    </Link>
                  </div>
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 text-white text-sm font-medium px-4 py-2.5 hover:bg-blue-700 transition-colors"
                >
                  {t("auth:sign_in", "Log in")}
                </button>
              </form>

              {/* 分割线 */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
                <span className="text-xs text-gray-500 dark:text-gray-400">{t("auth:or", "or")}</span>
                <div className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
              </div>

              {/* 第三方 OAuth */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => signIn("google", { callbackUrl: "/" })}
                  className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span className="text-lg">🟢</span> Google
                </button>
                <button
                  type="button"
                  onClick={() => signIn("twitter", { callbackUrl: "/" })}
                  className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span className="text-lg">🐦</span> Twitter
                </button>
              </div>

              {/* 注册区 */}
              <form onSubmit={handleSignup} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="signup-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("auth:email", "Email")}
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder={t("auth:email_placeholder", "you@example.com")}
                    className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="signup-username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("auth:username", "Username")}
                  </label>
                  <input
                    id="signup-username"
                    type="text"
                    autoComplete="username"
                    required
                    value={signupUsername}
                    onChange={(e) => setSignupUsername(e.target.value)}
                    placeholder={t("auth:username_placeholder", "Your name")}
                    className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="signup-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("auth:password", "Password")}
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 text-white text-sm font-medium px-4 py-2.5 hover:bg-blue-700 transition-colors"
                >
                  {t("auth:sign_up", "Sign up")}
                </button>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {t("auth:agree", "By signing up, you agree to the")}{" "}
                  <Link href="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
                    {t("footer.terms", "terms of service")}
                  </Link>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["auth", "common"]);

