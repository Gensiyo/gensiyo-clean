import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next",
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  serverExternalPackages: ["gray-matter", "marked"],
};

export default nextConfig;
