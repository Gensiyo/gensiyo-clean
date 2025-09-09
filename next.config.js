// next.config.js
const { i18n } = require('./next-i18next.config');

module.exports = {
  reactStrictMode: true,
  i18n,
  async redirects() {
    return [
      { source: '/mirror', destination: '/products/mirror/alpha', permanent: false },
      { source: '/mirror/assessment', destination: '/products/mirror/alpha', permanent: false }
    ];
  }
};

