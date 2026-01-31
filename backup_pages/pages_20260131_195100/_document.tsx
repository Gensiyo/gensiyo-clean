// src/pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function MyDocument() {
  return (
    <Html lang="zh">
      <Head>
        {/* ❌ Do not put <title> here */}
        <meta name="theme-color" content="#0ea5e9" />
      </Head>
      <body className="bg-white dark:bg-gray-900">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

