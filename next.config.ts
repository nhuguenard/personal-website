import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Let .mdx files be imported (blog posts live in content/blog).
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return [
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/contact", destination: "/book", permanent: true },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
