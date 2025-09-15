// src/pages/_app.tsx
import type { AppProps } from 'next/app';
import { appWithTranslation } from 'next-i18next';
import nextI18NextConfig from '../../next-i18next.config';
import Layout from '@/components/common/Layout'; // 你的 Layout
import '@/styles/globals.css';

function MyApp({ Component, pageProps }: AppProps & { Component: any }) {
  // 支持 noLayout 页面（登录页等）
  if (Component?.noLayout) {
    return <Component {...pageProps} />;
  }
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}

// 一定要传 config（否则会出现你看到的 initReactI18next 提示）
export default appWithTranslation(MyApp, nextI18NextConfig);

