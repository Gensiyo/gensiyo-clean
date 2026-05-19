/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // 构建时忽略 ESLint 错误
    ignoreDuringBuilds: true,
  },
  typescript: {
    // 构建时忽略 TypeScript 错误（谨慎使用）
    ignoreBuildErrors: false,
  },
};

export default nextConfig;

