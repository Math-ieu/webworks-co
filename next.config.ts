import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/cdn-cgi/l/email-protection",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/cdn-cgi/:path*",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
