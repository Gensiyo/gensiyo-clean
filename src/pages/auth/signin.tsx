// src/pages/auth/signin.tsx
import { useTranslation } from "next-i18next";
import Head from "next/head";

const SignIn = () => {
  const { t } = useTranslation("auth");

  return (
    <>
      <Head>
        <title>{t("title")}</title>
      </Head>

      <div className="max-w-md mx-auto mt-20 p-6 bg-white dark:bg-neutral-900 rounded shadow">
        <h1 className="text-2xl font-bold mb-6">{t("heading")}</h1>

        {/* 登录表单 */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm">{t("login.email")}</label>
            <input type="email" className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">{t("login.password")}</label>
            <input type="password" className="w-full border px-3 py-2 rounded" />
          </div>
          <button className="w-full bg-blue-600 text-white py-2 rounded">
            {t("login.cta")}
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-600">{t("or")}</p>

        {/* 注册表单 */}
        <form className="space-y-4 mt-4">
          <div>
            <label className="block text-sm">{t("register.email")}</label>
            <input type="email" className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">{t("register.username")}</label>
            <input type="text" className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">{t("register.password")}</label>
            <input type="password" className="w-full border px-3 py-2 rounded" />
          </div>
          <button className="w-full bg-green-600 text-white py-2 rounded">
            {t("register.cta")}
          </button>
        </form>

        <p
          className="mt-4 text-xs text-gray-500 text-center"
          dangerouslySetInnerHTML={{ __html: t("tos") }}
        />
      </div>
    </>
  );
};

(SignIn as any).noLayout = true;
export default SignIn;

