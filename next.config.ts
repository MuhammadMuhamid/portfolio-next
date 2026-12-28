import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to ./out that any host can serve
// (Vercel, Netlify, GitHub Pages, Hostinger). Cache Components and Partial Prefetching
// are not supported with static exports, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
