import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // One canonical host: send the bare domain to www
        source: "/:path*",
        has: [{ type: "host", value: "plutocool.com" }],
        destination: "https://www.plutocool.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Point AI agents at the plain-text site summary
        source: "/:path*",
        headers: [{ key: "Link", value: '</llms.txt>; rel="alternate"; type="text/markdown"' }],
      },
    ];
  },
};

export default nextConfig;
