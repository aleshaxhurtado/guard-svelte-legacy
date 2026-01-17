import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  resolve: {
    alias: {
      '@atoms': path.resolve(__dirname, './src/ui/atoms'),
      '@molecules': path.resolve(__dirname, './src/ui/molecules'),
      '@organisms': path.resolve(__dirname, './src/ui/organisms'),
      '@templates': path.resolve(__dirname, './src/ui/templates'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@ui': path.resolve(__dirname, './src/ui'),
      '@layouts': path.resolve(__dirname, './src/lib/layout'),
      '@lib': path.resolve(__dirname, './src/lib'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@transitions': path.resolve(__dirname, './src/lib/transitions/index.js'),
      '@services': path.resolve(__dirname, './src/lib/services'),
      '@features': path.resolve(__dirname, './src/features'),
    },
  },
  // Configuración para Capacitor
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  // Base path para que funcione tanto en web como en móvil
  base: './',
})
