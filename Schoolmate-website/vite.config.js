import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages serves this app from a /ARA-Schoolmate-Latest/ subpath, so only
  // that build (npm run build:ghpages) needs the base set. Every other build —
  // including plain `npm run build`, used for Hostinger's domain root — stays at "/".
  base: mode === 'ghpages' ? '/ARA-Schoolmate-Latest/' : '/',
}))
