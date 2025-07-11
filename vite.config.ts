import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import svgr from 'vite-plugin-svgr';
import pluginChecker from 'vite-plugin-checker';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // svgr(
    //   {
    //   svgrOptions: { exportType: 'default', typescript: true, ref: true, svgo: false, titleProp: true },
    //   include: '**/*.svg',
    //   }
    // ),
    pluginChecker({ typescript: true })
  ],
})
