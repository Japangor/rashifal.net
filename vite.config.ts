import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? { outDir: "dist-ssr", sourcemap: false, copyPublicDir: false }
    : { outDir: "dist", sourcemap: false },
  // Server render bundle (src/entry-server.tsx): react-helmet-async is CommonJS, bundle it.
  ssr: { noExternal: ["react-helmet-async"] },
  server: {
    proxy: { "/api": { target: "http://127.0.0.1:8098", changeOrigin: true } },
  },
}));
