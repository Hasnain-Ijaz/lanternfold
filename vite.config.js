import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths work in any GitHub Pages project folder.
  base: './',
  plugins: [react(), tailwindcss()],
})
