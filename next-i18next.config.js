module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'de'],
    localeDetection: false,
  },
  fallbackLng: 'en',

  reloadOnPrerender: process.env.NODE_ENV === 'development',
  localePath: 'public/locales',
};


