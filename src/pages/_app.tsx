// src/pages/_app.tsx
import type { AppProps } from "next/app";
import { appWithTranslation } from "next-i18next";
import Layout from "@/components/Layout";
import "@/styles/globals.css";

function MyApp({ Component, pageProps }: AppProps & { Component: any }) {
  // 允许某些页面自定义“不要全局框架”（例如登陆/打印页）
  const usePlain = Component?.layout === "plain";

  if (usePlain) {
    return <Component {...pageProps} />;
  }
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
export default appWithTranslation(MyApp);

