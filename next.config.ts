import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static copy of the site for GitHub Pages (see .github/workflows).
// GitHub Pages only serves files, so that build turns off the features that need a server.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  cacheComponents: !pages,
  partialPrefetching: !pages,
  // Hide the Next.js "N" development badge in the corner (Daniel asked)
  devIndicators: false,
  ...(pages && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
