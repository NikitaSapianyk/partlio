import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" — чтобы сборка работала и на GitHub Pages (в подпапке), и в корне домена
export default defineConfig({
  base: "./",
  plugins: [react()],
  base: '/portfolio/',
});
