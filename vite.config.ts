import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  // Vercel serves the custom domain from /, while GitHub Pages serves the
  // repository deployment from /algoxai/. The Pages workflow opts into the
  // project path explicitly; all other production hosts use the root path.
  base: process.env.VITE_DEPLOY_TARGET === "github-pages" ? "/algoxai/" : "/",
  server: {
    host: "::",
    port: 8080,
  },
  // DOM inspection attributes are incompatible with Three.js scene objects.
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
