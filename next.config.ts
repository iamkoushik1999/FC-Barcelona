import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export — deploys to Netlify (or any CDN) with zero server.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Shared by server and client so time-based UI renders identically before hydration.
  env: { NEXT_PUBLIC_BUILD_TIME: new Date().toISOString() },
};

export default nextConfig;
