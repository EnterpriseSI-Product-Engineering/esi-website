import { SITE_NAME, THEME_COLOR } from "@/lib/site";

// Web app manifest, auto-linked by Next as /manifest.webmanifest.
export default function manifest() {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description:
      "Enterprise AI training, agentic AI platforms and AI-native workforce programs.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "en",
    theme_color: THEME_COLOR,
    background_color: THEME_COLOR,
    categories: ["education", "business"],
    icons: [
      { src: "/logo/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
