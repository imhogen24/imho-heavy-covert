import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },

  // The Academy pitch page moved from /imho-academy to /academy.
  // The Tier 1 and Tier 3 intakes were merged into the unified project
  // intake; old links land on it with the matching services ticked.
  async redirects() {
    return [
      {
        source: "/services/custom-engineering",
        destination: "/start-project?service=S02,S03",
        permanent: true,
      },
      {
        source: "/services/drafting-digitization",
        destination: "/start-project?service=S07",
        permanent: true,
      },
      {
        source: "/imho-academy",
        destination: "/academy",
        permanent: true,
      },
    ];
  },

  images: {
    loaderFile: "./src/lib/cloudinary-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "www.notion.so",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "drive.google.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "utfs.io",
        pathname: "**",
      },
    ],
  },
};

export default nextConfig;
