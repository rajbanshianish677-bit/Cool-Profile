import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Inline the entry CSS into index.html: one less render-blocking round trip.
function inlineCss(): Plugin {
  return {
    name: "inline-css",
    apply: "build",
    closeBundle() {
      const outDir = path.resolve(import.meta.dirname, "dist");
      const htmlPath = path.join(outDir, "index.html");
      if (!existsSync(htmlPath)) return;
      const removed: string[] = [];
      const html = readFileSync(htmlPath, "utf8").replace(
        /<link\s+rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g,
        (tag, href: string) => {
          const cssPath = path.join(outDir, href);
          if (!existsSync(cssPath)) return tag;
          const css = readFileSync(cssPath, "utf8");
          removed.push(cssPath);
          return `<style>${css}</style>`;
        },
      );
      if (!removed.length) return;
      writeFileSync(htmlPath, html);
      for (const cssPath of removed) unlinkSync(cssPath);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), inlineCss()],
  server: {
    allowedHosts: ["copulatively-refractive-leticia.ngrok-free.dev"],
    port: 5173,
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
  preview: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
