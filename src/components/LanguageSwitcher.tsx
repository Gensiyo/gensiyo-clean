'use client';                     // 必须在客户端组件中使用 hooks

import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { locale, pathname, query, asPath } = router;

  // 根据当前 locale 决定切换目标
  const otherLocale = locale === 'zh-CN' ? 'en-US' : 'zh-CN';

  const switchLanguage = () => {
    // 使用 router.push() 并传入 locale 参数切换语言 [oai_citation:0‡nextjs.org](https://nextjs.org/docs/pages/guides/internationalization#:~:text=You%20can%20use%20,to%20transition%20between%20locales)
    // pathname、query 用于保持当前路由和查询参数不变
    router.push({ pathname, query }, asPath, { locale: otherLocale });
  };

  return (
    <button onClick={switchLanguage}>
      {otherLocale === 'zh-CN' ? '切换到中文' : 'Switch to English'}
    </button>
  );
}

