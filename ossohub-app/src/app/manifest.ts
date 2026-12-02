import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OssoHub — Ortopedia e Traumatologia",
    short_name: "OssoHub",
    description:
      "Plataforma para ortopedistas com modo offline dedicado para Classificações e Algoritmos de conduta.",
    start_url: "/feed",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#050A14",
    theme_color: "#050A14",
    lang: "pt-BR",
    categories: ["medical", "education", "productivity"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Central Offline",
        short_name: "Offline",
        url: "/offline",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Classificações",
        short_name: "Classificações",
        url: "/tools/classificacoes",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Algoritmos",
        short_name: "Algoritmos",
        url: "/tools/algoritmos",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
