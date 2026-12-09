import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes asset paths relative, so the site works on
// https://<user>.github.io/<repo>/ without hardcoding the repo name.
export default defineConfig({
  plugins: [react()],
  base: './',
})
