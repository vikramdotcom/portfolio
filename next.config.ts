import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All images are served from /public. Add specific hosts here if remote images are needed.
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
