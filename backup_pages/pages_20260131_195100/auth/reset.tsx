import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ResetPasswordPage() {
  const { t } = useTranslation("auth");
  const router = useRouter();
  const token = (router.query.token as string) || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      alert(t("password_mismatch", "Passwords do not match"));
      return;
    }
    // TODO: 调用你的重置密码 API: POST /api/auth/reset { token, password }
    setDone(true);
  };

  return (
    <>
      <Head>
        <title>{t("reset_title", "Reset password")}</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 px-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-md p-8">
          {!done ? (
            <>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t("reset_title", "Reset password")}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                {t("reset_subtitle", "Set a new password for your account.")}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!token && (
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    {t("missing_token", "Missing reset token. Use the link from your email.")}
                  </p>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("new_password", "New password")}
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("confirm_password", "Confirm password")}
                  </label>
                  <input
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 px-4 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
                >
                  {t("reset_submit", "Update password")}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center space-y-4">
              <p className="text-green-600 dark:text-green-400 font-medium">
                {t("reset_success", "Your password has been updated.")}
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

