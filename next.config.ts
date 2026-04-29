import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        port: "",
        pathname: "/t/**",
        search: "",
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
