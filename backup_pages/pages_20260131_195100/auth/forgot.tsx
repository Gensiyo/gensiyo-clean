import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ForgotPasswordPage() {
  const { t } = useTranslation("auth");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 接入你的邮件发送 API
    setSent(true);
  };

  return (
    <>
      <Head>
        <title>{t("forgot", "Forgot password?")}</title>
      </Head>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 px-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-md p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {t("forgot", "Forgot password?")}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            {t("reset_desc", "Enter your email and we’ll send you a reset link.")}
          </p>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("email", "Email")}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("email_placeholder", "you@example.com")}
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 px-4 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
              >
                {t("send_reset", "Send reset link")}
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <p className="text-green-600 dark:text-green-400 font-medium">
                {t("reset_sent", "If this email exists, a reset link has been sent.")}
              </p>
              <Link href="/auth/signin" className="text-blue-600 dark:text-blue-400 text-sm hover:underline">
                {t("back_to_login", "Back to login")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

