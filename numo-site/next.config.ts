import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack scoped to this app. Without an explicit root, Next.js can
  // select a parent directory when it finds another package manager lockfile.
  turbopack: {
    root: process.cwd(),
  },
  // The self-hosted body font (public/fonts). Its file names carry a version, so
  // a changed file gets a new name and these can be cached for good.
  async headers() {
    return [
      {
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
