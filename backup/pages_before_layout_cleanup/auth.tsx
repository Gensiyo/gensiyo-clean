import Head from 'next/head';
import type { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation, Trans } from 'next-i18next';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AuthPage() {
  const { t } = useTranslation(['common', 'auth']);
  const router = useRouter();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!loginEmail || !loginPassword) {
      setError(t('auth:errors.missingLogin'));
      return;
    }
    // TODO: 替换为真实登录逻辑
    router.push('/community');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!regEmail || !regUsername || !regPassword) {
      setError(t('auth:errors.missingRegister'));
      return;
    }
    // TODO: 替换为真实注册逻辑
    router.push('/login');
  };

  return (
    <>
      <Head><title>{t('auth:title')}</title></Head>
      <Header />

      <main className="min-h-[calc(100vh-8rem)] bg-gradient-to-br from-sky-100 to-slate-100">
        <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* 左：宣传 */}
          <div className="flex flex-col justify-center text-slate-900 space-y-4">
            <h1 className="text-4xl font-bold leading-tight">
              <Trans i18nKey="auth:hero.title" />
            </h1>
            <p className="text-lg text-slate-700">{t('auth:hero.subtitle')}</p>
            <button
              type="button"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-blue-500 text-white"
              onClick={() => router.push('/mirror')}
            >
              Gen-Cog Mirror<span className="align-super text-xs ml-0.5">TM</span>
            </button>
          </div>

          {/* 右：表单 */}
          <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
            <h2 className="text-2xl font-semibold">{t('auth:heading')}</h2>

            {error && (
              <div className="rounded-md border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
                {error}
              </div>
            )}

            {/* 登录 */}
            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <label htmlFor="loginEmail" className="block text-sm text-slate-600 mb-1">
                  {t('auth:login.email')}
                </label>
                <input
                  id="loginEmail"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2"
                  required
                />
              </div>

              <div>
                <label htmlFor="loginPassword" className="block text-sm text-slate-600 mb-1">
                  {t('auth:login.password')}
                </label>
                <div className="relative">
                  <input
                    id="loginPassword"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                    onClick={() => router.push('/reset-password')}
                  >
                    {t('auth:login.forgot')}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-blue-500 text-white px-3 py-2"
              >
                {t('auth:login.cta')}
              </button>
            </form>

            <div className="text-center text-slate-500">— {t('auth:or')} —</div>

            {/* 第三方登录示意 */}
            <div className="grid grid-cols-2 gap-2">
              <button className="rounded-md border px-3 py-2 flex items-center justify-center gap-2">
                <span className="text-red-500 font-semibold">G</span> Google
              </button>
              <button className="rounded-md border px-3 py-2 flex items-center justify-center gap-2">
                <span className="text-sky-400 font-semibold">T</span> Twitter
              </button>
            </div>

            {/* 注册 */}
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label htmlFor="regEmail" className="block text-sm text-slate-600 mb-1">
                  {t('auth:register.email')}
                </label>
                <input
                  id="regEmail"
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2"
                  required
                />
              </div>

              <div>
                <label htmlFor="regUsername" className="block text-sm text-slate-600 mb-1">
                  {t('auth:register.username')}
                </label>
                <input
                  id="regUsername"
                  value={regUsername}
                  onChange={(e) => setRegUsername(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2"
                  required
                />
              </div>

              <div>
                <label htmlFor="regPassword" className="block text-sm text-slate-600 mb-1">
                  {t('auth:register.password')}
                </label>
                <input
                  id="regPassword"
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md border px-3 py-2"
              >
                {t('auth:register.cta')}
              </button>
            </form>

            <p className="text-xs text-slate-500">
              <Trans i18nKey="auth:tos" components={{ a: <a className="text-blue-600" href="/terms" /> }} />
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['common', 'auth', 'footer' ])),
  },
});


