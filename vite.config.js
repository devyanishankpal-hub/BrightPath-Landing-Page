import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    sourcemap: true,
    minify: "esbuild",
    rollupOptions: {
      input: "index-day3.html"
    }
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.js"]
  }
});
