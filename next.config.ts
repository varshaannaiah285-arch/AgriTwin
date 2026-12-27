import type { NextConfig } from "next"

const isStandalone = process.env.BUILD_STANDALONE === "true"

const nextConfig: NextConfig = {
  ...(isStandalone ? { output: "standalone" } : {}),
  images: {
    unoptimized: isStandalone,
  },
}

export default nextConfig
