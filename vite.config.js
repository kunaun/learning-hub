import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves the site at https://kunaun.github.io/learning-hub/
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/learning-hub/" : "/",
  plugins: [react(), tailwindcss()],
}));
