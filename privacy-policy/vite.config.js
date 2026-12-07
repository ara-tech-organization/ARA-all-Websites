import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/Humansync-Privacy-Policy/',
  plugins: [react()],
  server: {
    port: 5175,
  },
  preview: {
    port: 5175,
  },
}))
