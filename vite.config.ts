import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import { routines } from "./src/data/exercises.ts";

const base = "/zada/";

// GitHub Pages has no SPA rewrite: a real file per route makes deep links answer 200.
const staticRoutes = (): Plugin => {
  let outDir = "";
  return {
    name: "static-routes",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = resolve(outDir, "index.html");
      copyFileSync(index, resolve(outDir, "404.html"));
      for (const { slug } of routines) {
        const dir = resolve(outDir, "sestava", slug);
        mkdirSync(dir, { recursive: true });
        copyFileSync(index, resolve(dir, "index.html"));
      }
    },
  };
};

export default defineConfig({
  base,
  plugins: [react(), staticRoutes()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    globals: true,
    env: { BASE_URL: base },
    setupFiles: ["./src/test/setup.ts"],
  },
});
