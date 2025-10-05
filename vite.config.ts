import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pluginChecker from 'vite-plugin-checker';
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr(),
    pluginChecker({ typescript: true })
  ],
    server: {
      allowedHosts: ['run.mynr.io'],
      host: true,         // <-- this exposes it to the host machine
      port: 5173,
      strictPort: true,
    watch: {
      usePolling: true  // <-- for Docker volume change detection
    }
  }
})

