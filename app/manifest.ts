import type { MetadataRoute } from "next";

import { asset, basePath, siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#ffffff",
    description: siteConfig.description,
    display: "standalone",
    icons: [
      {
        purpose: "maskable",
        sizes: "192x192",
        src: asset("/web-app-manifest-192x192.png"),
        type: "image/png",
      },
      {
        purpose: "maskable",
        sizes: "512x512",
        src: asset("/web-app-manifest-512x512.png"),
        type: "image/png",
      },
    ],
    name: "Blode UI",
    short_name: "UI",
    start_url: basePath,
    theme_color: "#ffffff",
  };
}
