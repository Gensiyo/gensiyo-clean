// src/components/auth/AuthGate.tsx
import { ReactNode } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useTranslation } from "react-i18next";

type Props = {
  children: ReactNode;
  /** 开发/联调兜底；正式用不到 */
  isLoggedInOverride?: boolean;
  className?: string;
  /** 登录后回跳路径（默认当前页会由 next/link 处理） */
  callbackUrl?: string;
};

export default function AuthGate({
  children,
  isLoggedInOverride,
  className = "",
  callbackUrl = "/",
}: Props) {
  const { data: session, status } = useSession();
  const { t } = useTranslation(["auth", "common"]);
  const isLoading = status === "loading";
  const isLoggedIn = typeof isLoggedInOverride === "boolean" ? isLoggedInOverride : !!session?.user;

  const title = t("auth.members_only_title", "Members only");
  const desc = t("auth.members_only_desc", "Please sign in to access this feature.");
  const signIn = t("auth.sign_in", "Sign In");
  const signUp = t("auth.sign_up", "Sign Up");

  if (isLoading) {
    return (
      <section className={`max-w-4xl mx-auto px-4 py-16 text-center ${className}`}>
        <div className="text-gray-500">Loading…</div>
      </section>
    );
  }

  if (!isLoggedIn) {
    return (
      <section className={`max-w-3xl mx-auto px-4 py-16 text-center ${className}`}>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50">{title}</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">{desc}</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href={`/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            {signIn}
          </Link>
          <Link
            href="/auth/signup"
            className="px-5 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 transition"
          >
            {signUp}
          </Link>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          {t("auth.agreement_hint", "By continuing you agree to our Terms and Privacy Policy.")}
        </p>
      </section>
    );
  }

  return <>{children}</>;
}
