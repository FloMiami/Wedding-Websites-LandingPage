import { defineConfig } from "@playwright/test";
export default defineConfig({
  webServer: {
    command: "vite preview --port 4180 --strictPort",
    url: "http://localhost:4180",
  },
  use: {
    baseURL: "http://localhost:4180",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
