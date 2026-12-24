import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  async headers() {
    // Defence in depth with app/robots.ts: preview deployments must never be indexed,
    // even if a CDN overrides robots.txt.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(.*\\.workers\\.dev|.*\\.vercel\\.app|.*\\.pages\\.dev|localhost|127\\.0\\.0\\.1)" }],
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    // Legacy CTA/alias paths -> canonical destinations (single-hop, no loops).
    return [
      { source: "/nav-cta-header-apply/", destination: "/join/admissions/", permanent: true },
      { source: "/nav-cta-header-careers/", destination: "/join/careers/", permanent: true },
      { source: "/mhis-portal/", destination: "/parentportal/", permanent: true },
      { source: "/login/", destination: "/parentportal/", permanent: true },
      { source: "/calendar/", destination: "/parentportal/", permanent: true },
      { source: "/privacy-policy/", destination: "/parentportal/", permanent: true },
      { source: "/accessibility-statement/", destination: "/parentportal/", permanent: true },
      { source: "/site-map/", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;
