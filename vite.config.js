import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' keeps every path relative, so the site works on GitHub Pages
// and in any preview without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
})
