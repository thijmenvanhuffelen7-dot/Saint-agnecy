import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      { source: "/voor-creators", destination: "/", permanent: true },
      { source: "/diensten", destination: "/#wat-we-doen", permanent: true },
      { source: "/contact", destination: "/#start", permanent: true },
    ];
  },
};

export default nextConfig;
