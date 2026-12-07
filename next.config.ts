import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the site is exported as plain files (./out)
  // and can be served by any static host.
  output: "export",
  // Write /scales as scales/index.html, which every static host serves.
  trailingSlash: true,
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
