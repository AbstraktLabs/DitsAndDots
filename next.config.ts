import type { NextConfig } from "next";
import { LEGACY_PAGE_REDIRECTS } from "./src/app/lib/legacyRedirects";

const nextConfig: NextConfig = {
  // Addresses from the previous website; see legacyRedirects.ts.
  async redirects() {
    return LEGACY_PAGE_REDIRECTS.map((rule) => ({ ...rule, permanent: true }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
