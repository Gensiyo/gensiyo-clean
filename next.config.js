// next.config.js
/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config');

const nextConfig = {
  reactStrictMode: true,
  i18n, // ← 只从 next-i18next.config.js 引入

  async redirects() {
    return [
      {
        source: '/mirror',
        destination: '/products/mirror/alpha',
        permanent: false,
      },
      {
        source: '/mirror/assessment',
        destination: '/products/mirror/alpha',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;

