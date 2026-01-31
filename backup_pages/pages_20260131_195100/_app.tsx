// src/pages/_app.tsx
import type { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react";
import { I18nextProvider } from "react-i18next";
import { ThemeProvider } from "next-themes";
import { getI18n } from "@/lib/i18n";
import LanguageRouter from "@/components/LanguageRouter";
import Layout from "@/components/Layout";
import "@/styles/globals.css";

const i18n = getI18n();

export default function App({ Component, pageProps }: AppProps) {
  // next-auth 会把 session 注入到 pageProps.session（可为空）
  return (
    <SessionProvider session={(pageProps as any)?.session}>
      <I18nextProvider i18n={i18n}>
        <LanguageRouter>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </ThemeProvider>
        </LanguageRouter>
      </I18nextProvider>
    </SessionProvider>
  );
}

