import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The repo is named <user>.github.io, so the site lives at the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
