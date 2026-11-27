import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Raíz & Renacer",
    short_name: "Raíz & Renacer",
    description: "Alquimia de los sentidos · Mistik Society",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#100B09",
    theme_color: "#100B09",
    lang: "es-MX",
    icons: [
      { src: "/raiz-renacer-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/raiz-renacer-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/raiz-renacer-icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}
