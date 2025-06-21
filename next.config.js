/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    domains: [],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },

  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  poweredByHeader: false,

  /**
   * Hybrid‑site plumbing  👇👇
   * 1. (optional) Map friendly `/join` paths ➜ existing page files (STRATEGY B).
   * 2. Serve every other request from the WordPress export that
   *    lives in /public  (pretty URLs without “.html”).
   */
  async rewrites() {
    return [
      // --- Only keep the next two rules if you chose Strategy B ---
      // { source: '/join',               destination: '/join-club' },
      // { source: '/join/checkout',      destination: '/join-club-checkout' },

      // --- Static WP fallback rules (keep in ALL cases) ------------
      { source: '/:path*/', destination: '/:path*/index.html' },
      { source: '/',        destination: '/index.html' },
    ];
  },

  // Prevent duplicate “/page/” ↔ “/page” variants
  trailingSlash: false,
};

module.exports = nextConfig;
