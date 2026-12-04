import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/contact", destination: "/book", permanent: true },
    ];
  },
};

export default nextConfig;
