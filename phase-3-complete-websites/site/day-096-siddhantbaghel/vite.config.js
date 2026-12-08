import {defineConfig} from 'vite';

export default defineConfig({
  root:'src',
  publicDir:'../assets',
  base:'/thecore-100-days-web/phase-3-complete-websites/site/day-096-siddhantbaghel/',
  build:{outDir:'../dist',emptyOutDir:true,assetsDir:'build'}
});
