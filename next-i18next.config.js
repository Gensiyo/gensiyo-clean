// next-i18next.config.js
module.exports = {
  i18n: {
    locales: ['zh', 'en', 'de'],
    defaultLocale: 'zh',
    localeDetection: true, // 或 false，二选一，必须是布尔值
  },
  defaultNS: 'common',
  ns: [
    'common', 'footer', 'home', 'about', 'products',
    'pricing', 'community', 'auth', 'mirrorAlpha'
  ],
};

