import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  plugins: [react()],
  base: '/thecore-100-days-web/phase-3-complete-websites/site/day-098-fuzz/',
  build: { outDir: '../dist', emptyOutDir: true, assetsDir: 'build' },
})
