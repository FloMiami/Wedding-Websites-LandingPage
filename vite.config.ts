import { defineConfig } from "vite";
import { brand } from "./catalog.ts";
export default defineConfig({
  plugins: [
    {
      name: "brand",
      transformIndexHtml: (html) =>
        html
          .replaceAll("%BRAND%", brand)
          .replace(
            "/share.jpg",
            (process.env.VITE_SITE_URL ?? "").replace(/\/$/, "") + "/share.jpg",
          ),
    },
  ],
  build: {
    rolldownOptions: { input: ["index.html", "demo.html", "welcome.html"] },
  },
});
