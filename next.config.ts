import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.rabta-eg.app",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
