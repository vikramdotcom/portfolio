import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // All images are served from /public. Add specific hosts here if remote images are needed.
    formats: ["image/avif", "image/webp"],
  },
  // Old standalone pages now live as sections on the home page.
  async redirects() {
    return ["about", "skills", "experience", "contactMe"].map((page) => ({
      source: `/${page}`,
      destination: `/#${page === "contactMe" ? "contact" : page}`,
      permanent: true,
    }))
  },
  compress: true,
  poweredByHeader: false,
}

export default nextConfig
