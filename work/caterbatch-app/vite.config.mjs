import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  build: {
    modulePreload: false,
    rollupOptions: {output: {format: "iife",inlineDynamicImports: true}},
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [
    react(),
    {
      name: "portable-static-entry",
      apply: "build",
      transformIndexHtml: {
        order: "post",
        handler: html => html.replace('<script type="module" crossorigin src="./assets/index-', '<script defer src="./assets/index-'),
      },
    },
  ],
});
