import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow larger request bodies for video uploads (up to 100 MB)
  // Note: Vercel serverless functions have a 4.5 MB body limit by default.
  // For video files > 4.5 MB, use Vercel Blob or a presigned URL upload strategy.
  experimental: {
    serverActions: {
      bodySizeLimit: "105mb",
    },
  },
  // Disable image optimisation for the preview (we use <img> tags directly)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
