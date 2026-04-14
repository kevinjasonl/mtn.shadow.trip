import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/mtn.shadow.trip/',  // ← 添加这一行
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
