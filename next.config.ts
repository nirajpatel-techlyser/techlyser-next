import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://res.cloudinary.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
      "frame-src 'self' https://www.youtube.com https://player.vimeo.com https://www.instagram.com https://instagram.com",
      "media-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  // Keep Chromium tooling out of the Next server bundle (Vercel build).
  serverExternalPackages: ["puppeteer", "@puppeteer/browsers", "chromium-bidi"],
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "**.shopify.com",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/wp-content/uploads/:path*",
        destination: "/images/blog/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.techlyser.com" }],
        destination: "https://techlyser.com/:path*",
        permanent: true,
      },
      // Retired admin sections
      { source: "/admin/ai/:path*", destination: "/admin/blogs/generate", permanent: false },
      { source: "/admin/analytics", destination: "/admin", permanent: false },
      { source: "/admin/blogs/:id/analytics", destination: "/admin/blogs", permanent: false },
      { source: "/admin/business-opportunities/:path*", destination: "/admin", permanent: false },
      { source: "/admin/lead-generation/:path*", destination: "/admin", permanent: false },
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/shopify",
        destination: "/services/shopify",
        permanent: true,
      },
      {
        source: "/shopify-developers",
        destination: "/shopify-developers-india",
        permanent: true,
      },
      {
        source: "/free-resources",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/guides",
        destination: "/resources",
        permanent: true,
      },
      // Legacy WordPress / migration redirects
      {
        source: "/blogs",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/:path*/feed",
        destination: "/rss.xml",
        permanent: true,
      },
      {
        source: "/category/shopify-2",
        destination: "/category/shopify",
        permanent: true,
      },
      {
        source: "/category/social-media-marketing",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/category/ppc-pay-per-click",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/category/:slug/page/:page",
        destination: "/category/:slug",
        permanent: true,
      },
      {
        source: "/portfolio/:path+",
        destination: "/portfolio",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
