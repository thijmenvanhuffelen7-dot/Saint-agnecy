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
      // Oude Engelse adressen met Nederlandse slug
      { source: "/en/services/ai-automatisering", destination: "/en/services/ai-automation", permanent: true },
      { source: "/en/services/cro-optimalisatie", destination: "/en/services/conversion-optimization", permanent: true },
      { source: "/en/services/webshop-bouwen", destination: "/en/services/store-development", permanent: true },
      { source: "/en/services/social-media-beheer", destination: "/en/services/social-media-management", permanent: true },
      { source: "/en/diensten/:path*", destination: "/en/services/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
