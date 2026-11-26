import type { MetadataRoute } from "next"
import { site } from "@/content/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} – ${site.role}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#18181b",
    theme_color: "#9333ea",
    icons: [
      {
        src: "/images/po.jpg",
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  }
}
