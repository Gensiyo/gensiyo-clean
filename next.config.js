// next.config.js
/** @type {import('next').NextConfig} */
const { i18n: i18nextI18n } = require('./next-i18next.config');

const nextConfig = {
  // 只放 Next 官方支持的 i18n 字段
  i18n: {
    ...i18nextI18n,      // { locales, defaultLocale }
    localeDetection: false, // 必须是布尔 false，不能是字符串
  },

  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  reactStrictMode: true,
  swcMinify: true,
};

module.exports = nextConfig;

