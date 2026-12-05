import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this app from a sub-path (https://<user>.github.io/<repo>/),
// so it needs a matching `base`. Netlify (and most other hosts) serve from the
// domain root, so they need base: '/'. The GitHub Actions workflow sets
// DEPLOY_TARGET=gh-pages during its build step; every other build (local dev,
// Netlify) leaves it unset and gets the root-relative default.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
