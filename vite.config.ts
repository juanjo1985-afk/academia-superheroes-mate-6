import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages sirve el proyecto bajo /academia-superheroes-mate-6/.
  // En local y en CI se mantiene la raíz para no romper preview/E2E.
  base: process.env.VITE_PAGES === '1' ? '/academia-superheroes-mate-6/' : '/',
  build: { sourcemap: false, target: 'es2022' },
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
});
