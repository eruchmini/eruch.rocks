import { defineConfig } from "vite";

export default defineConfig({
  base: "/rock-paper-scissors/",
  build: {
    outDir: "../../dist/rock-paper-scissors",
    emptyOutDir: true,
  },
});
