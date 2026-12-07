import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// `npm run build` (default mode) targets GitHub Pages, which serves this repo
// as a project site at /ARA-Technologies-Latest/, not the domain root — so it
// keeps that subpath as before (this is what .github/workflows/deploy.yml
// already runs and has live). `npm run build:hostinger` sets mode=hostinger to
// opt into "/" instead, for any host that serves dist/ from its own domain
// root. Hardcoding the GH Pages subpath into a root-hosted build is exactly
// what causes a white screen (every asset requested from the wrong path).
export default defineConfig(({ command, mode }) => ({
  plugins: [react()],
  base: command === 'build' && mode !== 'hostinger' ? '/ARA-Technologies-Latest/' : '/',
}))
