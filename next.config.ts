import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/resell",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
