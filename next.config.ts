import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.qoves.com",
        pathname: "/static/**",
      },
    ],
  },
};

export default nextConfig;
