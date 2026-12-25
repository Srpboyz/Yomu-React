import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API calls to a running Yomu-Server during development
    proxy: { '/api': process.env.YOMU_SERVER ?? 'http://localhost:6969' },
  },
})
