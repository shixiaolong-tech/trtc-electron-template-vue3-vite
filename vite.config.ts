import { fileURLToPath, URL } from 'node:url'
import path from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import vitePluginTRTCElectron from './vite-plugin-trtc-electron'
import vitePluginElectronRenderer from './vite-plugin-electron-renderer'

// https://vite.dev/config/
export default defineConfig({
  logLevel: 'info',
  mode: process.env.NODE_ENV,
  base: './',
  root: path.resolve(__dirname, 'src/renderer'),
  publicDir: path.resolve(__dirname, 'public'),
  plugins: [
    vue(),
    vueDevTools(),
    vitePluginTRTCElectron(),
    vitePluginElectronRenderer(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('src/renderer', import.meta.url))
    },
  },
  server: {
    port: 8080,
  },
  build: {
    outDir: path.resolve(__dirname, 'dist/renderer'),
    emptyOutDir: true,
    sourcemap: true,
  },
  optimizeDeps: {
    exclude: ['trtc-electron-sdk', 'electron'],
  },
});
