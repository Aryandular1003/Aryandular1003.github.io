import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Hash-based routing + relative base means the build works on any static host
// (GitHub Pages sub-paths, Vercel, Netlify) and survives a browser refresh.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 600,
  },
})
