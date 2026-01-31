import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

export default function SignUpPage() {
  const { t } = useTranslation(["auth", "common"]);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 调用你的注册 API。这里做最小演示：注册后直接用 credentials 登录
    await signIn("credentials", { email, password, callbackUrl: "/" });
  };

  return (
    <>
      <Head>
        <title>{t("auth:sign_up", "Sign up")} • {t("common:site.title", "Gensiyo")}</title>
      </Head>

      <div className="min-h-[calc(100vh-4rem-4rem)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t("auth:sign_up", "Sign up")}
          </h1>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("auth:email", "Email")}
              </label>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("auth:email_placeholder", "you@example.com")}
                className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("auth:username", "Username")}
              </label>
              <input
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t("auth:username_placeholder", "Your name")}
                className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("auth:password", "Password")}
              </label>
              <input
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 text-white text-sm font-medium px-4 py-2.5 hover:bg-blue-700 transition-colors"
            >
              {t("auth:create_account_btn", "Create Account")}
            </button>
          </form>

          <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            {t("auth:already_account", "Already have an account?")}{" "}
            <Link href="/auth/signin" className="text-blue-600 dark:text-blue-400 hover:underline">
              {t("auth:sign_in", "Log in")}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["auth", "common"]);

