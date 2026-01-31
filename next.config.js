const { i18n } = require('./next-i18next.config');

const nextConfig = {
  reactStrictMode: true,
  i18n,
  experimental: {
    optimizePackageImports: ['lucide-react']
  }
};

module.exports = nextConfig;
module.exports = { reactStrictMode: true, i18n };
