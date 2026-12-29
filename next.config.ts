import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // The editor adds ?v=… to a replaced thumbnail so browsers fetch the new file.
    localPatterns: [{ pathname: "/works/**" }, { pathname: "/portraits/**" }, { pathname: "/journey/**" }, { pathname: "/portrait.jpg" }],
  },
};

export default nextConfig;
