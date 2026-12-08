import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
    ],
  },
  turbopack: {
    resolveAlias: {
      canvas: "./lib/pdf/empty-canvas-stub.mjs",
    },
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "@base-ui/react", "sonner"],
  },
  async redirects() {
    return [
      { source: "/store", destination: "/solutions", permanent: true },
      {
        source: "/store/products",
        destination: "/solutions",
        permanent: true,
      },
      {
        source: "/store/products/:slug",
        destination: "/solutions/:slug",
        permanent: true,
      },
      {
        source: "/store/api/:path*",
        destination: "/solutions/api/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
