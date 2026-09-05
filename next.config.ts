import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",      // Emit static HTML/CSS/JS into /out
  reactStrictMode: true,
  images: {
    unoptimized: true,   // Required — Next.js image optimization needs a server
    remotePatterns: [],
  },
};

export default nextConfig;
