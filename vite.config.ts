import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    proxy: {
      "/oura-api": {
        target: "https://api.ouraring.com/v2/usercollection",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/oura-api/, ""),
      },
    },
  },
})
