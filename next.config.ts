import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Server-rendered with incremental revalidation: pages are cached at the edge and
  // refreshed in the background from the live APIs (see src/lib/football-data).
  reactStrictMode: true,
  trailingSlash: true,
};

export default nextConfig;
