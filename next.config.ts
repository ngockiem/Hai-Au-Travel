import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.ts",
      }
    : {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 31536000,
        deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75, 80, 82, 85, 90],
      },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion", "motion/react"],
  },
  ...(!isGithubPages
    ? {
        async headers() {
          return [
            {
              source: "/images/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
            {
              source:
                "/:asset(favicon\\.ico|icon\\.png|apple-touch-icon\\.png)",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
