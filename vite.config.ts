import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://worldcup26.ir',
        changeOrigin: true,
        secure: false,
        timeout: 30_000,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/espn': {
        target: 'https://site.api.espn.com',
        changeOrigin: true,
        secure: false,
        timeout: 30_000,
        rewrite: (path) => path.replace(/^\/espn/, ''),
      },
    },
  },
})
