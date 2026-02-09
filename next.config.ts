import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ["assets-us-01.kc-usercontent.com"],
  },
};

export default nextConfig;
