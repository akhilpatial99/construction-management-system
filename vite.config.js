import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    port: 5174,  // Tumhara port
    proxy: {
      // API proxy setup
      '/customers': {
        target: 'http://localhost:5000',  // Backend server
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/customers/, '/customers')
      }
    }
  }
})