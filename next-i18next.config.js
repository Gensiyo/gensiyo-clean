// next-i18next.config.js
/** @type {import('next-i18next').UserConfig} */
module.exports = {
  i18n: {
    locales: ['zh', 'en', 'de'],
    defaultLocale: 'zh',
    // 关闭浏览器自动语言检测，避免因 UA/首选语言导致页面“自动跳”
    localeDetection: false,
  },
  defaultNS: 'common',
  ns: [
    'common',
    'footer',
    'home',
    'about',
    'products',
    'pricing',
    'community',
    'auth',
    'mirrorAlpha',
  ],
  // 开发时热更新更稳定（可选）
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};

