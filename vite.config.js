import { copyFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vercel serves dist/404.html for any address without a page; it loads the app, which shows the 404 page.
const notFoundPage = {
  name: 'not-found-page',
  apply: 'build',
  closeBundle() { copyFileSync('dist/index.html', 'dist/404.html') },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage],
  // The Three.js scene for the Starbucks cup is one ~550 KB chunk, loaded only on that page.
  build: { chunkSizeWarningLimit: 600 },
})
