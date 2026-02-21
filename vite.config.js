import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base:"/instagram-clone/",
  server: {
    port: 5173,
    host: '0.0.0.0', // Allow access from other devices on the network
    strictPort: false,
  }
})

