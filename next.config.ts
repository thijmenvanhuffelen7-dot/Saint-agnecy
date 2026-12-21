import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  // Eén 404 voor alles buiten de NL- en EN-site (er zijn twee root-layouts)
  experimental: { globalNotFound: true },
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      { source: "/voor-creators", destination: "/", permanent: true },
      { source: "/contact", destination: "/#start", permanent: true },
      { source: "/en/contact", destination: "/en#start", permanent: true },
      { source: "/en/diensten/:path*", destination: "/en/services/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
