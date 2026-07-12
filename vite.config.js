import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Change base to '/<repo-name>/' for GitHub Pages deployment.
export default defineConfig({
  plugins: [react()],
  base: './',
})
