import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "بالم هيلز للتعمير | مجتمعات متكاملة",
    short_name: "بالم هيلز",
    description:
      "بالم هيلز للتعمير هي شركة رائدة في مجال التطوير العقاري في مصر، متخصصة في بناء مجتمعات سكنية وتجارية وسياحية متكاملة منذ عام 1997.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#91724a",
    icons: [
      {
        src: "/favicon.png",
        sizes: "any",
        type: "image/png",
      },
      {
        src: "/assets/images/logos/main-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
