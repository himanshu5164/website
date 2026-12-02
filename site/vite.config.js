import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site reads the book's own files (../book, ../code, ../content), so the dev server may serve the parent folder.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { fs: { allow: ['..'] } },
  test: { environment: 'node' },
})
