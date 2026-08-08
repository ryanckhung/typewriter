import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [".trycloudflare.com", "192.168.68.50", "localhost"],
  },
})
