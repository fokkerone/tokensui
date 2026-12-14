import { withContentlayer } from "next-contentlayer2";

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,

  turbopack: {
    rules: {
      "*.mdx": ["contentlayer/process-mdx"],
    },
  },
  // Server configuration
  serverExternalPackages: ["@prisma/client"],
  reactStrictMode: true,

  // Enable experimental static optimization
  experimental: {
    optimizePackageImports: ["lucide-react", "@radix-ui/react-icons"],
  },

  // Enable image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  webpack: (config) => {
    config.cache = {
      type: "filesystem",
      compression: "brotli",
      // Increase cache size
      maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
    };
    return config;
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
    reactRemoveProperties: true,
  },
  output: "standalone",
  // the MCP route reads its data at runtime (lib/mcp/data.ts)
  outputFileTracingIncludes: {
    "/api/mcp": ["./lib/mcp/index.generated.json"],
  },
  poweredByHeader: false,

  // Generate static sitemap and robots.txt
  generateBuildId: async () => {
    return `build-${Date.now()}`;
  },
};

//const withContentlayer = createContentlayerPlugin({});

export default withContentlayer(nextConfig);
