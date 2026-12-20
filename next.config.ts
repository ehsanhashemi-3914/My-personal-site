import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // The editor adds ?v=… to a replaced thumbnail so browsers fetch the new file.
    localPatterns: [{ pathname: "/works/**" }, { pathname: "/portrait.jpg" }],
  },
};

export default nextConfig;
