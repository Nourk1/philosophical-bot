import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/philosophical-bot/',
  server: {
    hmr: {
      overlay: false, // hides the big red error popup in the browser
    },
  },
})