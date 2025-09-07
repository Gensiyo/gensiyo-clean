// next.config.js
const { i18n } = require('./next-i18next.config');

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // 覆盖 i18n，确保 localeDetection 为 false
  i18n: { ...i18n, localeDetection: false },

  async redirects() {
    return [
      { source: '/mirror', destination: '/products/mirror/alpha', permanent: false },
      { source: '/mirror/assessment', destination: '/products/mirror/alpha', permanent: false },
    ];
  },
};

