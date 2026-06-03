import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 綁定 0.0.0.0，讓容器外可連線
    port: 5173,
    strictPort: true,
    allowedHosts: true, // 允許任意 host header（經由埠轉發 / 反向代理 / 自訂網域存取）
    cors: true,
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
    allowedHosts: true,
  },
})
