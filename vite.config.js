import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@mediapipe/pose': '@mediapipe/pose/pose.js'
    }
  },
  build: {
    rollupOptions: {
      external: ['@mediapipe/pose']
    }
  }
})
