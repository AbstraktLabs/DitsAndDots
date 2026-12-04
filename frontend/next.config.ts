import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/home-v2", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
