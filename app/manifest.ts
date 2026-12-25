import type { MetadataRoute } from "next";
import { brand } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.fullName,
    short_name: brand.name,
    description: brand.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F8F6",
    theme_color: "#0A3B3A",
    lang: "fa",
    dir: "rtl",
    icons: [
      {
        src: "/images/logo-mark.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
