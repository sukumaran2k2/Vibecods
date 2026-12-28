import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["sukumaran.xyz"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
