import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Orbita — Architectural Lighting",
    short_name: "Orbita",
    description:
      "Sculpted to shape the atmosphere of your space. Orbita unites minimal form, adaptive lighting, and precision craftsmanship.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f1e8",
    theme_color: "#080809",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
