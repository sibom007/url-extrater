import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // allows ANY subdomain or domain name
        pathname: "**", // allows any path
      },
    ],
  },
};

export default nextConfig;
