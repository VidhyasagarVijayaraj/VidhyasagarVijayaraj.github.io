import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  assetsInclude: ['**/*.pdf', '**/*.xlsx', '**/*.mp4'],
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
})
