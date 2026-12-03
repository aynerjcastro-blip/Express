import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Escuchar en todas las interfaces: necesario dentro de un contenedor
    host: true,
    port: 5173,
    strictPort: true,
    // En Docker Desktop (Windows/macOS) los eventos del sistema de archivos
    // pueden no llegar al contenedor; el sondeo lo resuelve.
    watch: { usePolling: process.env.VITE_USE_POLLING === "true" },
    // Redirige /api al backend: http://localhost:3000 fuera de Docker,
    // http://api:3000 dentro de la red de Docker Compose
    proxy: {
      "/api": process.env.VITE_API_PROXY ?? "http://localhost:3000",
    },
  },
});
