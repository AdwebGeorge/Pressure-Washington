import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Kept out of search results at every address until the real phone number is in and the forms deliver.
  // At launch, add this line to the rule so that only the temporary address stays hidden:
  //   has: [{ type: "host", value: "pressure-washington.vercel.app" }],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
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
