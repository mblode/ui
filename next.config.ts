import { withContentCollections } from "@content-collections/next";
import type { NextConfig } from "next";

import { basePath } from "./config/site";

const AGENT_DISCOVERY_LINKS = [
  `<${basePath}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
  `<${basePath}/.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"`,
  `<${basePath}/docs>; rel="service-doc"; type="text/html"`,
  `<${basePath}/r/index.json>; rel="service-desc"; type="application/json"`,
  `<${basePath}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
].join(", ");

// The PostHog ingestion host, set per Vercel project to our reverse proxy
// (https://r.blode.co). posthog-js lazy-loads chunks from it, so it belongs in
// script-src as well as connect-src.
const posthogOrigin = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "";

/*
 * Every relaxation below was measured against a production build in a real
 * browser, not reasoned about. Do not tighten one without reloading /ui/docs
 * and a component page and re-reading the console.
 *
 * - **`'unsafe-eval'` in production.** `components/mdx-components.tsx` renders
 *   docs through `useMDXComponent`, which compiles the MDX source into a
 *   component in the browser. That is a string eval, so every docs page throws
 *   and renders nothing without it. This is the one directive here that costs
 *   real protection; the way to drop it is to move MDX compilation to build
 *   time, not to delete the entry.
 * - `frame-src 'self'` and X-Frame-Options SAMEORIGIN rather than DENY: nothing
 *   frames the app today, and same-origin framing is no risk worth breaking a
 *   future demo over.
 * - fonts.googleapis.com in style-src and fonts.gstatic.com in font-src, because
 *   the theme visualiser injects a Google Fonts stylesheet at runtime for any
 *   preview font that is not Inter.
 * - `blob:` in img-src, for the object URLs registry/default/ui/file-thumbnail.tsx
 *   creates to preview a picked file.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' covers Next's bootstrap and the JSON-LD block. 'unsafe-eval'
  // is the runtime MDX compiler, so unlike the other zones it is not dev-only.
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${posthogOrigin}`,
  `connect-src 'self' ${posthogOrigin}`,
  "img-src 'self' data: blob: https://images.unsplash.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "frame-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  assetPrefix: basePath,
  basePath,
  cacheComponents: true,
  // Bust stale client chunks after a deploy; Vercel sets this at build time.
  deploymentId: process.env.VERCEL_DEPLOYMENT_ID,
  devIndicators: false,
  experimental: {
    // Lets a link carry `unstable_dynamicOnHover` to upgrade its prefetch from
    // the App Shell to the full payload on intent. Under `partialPrefetching` a
    // plain <Link> pulls only the shell, and the shell for `/docs/[[...slug]]`
    // is the two-column frame plus a body skeleton — a doc's body hangs off
    // `params`, which is the one thing a shell shared by 110 docs cannot carry,
    // so every doc-to-doc click flashed one. The upgrade resolves it, and since
    // `generateStaticParams` lists every doc the payload comes from the static
    // cache rather than waking a server.
    dynamicOnHover: true,
    // The `@next/playwright` instant() helper drives a testing API that
    // `next dev` exposes on its own. `npm run test:instant` runs against a
    // production build, so it sets this env var for that build and start only.
    // Never on in a deployed build.
    exposeTestingApiInProductionBuild: process.env.NEXT_EXPOSE_TESTING_API === "1",
    // Bailing out of a prerender throws, so anything logged after the abort is
    // noise from a render that was already discarded. Drop it.
    hideLogsAfterAbort: true,
    optimizeCss: true,
    // Hold a navigation or Server Action pending through a connectivity drop
    // and retry on reconnect, instead of throwing.
    useOffline: true,
  },
  async headers() {
    // Every matching rule applies in array order and a later value wins per
    // header key, so the catch-all comes first and per-route rules after it.
    //
    // `/:path*`, not `/(.*)`. Next prefixes basePath onto the source, and
    // `/ui/(.*)` needs the separator, so it misses the zone root: the one URL
    // blode.co actually links to. `/:path*` matches `/ui` as well.
    return [
      {
        headers: securityHeaders,
        source: "/:path*",
      },
      // Machine-readable surfaces: the registry the shadcn CLI installs from,
      // the agent discovery documents, and the share cards. All are read by
      // other origins, so they opt out of the same-origin CORP above.
      ...["/r/:path*", "/.well-known/:path*", "/opengraph-image", "/og"].map((source) => ({
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
        source,
      })),
      {
        headers: [
          { key: "Link", value: AGENT_DISCOVERY_LINKS },
          { key: "Vary", value: "Accept" },
        ],
        source: "/",
      },
      {
        headers: [
          { key: "Link", value: AGENT_DISCOVERY_LINKS },
          { key: "Vary", value: "Accept" },
        ],
        source: "/docs/:path*",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        hostname: "localhost",
        protocol: "http",
      },
      {
        hostname: "images.unsplash.com",
        protocol: "https",
      },
    ],
  },
  // No `output: "standalone"`. It is for self-hosting, and this only deploys to
  // Vercel, which builds its own output and needs the file traces that
  // standalone mode writes into `.next/standalone` instead. Under 16.3 that
  // stopped producing `.next/next-server.js.nft.json`, so every production
  // build compiled all 115 pages and then died in Vercel's onBuildComplete.
  partialPrefetching: true,
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        destination: "/api/well-known/api-catalog",
        source: "/.well-known/api-catalog",
      },
    ];
  },
  async redirects() {
    return [
      {
        basePath: false,
        destination: `https://blode.co${basePath}`,
        has: [{ type: "host" as const, value: "ui.blode.co" }],
        source: "/",
        statusCode: 301,
      },
      {
        basePath: false,
        destination: `https://blode.co${basePath}/:path*`,
        has: [{ type: "host" as const, value: "ui.blode.co" }],
        source: "/:path*",
        statusCode: 301,
      },
      // `/design` returned a 200 of the docs HTML catch-all, which reads as a
      // working page to a crawler and to anyone guessing the URL.
      {
        destination: "/design.md",
        permanent: true,
        source: "/design",
      },
      {
        destination: "/docs/components/typography",
        permanent: true,
        source: "/docs/typography",
      },
      // Pages folded into another. The framework guides became one command.
      {
        destination: "/docs/installation",
        permanent: true,
        source: "/docs/installation/:framework",
      },
      {
        destination: "/docs/theming#fonts",
        permanent: true,
        source: "/docs/font",
      },
      {
        destination: "/docs/theming",
        permanent: true,
        source: "/docs/tailwind-v4",
      },
      {
        destination: "/",
        permanent: true,
        source: "/home",
      },
      {
        destination: "/docs/components",
        permanent: true,
        source: "/components",
      },
      {
        destination: "/docs/components/:path*",
        permanent: true,
        source: "/components/:path*",
      },
      {
        destination: "/r/:path.json",
        permanent: true,
        source: "/r/:path([^.]*)",
      },
    ];
  },
};

export default withContentCollections(nextConfig);
