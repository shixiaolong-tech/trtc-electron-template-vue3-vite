import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import vitePluginTRTCElectron from './vite-plugin-trtc-electron'
import vitePluginElectronRenderer from './vite-plugin-electron-renderer'

// https://vite.dev/config/
export default defineConfig({
  mode: process.env.NODE_ENV,
  base: './',
  plugins: [
    vue(),
    vueDevTools(),
    vitePluginTRTCElectron(),
    vitePluginElectronRenderer(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    port: 8080,
  },
  build: {
    outDir: 'dist/renderer',
    sourcemap: true,
    emptyOutDir: true,
  },
  optimizeDeps: {
    exclude: ['trtc-electron-sdk', 'electron'],
  },
});
