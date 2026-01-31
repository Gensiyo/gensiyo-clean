import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useTranslation } from "react-i18next";
import type { GetStaticProps } from "next";
import { withI18nGSP } from "@/lib/withI18n";

export default function SignInPage() {
  const { t } = useTranslation(["auth", "common"]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn("credentials", { email, password, callbackUrl: "/" });
  };

  return (
    <>
      <Head>
        <title>{t("auth:sign_in", "Log in")} • {t("common:site.title", "Gensiyo")}</title>
      </Head>

      <div className="min-h-[calc(100vh-4rem-4rem)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t("auth:sign_in", "Log in")}
          </h1>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
                <span>{t("auth:email", "Email")}</span>
                <Link href="/auth/forgot" className="text-blue-600 dark:text-blue-400 hover:underline">
                  {t("auth:forgot", "Forgot password?")}
                </Link>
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
                {t("auth:password", "Password")}
              </label>
              <input
                type="password"
                autoComplete="current-password"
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
              {t("auth:sign_in", "Log in")}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
            <span className="text-xs text-gray-500 dark:text-gray-400">{t("auth:or", "or")}</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
          </div>

          <div className="grid grid-cols-1 gap-3">
            <button
              type="button"
              onClick={() => signIn("apple", { callbackUrl: "/" })}
              className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors inline-flex items-center justify-center gap-2"
            >
              🍎 {t("auth:sign_in_apple", "Sign in with Apple")}
            </button>
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/" })}
              className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors inline-flex items-center justify-center gap-2"
            >
              🌐 {t("auth:sign_in_google", "Sign in with Google")}
            </button>
            <button
              type="button"
              onClick={() => signIn("twitter", { callbackUrl: "/" })}
              className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors inline-flex items-center justify-center gap-2"
            >
              🐦 {t("auth:sign_in_twitter", "Sign in with Twitter")}
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            {t("auth:no_account", "Don't have an account?")}{" "}
            <Link href="/auth/signup" className="text-blue-600 dark:text-blue-400 hover:underline">
              {t("auth:sign_up", "Sign up")}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["auth", "common"]);

